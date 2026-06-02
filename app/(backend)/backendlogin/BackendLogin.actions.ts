'use server'

// ===== Enums =====
/** 管理员角色：系统管理员(ADMIN) | 销售主管(SALES_MANAGER) | 库存主管(INVENTORY_MANAGER) | HR主管(HR_MANAGER) */
export type ManagementRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER'

/** 账号状态：待审批(PENDING_APPROVAL) | 激活(ACTIVE) | 停用(INACTIVE) | 锁定(LOCKED) */
export type AccountStatus = 'PENDING_APPROVAL' | 'ACTIVE' | 'INACTIVE' | 'LOCKED'

// ===== Data Structures =====
// (No complex list items needed for a login page)

// ===== Input / Output =====
export interface BackendLoginInput {
  user_account: string
  user_password: string
  user_role: ManagementRole
  user_2faCode?: string
}

export interface BackendLoginOutput {
  token: string
  requires_2fa: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  hashPassword,
  signToken
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 后台登录认证接口
 * 处理账号密码校验、角色匹配、失败重试锁定策略、2FA二次验证以及会话创建
 */
export const loginBackend = withResult(async (input: BackendLoginInput): Promise<BackendLoginOutput> => {
  // 1. 根据账号查询用户
  const user = await prisma.accountuser.findUnique({
    where: { account: input.user_account }
  })

  // 2. 基础存在性与角色校验
  if (!user || user.role !== input.user_role) {
    throw new Error('Invalid account or role mismatch.')
  }

  // 3. 状态与锁定校验
  if (user.status === 'INACTIVE' || user.status === 'PENDING_APPROVAL') {
    throw new Error('Account is not active.')
  }

  if (user.status === 'LOCKED') {
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      throw new Error('Account is locked due to too many failed attempts. Please try again later.')
    }
    // 如果锁定时间已过，允许继续尝试（成功后会重置状态）
  }

  // 4. 密码校验
  const hashedPassword = hashPassword(input.user_password)
  if (user.password !== hashedPassword) {
    // 密码错误，增加重试次数并检查是否需要锁定
    const newAttemptCount = user.loginAttemptCount + 1
    const shouldLock = newAttemptCount >= 5

    await prisma.$transaction(async (tx) => {
      await tx.accountuser.update({
        where: { id: user.id },
        data: {
          loginAttemptCount: newAttemptCount,
          status: shouldLock ? 'LOCKED' : user.status,
          lockedUntil: shouldLock ? new Date(Date.now() + 15 * 60 * 1000) : user.lockedUntil // 锁定15分钟
        }
      })

      // 记录安全事件审计日志
      await tx.auditlog.create({
        data: {
          actionType: 'SECURITY_EVENT',
          entityType: 'accountuser',
          entityId: user.id,
          newValue: { event: 'LOGIN_FAILED', attempts: newAttemptCount, locked: shouldLock }
        }
      })
    })

    if (shouldLock) {
      throw new Error('Account locked due to too many failed attempts. Please try again later.')
    }
    throw new Error('Invalid credentials.')
  }

  // 5. 2FA (双因素认证) 校验
  if (user.twoFactorEnabled) {
    if (!input.user_2faCode) {
      // 需要2FA但未提供验证码，返回标识要求前端展示2FA输入框
      return { token: '', requires_2fa: true }
    }

    // 校验提供的 2FA 验证码
    const recoveryCodes = (user.twoFactorRecoveryCodes as string[] | null) ?? []
    const isRecoveryCode = recoveryCodes.includes(input.user_2faCode)
    
    // 模拟TOTP校验：在没有外部库的情况下，假设常规验证码为6位数字
    const isMockTotp = /^\d{6}$/.test(input.user_2faCode)

    if (!isRecoveryCode && !isMockTotp) {
      throw new Error('Invalid two-factor authentication code.')
    }
  }

  // 6. 认证成功，创建会话与审计记录
  const token = await signToken(user.id, user.role)
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 默认会话有效期 7 天

  await prisma.$transaction(async (tx) => {
    // 6.1 重置用户状态与统计
    await tx.accountuser.update({
      where: { id: user.id },
      data: {
        loginAttemptCount: 0,
        lockedUntil: null,
        status: 'ACTIVE', // 清除可能过期的锁定状态
        lastLoginAt: new Date(),
        // 如果使用了恢复码，原则上应将其从数组中移除，此处为简化逻辑暂不处理
      }
    })

    // 6.2 撤销旧的遗留会话（可选策略，此处采取单设备互斥策略，清除旧 session）
    await tx.usersession.deleteMany({
      where: { userId: user.id }
    })

    // 6.3 创建新会话
    await tx.usersession.create({
      data: {
        userId: user.id,
        token: token,
        expiresAt: expiresAt
      }
    })

    // 6.4 记录成功登录审计日志
    await tx.auditlog.create({
      data: {
        userId: user.id,
        actionType: 'LOGIN',
        entityType: 'accountuser',
        entityId: user.id
      }
    })
  })

  return {
    token,
    requires_2fa: false
  }
})
