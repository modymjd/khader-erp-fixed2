'use server'

// ===== Enums =====
/** 请求类型：前台注册(FRONTEND_REGISTER) | 后台注册(BACKEND_REGISTER) | 密码重置(PASSWORD_RESET) */
export type AccessRequestType = 'FRONTEND_REGISTER' | 'BACKEND_REGISTER' | 'PASSWORD_RESET'

/** 请求状态：待审批(PENDING) | 已批准(APPROVED) | 已拒绝(REJECTED) */
export type AccessRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

/** 系统角色 */
export type SystemRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER' | 'EMPLOYEE'

/** 员工匹配状态：找到匹配(MATCH_FOUND) | 未找到(NO_MATCH) | 不适用(NOT_APPLICABLE) */
export type EmployeeMatchStatus = 'MATCH_FOUND' | 'NO_MATCH' | 'NOT_APPLICABLE'

// ===== Data Structures =====
export interface AccessRequestItem {
  request_id: string          // data-from: accessrequest-id
  submitted_at: string        // data-from: accessrequest-createdAt
  request_type: AccessRequestType // data-from: accessrequest-requestType
  account: string             // data-from: accessrequest-account
  email: string               // data-from: accessrequest-email
  requested_role: SystemRole  // data-from: accessrequest-requestedRole
  status: AccessRequestStatus // data-from: accessrequest-status
}

export interface AccessRequestKPIs {
  total_pending: number             // aggregated
  pending_registrations: number     // aggregated
  pending_password_resets: number   // aggregated
  processed_today: number           // aggregated
}

export interface AccessRequestDetail {
  request_id: string                // data-from: accessrequest-id
  status: AccessRequestStatus       // data-from: accessrequest-status
  submitted_at: string              // data-from: accessrequest-createdAt
  account: string                   // data-from: accessrequest-account
  email: string                     // data-from: accessrequest-email
  employee_code: string | null      // data-from: accessrequest-employeeCode
  staff_identifier: string | null   // data-from: accessrequest-staffIdentifier
  employee_match_status: EmployeeMatchStatus // aggregated
  request_type: AccessRequestType   // data-from: accessrequest-requestType
  requested_role: SystemRole        // data-from: accessrequest-requestedRole
  reason: string | null             // data-from: accessrequest-reason
  reviewed_by_name: string | null   // data-from: accountuser-fullName
  reviewed_at: string | null        // data-from: accessrequest-reviewedAt
  decision_reason: string | null    // data-from: accessrequest-decisionReason
}

// ===== Input / Output =====
export interface GetAccessRequestKPIsOutput {
  kpis: AccessRequestKPIs
}

export interface GetAccessRequestsInput {
  keyword?: string
  status?: AccessRequestStatus
  request_type?: AccessRequestType
  requested_role?: SystemRole
  page?: number
  page_size?: number
}

export interface GetAccessRequestsOutput {
  list: AccessRequestItem[]
  total: number
}

export interface GetAccessRequestDetailInput {
  request_id: string
}

export interface GetAccessRequestDetailOutput {
  detail: AccessRequestDetail
}

export interface ApproveRequestInput {
  request_id: string
  temporary_password?: string // 仅密码重置需要
  force_password_change?: boolean // 仅密码重置需要
}

export interface ApproveRequestOutput {
  success: boolean
}

export interface RejectRequestInput {
  request_id: string
  decision_reason: string
}

export interface RejectRequestOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  hashPassword,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取请求中心的 KPI 统计数据
 */
export const getAccessRequestKPIs = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetAccessRequestKPIsOutput> => {
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)

    const [
      totalPending,
      pendingRegistrations,
      pendingPasswordResets,
      processedToday
    ] = await Promise.all([
      prisma.accessrequest.count({ where: { status: 'PENDING' } }),
      prisma.accessrequest.count({ 
        where: { 
          status: 'PENDING', 
          requestType: { in: ['FRONTEND_REGISTER', 'BACKEND_REGISTER'] } 
        } 
      }),
      prisma.accessrequest.count({ 
        where: { 
          status: 'PENDING', 
          requestType: 'PASSWORD_RESET' 
        } 
      }),
      prisma.accessrequest.count({
        where: {
          status: { in: ['APPROVED', 'REJECTED'] },
          reviewedAt: { gte: todayStart }
        }
      })
    ])

    return {
      kpis: {
        total_pending: totalPending,
        pending_registrations: pendingRegistrations,
        pending_password_resets: pendingPasswordResets,
        processed_today: processedToday
      }
    }
  })
)

/**
 * 分页获取请求队列
 */
export const getAccessRequests = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetAccessRequestsInput): Promise<GetAccessRequestsOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const whereClause: any = {}
    
    if (input.status) {
      whereClause.status = input.status
    }
    if (input.request_type) {
      whereClause.requestType = input.request_type
    }
    if (input.requested_role) {
      whereClause.requestedRole = input.requested_role
    }
    if (input.keyword) {
      whereClause.OR = [
        { account: { contains: input.keyword } },
        { email: { contains: input.keyword } },
        { employeeCode: { contains: input.keyword } }
      ]
    }

    const [records, total] = await Promise.all([
      prisma.accessrequest.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
        skip,
        take
      }),
      prisma.accessrequest.count({ where: whereClause })
    ])

    const list: AccessRequestItem[] = records.map(record => ({
      request_id: record.id,
      submitted_at: record.createdAt.toISOString(),
      request_type: record.requestType as AccessRequestType,
      account: record.account,
      email: record.email,
      requested_role: record.requestedRole as SystemRole,
      status: record.status as AccessRequestStatus
    }))

    return { list, total }
  })
)

/**
 * 获取请求详情及系统验证信息
 */
export const getAccessRequestDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetAccessRequestDetailInput): Promise<GetAccessRequestDetailOutput> => {
    const record = await prisma.accessrequest.findUnique({
      where: { id: input.request_id },
      include: {
        reviewedBy: { select: { fullName: true } }
      }
    })

    if (!record) {
      throw new Error('Access request not found.')
    }

    let matchStatus: EmployeeMatchStatus = 'NOT_APPLICABLE'

    if (record.requestType === 'FRONTEND_REGISTER' && record.employeeCode) {
      const employee = await prisma.employee.findUnique({
        where: { employeeCode: record.employeeCode }
      })
      matchStatus = employee ? 'MATCH_FOUND' : 'NO_MATCH'
    }

    return {
      detail: {
        request_id: record.id,
        status: record.status as AccessRequestStatus,
        submitted_at: record.createdAt.toISOString(),
        account: record.account,
        email: record.email,
        employee_code: record.employeeCode,
        staff_identifier: record.staffIdentifier,
        employee_match_status: matchStatus,
        request_type: record.requestType as AccessRequestType,
        requested_role: record.requestedRole as SystemRole,
        reason: record.reason,
        reviewed_by_name: record.reviewedBy?.fullName || null,
        reviewed_at: record.reviewedAt ? record.reviewedAt.toISOString() : null,
        decision_reason: record.decisionReason
      }
    }
  })
)

/**
 * 批准请求
 */
export const approveRequest = requireRole([UserRole.ADMIN])(
  withResult(async (input: ApproveRequestInput): Promise<ApproveRequestOutput> => {
    const authContext = getAuthContext()

    await prisma.$transaction(async (tx) => {
      const request = await tx.accessrequest.findUnique({
        where: { id: input.request_id }
      })

      if (!request) throw new Error('Access request not found.')
      if (request.status !== 'PENDING') throw new Error('Only PENDING requests can be approved.')

      const now = new Date()

      if (request.requestType === 'PASSWORD_RESET') {
        if (!input.temporary_password) {
          throw new Error('Temporary password is required for password reset approvals.')
        }

        const user = await tx.accountuser.findFirst({
          where: {
            OR: [
              { account: request.account },
              { email: request.email }
            ]
          }
        })

        if (!user) throw new Error('Target user account not found for password reset.')

        const hashedPassword = hashPassword(input.temporary_password)

        await tx.accountuser.update({
          where: { id: user.id },
          data: {
            password: hashedPassword,
            forcePasswordChange: input.force_password_change ?? true
          }
        })

        await tx.usersession.deleteMany({
          where: { userId: user.id }
        })

        await tx.auditlog.create({
          data: {
            actionType: 'PASSWORD_RESET',
            entityType: 'accountuser',
            entityId: user.id,
            userId: authContext.userId
          }
        })
      } else {
        // Register requests (FRONTEND or BACKEND)
        let matchedEmployeeId: string | null = null

        if (request.requestType === 'FRONTEND_REGISTER' && request.employeeCode) {
          const emp = await tx.employee.findUnique({
            where: { employeeCode: request.employeeCode }
          })
          if (!emp || emp.status !== 'ACTIVE') {
            throw new Error('Valid active employee not found for the provided code. Cannot approve.')
          }
          matchedEmployeeId = emp.id
        }

        const existingUser = await tx.accountuser.findFirst({
          where: {
            OR: [
              { account: request.account },
              { email: request.email }
            ]
          }
        })

        if (existingUser) {
          await tx.accountuser.update({
            where: { id: existingUser.id },
            data: {
              status: 'ACTIVE',
              role: request.requestedRole,
              employeeId: matchedEmployeeId || existingUser.employeeId
            }
          })

          await tx.auditlog.create({
            data: {
              actionType: 'APPROVE',
              entityType: 'accountuser',
              entityId: existingUser.id,
              userId: authContext.userId
            }
          })
        } else {
          const fallbackPassword = hashPassword(request.account + 'TEMP123!')
          const newUser = await tx.accountuser.create({
            data: {
              account: request.account,
              email: request.email,
              password: request.passwordHash || fallbackPassword,
              role: request.requestedRole,
              status: 'ACTIVE',
              fullName: request.account, 
              employeeId: matchedEmployeeId
            }
          })

          await tx.auditlog.create({
            data: {
              actionType: 'APPROVE',
              entityType: 'accountuser',
              entityId: newUser.id,
              userId: authContext.userId
            }
          })
        }
      }

      await tx.accessrequest.update({
        where: { id: input.request_id },
        data: {
          status: 'APPROVED',
          reviewedById: authContext.userId,
          reviewedAt: now
        }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'APPROVE',
          entityType: 'accessrequest',
          entityId: request.id,
          userId: authContext.userId
        }
      })
    })

    return { success: true }
  })
)

/**
 * 拒绝请求
 */
export const rejectRequest = requireRole([UserRole.ADMIN])(
  withResult(async (input: RejectRequestInput): Promise<RejectRequestOutput> => {
    const authContext = getAuthContext()

    if (!input.decision_reason || input.decision_reason.trim() === '') {
      throw new Error('A decision reason is required when rejecting a request.')
    }

    await prisma.$transaction(async (tx) => {
      const request = await tx.accessrequest.findUnique({
        where: { id: input.request_id }
      })

      if (!request) throw new Error('Access request not found.')
      if (request.status !== 'PENDING') throw new Error('Only PENDING requests can be rejected.')

      await tx.accessrequest.update({
        where: { id: input.request_id },
        data: {
          status: 'REJECTED',
          decisionReason: input.decision_reason,
          reviewedById: authContext.userId,
          reviewedAt: new Date()
        }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'REJECT',
          entityType: 'accessrequest',
          entityId: request.id,
          userId: authContext.userId,
          newValue: { decisionReason: input.decision_reason }
        }
      })
    })

    return { success: true }
  })
)
