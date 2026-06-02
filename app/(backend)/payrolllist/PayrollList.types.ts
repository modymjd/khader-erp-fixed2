'use server'

// ===== Enums =====
/** Payroll Payment Status: Unpaid(UNPAID) | Paid(PAID) */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

// ===== Data Structures =====
export interface PayrollListItem {
  payroll_id: string                   // data-from: payroll-id
  employee_id: string                  // data-from: payroll-employeeId
  employee_code: string                // data-from: employee-employeeCode
  employee_name: string                // data-from: employee-fullName
  department: string                   // data-from: employee-department
  period_year: number                  // data-from: payroll-periodYear
  period_month: number                 // data-from: payroll-periodMonth
  base_salary: number                  // data-from: payroll-baseSalary
  allowances: number                   // data-from: payroll-allowances
  absence_days: number                 // data-from: payroll-absenceDays
  late_hours: number                   // data-from: payroll-lateHours
  total_deductions: number             // data-from: payroll-totalDeductions
  final_salary: number                 // data-from: payroll-finalSalary
  payment_status: PayrollPaymentStatus // data-from: payroll-paymentStatus
}

// ===== Input / Output =====
export interface GetPayrollListInput {
  periodYear?: number
  periodMonth?: number
  paymentStatus?: PayrollPaymentStatus
  department?: string
  employeeId?: string
  employeeKeyword?: string
  page?: number
  pageSize?: number
}

export interface GetPayrollListOutput {
  list: PayrollListItem[]
  total: number
}

export interface GetDepartmentOptionsOutput {
  departments: string[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * Fetch the paginated list of payroll records based on filters.
 */
export const getPayrollList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetPayrollListInput): Promise<GetPayrollListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * pageSize
    const take = pageSize

    // Build Prisma where clause avoiding undefined
    const where: any = {}
    
    if (input.periodYear !== undefined) {
      where.periodYear = input.periodYear
    }
    if (input.periodMonth !== undefined) {
      where.periodMonth = input.periodMonth
    }
    if (input.paymentStatus) {
      where.paymentStatus = input.paymentStatus
    }
    if (input.employeeId) {
      where.employeeId = input.employeeId
    }

    if (input.department || input.employeeKeyword) {
      where.employee = {}
      if (input.department) {
        where.employee.department = input.department
      }
      if (input.employeeKeyword) {
        where.employee.OR = [
          { employeeCode: { contains: input.employeeKeyword } },
          { fullName: { contains: input.employeeKeyword } }
        ]
      }
    }

    const [total, records] = await Promise.all([
      prisma.payroll.count({ where }),
      prisma.payroll.findMany({
        where,
        skip,
        take,
        orderBy: [
          { periodYear: 'desc' },
          { periodMonth: 'desc' },
          { createdAt: 'desc' }
        ],
        select: {
          id: true,
          employeeId: true,
          periodYear: true,
          periodMonth: true,
          baseSalary: true,
          allowances: true,
          absenceDays: true,
          lateHours: true,
          totalDeductions: true,
          finalSalary: true,
          paymentStatus: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true,
              department: true
            }
          }
        }
      })
    ])

    const list: PayrollListItem[] = records.map((record) => ({
      payroll_id: record.id,
      employee_id: record.employeeId,
      employee_code: record.employee.employeeCode,
      employee_name: record.employee.fullName,
      department: record.employee.department,
      period_year: record.periodYear,
      period_month: record.periodMonth,
      base_salary: record.baseSalary.toNumber(),
      allowances: record.allowances.toNumber(),
      absence_days: record.absenceDays.toNumber(),
      late_hours: record.lateHours.toNumber(),
      total_deductions: record.totalDeductions.toNumber(),
      final_salary: record.finalSalary.toNumber(),
      payment_status: record.paymentStatus as PayrollPaymentStatus
    }))

    return {
      list,
      total
    }
  })
)

/**
 * Fetch available distinct departments to populate the department filter dropdown.
 */
export const getDepartmentOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetDepartmentOptionsOutput> => {
    const records = await prisma.employee.findMany({
      select: { department: true },
      distinct: ['department'],
      orderBy: { department: 'asc' }
    })

    const departments = records
      .map(r => r.department)
      .filter(Boolean)

    return { departments }
  })
)
