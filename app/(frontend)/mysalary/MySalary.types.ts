'use server'

// ===== Enums =====
/** Payment Status: Unpaid(UNPAID) | Paid(PAID) */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

// ===== Data Structures =====
export interface SalaryBreakdownData {
  payroll_id: string                 // data-from: payroll-id
  payroll_period_year: number        // data-from: payroll-periodYear
  payroll_period_month: number       // data-from: payroll-periodMonth
  payroll_base_salary: number        // data-from: payroll-baseSalary
  payroll_allowances: number         // data-from: payroll-allowances
  payroll_absence_deductions: number // data-from: payroll-absenceDeductions
  payroll_late_deductions: number    // data-from: payroll-lateDeductions
  payroll_final_salary: number       // data-from: payroll-finalSalary
  payroll_payment_status: PayrollPaymentStatus // data-from: payroll-paymentStatus
  payroll_payment_date: string | null // data-from: payroll-paymentDate
}

export interface SalaryHistoryItem {
  payroll_id: string                 // data-from: payroll-id
  payroll_period_year: number        // data-from: payroll-periodYear
  payroll_period_month: number       // data-from: payroll-periodMonth
  payroll_final_salary: number       // data-from: payroll-finalSalary
  payroll_payment_status: PayrollPaymentStatus // data-from: payroll-paymentStatus
  payroll_payment_date: string | null // data-from: payroll-paymentDate
}

export interface AvailableYearData {
  year: number                       // aggregated: distinct periodYear
  months: number[]                   // aggregated: distinct periodMonth for the year
}

// ===== Input / Output =====
export interface GetSalaryBreakdownInput {
  period_year?: number
  period_month?: number
}
export interface GetSalaryBreakdownOutput {
  breakdown: SalaryBreakdownData | null
}

export interface GetSalaryHistoryInput {
  page?: number
  page_size?: number
}
export interface GetSalaryHistoryOutput {
  list: SalaryHistoryItem[]
  total: number
}

export interface GetAvailablePeriodsInput {}
export interface GetAvailablePeriodsOutput {
  available_years: AvailableYearData[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, 
  getAuthContext, 
  withResult, 
  UserRole
} from '@/frontend/action_utils'

// ===== Actions =====

export const getSalaryBreakdown = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: GetSalaryBreakdownInput): Promise<GetSalaryBreakdownOutput> => {
    const { employeeId } = getAuthContext()

    if (!employeeId) {
      throw new Error('Logged-in user is not associated with any employee record.')
    }

    let record: Awaited<ReturnType<typeof prisma.payroll.findFirst>> = null

    if (input.period_year && input.period_month) {
      record = await prisma.payroll.findUnique({
        where: {
          employeeId_periodYear_periodMonth: {
            employeeId: employeeId,
            periodYear: input.period_year,
            periodMonth: input.period_month
          }
        }
      })
    } else {
      record = await prisma.payroll.findFirst({
        where: { employeeId: employeeId },
        orderBy: [
          { periodYear: 'desc' },
          { periodMonth: 'desc' }
        ]
      })
    }

    if (!record) {
      return { breakdown: null }
    }

    return {
      breakdown: {
        payroll_id: record.id,
        payroll_period_year: record.periodYear,
        payroll_period_month: record.periodMonth,
        payroll_base_salary: record.baseSalary.toNumber(),
        payroll_allowances: record.allowances.toNumber(),
        payroll_absence_deductions: record.absenceDeductions.toNumber(),
        payroll_late_deductions: record.lateDeductions.toNumber(),
        payroll_final_salary: record.finalSalary.toNumber(),
        payroll_payment_status: record.paymentStatus as PayrollPaymentStatus,
        payroll_payment_date: record.paymentDate ? record.paymentDate.toISOString() : null
      }
    }
  })
)

export const getSalaryHistory = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: GetSalaryHistoryInput): Promise<GetSalaryHistoryOutput> => {
    const { employeeId } = getAuthContext()

    if (!employeeId) {
      throw new Error('Logged-in user is not associated with any employee record.')
    }

    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize
    const take = pageSize

    const total = await prisma.payroll.count({
      where: { employeeId: employeeId }
    })

    const records = await prisma.payroll.findMany({
      where: { employeeId: employeeId },
      orderBy: [
        { periodYear: 'desc' },
        { periodMonth: 'desc' }
      ],
      skip,
      take
    })

    const list: SalaryHistoryItem[] = records.map(record => ({
      payroll_id: record.id,
      payroll_period_year: record.periodYear,
      payroll_period_month: record.periodMonth,
      payroll_final_salary: record.finalSalary.toNumber(),
      payroll_payment_status: record.paymentStatus as PayrollPaymentStatus,
      payroll_payment_date: record.paymentDate ? record.paymentDate.toISOString() : null
    }))

    return { list, total }
  })
)

export const getAvailablePeriods = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: GetAvailablePeriodsInput): Promise<GetAvailablePeriodsOutput> => {
    const { employeeId } = getAuthContext()

    if (!employeeId) {
      throw new Error('Logged-in user is not associated with any employee record.')
    }

    const records = await prisma.payroll.findMany({
      where: { employeeId: employeeId },
      select: {
        periodYear: true,
        periodMonth: true
      },
      orderBy: [
        { periodYear: 'desc' },
        { periodMonth: 'desc' }
      ]
    })

    const yearMap = new Map<number, Set<number>>()

    for (const record of records) {
      if (!yearMap.has(record.periodYear)) {
        yearMap.set(record.periodYear, new Set())
      }
      yearMap.get(record.periodYear)!.add(record.periodMonth)
    }

    const available_years: AvailableYearData[] = Array.from(yearMap.entries()).map(([year, monthsSet]) => ({
      year,
      months: Array.from(monthsSet).sort((a, b) => b - a)
    }))

    return { available_years }
  })
)
