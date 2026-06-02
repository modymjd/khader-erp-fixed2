'use server'

// ===== Enums =====

/** Expense Category: Raw Material(RAW_MATERIAL) | Payroll(PAYROLL) | External(EXTERNAL) */
export type ExpenseCategory = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL'

/** Expense Source Type: Manual(MANUAL) | Material Purchase(MATERIAL_PURCHASE) | Salary Payment(SALARY_PAYMENT) */
export type ExpenseSourceType = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT'

/** Payment Method: Cash(CASH) | Bank Transfer(BANK_TRANSFER) | Card(CARD) | Cheque(CHEQUE) | Mobile Wallet(MOBILE_WALLET) | Other(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'


// ===== Data Structures =====

export interface ExpenseDetailData {
  expense_id: string                          // data-from: expense-id
  expense_code: string                        // data-from: expense-expenseCode
  expense_category: ExpenseCategory           // data-from: expense-category
  expense_subCategory: string | null          // data-from: expense-subCategory
  expense_description: string                 // data-from: expense-description
  expense_amount: number                      // data-from: expense-amount
  expense_sourceType: ExpenseSourceType       // data-from: expense-sourceType
  expense_purchaseId: string | null           // data-from: expense-purchaseId
  expense_salaryPaymentId: string | null      // data-from: expense-salaryPaymentId
  expense_paymentMethod: PaymentMethod | null // data-from: expense-paymentMethod
  expense_date: string                        // data-from: expense-expenseDate
  expense_notes: string | null                // data-from: expense-notes
  created_by_name: string | null              // data-from: accountuser-fullName
  created_at: string                          // data-from: expense-createdAt
  updated_at: string                          // data-from: expense-updatedAt
}


// ===== Input / Output =====

export interface GetExpenseDetailInput {
  expenseId: string
}

export interface UpdateExpenseInput {
  expense_id: string
  expense_category: ExpenseCategory
  expense_subCategory: string | null
  expense_amount: number
  expense_paymentMethod: PaymentMethod | null
  expense_date: string
  expense_description: string
  expense_notes: string | null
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
 * Retrieve Expense Details
 */
export const getExpenseDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetExpenseDetailInput): Promise<ExpenseDetailData> => {
    const expense = await prisma.expense.findUnique({
      where: { id: input.expenseId },
      include: {
        createdBy: true
      }
    })

    if (!expense) {
      throw new Error('Expense not found.')
    }

    return {
      expense_id: expense.id,
      expense_code: expense.expenseCode,
      expense_category: expense.category as ExpenseCategory,
      expense_subCategory: expense.subCategory,
      expense_description: expense.description,
      expense_amount: expense.amount.toNumber(),
      expense_sourceType: expense.sourceType as ExpenseSourceType,
      expense_purchaseId: expense.purchaseId,
      expense_salaryPaymentId: expense.salaryPaymentId,
      expense_paymentMethod: expense.paymentMethod as PaymentMethod | null,
      expense_date: expense.expenseDate.toISOString(),
      expense_notes: expense.notes,
      created_by_name: expense.createdBy?.fullName || null,
      created_at: expense.createdAt.toISOString(),
      updated_at: expense.updatedAt.toISOString(),
    }
  })
)

/**
 * Update Expense
 * Constraint: Only manual expenses can be edited. Saving changes must write an audit log within a transaction.
 */
export const updateExpense = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateExpenseInput): Promise<void> => {
    const { userId } = getAuthContext()

    const existingExpense = await prisma.expense.findUnique({
      where: { id: input.expense_id }
    })

    if (!existingExpense) {
      throw new Error('Expense not found.')
    }

    // Domain rule: Only manual expenses can be edited
    if (existingExpense.sourceType !== 'MANUAL') {
      throw new Error('This expense is system-generated and read-only. Modifications must be made at the source.')
    }

    await prisma.$transaction(async (tx) => {
      const updatedExpense = await tx.expense.update({
        where: { id: input.expense_id },
        data: {
          category: input.expense_category,
          subCategory: input.expense_subCategory,
          amount: input.expense_amount,
          paymentMethod: input.expense_paymentMethod,
          expenseDate: new Date(input.expense_date),
          description: input.expense_description,
          notes: input.expense_notes,
        }
      })

      // Must persist an audit log entry within the same business transaction
      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'expense',
          entityId: input.expense_id,
          userId: userId,
          oldValue: {
            category: existingExpense.category,
            subCategory: existingExpense.subCategory,
            amount: existingExpense.amount.toNumber(),
            paymentMethod: existingExpense.paymentMethod,
            expenseDate: existingExpense.expenseDate.toISOString(),
            description: existingExpense.description,
            notes: existingExpense.notes
          },
          newValue: {
            category: updatedExpense.category,
            subCategory: updatedExpense.subCategory,
            amount: updatedExpense.amount.toNumber(),
            paymentMethod: updatedExpense.paymentMethod,
            expenseDate: updatedExpense.expenseDate.toISOString(),
            description: updatedExpense.description,
            notes: updatedExpense.notes
          }
        }
      })
    })
  })
)
