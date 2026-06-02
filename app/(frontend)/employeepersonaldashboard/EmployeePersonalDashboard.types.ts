'use server'

// ===== Enums =====

/** 
 * Status: Present (PRESENT) | Late (LATE) | Absent (ABSENT) | Early Leave (EARLY_LEAVE) 
 */
export type AttendanceStatusType = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE'

/** 
 * Status: Unread (UNREAD) | Read (READ) 
 */
export type NotificationReadStatusType = 'UNREAD' | 'READ'


// ===== Data Structures =====

export interface DashboardIdentity {
  employee_fullName: string          // data-from: employee-fullName
  employee_position: string          // data-from: employee-position
  employee_department: string        // data-from: employee-department
  shift_name: string                 // data-from: shift-name
}

export interface DashboardTodayAttendance {
  attendance_checkInAt: string | null   // data-from: attendance-checkInAt
  attendance_checkOutAt: string | null  // data-from: attendance-checkOutAt
  attendance_status: AttendanceStatusType | null // data-from: attendance-status
}

export interface DashboardSalaryEstimate {
  payroll_periodYear: number           // data-from: payroll-periodYear (or fallback to current year)
  payroll_periodMonth: number          // data-from: payroll-periodMonth (or fallback to current month)
  employee_baseSalary: number          // data-from: employee-baseSalary
  payroll_totalDeductions: number      // data-from: payroll-totalDeductions (or fallback to 0)
  payroll_finalSalary: number          // data-from: payroll-finalSalary (or fallback to baseSalary)
}

export interface DashboardAttendanceSummary {
  summary_presentDays: number          // aggregated
  summary_lateDays: number             // aggregated
  summary_absenceDays: number          // aggregated
  summary_earlyLeaveDays: number       // aggregated
}

export interface DashboardNotificationItem {
  notification_id: string              // data-from: notification-id
  notification_type: string            // data-from: notification-type
  notification_title: string           // data-from: notification-title
  notification_message: string         // data-from: notification-message
  notification_createdAt: string       // data-from: notification-createdAt
  notification_readStatus: NotificationReadStatusType // data-from: notification-readStatus
}

// ===== Input / Output =====

export interface GetDashboardDataInput {}

export interface GetDashboardDataOutput {
  identity: DashboardIdentity
  today_attendance: DashboardTodayAttendance
  month_salary: DashboardSalaryEstimate
  month_attendance_summary: DashboardAttendanceSummary
  recent_notifications: DashboardNotificationItem[]
  
  // Navigation helpers for F05 and F06 routes
  navigation_currentMonth: string      // aggregated (format: YYYY-MM)
  navigation_periodYear: number        // aggregated
  navigation_periodMonth: number       // aggregated
}

export interface MarkNotificationAsReadInput {
  notification_id: string
}

export interface MarkNotificationAsReadOutput {
  success: boolean
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/frontend/action_utils'


// ===== Actions =====

export const getEmployeeDashboardData = requireRole([UserRole.EMPLOYEE])(
  withResult(async (_input: GetDashboardDataInput): Promise<GetDashboardDataOutput> => {
    const ctx = getAuthContext()
    
    if (!ctx.employeeId) {
      throw new Error('Your user account is not linked to an employee profile.')
    }

    const employeeId = ctx.employeeId

    // Date calculations using UTC to ensure pure date matching aligns correctly
    const now = new Date()
    const currentYear = now.getUTCFullYear()
    const currentMonth = now.getUTCMonth() + 1 // 1-12
    
    const todayStart = new Date(Date.UTC(currentYear, currentMonth - 1, now.getUTCDate()))
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000)
    
    const monthStart = new Date(Date.UTC(currentYear, currentMonth - 1, 1))
    const monthEnd = new Date(Date.UTC(currentYear, currentMonth, 1))

    const currentMonthString = `${currentYear}-${String(currentMonth).padStart(2, '0')}`

    // 1. Fetch Employee Profile & Shift
    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    })

    if (!employee) {
      throw new Error('Employee profile not found.')
    }

    // 2. Fetch Today's Attendance
    const todayAttendance = await prisma.attendance.findFirst({
      where: {
        employeeId,
        attendanceDate: {
          gte: todayStart,
          lt: todayEnd
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // 3. Fetch Current Month Payroll
    const payroll = await prisma.payroll.findUnique({
      where: {
        employeeId_periodYear_periodMonth: {
          employeeId,
          periodYear: currentYear,
          periodMonth: currentMonth
        }
      }
    })

    const employeeBaseSalary = employee.baseSalary.toNumber()

    // 4. Fetch Current Month Attendance Summary
    const attendanceStats = await prisma.attendance.groupBy({
      by: ['status'],
      where: {
        employeeId,
        attendanceDate: {
          gte: monthStart,
          lt: monthEnd
        }
      },
      _count: {
        status: true
      }
    })

    const summary: DashboardAttendanceSummary = {
      summary_presentDays: 0,
      summary_lateDays: 0,
      summary_absenceDays: 0,
      summary_earlyLeaveDays: 0
    }

    attendanceStats.forEach(stat => {
      if (stat.status === 'PRESENT') summary.summary_presentDays = stat._count.status
      if (stat.status === 'LATE') summary.summary_lateDays = stat._count.status
      if (stat.status === 'ABSENT') summary.summary_absenceDays = stat._count.status
      if (stat.status === 'EARLY_LEAVE') summary.summary_earlyLeaveDays = stat._count.status
    })

    // 5. Fetch Recent Notifications
    const notifications = await prisma.notification.findMany({
      where: {
        recipientUserId: ctx.userId
      },
      orderBy: { createdAt: 'desc' },
      take: 10
    })

    return {
      identity: {
        employee_fullName: employee.fullName,
        employee_position: employee.position,
        employee_department: employee.department,
        shift_name: employee.shift?.name || 'Unassigned'
      },
      today_attendance: {
        attendance_checkInAt: todayAttendance?.checkInAt?.toISOString() || null,
        attendance_checkOutAt: todayAttendance?.checkOutAt?.toISOString() || null,
        attendance_status: (todayAttendance?.status as AttendanceStatusType) || null
      },
      month_salary: {
        payroll_periodYear: currentYear,
        payroll_periodMonth: currentMonth,
        employee_baseSalary: employeeBaseSalary,
        payroll_totalDeductions: payroll ? payroll.totalDeductions.toNumber() : 0,
        payroll_finalSalary: payroll ? payroll.finalSalary.toNumber() : employeeBaseSalary
      },
      month_attendance_summary: summary,
      recent_notifications: notifications.map(notif => ({
        notification_id: notif.id,
        notification_type: notif.type,
        notification_title: notif.title,
        notification_message: notif.message,
        notification_createdAt: notif.createdAt.toISOString(),
        notification_readStatus: notif.readStatus as NotificationReadStatusType
      })),
      
      navigation_currentMonth: currentMonthString,
      navigation_periodYear: currentYear,
      navigation_periodMonth: currentMonth
    }
  })
)

export const markNotificationAsRead = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: MarkNotificationAsReadInput): Promise<MarkNotificationAsReadOutput> => {
    const ctx = getAuthContext()

    const notification = await prisma.notification.findUnique({
      where: { id: input.notification_id }
    })

    if (!notification) {
      throw new Error('Notification not found.')
    }

    if (notification.recipientUserId !== ctx.userId) {
      throw new Error('You do not have permission to modify this notification.')
    }

    if (notification.readStatus !== 'READ') {
      await prisma.notification.update({
        where: { id: input.notification_id },
        data: {
          readStatus: 'READ',
          readAt: new Date()
        }
      })
    }

    return { success: true }
  })
)
