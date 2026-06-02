'use server'

// ===== Enums =====

/** Payment Status: UNPAID | PAID */
export type PayrollPaymentStatus = 'UNPAID' | 'PAID'

/** Payment Method: CASH | BANK_TRANSFER | CARD | CHEQUE | MOBILE_WALLET | OTHER */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

// ===== Data Structures =====

export interface PayrollCalculationSnapshot {
  workingHours?: number
  formula?: {
    late?: string
    absence?: string
    final?: string
  }
  attendanceSummary?: {
    presentDays?: number
    lateDays?: number
    absenceDays?: number
    earlyLeaveDays?: number
  }
}

export interface SalaryPaymentItem {
  salary_payment_id: string       // data-from: salarypayment-id
  payment_code: string            // data-from: salarypayment-paymentCode
  payment_date: string            // data-from: salarypayment-paymentDate
  payment_method: PaymentMethod   // data-from: salarypayment-paymentMethod
  reference: string | null        // data-from: salarypayment-reference
  amount: number                  // data-from: salarypayment-amount
  processed_by_name: string | null// data-from: accountuser-fullName
}

export interface ExpenseLinkedItem {
  expense_code: string            // data-from: expense-expenseCode
  expense_category: string        // data-from: expense-category
  expense_source_type: string     // data-from: expense-sourceType
}

export interface PayrollDetail {
  payroll_id: string              // data-from: payroll-id
  payroll_code: string            // data-from: payroll-payrollCode
  period_year: number             // data-from: payroll-periodYear
  period_month: number            // data-from: payroll-periodMonth
  base_salary: number             // data-from: payroll-baseSalary
  allowances: number              // data-from: payroll-allowances
  absence_days: number            // data-from: payroll-absenceDays
  late_hours: number              // data-from: payroll-lateHours
  absence_deductions: number      // data-from: payroll-absenceDeductions
  late_deductions: number         // data-from: payroll-lateDeductions
  total_deductions: number        // data-from: payroll-totalDeductions
  final_salary: number            // data-from: payroll-finalSalary
  payment_status: PayrollPaymentStatus // data-from: payroll-paymentStatus
  payment_date: string | null     // data-from: payroll-paymentDate
  calculation_snapshot: PayrollCalculationSnapshot | null // data-from: payroll-calculationSnapshot
  created_at: string              // data-from: payroll-createdAt
  generated_by_name: string | null// data-from: accountuser-fullName

  employee_id: string             // data-from: employee-id
  employee_name: string           // data-from: employee-fullName
  employee_code: string           // data-from: employee-employeeCode
  employee_department: string     // data-from: employee-department
  employee_position: string       // data-from: employee-position
  employee_avatar: string | null  // data-from: employee-profileImageUrl

  salary_payments: SalaryPaymentItem[] // aggregated
  linked_expenses: ExpenseLinkedItem[] // aggregated
}

// ===== Input / Output =====

export interface GetPayrollDetailInput {
  payroll_id: string
}

export interface GetPayrollDetailOutput {
  detail: PayrollDetail
}

export interface MarkPayrollAsPaidInput {
  payroll_id: string
  payment_method: PaymentMethod
  payment_date: string
  reference?: string
  notes?: string
}

export interface MarkPayrollAsPaidOutput {
  success: boolean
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
 * Retrieves the comprehensive details for a specific payroll record.
 */
export const getPayrollDetail = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetPayrollDetailInput): Promise<GetPayrollDetailOutput> => {
    const payroll = await prisma.payroll.findUnique({
      where: { id: input.payroll_id },
      include: {
        generatedBy: {
          select: { fullName: true }
        },
        employee: {
          select: {
            id: true,
            fullName: true,
            employeeCode: true,
            department: true,
            position: true,
            profileImageUrl: true,
          }
        },
        salaryPayments: {
          include: {
            createdBy: {
              select: { fullName: true }
            },
            expenses: {
              select: {
                expenseCode: true,
                category: true,
                sourceType: true,
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!payroll) {
      throw new Error('Payroll record not found')
    }

    const linked_expenses: ExpenseLinkedItem[] = []
    const salary_payments = payroll.salaryPayments.map(sp => {
      sp.expenses.forEach(exp => {
        linked_expenses.push({
          expense_code: exp.expenseCode,
          expense_category: exp.category,
          expense_source_type: exp.sourceType,
        })
      })

      return {
        salary_payment_id: sp.id,
        payment_code: sp.paymentCode,
        payment_date: sp.paymentDate.toISOString(),
        payment_method: sp.paymentMethod as PaymentMethod,
        reference: sp.reference,
        amount: sp.amount.toNumber(),
        processed_by_name: sp.createdBy?.fullName || null,
      }
    })

    return {
      detail: {
        payroll_id: payroll.id,
        payroll_code: payroll.payrollCode,
        period_year: payroll.periodYear,
        period_month: payroll.periodMonth,
        base_salary: payroll.baseSalary.toNumber(),
        allowances: payroll.allowances.toNumber(),
        absence_days: payroll.absenceDays.toNumber(),
        late_hours: payroll.lateHours.toNumber(),
        absence_deductions: payroll.absenceDeductions.toNumber(),
        late_deductions: payroll.lateDeductions.toNumber(),
        total_deductions: payroll.totalDeductions.toNumber(),
        final_salary: payroll.finalSalary.toNumber(),
        payment_status: payroll.paymentStatus as PayrollPaymentStatus,
        payment_date: payroll.paymentDate ? payroll.paymentDate.toISOString() : null,
        calculation_snapshot: (payroll.calculationSnapshot || null) as PayrollCalculationSnapshot | null,
        created_at: payroll.createdAt.toISOString(),
        generated_by_name: payroll.generatedBy?.fullName || null,

        employee_id: payroll.employee.id,
        employee_name: payroll.employee.fullName,
        employee_code: payroll.employee.employeeCode,
        employee_department: payroll.employee.department,
        employee_position: payroll.employee.position,
        employee_avatar: payroll.employee.profileImageUrl,

        salary_payments,
        linked_expenses,
      }
    }
  })
)

/**
 * Marks a payroll record as PAID, generates the corresponding salary payment and linked expense entry.
 */
export const markPayrollAsPaid = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: MarkPayrollAsPaidInput): Promise<MarkPayrollAsPaidOutput> => {
    const { userId } = getAuthContext()

    const payroll = await prisma.payroll.findUnique({
      where: { id: input.payroll_id }
    })

    if (!payroll) {
      throw new Error('Payroll record not found')
    }
    if (payroll.paymentStatus === 'PAID') {
      throw new Error('Payroll has already been marked as PAID')
    }

    const paymentDate = new Date(input.payment_date)
    if (isNaN(paymentDate.getTime())) {
      throw new Error('Invalid payment date')
    }

    const paymentCode = `SP-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    const expenseCode = `EXP-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    await prisma.$transaction(async (tx) => {
      // 1. Update payroll status
      await tx.payroll.update({
        where: { id: input.payroll_id },
        data: {
          paymentStatus: 'PAID',
          paymentDate: paymentDate,
        }
      })

      // 2. Create the salary payment record
      const salaryPayment = await tx.salarypayment.create({
        data: {
          paymentCode,
          payrollId: input.payroll_id,
          employeeId: payroll.employeeId,
          amount: payroll.finalSalary,
          paymentMethod: input.payment_method,
          paymentDate: paymentDate,
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId,
        }
      })

      // 3. Create the linked operational expense
      await tx.expense.create({
        data: {
          expenseCode,
          category: 'PAYROLL',
          description: `Salary Payment for Payroll ${payroll.payrollCode}`,
          amount: payroll.finalSalary,
          sourceType: 'SALARY_PAYMENT',
          salaryPaymentId: salaryPayment.id,
          paymentMethod: input.payment_method,
          expenseDate: paymentDate,
          createdById: userId,
        }
      })

      // 4. Record audit log
      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'payroll',
          entityId: payroll.id,
          userId: userId,
          oldValue: { paymentStatus: 'UNPAID' },
          newValue: { paymentStatus: 'PAID', paymentDate: paymentDate.toISOString() }
        }
      })
    })

    return { success: true }
  })
)
