'use server'

// ===== Enums =====
/** 状态：出勤(PRESENT) | 迟到(LATE) | 缺勤(ABSENT) | 早退(EARLY_LEAVE) */
export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE'

/** 工资单支付状态：未支付(UNPAID) | 已支付(PAID) */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

// ===== Data Structures =====
export interface AttendanceShiftSnapshot {
  shiftName?: string
  startTime?: string
  endTime?: string
  workingHours?: number
  lateGraceMinutes?: number
  earlyLeaveMinutes?: number
}

export interface AttendanceItem {
  attendance_id: string          // data-from: attendance-id
  employee_id: string            // data-from: employee-id
  employee_code: string          // data-from: employee-employeeCode
  employee_name: string          // data-from: employee-fullName
  employee_avatar: string | null // data-from: employee-profileImageUrl
  department: string             // data-from: employee-department
  attendance_date: string        // data-from: attendance-attendanceDate
  shift_name: string             // data-from: attendance-shiftSnapshot->shiftName
  check_in_at: string | null     // data-from: attendance-checkInAt
  check_out_at: string | null    // data-from: attendance-checkOutAt
  status: AttendanceStatus       // data-from: attendance-status
  late_hours: number             // data-from: attendance-lateHours
  early_leave_hours: number      // data-from: attendance-earlyLeaveHours
  notes: string | null           // data-from: attendance-notes
  is_modified: boolean           // aggregated (if updatedById is present)
}

export interface AttendanceSummary {
  total_records: number          // aggregated
  total_present: number          // aggregated
  total_absent: number           // aggregated
  total_late_hours: number       // aggregated
  total_early_leave_hours: number// aggregated
}

export interface OptionItem {
  value: string
  label: string
}

// ===== Input / Output =====
export interface GetAttendanceListInput {
  employee_id?: string
  department?: string
  shift_id?: string
  status?: AttendanceStatus[]
  start_date?: string            // format: YYYY-MM-DD
  end_date?: string              // format: YYYY-MM-DD
  page: number
  page_size: number
}

export interface GetAttendanceListOutput {
  list: AttendanceItem[]
  summary: AttendanceSummary
  total: number
}

export interface CorrectAttendanceInput {
  attendance_id: string
  check_in_at?: string           // ISO string
  check_out_at?: string          // ISO string
  status: AttendanceStatus
  notes?: string
  reason_for_correction: string
}

export interface CorrectAttendanceOutput {
  success: boolean
}

export interface GetFilterOptionsOutput {
  departments: OptionItem[]
  shifts: OptionItem[]
  employees: OptionItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取考勤记录列表及汇总数据
 */
export const getAttendanceList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetAttendanceListInput): Promise<GetAttendanceListOutput> => {
    const {
      employee_id,
      department,
      shift_id,
      status,
      start_date,
      end_date,
      page = 1,
      page_size = 20
    } = input

    // 构造查询条件
    const where: any = {}

    if (employee_id) {
      where.employeeId = employee_id
    }

    if (department || shift_id) {
      where.employee = {
        ...(department ? { department } : {}),
        ...(shift_id ? { shiftId: shift_id } : {})
      }
    }

    if (status && status.length > 0) {
      where.status = { in: status }
    }

    if (start_date || end_date) {
      where.attendanceDate = {}
      if (start_date) {
        where.attendanceDate.gte = new Date(`${start_date}T00:00:00.000Z`)
      }
      if (end_date) {
        where.attendanceDate.lte = new Date(`${end_date}T23:59:59.999Z`)
      }
    }

    const skip = (page - 1) * page_size
    const take = page_size

    // 并行查询数据和统计信息
    const [
      records,
      totalCount,
      presentCount,
      absentCount,
      hoursAgg
    ] = await Promise.all([
      prisma.attendance.findMany({
        where,
        skip,
        take,
        orderBy: { attendanceDate: 'desc' },
        include: {
          employee: {
            select: {
              id: true,
              employeeCode: true,
              fullName: true,
              profileImageUrl: true,
              department: true
            }
          }
        }
      }),
      prisma.attendance.count({ where }),
      prisma.attendance.count({ where: { ...where, status: 'PRESENT' } }),
      prisma.attendance.count({ where: { ...where, status: 'ABSENT' } }),
      prisma.attendance.aggregate({
        _sum: {
          lateHours: true,
          earlyLeaveHours: true
        },
        where
      })
    ])

    const list: AttendanceItem[] = records.map(record => {
      const shiftSnapshot = record.shiftSnapshot as AttendanceShiftSnapshot | null
      return {
        attendance_id: record.id,
        employee_id: record.employee.id,
        employee_code: record.employee.employeeCode,
        employee_name: record.employee.fullName,
        employee_avatar: record.employee.profileImageUrl,
        department: record.employee.department,
        attendance_date: record.attendanceDate.toISOString(),
        shift_name: shiftSnapshot?.shiftName || 'Unknown Shift',
        check_in_at: record.checkInAt ? record.checkInAt.toISOString() : null,
        check_out_at: record.checkOutAt ? record.checkOutAt.toISOString() : null,
        status: record.status as AttendanceStatus,
        late_hours: record.lateHours.toNumber(),
        early_leave_hours: record.earlyLeaveHours.toNumber(),
        notes: record.notes,
        is_modified: record.updatedById !== null
      }
    })

    const summary: AttendanceSummary = {
      total_records: totalCount,
      total_present: presentCount,
      total_absent: absentCount,
      total_late_hours: hoursAgg._sum.lateHours?.toNumber() || 0,
      total_early_leave_hours: hoursAgg._sum.earlyLeaveHours?.toNumber() || 0
    }

    return {
      list,
      summary,
      total: totalCount
    }
  })
)

/**
 * HR/管理员修改并更正考勤记录
 */
export const correctAttendance = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: CorrectAttendanceInput): Promise<CorrectAttendanceOutput> => {
    const { userId } = getAuthContext()
    const { attendance_id, check_in_at, check_out_at, status, notes, reason_for_correction } = input

    if (!reason_for_correction) {
      throw new Error('A reason for correction is strictly required for audit purposes.')
    }

    // 查询原记录
    const originalRecord = await prisma.attendance.findUnique({
      where: { id: attendance_id },
      include: { employee: true }
    })

    if (!originalRecord) {
      throw new Error('Attendance record not found.')
    }

    // 校验工资单锁定状态：如果该月份的工资单已支付，不得修改
    const attendanceDate = originalRecord.attendanceDate
    const periodYear = attendanceDate.getUTCFullYear()
    const periodMonth = attendanceDate.getUTCMonth() + 1

    const existingPayroll = await prisma.payroll.findUnique({
      where: {
        employeeId_periodYear_periodMonth: {
          employeeId: originalRecord.employeeId,
          periodYear,
          periodMonth
        }
      }
    })

    if (existingPayroll && existingPayroll.paymentStatus === 'PAID') {
      throw new Error('Cannot modify attendance because the payroll for this period has already been paid. Please use financial adjustment mechanisms instead.')
    }

    const checkInDate = check_in_at ? new Date(check_in_at) : null
    const checkOutDate = check_out_at ? new Date(check_out_at) : null

    // 开启事务：更新记录 + 写审计日志
    await prisma.$transaction(async (tx) => {
      const updatedRecord = await tx.attendance.update({
        where: { id: attendance_id },
        data: {
          checkInAt: checkInDate,
          checkOutAt: checkOutDate,
          status,
          notes: notes !== undefined ? notes : originalRecord.notes,
          updatedById: userId
        }
      })

      // 写入审计日志
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'attendance',
          entityId: attendance_id,
          oldValue: {
            checkInAt: originalRecord.checkInAt?.toISOString() || null,
            checkOutAt: originalRecord.checkOutAt?.toISOString() || null,
            status: originalRecord.status,
            notes: originalRecord.notes
          },
          newValue: {
            checkInAt: updatedRecord.checkInAt?.toISOString() || null,
            checkOutAt: updatedRecord.checkOutAt?.toISOString() || null,
            status: updatedRecord.status,
            notes: updatedRecord.notes,
            reasonForCorrection: reason_for_correction
          }
        }
      })
    })

    return { success: true }
  })
)

/**
 * 获取过滤条件选项（员工、部门、班次）
 */
export const getFilterOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetFilterOptionsOutput> => {
    const [employees, shifts] = await Promise.all([
      prisma.employee.findMany({
        select: {
          id: true,
          fullName: true,
          employeeCode: true,
          department: true
        },
        where: { status: { in: ['ACTIVE', 'ON_LEAVE'] } },
        orderBy: { fullName: 'asc' }
      }),
      prisma.shift.findMany({
        select: {
          id: true,
          name: true
        },
        orderBy: { name: 'asc' }
      })
    ])

    // 去重提取所有部门
    const deptSet = new Set<string>()
    employees.forEach(emp => {
      if (emp.department) {
        deptSet.add(emp.department)
      }
    })

    return {
      departments: Array.from(deptSet).map(d => ({ value: d, label: d })),
      shifts: shifts.map(s => ({ value: s.id, label: s.name })),
      employees: employees.map(e => ({ value: e.id, label: `${e.fullName} (${e.employeeCode})` }))
    }
  })
)
