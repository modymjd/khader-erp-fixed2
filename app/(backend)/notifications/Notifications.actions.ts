'use server'

// ===== Enums =====

/** Notification Type: Low Stock(LOW_STOCK) | Payment Due(PAYMENT_DUE) | Attendance Exception(ATTENDANCE_EXCEPTION) | Security Alert(SECURITY_ALERT) | General(GENERAL) */
export type NotificationType = 'LOW_STOCK' | 'PAYMENT_DUE' | 'ATTENDANCE_EXCEPTION' | 'SECURITY_ALERT' | 'GENERAL'

/** Notification Read Status: Unread(UNREAD) | Read(READ) */
export type NotificationReadStatus = 'UNREAD' | 'READ'


// ===== Data Structures =====

export interface NotificationItem {
  notification_id: string                 // data-from: notification-id
  notification_type: NotificationType     // data-from: notification-type
  notification_title: string              // data-from: notification-title
  notification_message: string            // data-from: notification-message
  related_type: string | null             // data-from: notification-relatedType
  related_id: string | null               // data-from: notification-relatedId
  read_status: NotificationReadStatus     // data-from: notification-readStatus
  created_at: string                      // data-from: notification-createdAt
}


// ===== Input / Output =====

export interface GetNotificationListInput {
  notification_type?: NotificationType
  read_status?: NotificationReadStatus
  keyword?: string
  start_date?: string
  end_date?: string
  page?: number
  page_size?: number
}

export interface GetNotificationListOutput {
  list: NotificationItem[]
  total: number
  total_unread_count: number              // aggregated
}

export interface ToggleNotificationReadStatusInput {
  notification_id: string
  read_status: NotificationReadStatus
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/backend/action_utils'


// ===== Actions =====

const allowedRoles = [
  UserRole.ADMIN,
  UserRole.SALES_MANAGER,
  UserRole.INVENTORY_MANAGER,
  UserRole.HR_MANAGER
]

export const getNotificationList = requireRole(allowedRoles)(
  withResult(async (input: GetNotificationListInput): Promise<GetNotificationListOutput> => {
    const { userId } = getAuthContext()
    const page = input.page ?? 1
    const pageSize = input.page_size ?? 20
    const skip = (page - 1) * pageSize

    // Base conditions for visibility: BACKEND target and (public to role or specific to user)
    const andConditions: any[] = [
      { target: 'BACKEND' },
      {
        OR: [
          { recipientUserId: null },
          { recipientUserId: userId }
        ]
      }
    ]

    // Apply filters
    if (input.notification_type) {
      andConditions.push({ type: input.notification_type })
    }
    if (input.read_status) {
      andConditions.push({ readStatus: input.read_status })
    }
    if (input.start_date || input.end_date) {
      const dateFilter: any = {}
      if (input.start_date) dateFilter.gte = new Date(input.start_date)
      if (input.end_date) dateFilter.lte = new Date(input.end_date)
      andConditions.push({ createdAt: dateFilter })
    }
    if (input.keyword) {
      andConditions.push({
        OR: [
          { title: { contains: input.keyword } },
          { message: { contains: input.keyword } }
        ]
      })
    }

    const where = { AND: andConditions }

    // Execute queries in parallel
    const [rawList, total, totalUnreadCount] = await Promise.all([
      prisma.notification.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: pageSize,
      }),
      prisma.notification.count({ where }),
      prisma.notification.count({
        where: {
          target: 'BACKEND',
          readStatus: 'UNREAD',
          OR: [
            { recipientUserId: null },
            { recipientUserId: userId }
          ]
        }
      })
    ])

    const list: NotificationItem[] = rawList.map(item => ({
      notification_id: item.id,
      notification_type: item.type as NotificationType,
      notification_title: item.title,
      notification_message: item.message,
      related_type: item.relatedType,
      related_id: item.relatedId,
      read_status: item.readStatus as NotificationReadStatus,
      created_at: item.createdAt.toISOString()
    }))

    return {
      list,
      total,
      total_unread_count: totalUnreadCount
    }
  })
)

export const toggleNotificationReadStatus = requireRole(allowedRoles)(
  withResult(async (input: ToggleNotificationReadStatusInput): Promise<void> => {
    const { userId } = getAuthContext()

    const notification = await prisma.notification.findUnique({
      where: { id: input.notification_id }
    })

    if (!notification) {
      throw new Error('Notification not found.')
    }

    // Ensure user has access to this notification
    if (notification.target !== 'BACKEND') {
      throw new Error('Permission denied.')
    }
    if (notification.recipientUserId && notification.recipientUserId !== userId) {
      throw new Error('Permission denied.')
    }

    await prisma.notification.update({
      where: { id: input.notification_id },
      data: {
        readStatus: input.read_status,
        readAt: input.read_status === 'READ' ? new Date() : null
      }
    })
  })
)

export const markAllNotificationsAsRead = requireRole(allowedRoles)(
  withResult(async (): Promise<void> => {
    const { userId } = getAuthContext()

    await prisma.notification.updateMany({
      where: {
        target: 'BACKEND',
        readStatus: 'UNREAD',
        OR: [
          { recipientUserId: null },
          { recipientUserId: userId }
        ]
      },
      data: {
        readStatus: 'READ',
        readAt: new Date()
      }
    })
  })
)
