'use server'

// ===== Enums =====

/** Action Type: CREATE | UPDATE | DELETE | APPROVE | REJECT | LOGIN | LOGOUT | PASSWORD_RESET | SECURITY_EVENT | RESTORE | BACKUP */
export type AuditActionType =
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'APPROVE'
  | 'REJECT'
  | 'LOGIN'
  | 'LOGOUT'
  | 'PASSWORD_RESET'
  | 'SECURITY_EVENT'
  | 'RESTORE'
  | 'BACKUP'

// ===== Type Definitions =====

export interface AuditJsonObject {
  [key: string]: AuditJsonValue | undefined;
}

export interface AuditJsonArray extends Array<AuditJsonValue> {}

export type AuditJsonValue = string | number | boolean | null | AuditJsonObject | AuditJsonArray;

// ===== Data Structures =====

export interface AuditLogActor {
  user_id: string       // data-from: accountuser-id
  user_name: string     // data-from: accountuser-fullName
  user_role: string     // data-from: accountuser-role
}

export interface AuditLogItem {
  log_id: string                 // data-from: auditlog-id
  created_at: string             // data-from: auditlog-createdAt
  actor: AuditLogActor | null    // aggregated
  action_type: AuditActionType   // data-from: auditlog-actionType
  entity_type: string            // data-from: auditlog-entityType
  entity_id: string | null       // data-from: auditlog-entityId
  ip_address: string | null      // data-from: auditlog-ipAddress
  browser: string | null         // data-from: auditlog-browser
}

export interface AuditLogDetail extends AuditLogItem {
  old_value: AuditJsonValue | null // data-from: auditlog-oldValue
  new_value: AuditJsonValue | null // data-from: auditlog-newValue
}

export interface UserOption {
  user_id: string       // data-from: accountuser-id
  user_name: string     // data-from: accountuser-fullName
  account: string       // data-from: accountuser-account
}

// ===== Input / Output =====

export interface GetAuditLogListInput {
  keyword?: string
  userId?: string
  actionType?: AuditActionType
  entityType?: string
  startDate?: string
  endDate?: string
  page?: number
  page_size?: number
}

export interface GetAuditLogListOutput {
  list: AuditLogItem[]
  total: number
}

export interface GetAuditLogDetailInput {
  log_id: string
}

export interface GetAuditLogFilterOptionsOutput {
  users: UserOption[]
  entity_types: string[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getAuditLogList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetAuditLogListInput): Promise<GetAuditLogListOutput> => {
    const {
      keyword,
      userId,
      actionType,
      entityType,
      startDate,
      endDate,
      page = 1,
      page_size = 20,
    } = input

    // Build query conditions
    const where: any = {}

    if (userId) {
      where.userId = userId
    }

    if (actionType) {
      where.actionType = actionType
    }

    if (entityType) {
      where.entityType = entityType
    }

    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) where.createdAt.gte = new Date(startDate)
      if (endDate) where.createdAt.lte = new Date(endDate)
    }

    if (keyword) {
      where.OR = [
        { entityId: { contains: keyword } },
        { browser: { contains: keyword } },
        { ipAddress: { contains: keyword } }
      ]
    }

    const skip = (page - 1) * page_size
    const take = page_size

    const [total, logs] = await Promise.all([
      prisma.auditlog.count({ where }),
      prisma.auditlog.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              role: true,
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take,
      })
    ])

    return {
      list: logs.map(log => ({
        log_id: log.id,
        created_at: log.createdAt.toISOString(),
        actor: log.user ? {
          user_id: log.user.id,
          user_name: log.user.fullName,
          user_role: log.user.role,
        } : null,
        action_type: log.actionType as AuditActionType,
        entity_type: log.entityType,
        entity_id: log.entityId,
        ip_address: log.ipAddress,
        browser: log.browser,
      })),
      total,
    }
  })
)

export const getAuditLogDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetAuditLogDetailInput): Promise<AuditLogDetail> => {
    const log = await prisma.auditlog.findUnique({
      where: { id: input.log_id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            role: true,
          }
        }
      }
    })

    if (!log) {
      throw new Error('Audit log not found.')
    }

    return {
      log_id: log.id,
      created_at: log.createdAt.toISOString(),
      actor: log.user ? {
        user_id: log.user.id,
        user_name: log.user.fullName,
        user_role: log.user.role,
      } : null,
      action_type: log.actionType as AuditActionType,
      entity_type: log.entityType,
      entity_id: log.entityId,
      ip_address: log.ipAddress,
      browser: log.browser,
      old_value: log.oldValue ? (log.oldValue as AuditJsonValue) : null,
      new_value: log.newValue ? (log.newValue as AuditJsonValue) : null,
    }
  })
)

export const getAuditLogFilterOptions = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetAuditLogFilterOptionsOutput> => {
    // Fetch all available users for the filter dropdown
    const users = await prisma.accountuser.findMany({
      select: {
        id: true,
        fullName: true,
        account: true,
      },
      orderBy: {
        fullName: 'asc'
      }
    })

    // Fetch distinctly used entity types from the audit logs
    const distinctEntities = await prisma.auditlog.findMany({
      select: {
        entityType: true
      },
      distinct: ['entityType'],
      orderBy: {
        entityType: 'asc'
      }
    })

    return {
      users: users.map(u => ({
        user_id: u.id,
        user_name: u.fullName,
        account: u.account,
      })),
      entity_types: distinctEntities.map(e => e.entityType)
    }
  })
)
