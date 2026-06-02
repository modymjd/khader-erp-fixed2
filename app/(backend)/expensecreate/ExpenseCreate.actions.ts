'use server'

// ===== Enums =====
/** 费用类别：原材料(RAW_MATERIAL) | 工资(PAYROLL) | 外部费用(EXTERNAL) */
export type ExpenseCategory = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL'

/** 支付方式：现金(CASH) | 银行转账(BANK_TRANSFER) | 刷卡(CARD) | 支票(CHEQUE) | 移动钱包(MOBILE_WALLET) | 其他(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** 费用来源类型：手工录入(MANUAL) | 物料采购(MATERIAL_PURCHASE) | 工资支付(SALARY_PAYMENT) */
export type ExpenseSourceType = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT'


// ===== Data Structures =====
// No specific reusable list item structures needed for this pure create page.


// ===== Input / Output =====
export interface GetExpenseSubCategoryOptionsInput {
  expense_category: ExpenseCategory
}

export interface GetExpenseSubCategoryOptionsOutput {
  expense_subCategories: string[] // aggregated
}

export interface CreateExpenseInput {
  expense_category: ExpenseCategory
  expense_subCategory?: string
  expense_description: string
  expense_amount: number
  expense_paymentMethod?: PaymentMethod
  expense_expenseDate: string // YYYY-MM-DD
  expense_notes?: string
}

export interface CreateExpenseOutput {
  expense_id: string // data-from: expense-id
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
 * Fetch distinct sub-categories based on a specific category
 * Used to populate the combobox suggestions in the form
 */
export const getExpenseSubCategoryOptions = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetExpenseSubCategoryOptionsInput): Promise<GetExpenseSubCategoryOptionsOutput> => {
    const list = await prisma.expense.findMany({
      where: { 
        category: input.expense_category,
        subCategory: { not: null }
      },
      select: { subCategory: true },
      distinct: ['subCategory']
    })

    return {
      expense_subCategories: list
        .map(item => item.subCategory as string)
        .filter(val => val.trim() !== '')
    }
  })
)

/**
 * Create a manual expense record
 */
export const createExpense = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateExpenseInput): Promise<CreateExpenseOutput> => {
    const user = getAuthContext()

    // Validation
    if (input.expense_amount <= 0) {
      throw new Error('Expense amount must be greater than 0')
    }
    if (!input.expense_description || input.expense_description.trim() === '') {
      throw new Error('Description is required')
    }
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(input.expense_expenseDate)) {
      throw new Error('Invalid expense date format, expected YYYY-MM-DD')
    }

    // Convert to exactly 00:00:00 UTC for pure date storage
    const expenseDate = new Date(`${input.expense_expenseDate}T00:00:00.000Z`)

    const newExpenseId = await prisma.$transaction(async (tx) => {
      const expenseCode = `EXP-${Date.now()}-${Math.floor(Math.random() * 1000)}`

      // 1. Create the expense record
      const expense = await tx.expense.create({
        data: {
          expenseCode,
          category: input.expense_category,
          subCategory: input.expense_subCategory || null,
          description: input.expense_description,
          amount: input.expense_amount,
          sourceType: 'MANUAL',
          paymentMethod: input.expense_paymentMethod || null,
          expenseDate,
          notes: input.expense_notes || null,
          createdById: user.userId
        }
      })

      // 2. Add audit log (Domain Rule: privileged write operations must create an audit log within the transaction)
      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'expense',
          entityId: expense.id,
          userId: user.userId,
          newValue: {
            id: expense.id,
            expenseCode: expense.expenseCode,
            category: expense.category,
            subCategory: expense.subCategory,
            amount: expense.amount.toNumber(),
            paymentMethod: expense.paymentMethod,
            expenseDate: expense.expenseDate.toISOString(),
            sourceType: expense.sourceType
          }
        }
      })

      return expense.id
    })

    return { expense_id: newExpenseId }
  })
)
