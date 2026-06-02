'use server'

// ===== Enums =====
/** Employee selection scope: All(ALL) | By Department(DEPARTMENT) | Custom Selection(CUSTOM) */
export type PayrollScopeType = 'ALL' | 'DEPARTMENT' | 'CUSTOM'

// ===== Data Structures =====
export interface DepartmentOption {
  department_name: string // data-from: employee-department
}

export interface EmployeeOption {
  employee_id: string     // data-from: employee-id
  employee_code: string   // data-from: employee-employeeCode
  employee_name: string   // data-from: employee-fullName
  department: string      // data-from: employee-department
}

export interface PayrollPreviewItem {
  employee_id: string          // data-from: employee-id
  employee_code: string        // data-from: employee-employeeCode
  employee_name: string        // data-from: employee-fullName
  department: string           // data-from: employee-department
  base_salary: number          // data-from: employee-baseSalary
  allowances: number           // data-from: employee-allowances
  absence_days: number         // aggregated
  absence_deductions: number   // aggregated
  late_hours: number           // aggregated
  late_deductions: number      // aggregated
  total_deductions: number     // aggregated
  final_salary: number         // aggregated
}

// ===== Input / Output =====
export interface GetGenerateOptionsOutput {
  departments: DepartmentOption[]
  employees: EmployeeOption[]
}

export interface PreviewPayrollInput {
  period_year: number
  period_month: number
  scope_type: PayrollScopeType
  department?: string
  employee_ids?: string[]
}

export interface PreviewPayrollOutput {
  preview_list: PayrollPreviewItem[]
  total_base_salary: number
  total_allowances: number
  total_deductions: number
  total_expected_payout: number
}

export interface GeneratePayrollInput {
  period_year: number
  period_month: number
  scope_type: PayrollScopeType
  department?: string
  employee_ids?: string[]
}

export interface GeneratePayrollOutput {
  generated_count: number
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

type EmployeeWhereInput = NonNullable<Parameters<typeof prisma.employee.findMany>[0]>['where']

// ===== Actions =====

/**
 * Get available departments and employees for the scope selectors
 */
export const getGenerateOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetGenerateOptionsOutput> => {
    const deptRows = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      select: { department: true },
      distinct: ['department']
    })

    const empRows = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, employeeCode: true, fullName: true, department: true },
      orderBy: { employeeCode: 'asc' }
    })

    return {
      departments: deptRows.map(r => ({ department_name: r.department })),
      employees: empRows.map(r => ({
        employee_id: r.id,
        employee_code: r.employeeCode,
        employee_name: r.fullName,
        department: r.department
      }))
    }
  })
)

/**
 * Calculate and return the preview of the payroll for the given scope
 */
export const previewPayroll = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: PreviewPayrollInput): Promise<PreviewPayrollOutput> => {
    const startDate = new Date(Date.UTC(input.period_year, input.period_month - 1, 1))
    const endDate = new Date(Date.UTC(input.period_year, input.period_month, 1))

    const whereClause: EmployeeWhereInput = {
      status: 'ACTIVE',
      payrolls: {
        none: {
          periodYear: input.period_year,
          periodMonth: input.period_month
        }
      }
    }

    if (input.scope_type === 'DEPARTMENT' && input.department) {
      whereClause!.department = input.department
    } else if (input.scope_type === 'CUSTOM' && input.employee_ids && input.employee_ids.length > 0) {
      whereClause!.id = { in: input.employee_ids }
    }

    const defaultShift = await prisma.shift.findFirst({ where: { isDefault: true } })

    const employees = await prisma.employee.findMany({
      where: whereClause,
      include: {
        shift: true,
        attendanceRecords: {
          where: {
            attendanceDate: {
              gte: startDate,
              lt: endDate
            }
          }
        }
      },
      orderBy: { employeeCode: 'asc' }
    })

    const previewList: PayrollPreviewItem[] = []
    let totalBase = 0
    let totalAllowances = 0
    let totalDeds = 0
    let totalPayout = 0

    for (const emp of employees) {
      const baseSalary = emp.baseSalary.toNumber()
      const allowances = emp.allowances.toNumber()

      const workingHours = emp.shift?.workingHours.toNumber() ?? defaultShift?.workingHours.toNumber() ?? 8
      const safeWorkingHours = Math.max(workingHours, 1)

      const absenceDays = emp.attendanceRecords.filter(a => a.status === 'ABSENT').length
      const lateHours = emp.attendanceRecords.reduce((sum, a) => sum + a.lateHours.toNumber(), 0)

      const absenceDeductions = Number((absenceDays * (baseSalary / 30)).toFixed(2))
      const lateDeductions = Number((lateHours * (baseSalary / (30 * safeWorkingHours))).toFixed(2))
      const totalDeductions = Number((absenceDeductions + lateDeductions).toFixed(2))

      const finalSalary = Number((baseSalary + allowances - totalDeductions).toFixed(2))

      previewList.push({
        employee_id: emp.id,
        employee_code: emp.employeeCode,
        employee_name: emp.fullName,
        department: emp.department,
        base_salary: baseSalary,
        allowances,
        absence_days: absenceDays,
        absence_deductions: absenceDeductions,
        late_hours: lateHours,
        late_deductions: lateDeductions,
        total_deductions: totalDeductions,
        final_salary: finalSalary
      })

      totalBase += baseSalary
      totalAllowances += allowances
      totalDeds += totalDeductions
      totalPayout += finalSalary
    }

    return {
      preview_list: previewList,
      total_base_salary: Number(totalBase.toFixed(2)),
      total_allowances: Number(totalAllowances.toFixed(2)),
      total_deductions: Number(totalDeds.toFixed(2)),
      total_expected_payout: Number(totalPayout.toFixed(2))
    }
  })
)

/**
 * Generate actual payroll records in the database based on the selected scope
 */
export const generatePayroll = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GeneratePayrollInput): Promise<GeneratePayrollOutput> => {
    const { userId } = getAuthContext()

    const startDate = new Date(Date.UTC(input.period_year, input.period_month - 1, 1))
    const endDate = new Date(Date.UTC(input.period_year, input.period_month, 1))

    const whereClause: EmployeeWhereInput = {
      status: 'ACTIVE',
      payrolls: {
        none: {
          periodYear: input.period_year,
          periodMonth: input.period_month
        }
      }
    }

    if (input.scope_type === 'DEPARTMENT' && input.department) {
      whereClause!.department = input.department
    } else if (input.scope_type === 'CUSTOM' && input.employee_ids && input.employee_ids.length > 0) {
      whereClause!.id = { in: input.employee_ids }
    }

    const defaultShift = await prisma.shift.findFirst({ where: { isDefault: true } })

    const employees = await prisma.employee.findMany({
      where: whereClause,
      include: {
        shift: true,
        attendanceRecords: {
          where: {
            attendanceDate: {
              gte: startDate,
              lt: endDate
            }
          }
        }
      }
    })

    if (employees.length === 0) {
      return { generated_count: 0 }
    }

    await prisma.$transaction(async (tx) => {
      for (const emp of employees) {
        const baseSalary = emp.baseSalary.toNumber()
        const allowances = emp.allowances.toNumber()

        const workingHours = emp.shift?.workingHours.toNumber() ?? defaultShift?.workingHours.toNumber() ?? 8
        const safeWorkingHours = Math.max(workingHours, 1)

        const presentDays = emp.attendanceRecords.filter(a => a.status === 'PRESENT').length
        const lateDays = emp.attendanceRecords.filter(a => a.status === 'LATE').length
        const absenceDays = emp.attendanceRecords.filter(a => a.status === 'ABSENT').length
        const earlyLeaveDays = emp.attendanceRecords.filter(a => a.status === 'EARLY_LEAVE').length
        const lateHours = emp.attendanceRecords.reduce((sum, a) => sum + a.lateHours.toNumber(), 0)

        const absenceDeductions = Number((absenceDays * (baseSalary / 30)).toFixed(2))
        const lateDeductions = Number((lateHours * (baseSalary / (30 * safeWorkingHours))).toFixed(2))
        const totalDeductions = Number((absenceDeductions + lateDeductions).toFixed(2))

        const finalSalary = Number((baseSalary + allowances - totalDeductions).toFixed(2))

        const calculationSnapshot = {
          workingHours: safeWorkingHours,
          formula: {
            late: 'Late Hours × (Base Salary ÷ (30 × Working Hours))',
            absence: 'Absence Days × (Base Salary ÷ 30)',
            final: 'Base + Allowances - Absence Deductions - Late Deductions'
          },
          attendanceSummary: {
            presentDays,
            lateDays,
            absenceDays,
            earlyLeaveDays
          }
        }

        const uniquePayrollCode = `PR-${input.period_year}${String(input.period_month).padStart(2, '0')}-${emp.employeeCode}-${Date.now().toString().slice(-4)}`

        const payroll = await tx.payroll.create({
          data: {
            payrollCode: uniquePayrollCode,
            employeeId: emp.id,
            periodYear: input.period_year,
            periodMonth: input.period_month,
            baseSalary,
            allowances,
            absenceDays,
            lateHours,
            absenceDeductions,
            lateDeductions,
            totalDeductions,
            finalSalary,
            paymentStatus: 'UNPAID',
            calculationSnapshot,
            generatedById: userId
          }
        })

        await tx.auditlog.create({
          data: {
            userId,
            actionType: 'CREATE',
            entityType: 'payroll',
            entityId: payroll.id,
            newValue: {
              periodYear: input.period_year,
              periodMonth: input.period_month,
              employeeCode: emp.employeeCode,
              finalSalary
            }
          }
        })
      }
    })

    return { generated_count: employees.length }
  })
)
