'use server'

// ===== Enums =====

/** Status: Active(ACTIVE) | Inactive(INACTIVE) | Terminated(TERMINATED) | On Leave(ON_LEAVE) */
export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'TERMINATED' | 'ON_LEAVE'

/** Attendance Status: Present(PRESENT) | Late(LATE) | Absent(ABSENT) | Early Leave(EARLY_LEAVE) */
export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE'

/** Attendance Method: Manual(MANUAL) | QR(QR) | Self Service(SELF_SERVICE) */
export type AttendanceMethod = 'MANUAL' | 'QR' | 'SELF_SERVICE'

/** Payroll Payment Status: Unpaid(UNPAID) | Paid(PAID) */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

// ===== Data Structures =====

export interface EmployeeProfile {
  employee_id: string; // data-from: employee-id
  employee_code: string; // data-from: employee-employeeCode
  employee_fullName: string; // data-from: employee-fullName
  employee_position: string; // data-from: employee-position
  employee_department: string; // data-from: employee-department
  employee_status: EmployeeStatus; // data-from: employee-status
  employee_hireDate: string; // data-from: employee-hireDate
  employee_baseSalary: number; // data-from: employee-baseSalary
  employee_allowances: number; // data-from: employee-allowances
  employee_totalTargetCompensation: number; // aggregated
  employee_nationalId: string; // data-from: employee-nationalId
  employee_profileImageUrl: string | null; // data-from: employee-profileImageUrl
  employee_phoneNumber: string | null; // data-from: employee-phoneNumber
  employee_address: string | null; // data-from: employee-address
  employee_emergencyContactName: string | null; // data-from: employee-emergencyContactName
  employee_emergencyContactPhone: string | null; // data-from: employee-emergencyContactPhone
  employee_qrCode: string; // data-from: employee-qrCode
  
  shift_name: string | null; // data-from: shift-name
  shift_code: string | null; // data-from: shift-code
  shift_startTime: string | null; // data-from: shift-startTime
  shift_endTime: string | null; // data-from: shift-endTime
  shift_workingHours: number | null; // data-from: shift-workingHours
  shift_lateGraceMinutes: number | null; // data-from: shift-lateGraceMinutes
  shift_earlyLeaveMinutes: number | null; // data-from: shift-earlyLeaveMinutes
}

export interface EmployeeMonthlyKpiOutput {
  kpi_presentDays: number; // aggregated
  kpi_absentDays: number; // aggregated
  kpi_lateHours: number; // aggregated
  kpi_earlyLeaveHours: number; // aggregated
  kpi_prevPresentDays: number; // aggregated
  kpi_prevAbsentDays: number; // aggregated
  kpi_prevLateHours: number; // aggregated
  kpi_prevEarlyLeaveHours: number; // aggregated
}

export interface AttendanceRecordItem {
  attendance_id: string; // data-from: attendance-id
  attendance_date: string; // data-from: attendance-attendanceDate
  attendance_checkInAt: string | null; // data-from: attendance-checkInAt
  attendance_checkOutAt: string | null; // data-from: attendance-checkOutAt
  attendance_status: AttendanceStatus; // data-from: attendance-status
  attendance_method: AttendanceMethod; // data-from: attendance-method
  attendance_lateHours: number; // data-from: attendance-lateHours
  attendance_earlyLeaveHours: number; // data-from: attendance-earlyLeaveHours
}

export interface PayrollHistoryItem {
  payroll_id: string; // data-from: payroll-id
  payroll_periodYear: number; // data-from: payroll-periodYear
  payroll_periodMonth: number; // data-from: payroll-periodMonth
  payroll_baseSalary: number; // data-from: payroll-baseSalary
  payroll_allowances: number; // data-from: payroll-allowances
  payroll_totalEarnings: number; // aggregated
  payroll_absenceDeductions: number; // data-from: payroll-absenceDeductions
  payroll_lateDeductions: number; // data-from: payroll-lateDeductions
  payroll_totalDeductions: number; // data-from: payroll-totalDeductions
  payroll_finalSalary: number; // data-from: payroll-finalSalary
  payroll_paymentStatus: PayrollPaymentStatus; // data-from: payroll-paymentStatus
  payroll_paymentDate: string | null; // data-from: payroll-paymentDate
}

// ===== Input / Output =====

export interface GetEmployeeDetailInput {
  employeeId: string
}

export interface GetEmployeeMonthlyKpiInput {
  employeeId: string
}

export interface GetEmployeeRecentAttendanceInput {
  employeeId: string
  page?: number
  pageSize?: number
}

export interface GetEmployeeRecentAttendanceOutput {
  list: AttendanceRecordItem[]
  total: number
}

export interface GetEmployeePayrollHistoryInput {
  employeeId: string
  page?: number
  pageSize?: number
}

export interface GetEmployeePayrollHistoryOutput {
  list: PayrollHistoryItem[]
  total: number
}

export interface UpdateEmployeeStatusInput {
  employeeId: string
  status: EmployeeStatus
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext,
  withResult, UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getEmployeeDetail = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeeDetailInput): Promise<EmployeeProfile> => {
    const employee = await prisma.employee.findUnique({
      where: { id: input.employeeId },
      include: { shift: true }
    })
    
    if (!employee) {
      throw new Error('Employee not found')
    }

    const baseSalary = employee.baseSalary.toNumber()
    const allowances = employee.allowances.toNumber()

    return {
      employee_id: employee.id,
      employee_code: employee.employeeCode,
      employee_fullName: employee.fullName,
      employee_position: employee.position,
      employee_department: employee.department,
      employee_status: employee.status as EmployeeStatus,
      employee_hireDate: employee.hireDate.toISOString(),
      employee_baseSalary: baseSalary,
      employee_allowances: allowances,
      employee_totalTargetCompensation: baseSalary + allowances,
      employee_nationalId: employee.nationalId,
      employee_profileImageUrl: employee.profileImageUrl,
      employee_phoneNumber: employee.phoneNumber,
      employee_address: employee.address,
      employee_emergencyContactName: employee.emergencyContactName,
      employee_emergencyContactPhone: employee.emergencyContactPhone,
      employee_qrCode: employee.qrCode,

      shift_name: employee.shift?.name ?? null,
      shift_code: employee.shift?.code ?? null,
      shift_startTime: employee.shift?.startTime ?? null,
      shift_endTime: employee.shift?.endTime ?? null,
      shift_workingHours: employee.shift?.workingHours.toNumber() ?? null,
      shift_lateGraceMinutes: employee.shift?.lateGraceMinutes ?? null,
      shift_earlyLeaveMinutes: employee.shift?.earlyLeaveMinutes ?? null,
    }
  })
)

export const getEmployeeMonthlyKpi = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeeMonthlyKpiInput): Promise<EmployeeMonthlyKpiOutput> => {
    const now = new Date()
    const currentMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))
    const currentMonthEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1))
    const prevMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))

    const records = await prisma.attendance.findMany({
      where: {
        employeeId: input.employeeId,
        attendanceDate: {
          gte: prevMonthStart,
          lt: currentMonthEnd
        }
      }
    })

    let kpi_presentDays = 0, kpi_absentDays = 0, kpi_lateHours = 0, kpi_earlyLeaveHours = 0
    let kpi_prevPresentDays = 0, kpi_prevAbsentDays = 0, kpi_prevLateHours = 0, kpi_prevEarlyLeaveHours = 0

    records.forEach(r => {
      const isCurrentMonth = r.attendanceDate >= currentMonthStart
      const late = r.lateHours.toNumber()
      const early = r.earlyLeaveHours.toNumber()

      if (isCurrentMonth) {
        if (r.status === 'PRESENT') kpi_presentDays++
        if (r.status === 'ABSENT') kpi_absentDays++
        kpi_lateHours += late
        kpi_earlyLeaveHours += early
      } else {
        if (r.status === 'PRESENT') kpi_prevPresentDays++
        if (r.status === 'ABSENT') kpi_prevAbsentDays++
        kpi_prevLateHours += late
        kpi_prevEarlyLeaveHours += early
      }
    })

    return {
      kpi_presentDays,
      kpi_absentDays,
      kpi_lateHours,
      kpi_earlyLeaveHours,
      kpi_prevPresentDays,
      kpi_prevAbsentDays,
      kpi_prevLateHours,
      kpi_prevEarlyLeaveHours
    }
  })
)

export const getEmployeeRecentAttendance = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeeRecentAttendanceInput): Promise<GetEmployeeRecentAttendanceOutput> => {
    const skip = ((input.page ?? 1) - 1) * (input.pageSize ?? 20)
    const take = input.pageSize ?? 20

    const [total, records] = await Promise.all([
      prisma.attendance.count({ where: { employeeId: input.employeeId } }),
      prisma.attendance.findMany({
        where: { employeeId: input.employeeId },
        orderBy: { attendanceDate: 'desc' },
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(r => ({
        attendance_id: r.id,
        attendance_date: r.attendanceDate.toISOString(),
        attendance_checkInAt: r.checkInAt?.toISOString() ?? null,
        attendance_checkOutAt: r.checkOutAt?.toISOString() ?? null,
        attendance_status: r.status as AttendanceStatus,
        attendance_method: r.method as AttendanceMethod,
        attendance_lateHours: r.lateHours.toNumber(),
        attendance_earlyLeaveHours: r.earlyLeaveHours.toNumber(),
      }))
    }
  })
)

export const getEmployeePayrollHistory = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeePayrollHistoryInput): Promise<GetEmployeePayrollHistoryOutput> => {
    const skip = ((input.page ?? 1) - 1) * (input.pageSize ?? 20)
    const take = input.pageSize ?? 20

    const [total, records] = await Promise.all([
      prisma.payroll.count({ where: { employeeId: input.employeeId } }),
      prisma.payroll.findMany({
        where: { employeeId: input.employeeId },
        orderBy: [
          { periodYear: 'desc' },
          { periodMonth: 'desc' }
        ],
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(r => {
        const base = r.baseSalary.toNumber()
        const allowances = r.allowances.toNumber()
        return {
          payroll_id: r.id,
          payroll_periodYear: r.periodYear,
          payroll_periodMonth: r.periodMonth,
          payroll_baseSalary: base,
          payroll_allowances: allowances,
          payroll_totalEarnings: base + allowances,
          payroll_absenceDeductions: r.absenceDeductions.toNumber(),
          payroll_lateDeductions: r.lateDeductions.toNumber(),
          payroll_totalDeductions: r.totalDeductions.toNumber(),
          payroll_finalSalary: r.finalSalary.toNumber(),
          payroll_paymentStatus: r.paymentStatus as PayrollPaymentStatus,
          payroll_paymentDate: r.paymentDate?.toISOString() ?? null,
        }
      })
    }
  })
)

export const updateEmployeeStatus = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: UpdateEmployeeStatusInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()
    const targetStatus = input.status.toUpperCase() as any

    await prisma.$transaction(async (tx) => {
      const employee = await tx.employee.findUnique({
        where: { id: input.employeeId }
      })
      if (!employee) throw new Error('Employee not found')
      
      if (employee.status === targetStatus) {
        return
      }

      if (employee.status === 'TERMINATED') {
        throw new Error('Terminated employees cannot be reactivated or changed')
      }

      await tx.employee.update({
        where: { id: input.employeeId },
        data: { status: targetStatus }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'employee',
          entityId: input.employeeId,
          oldValue: { status: employee.status },
          newValue: { status: targetStatus },
          userId
        }
      })
    })

    return { success: true }
  })
)
