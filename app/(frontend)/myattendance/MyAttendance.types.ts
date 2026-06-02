'use server'

// ===== Enums =====

/** 考勤状态：正常(PRESENT) | 迟到(LATE) | 缺勤(ABSENT) | 早退(EARLY_LEAVE) */
export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE'

/** 考勤打卡方式：手动(MANUAL) | 二维码(QR) | 自助(SELF_SERVICE) */
export type AttendanceMethod = 'MANUAL' | 'QR' | 'SELF_SERVICE'

// ===== Data Structures =====

export interface ShiftSnapshot {
  shiftName: string
  startTime: string
  endTime: string
  workingHours: number
  lateGraceMinutes: number
  earlyLeaveMinutes: number
}

export interface EmployeeIdentity {
  employee_id: string       // data-from: employee-id
  employee_fullName: string // data-from: employee-fullName
  employee_code: string     // data-from: employee-employeeCode
  employee_qrCode: string   // data-from: employee-qrCode
}

export interface ShiftInfo {
  shift_id: string          // data-from: shift-id
  shift_name: string        // data-from: shift-name
  shift_code: string        // data-from: shift-code
  shift_startTime: string   // data-from: shift-startTime
  shift_endTime: string     // data-from: shift-endTime
  shift_workingHours: number // data-from: shift-workingHours
  shift_lateGraceMinutes: number // data-from: shift-lateGraceMinutes
  shift_earlyLeaveMinutes: number // data-from: shift-earlyLeaveMinutes
}

export interface TodayAttendanceStatus {
  attendance_id: string | null             // data-from: attendance-id
  attendance_status: AttendanceStatus | null // data-from: attendance-status
  attendance_checkInAt: string | null      // data-from: attendance-checkInAt
  attendance_checkOutAt: string | null     // data-from: attendance-checkOutAt
}

export interface AttendanceRecordItem {
  attendance_id: string                 // data-from: attendance-id
  attendance_date: string               // data-from: attendance-attendanceDate
  attendance_checkInAt: string | null   // data-from: attendance-checkInAt
  attendance_checkOutAt: string | null  // data-from: attendance-checkOutAt
  attendance_status: AttendanceStatus   // data-from: attendance-status
  attendance_lateHours: number          // data-from: attendance-lateHours
  attendance_earlyLeaveHours: number    // data-from: attendance-earlyLeaveHours
}

export interface AttendanceStats {
  stat_totalPresent: number             // aggregated
  stat_totalLate: number                // aggregated
  stat_totalAbsent: number              // aggregated
  stat_totalEarlyLeave: number          // aggregated
}

// ===== Input / Output =====

export interface GetMyAttendanceDashboardOutput {
  identity: EmployeeIdentity
  shift: ShiftInfo
  todayStatus: TodayAttendanceStatus
}

export interface GetMyAttendanceHistoryInput {
  month?: string       // Format: YYYY-MM
  startDate?: string   // Format: YYYY-MM-DD
  endDate?: string     // Format: YYYY-MM-DD
}

export interface GetMyAttendanceHistoryOutput {
  records: AttendanceRecordItem[]
  stats: AttendanceStats
}

export interface CheckInOutput {
  success: boolean
  attendance_id: string
  status: AttendanceStatus
}

export interface CheckOutOutput {
  success: boolean
  attendance_id: string
  status: AttendanceStatus
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/frontend/action_utils'

// ===== Utility Functions =====

/** Helper: Get the current employee ID from auth context or throw */
const getEmployeeId = () => {
  const ctx = getAuthContext()
  if (!ctx.employeeId) {
    throw new Error('Your user account is not linked to an employee profile.')
  }
  return ctx.employeeId
}

/** Helper: Get today's local date at 00:00:00 */
const getTodayMidnight = (): Date => {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

/** Helper: Format Date to YYYY-MM-DD safely */
const formatDateToString = (d: Date): string => {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Helper: Parse YYYY-MM-DD safely into local midnight Date */
const parseDateString = (ds: string): Date => {
  const [y, m, d] = ds.split('-').map(Number)
  return new Date(y, m - 1, d || 1)
}

// ===== Actions =====

export const getMyAttendanceDashboard = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<GetMyAttendanceDashboardOutput> => {
    const employeeId = getEmployeeId()

    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    })

    if (!employee || employee.status !== 'ACTIVE') {
      throw new Error('Employee profile is inactive or not found.')
    }

    const shift = employee.shift || await prisma.shift.findFirst({ where: { isDefault: true } })
    if (!shift) {
      throw new Error('No working shift assigned to your profile.')
    }

    const todayMidnight = getTodayMidnight()
    const todayRecord = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: todayMidnight
        }
      }
    })

    return {
      identity: {
        employee_id: employee.id,
        employee_fullName: employee.fullName,
        employee_code: employee.employeeCode,
        employee_qrCode: employee.qrCode
      },
      shift: {
        shift_id: shift.id,
        shift_name: shift.name,
        shift_code: shift.code,
        shift_startTime: shift.startTime,
        shift_endTime: shift.endTime,
        shift_workingHours: shift.workingHours.toNumber(),
        shift_lateGraceMinutes: shift.lateGraceMinutes,
        shift_earlyLeaveMinutes: shift.earlyLeaveMinutes
      },
      todayStatus: {
        attendance_id: todayRecord?.id ?? null,
        attendance_status: (todayRecord?.status as AttendanceStatus) ?? null,
        attendance_checkInAt: todayRecord?.checkInAt?.toISOString() ?? null,
        attendance_checkOutAt: todayRecord?.checkOutAt?.toISOString() ?? null
      }
    }
  })
)

export const getMyAttendanceHistory = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: GetMyAttendanceHistoryInput): Promise<GetMyAttendanceHistoryOutput> => {
    const employeeId = getEmployeeId()

    let dateFilter: any = {}
    if (input.month) {
      const date = parseDateString(`${input.month}-01`)
      const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1)
      dateFilter = { gte: date, lt: nextMonth }
    } else if (input.startDate && input.endDate) {
      const start = parseDateString(input.startDate)
      const end = parseDateString(input.endDate)
      const nextDay = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1)
      dateFilter = { gte: start, lt: nextDay }
    } else {
      const now = new Date()
      const start = new Date(now.getFullYear(), now.getMonth(), 1)
      const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      dateFilter = { gte: start, lt: nextMonth }
    }

    const records = await prisma.attendance.findMany({
      where: {
        employeeId,
        attendanceDate: dateFilter
      },
      orderBy: {
        attendanceDate: 'asc'
      }
    })

    const formattedRecords: AttendanceRecordItem[] = records.map(r => ({
      attendance_id: r.id,
      attendance_date: formatDateToString(r.attendanceDate),
      attendance_checkInAt: r.checkInAt?.toISOString() ?? null,
      attendance_checkOutAt: r.checkOutAt?.toISOString() ?? null,
      attendance_status: r.status as AttendanceStatus,
      attendance_lateHours: r.lateHours.toNumber(),
      attendance_earlyLeaveHours: r.earlyLeaveHours.toNumber()
    }))

    const stats: AttendanceStats = {
      stat_totalPresent: records.filter(r => r.status === 'PRESENT').length,
      stat_totalLate: records.filter(r => r.status === 'LATE').length,
      stat_totalAbsent: records.filter(r => r.status === 'ABSENT').length,
      stat_totalEarlyLeave: records.filter(r => r.status === 'EARLY_LEAVE').length
    }

    return {
      records: formattedRecords,
      stats
    }
  })
)

export const checkIn = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<CheckInOutput> => {
    const employeeId = getEmployeeId()
    const now = new Date()
    const todayMidnight = getTodayMidnight()

    const employee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    })

    if (!employee || employee.status !== 'ACTIVE') {
      throw new Error('Employee profile is inactive or not found.')
    }

    const existing = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: todayMidnight
        }
      }
    })

    if (existing) {
      throw new Error('You have already checked in today.')
    }

    const shift = employee.shift || await prisma.shift.findFirst({ where: { isDefault: true } })
    if (!shift) {
      throw new Error('No working shift assigned.')
    }

    const [h, m] = shift.startTime.split(':').map(Number)
    const shiftStart = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate(), h, m)
    const lateThreshold = new Date(shiftStart.getTime() + shift.lateGraceMinutes * 60000)

    let status: AttendanceStatus = 'PRESENT'
    let lateHours = 0

    if (now > lateThreshold) {
      status = 'LATE'
      const hoursDiff = (now.getTime() - shiftStart.getTime()) / (1000 * 60 * 60)
      lateHours = Math.max(0, Math.round(hoursDiff * 100) / 100)
    }

    const shiftSnapshot: ShiftSnapshot = {
      shiftName: shift.name,
      startTime: shift.startTime,
      endTime: shift.endTime,
      workingHours: shift.workingHours.toNumber(),
      lateGraceMinutes: shift.lateGraceMinutes,
      earlyLeaveMinutes: shift.earlyLeaveMinutes
    }

    const result = await prisma.$transaction(async (tx) => {
      const record = await tx.attendance.create({
        data: {
          employee: { connect: { id: employee.id } },
          attendanceDate: todayMidnight,
          checkInAt: now,
          status: status,
          method: 'SELF_SERVICE',
          lateHours,
          earlyLeaveHours: 0,
          shiftSnapshot: shiftSnapshot as any
        }
      })

      if (status === 'LATE') {
        await tx.notification.create({
          data: {
            type: 'ATTENDANCE_EXCEPTION',
            target: 'BACKEND',
            title: 'Late Attendance Recorded',
            message: `Employee ${employee.fullName} (${employee.employeeCode}) clocked in late by ${lateHours} hours.`,
            relatedType: 'attendance',
            relatedId: record.id
          }
        })
      }

      return record
    })

    return {
      success: true,
      attendance_id: result.id,
      status: result.status as AttendanceStatus
    }
  })
)

export const checkOut = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<CheckOutOutput> => {
    const employeeId = getEmployeeId()
    const now = new Date()
    const todayMidnight = getTodayMidnight()

    const record = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employeeId,
          attendanceDate: todayMidnight
        }
      },
      include: { employee: true }
    })

    if (!record) {
      throw new Error('No check-in record found for today.')
    }

    if (record.checkOutAt) {
      throw new Error('You have already checked out today.')
    }

    const snapshot = record.shiftSnapshot as unknown as ShiftSnapshot | null
    if (!snapshot) {
      throw new Error('Shift rules missing from today\'s attendance record.')
    }

    const [h, m] = snapshot.endTime.split(':').map(Number)
    const shiftEnd = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate(), h, m)
    const earlyThreshold = new Date(shiftEnd.getTime() - snapshot.earlyLeaveMinutes * 60000)

    let currentStatus = record.status as AttendanceStatus
    let earlyLeaveHours = 0

    // Domain constraint: "迟到且早退时，日状态以 EARLY_LEAVE 标识"
    if (now < earlyThreshold) {
      currentStatus = 'EARLY_LEAVE'
      const hoursDiff = (shiftEnd.getTime() - now.getTime()) / (1000 * 60 * 60)
      earlyLeaveHours = Math.max(0, Math.round(hoursDiff * 100) / 100)
    }

    const updated = await prisma.$transaction(async (tx) => {
      const updatedRecord = await tx.attendance.update({
        where: { id: record.id },
        data: {
          checkOutAt: now,
          status: currentStatus,
          earlyLeaveHours
        }
      })

      if (currentStatus === 'EARLY_LEAVE') {
        await tx.notification.create({
          data: {
            type: 'ATTENDANCE_EXCEPTION',
            target: 'BACKEND',
            title: 'Early Leave Recorded',
            message: `Employee ${record.employee.fullName} (${record.employee.employeeCode}) checked out early by ${earlyLeaveHours} hours.`,
            relatedType: 'attendance',
            relatedId: record.id
          }
        })
      }

      return updatedRecord
    })

    return {
      success: true,
      attendance_id: updated.id,
      status: updated.status as AttendanceStatus
    }
  })
)
