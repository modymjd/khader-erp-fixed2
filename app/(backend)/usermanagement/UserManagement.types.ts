'use server'

// ===== Enums =====

/** 
 * 用户系统角色
 * ADMIN: 系统管理员 | SALES_MANAGER: 销售主管 | INVENTORY_MANAGER: 库存主管 | HR_MANAGER: 人事主管 | EMPLOYEE: 普通员工
 */
export type ManagementUserRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER' | 'EMPLOYEE'

/** 
 * 用户账号状态
 * PENDING_APPROVAL: 待审批 | ACTIVE: 正常(激活) | INACTIVE: 停用 | LOCKED: 锁定
 */
export type ManagementUserStatus = 'PENDING_APPROVAL' | 'ACTIVE' | 'INACTIVE' | 'LOCKED'

// ===== Data Structures =====

export interface UserSummaryOutput {
  total_active: number          // aggregated
  total_inactive: number        // aggregated
  pending_approvals: number     // aggregated
  locked_accounts: number       // aggregated
  two_factor_disabled: number   // aggregated
  role_distribution: {          // aggregated
    role: ManagementUserRole
    count: number
  }[]
}

export interface UserItem {
  user_id: string                   // data-from: accountuser-id
  account: string                   // data-from: accountuser-account
  email: string                     // data-from: accountuser-email
  full_name: string                 // data-from: accountuser-fullName
  avatar_url: string | null         // data-from: accountuser-avatarUrl
  role: ManagementUserRole          // data-from: accountuser-role
  status: ManagementUserStatus      // data-from: accountuser-status
  two_factor_enabled: boolean       // data-from: accountuser-twoFactorEnabled
  force_password_change: boolean    // data-from: accountuser-forcePasswordChange
  login_attempt_count: number       // data-from: accountuser-loginAttemptCount
  locked_until: string | null       // data-from: accountuser-lockedUntil
  last_login_at: string | null      // data-from: accountuser-lastLoginAt
  last_login_ip: string | null      // data-from: accountuser-lastLoginIp
  employee_id: string | null        // data-from: accountuser-employeeId
  employee_code: string | null      // data-from: employee-employeeCode
  employee_name: string | null      // data-from: employee-fullName
}

// ===== Input / Output =====

export interface GetUserSummaryOutput {
  summary: UserSummaryOutput
}

export interface GetUserListInput {
  keyword?: string
  role?: ManagementUserRole
  status?: ManagementUserStatus
  page?: number
  page_size?: number
}

export interface GetUserListOutput {
  list: UserItem[]
  total: number
}

export interface ChangeUserRoleInput {
  user_id: string
  new_role: ManagementUserRole
}

export interface UpdateUserStatusInput {
  user_id: string
  new_status: ManagementUserStatus
}

export interface ForcePasswordChangeInput {
  user_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Functions =====
const checkLastAdmin = async (userIdToChange: string): Promise<void> => {
  const targetUser = await prisma.accountuser.findUnique({
    where: { id: userIdToChange },
    select: { role: true, status: true }
  })
  
  if (targetUser?.role === 'ADMIN' && targetUser?.status === 'ACTIVE') {
    const activeAdminsCount = await prisma.accountuser.count({
      where: { role: 'ADMIN', status: 'ACTIVE' }
    })
    if (activeAdminsCount <= 1) {
      throw new Error('Operation denied: Cannot modify the last active ADMIN account to maintain system access.')
    }
  }
}

// ===== Actions =====

/**
 * 获取用户管理控制台统计摘要
 */
export const getUserManagementSummary = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetUserSummaryOutput> => {
    const [
      totalActive,
      totalInactive,
      lockedAccounts,
      twoFactorDisabled,
      pendingApprovals,
      roleGrouping
    ] = await Promise.all([
      prisma.accountuser.count({ where: { status: 'ACTIVE' } }),
      prisma.accountuser.count({ where: { status: 'INACTIVE' } }),
      prisma.accountuser.count({ where: { status: 'LOCKED' } }),
      prisma.accountuser.count({ where: { status: 'ACTIVE', twoFactorEnabled: false } }),
      prisma.accessrequest.count({ where: { status: 'PENDING' } }), // 结合领域知识：后台审批入口规则
      prisma.accountuser.groupBy({
        by: ['role'],
        _count: { role: true }
      })
    ])

    const roles: ManagementUserRole[] = ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER', 'EMPLOYEE']
    const roleDistribution = roles.map(r => ({
      role: r,
      count: roleGrouping.find(g => g.role === r)?._count.role || 0
    }))

    return {
      summary: {
        total_active: totalActive,
        total_inactive: totalInactive,
        pending_approvals: pendingApprovals,
        locked_accounts: lockedAccounts,
        two_factor_disabled: twoFactorDisabled,
        role_distribution: roleDistribution
      }
    }
  })
)

/**
 * 获取用户列表（分页与过滤）
 */
export const getUserList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetUserListInput): Promise<GetUserListOutput> => {
    const { keyword, role, status, page = 1, page_size = 20 } = input
    const skip = (page - 1) * page_size
    const take = page_size

    const where: any = {}
    if (role) where.role = role
    if (status) where.status = status
    if (keyword) {
      where.OR = [
        { account: { contains: keyword } },
        { email: { contains: keyword } },
        { fullName: { contains: keyword } }
      ]
    }

    const [total, users] = await Promise.all([
      prisma.accountuser.count({ where }),
      prisma.accountuser.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          account: true,
          email: true,
          fullName: true,
          avatarUrl: true,
          role: true,
          status: true,
          twoFactorEnabled: true,
          forcePasswordChange: true,
          loginAttemptCount: true,
          lockedUntil: true,
          lastLoginAt: true,
          lastLoginIp: true,
          employeeId: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true
            }
          }
        }
      })
    ])

    const list: UserItem[] = users.map(u => ({
      user_id: u.id,
      account: u.account,
      email: u.email,
      full_name: u.fullName,
      avatar_url: u.avatarUrl,
      role: u.role as ManagementUserRole,
      status: u.status as ManagementUserStatus,
      two_factor_enabled: u.twoFactorEnabled,
      force_password_change: u.forcePasswordChange,
      login_attempt_count: u.loginAttemptCount,
      locked_until: u.lockedUntil ? u.lockedUntil.toISOString() : null,
      last_login_at: u.lastLoginAt ? u.lastLoginAt.toISOString() : null,
      last_login_ip: u.lastLoginIp,
      employee_id: u.employeeId,
      employee_code: u.employee?.employeeCode || null,
      employee_name: u.employee?.fullName || null
    }))

    return { list, total }
  })
)

/**
 * 修改用户角色
 */
export const changeUserRole = requireRole([UserRole.ADMIN])(
  withResult(async (input: ChangeUserRoleInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    
    // 如果是降级ADMIN，检查是否是最后一个
    if (input.new_role !== 'ADMIN') {
      await checkLastAdmin(input.user_id)
    }

    const oldUser = await prisma.accountuser.findUnique({ where: { id: input.user_id } })
    if (!oldUser) throw new Error('User not found.')

    await prisma.$transaction([
      prisma.accountuser.update({
        where: { id: input.user_id },
        data: { role: input.new_role }
      }),
      prisma.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'accountuser',
          entityId: input.user_id,
          oldValue: { role: oldUser.role },
          newValue: { role: input.new_role },
          userId: userId
        }
      })
    ])

    return { success: true }
  })
)

/**
 * 更新用户状态（激活、停用、解锁）
 */
export const updateUserStatus = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateUserStatusInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    // 如果是将ADMIN设为非活跃状态，检查是否是最后一个
    if (input.new_status === 'INACTIVE' || input.new_status === 'LOCKED') {
      await checkLastAdmin(input.user_id)
    }

    const oldUser = await prisma.accountuser.findUnique({ where: { id: input.user_id } })
    if (!oldUser) throw new Error('User not found.')

    const updates: any = { status: input.new_status }
    // 如果解锁，清空锁定时间并重置尝试次数
    if (input.new_status === 'ACTIVE' && oldUser.status === 'LOCKED') {
      updates.lockedUntil = null
      updates.loginAttemptCount = 0
    }

    const tx: any[] = [
      prisma.accountuser.update({
        where: { id: input.user_id },
        data: updates
      }),
      prisma.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'accountuser',
          entityId: input.user_id,
          oldValue: { status: oldUser.status },
          newValue: { status: input.new_status },
          userId: userId
        }
      })
    ]

    // 根据需求：停用用户必须撤销其活跃会话
    if (input.new_status === 'INACTIVE' || input.new_status === 'LOCKED') {
      tx.push(
        prisma.usersession.deleteMany({
          where: { userId: input.user_id }
        })
      )
    }

    await prisma.$transaction(tx)

    return { success: true }
  })
)

/**
 * 强制用户修改密码
 */
export const forceUserPasswordChange = requireRole([UserRole.ADMIN])(
  withResult(async (input: ForcePasswordChangeInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    const oldUser = await prisma.accountuser.findUnique({ where: { id: input.user_id } })
    if (!oldUser) throw new Error('User not found.')

    await prisma.$transaction([
      prisma.accountuser.update({
        where: { id: input.user_id },
        data: { forcePasswordChange: true }
      }),
      prisma.usersession.deleteMany({
        where: { userId: input.user_id }
      }),
      prisma.auditlog.create({
        data: {
          actionType: 'SECURITY_EVENT',
          entityType: 'accountuser',
          entityId: input.user_id,
          oldValue: { forcePasswordChange: oldUser.forcePasswordChange },
          newValue: { forcePasswordChange: true },
          userId: userId
        }
      })
    ])

    return { success: true }
  })
)
