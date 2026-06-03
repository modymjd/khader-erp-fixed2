'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 考勤状态：正常(PRESENT) | 迟到(LATE) | 缺勤(ABSENT) | 早退(EARLY_LEAVE) */
export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE'

/** 考勤方式：手工(MANUAL) | 二维码(QR) | 自助(SELF_SERVICE) */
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

export interface AttendanceItem {
  attendance_id: string         // data-from: attendance-id
  employee_id: string           // data-from: attendance-employeeId
  employee_code: string         // data-from: employee-employeeCode
  employee_name: string         // data-from: employee-fullName
  shift_name: string            // data-from: attendance-shiftSnapshot.shiftName
  shift_time_range: string      // aggregated: startTime - endTime
  check_in_at: string | null    // data-from: attendance-checkInAt
  check_out_at: string | null   // data-from: attendance-checkOutAt
  status: AttendanceStatus      // data-from: attendance-status
  method: AttendanceMethod      // data-from: attendance-method
  penalty_hours: number         // aggregated: lateHours + earlyLeaveHours
  notes: string | null          // data-from: attendance-notes
}

export interface AttendanceExceptionItem {
  employee_id: string           // data-from: employee-id
  employee_code: string         // data-from: employee-employeeCode
  employee_name: string         // data-from: employee-fullName
  shift_name: string            // data-from: shift-name
  reason: string                // aggregated: Exception reason (e.g., "Missing Check-in")
}

export interface ShiftOption {
  shift_id: string              // data-from: shift-id
  shift_name: string            // data-from: shift-name
}

export interface DashboardStats {
  present_count: number         // aggregated
  late_count: number            // aggregated
  absent_count: number          // aggregated
  early_leave_count: number     // aggregated
}

// ===== Input / Output =====

export interface GetDashboardStatsOutput {
  stats: DashboardStats
}

export interface GetShiftOptionsOutput {
  shifts: ShiftOption[]
}

export interface GetTodayAttendanceListInput {
  keyword?: string
  status?: AttendanceStatus
  shift_id?: string
  page?: number
  page_size?: number
}

export interface GetTodayAttendanceListOutput {
  list: AttendanceItem[]
  total: number
}

export interface GetExceptionsListOutput {
  exceptions: AttendanceExceptionItem[]
}

export interface SearchEmployeesInput {
  query: string
}

export interface SearchEmployeesOutput {
  employees: {
    id: string
    fullName: string
    employeeCode: string
    department: string
    position: string
    avatar: string | null
  }[]
}

export interface ProcessCheckInInput {
  identifier: string            // Employee Code or QR Code
  method: AttendanceMethod      // 'MANUAL' or 'QR'
}

export interface ProcessCheckOutInput {
  identifier: string            // Employee Code or QR Code
  method: AttendanceMethod      // 'MANUAL' or 'QR'
}

export interface AddAttendanceNoteInput {
  attendance_id: string
  notes: string
}

export interface EscalateExceptionInput {
  employee_id: string
}

// ===== Helper Functions (Internal) =====

/** 
 * Gets the start of today in UTC for the attendanceDate boundary 
 */
function getStartOfTodayUTC(): Date {
  const d = new Date()
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
}

/** 
 * Combines a base pure date (UTC midnight) with a time string (HH:mm) 
 */
function combineTimeUTC(baseDate: Date, timeString: string): Date {
  const [h, m] = timeString.split(':').map(Number)
  const d = new Date(baseDate.getTime())
  d.setUTCHours(h, m, 0, 0)
  return d
}

// ===== Actions =====

/**
 * Get KPI stats for today's attendance
 */
export const getDashboardStats = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetDashboardStatsOutput> => {
    const today = getStartOfTodayUTC()

    const records = await prisma.attendance.findMany({
      where: { attendanceDate: today },
      select: { status: true }
    })

    const stats: DashboardStats = {
      present_count: 0,
      late_count: 0,
      absent_count: 0,
      early_leave_count: 0
    }

    records.forEach(r => {
      if (r.status === 'PRESENT') stats.present_count++
      if (r.status === 'LATE') stats.late_count++
      if (r.status === 'ABSENT') stats.absent_count++
      if (r.status === 'EARLY_LEAVE') stats.early_leave_count++
    })

    return { stats }
  })
)

/**
 * Get shift options for dropdown filter
 */
export const getShiftOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetShiftOptionsOutput> => {
    const shifts = await prisma.shift.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true }
    })
    return {
      shifts: shifts.map(s => ({
        shift_id: s.id,
        shift_name: s.name
      }))
    }
  })
)

/**
 * Get today's attendance list with filters and pagination
 */
export const getTodayAttendanceList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetTodayAttendanceListInput): Promise<GetTodayAttendanceListOutput> => {
    const today = getStartOfTodayUTC()
    const { keyword, status, shift_id, page = 1, page_size = 20 } = input
    const skip = (page - 1) * page_size

    const whereClause: any = {
      attendanceDate: today,
    }

    if (status) {
      whereClause.status = status
    }

    if (keyword || shift_id) {
      whereClause.employee = {
        ...(keyword ? {
          OR: [
            { fullName: { contains: keyword } },
            { employeeCode: { contains: keyword } }
          ]
        } : {}),
        ...(shift_id ? { shiftId: shift_id } : {})
      }
    }

    const [total, records] = await Promise.all([
      prisma.attendance.count({ where: whereClause }),
      prisma.attendance.findMany({
        where: whereClause,
        include: {
          employee: { select: { employeeCode: true, fullName: true } }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: page_size
      })
    ])

    const list: AttendanceItem[] = records.map(record => {
      const shiftSnapshot = record.shiftSnapshot as unknown as ShiftSnapshot | null
      const shiftName = shiftSnapshot?.shiftName || 'Unknown Shift'
      const timeRange = shiftSnapshot ? `${shiftSnapshot.startTime} - ${shiftSnapshot.endTime}` : '-'
      
      return {
        attendance_id: record.id,
        employee_id: record.employeeId,
        employee_code: record.employee.employeeCode,
        employee_name: record.employee.fullName,
        shift_name: shiftName,
        shift_time_range: timeRange,
        check_in_at: record.checkInAt ? record.checkInAt.toISOString() : null,
        check_out_at: record.checkOutAt ? record.checkOutAt.toISOString() : null,
        status: record.status as AttendanceStatus,
        method: record.method as AttendanceMethod,
        penalty_hours: record.lateHours.toNumber() + record.earlyLeaveHours.toNumber(),
        notes: record.notes
      }
    })

    return { list, total }
  })
)

/**
 * Get pending exceptions (employees missing check-in today after shift start)
 */
export const getExceptionsList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetExceptionsListOutput> => {
    const today = getStartOfTodayUTC()
    const now = new Date()

    // Get all active employees with their shifts
    const activeEmployees = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      include: { shift: true }
    })

    // Get today's attendance records
    const todayRecords = await prisma.attendance.findMany({
      where: { attendanceDate: today },
      select: { employeeId: true }
    })

    const attendedEmployeeIds = new Set(todayRecords.map(r => r.employeeId))
    const defaultShift = await prisma.shift.findFirst({ where: { isDefault: true } })

    const exceptions: AttendanceExceptionItem[] = []

    for (const emp of activeEmployees) {
      if (!attendedEmployeeIds.has(emp.id)) {
        const empShift = emp.shift || defaultShift
        if (empShift) {
          const shiftStart = combineTimeUTC(today, empShift.startTime)
          const graceMs = empShift.lateGraceMinutes * 60000
          
          // If current time is past the shift start + grace period, it's a missing check-in exception
          if (now.getTime() > shiftStart.getTime() + graceMs) {
            exceptions.push({
              employee_id: emp.id,
              employee_code: emp.employeeCode,
              employee_name: emp.fullName,
              shift_name: empShift.name,
              reason: 'Missing Check-in'
            })
          }
        }
      }
    }

    return { exceptions }
  })
)

/**
 * البحث عن الموظفين بالاسم أو الكود لتسهيل الاختيار اليدوي
 */
export const searchEmployees = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: SearchEmployeesInput): Promise<SearchEmployeesOutput> => {
    const { query } = input

    if (!query || query.length < 2) {
      return { employees: [] }
    }

    const employees = await prisma.employee.findMany({
      where: {
        OR: [
          { fullName: { contains: query } },
          { employeeCode: { contains: query } }
        ],
        status: 'ACTIVE'
      },
      select: {
        id: true,
        fullName: true,
        employeeCode: true,
        department: true,
        position: true,
        profileImageUrl: true
      },
      take: 10
    })

    return {
      employees: employees.map(e => ({
        id: e.id,
        fullName: e.fullName,
        employeeCode: e.employeeCode,
        department: e.department,
        position: e.position,
        avatar: e.profileImageUrl
      }))
    }
  })
)

/**
 * Process a Check-In (Manual or QR)
 */
export const processCheckIn = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: ProcessCheckInInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    const { identifier, method } = input
    const today = getStartOfTodayUTC()
    const checkInTime = new Date()

    // Find Employee
    const employee = await prisma.employee.findFirst({
      where: {
        OR: [
          { employeeCode: identifier },
          { qrCode: identifier }
        ]
      },
      include: { shift: true }
    })

    if (!employee) {
      throw new Error('Employee not found with provided identifier')
    }
    if (employee.status !== 'ACTIVE') {
      throw new Error('Employee is not in ACTIVE status')
    }

    // Ensure no existing record for today
    const existingRecord = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    })

    if (existingRecord && existingRecord.checkInAt) {
      throw new Error('Employee has already checked in today')
    }

    // Resolve Shift
    let assignedShift = employee.shift
    if (!assignedShift) {
      const defaultShift = await prisma.shift.findFirst({ where: { isDefault: true } })
      if (!defaultShift) throw new Error('No assigned shift and no default shift found')
      assignedShift = defaultShift
    }

    // Calculate Status & Penalties
    const shiftStart = combineTimeUTC(today, assignedShift.startTime)
    const graceMs = assignedShift.lateGraceMinutes * 60000
    
    let status: AttendanceStatus = 'PRESENT'
    let lateHours = 0

    if (checkInTime.getTime() > shiftStart.getTime() + graceMs) {
      status = 'LATE'
      // Convert ms to hours, rounded to 2 decimals
      lateHours = Math.round((checkInTime.getTime() - shiftStart.getTime()) / 3600000 * 100) / 100
    }

    // Prepare Snapshot
    const shiftSnapshot: ShiftSnapshot = {
      shiftName: assignedShift.name,
      startTime: assignedShift.startTime,
      endTime: assignedShift.endTime,
      workingHours: assignedShift.workingHours.toNumber(),
      lateGraceMinutes: assignedShift.lateGraceMinutes,
      earlyLeaveMinutes: assignedShift.earlyLeaveMinutes
    }

    await prisma.$transaction(async (tx) => {
      // Create Attendance
      const attendance = await tx.attendance.create({
        data: {
          employeeId: employee.id,
          attendanceDate: today,
          checkInAt: checkInTime,
          status: status,
          method: method,
          lateHours: lateHours,
          shiftSnapshot: shiftSnapshot as any,
          createdById: userId
        }
      })

      // Generate notification if late
      if (status === 'LATE') {
        await tx.notification.create({
          data: {
            type: 'ATTENDANCE_EXCEPTION',
            target: 'BACKEND',
            title: 'Late Check-in Alert',
            message: `Employee ${employee.fullName} (${employee.employeeCode}) checked in late by ${lateHours} hours.`,
            relatedType: 'attendance',
            relatedId: attendance.id
          }
        })
      }
    })

    return { success: true }
  })
)

/**
 * Process a Check-Out (Manual or QR)
 */
export const processCheckOut = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: ProcessCheckOutInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    const { identifier } = input
    const today = getStartOfTodayUTC()
    const checkOutTime = new Date()

    // Find Employee
    const employee = await prisma.employee.findFirst({
      where: {
        OR: [
          { employeeCode: identifier },
          { qrCode: identifier }
        ]
      }
    })

    if (!employee) {
      throw new Error('Employee not found with provided identifier')
    }

    // Get Today's Record
    const record = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    })

    if (!record || !record.checkInAt) {
      throw new Error('Employee must check in before checking out')
    }
    if (record.checkOutAt) {
      throw new Error('Employee has already checked out today')
    }

    const shiftSnapshot = record.shiftSnapshot as unknown as ShiftSnapshot
    if (!shiftSnapshot) {
      throw new Error('Corrupted record: Missing shift snapshot')
    }

    // Calculate Early Leave
    const shiftEnd = combineTimeUTC(today, shiftSnapshot.endTime)
    const earlyLeaveMs = shiftSnapshot.earlyLeaveMinutes * 60000

    let newStatus = record.status as AttendanceStatus
    let earlyLeaveHours = 0

    if (checkOutTime.getTime() < shiftEnd.getTime() - earlyLeaveMs) {
      newStatus = 'EARLY_LEAVE' // Domain rule: Overrides LATE state but preserves lateHours
      earlyLeaveHours = Math.round((shiftEnd.getTime() - checkOutTime.getTime()) / 3600000 * 100) / 100
    }

    await prisma.$transaction(async (tx) => {
      // Update Attendance
      await tx.attendance.update({
        where: { id: record.id },
        data: {
          checkOutAt: checkOutTime,
          status: newStatus,
          earlyLeaveHours: earlyLeaveHours,
          updatedById: userId
        }
      })

      // Generate notification if early leave
      if (newStatus === 'EARLY_LEAVE' && earlyLeaveHours > 0) {
        await tx.notification.create({
          data: {
            type: 'ATTENDANCE_EXCEPTION',
            target: 'BACKEND',
            title: 'Early Leave Alert',
            message: `Employee ${employee.fullName} (${employee.employeeCode}) left early by ${earlyLeaveHours} hours.`,
            relatedType: 'attendance',
            relatedId: record.id
          }
        })
      }
    })

    return { success: true }
  })
)

/**
 * Add note to an attendance record
 */
export const addAttendanceNote = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: AddAttendanceNoteInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    
    await prisma.attendance.update({
      where: { id: input.attendance_id },
      data: {
        notes: input.notes,
        updatedById: userId
      }
    })

    return { success: true }
  })
)

/**
 * Escalate a missing check-in exception to HR (Marks as ABSENT)
 */
export const escalateException = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: EscalateExceptionInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    const today = getStartOfTodayUTC()

    const employee = await prisma.employee.findUnique({
      where: { id: input.employee_id },
      include: { shift: true }
    })

    if (!employee) throw new Error('Employee not found')

    const existingRecord = await prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    })

    if (existingRecord) throw new Error('Attendance record already exists for today')

    let assignedShift = employee.shift
    if (!assignedShift) {
      assignedShift = await prisma.shift.findFirst({ where: { isDefault: true } })
    }

    const shiftSnapshot: ShiftSnapshot | null = assignedShift ? {
      shiftName: assignedShift.name,
      startTime: assignedShift.startTime,
      endTime: assignedShift.endTime,
      workingHours: assignedShift.workingHours.toNumber(),
      lateGraceMinutes: assignedShift.lateGraceMinutes,
      earlyLeaveMinutes: assignedShift.earlyLeaveMinutes
    } : null

    await prisma.$transaction(async (tx) => {
      const attendance = await tx.attendance.create({
        data: {
          employeeId: employee.id,
          attendanceDate: today,
          status: 'ABSENT',
          method: 'MANUAL',
          shiftSnapshot: shiftSnapshot as any,
          notes: 'Escalated by HR - Missing Check-in',
          createdById: userId
        }
      })

      await tx.notification.create({
        data: {
          type: 'ATTENDANCE_EXCEPTION',
          target: 'BACKEND',
          title: 'Absence Escalation',
          message: `Employee ${employee.fullName} has been marked ABSENT due to missing check-in.`,
          relatedType: 'attendance',
          relatedId: attendance.id
        }
      })
    })

    return { success: true }
  })
)

/**
 * Escalate ALL pending exceptions to HR
 */
export const escalateAllExceptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<{ success: boolean; escalated_count: number }> => {
    // Re-run the exceptions logic internally to ensure we don't trust stale client state
    const exceptionsResult = await getExceptionsList()
    const pendingIds = exceptionsResult.exceptions.map(e => e.employee_id)
    
    let successCount = 0
    
    // We escalate them one by one to leverage the transaction and rules in escalateException
    // Since this is a dashboard operation, a sequential loop over a reasonable number of exceptions is fine
    for (const empId of pendingIds) {
      try {
        await escalateException({ employee_id: empId })
        successCount++
      } catch (err) {
        // Skip if they somehow checked in between fetches
        console.warn(`Failed to escalate exception for employee ${empId}`, err)
      }
    }

    return { success: true, escalated_count: successCount }
  })
)