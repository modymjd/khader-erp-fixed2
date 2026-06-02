'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 
 * Payment Status: Unpaid(UNPAID) | Paid(PAID) 
 */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

// ===== Data Structures =====

export interface PayrollKPIs {
  total_net_payroll: number     // aggregated
  total_paid_amount: number     // aggregated
  pending_payments_amount: number // aggregated
  total_deductions: number      // aggregated
}

export interface DeductionAnalytics {
  absence_deductions: number    // aggregated
  absence_percentage: number    // aggregated
  late_deductions: number       // aggregated
  late_percentage: number       // aggregated
}

export interface DepartmentSummaryItem {
  department_name: string       // data-from: employee-department
  total_base_salary: number     // aggregated
  total_allowances: number      // aggregated
  total_deductions: number      // aggregated
  final_net_salary: number      // aggregated
}

export interface PendingPayrollItem {
  payroll_id: string            // data-from: payroll-id
  employee_code: string         // data-from: employee-employeeCode
  employee_name: string         // data-from: employee-fullName
  department: string            // data-from: employee-department
  base_salary: number           // data-from: payroll-baseSalary
  final_salary: number          // data-from: payroll-finalSalary
  payment_status: PayrollPaymentStatus // data-from: payroll-paymentStatus
}

// ===== Input / Output =====

export interface GetPayrollDashboardInput {
  period_year: number
  period_month: number
}

export interface GetPayrollDashboardOutput {
  kpis: PayrollKPIs
  deduction_analytics: DeductionAnalytics
  department_summary: DepartmentSummaryItem[]
}

export interface GetPendingPayrollListInput {
  period_year: number
  period_month: number
  page?: number
  page_size?: number
}

export interface GetPendingPayrollListOutput {
  list: PendingPayrollItem[]
  total: number
}

// ===== Actions =====

/**
 * Get Payroll Dashboard Data (KPIs, Charts, Summaries) for a specific period
 */
export const getPayrollDashboardData = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetPayrollDashboardInput): Promise<GetPayrollDashboardOutput> => {
    // 1. Fetch all payrolls for the given period to aggregate in memory
    // This is safe and efficient for monthly factory payroll volumes
    const payrolls = await prisma.payroll.findMany({
      where: {
        periodYear: input.period_year,
        periodMonth: input.period_month,
      },
      select: {
        finalSalary: true,
        paymentStatus: true,
        totalDeductions: true,
        absenceDeductions: true,
        lateDeductions: true,
        baseSalary: true,
        allowances: true,
        employee: {
          select: {
            department: true,
          },
        },
      },
    })

    // 2. Initialize Accumulators
    let totalNetPayroll = 0
    let totalPaidAmount = 0
    let pendingPaymentsAmount = 0
    let totalAbsenceDeductions = 0
    let totalLateDeductions = 0
    let totalOverallDeductions = 0

    const deptMap = new Map<string, DepartmentSummaryItem>()

    // 3. Process Data
    for (const record of payrolls) {
      const finalSalary = record.finalSalary.toNumber()
      const totalDed = record.totalDeductions.toNumber()
      const baseSal = record.baseSalary.toNumber()
      const allow = record.allowances.toNumber()
      const absDed = record.absenceDeductions.toNumber()
      const lateDed = record.lateDeductions.toNumber()
      const deptName = record.employee.department || 'Unknown'

      // KPI Aggregation
      totalNetPayroll += finalSalary
      if (record.paymentStatus === 'PAID') {
        totalPaidAmount += finalSalary
      } else if (record.paymentStatus === 'UNPAID') {
        pendingPaymentsAmount += finalSalary
      }

      // Deduction Analytics
      totalAbsenceDeductions += absDed
      totalLateDeductions += lateDed
      totalOverallDeductions += totalDed

      // Department Summary Aggregation
      if (!deptMap.has(deptName)) {
        deptMap.set(deptName, {
          department_name: deptName,
          total_base_salary: 0,
          total_allowances: 0,
          total_deductions: 0,
          final_net_salary: 0,
        })
      }
      const deptStat = deptMap.get(deptName)!
      deptStat.total_base_salary += baseSal
      deptStat.total_allowances += allow
      deptStat.total_deductions += totalDed
      deptStat.final_net_salary += finalSalary
    }

    // 4. Calculate Percentages
    let absencePercentage = 0
    let latePercentage = 0
    if (totalOverallDeductions > 0) {
      absencePercentage = (totalAbsenceDeductions / totalOverallDeductions) * 100
      latePercentage = (totalLateDeductions / totalOverallDeductions) * 100
    }

    // 5. Format Output
    return {
      kpis: {
        total_net_payroll: Number(totalNetPayroll.toFixed(2)),
        total_paid_amount: Number(totalPaidAmount.toFixed(2)),
        pending_payments_amount: Number(pendingPaymentsAmount.toFixed(2)),
        total_deductions: Number(totalOverallDeductions.toFixed(2)),
      },
      deduction_analytics: {
        absence_deductions: Number(totalAbsenceDeductions.toFixed(2)),
        absence_percentage: Number(absencePercentage.toFixed(2)),
        late_deductions: Number(totalLateDeductions.toFixed(2)),
        late_percentage: Number(latePercentage.toFixed(2)),
      },
      department_summary: Array.from(deptMap.values()).map(dept => ({
        ...dept,
        total_base_salary: Number(dept.total_base_salary.toFixed(2)),
        total_allowances: Number(dept.total_allowances.toFixed(2)),
        total_deductions: Number(dept.total_deductions.toFixed(2)),
        final_net_salary: Number(dept.final_net_salary.toFixed(2)),
      })).sort((a, b) => b.final_net_salary - a.final_net_salary), // Sort by highest expenditure
    }
  })
)

/**
 * Get Pending Salary Payments (UNPAID) List for the Actionable Data Section
 */
export const getPendingPayrollList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetPendingPayrollListInput): Promise<GetPendingPayrollListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    const whereCondition = {
      periodYear: input.period_year,
      periodMonth: input.period_month,
      paymentStatus: 'UNPAID' as const,
    }

    const [total, records] = await Promise.all([
      prisma.payroll.count({ where: whereCondition }),
      prisma.payroll.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy: {
          employee: {
            employeeCode: 'asc',
          },
        },
        select: {
          id: true,
          baseSalary: true,
          finalSalary: true,
          paymentStatus: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true,
              department: true,
            },
          },
        },
      }),
    ])

    const list: PendingPayrollItem[] = records.map((record) => ({
      payroll_id: record.id,
      employee_code: record.employee.employeeCode,
      employee_name: record.employee.fullName,
      department: record.employee.department,
      base_salary: record.baseSalary.toNumber(),
      final_salary: record.finalSalary.toNumber(),
      payment_status: record.paymentStatus as PayrollPaymentStatus,
    }))

    return {
      list,
      total,
    }
  })
)
