'use server'

// ===== Enums =====

/** 费用类别：原材料(RAW_MATERIAL) | 工资(PAYROLL) | 外部(EXTERNAL) */
export type ExpenseCategory = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL'

/** 费用来源类型：手工(MANUAL) | 物料采购(MATERIAL_PURCHASE) | 工资支付(SALARY_PAYMENT) */
export type ExpenseSourceType = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT'

/** 支付方式：现金(CASH) | 银行转账(BANK_TRANSFER) | 银行卡(CARD) | 支票(CHEQUE) | 移动钱包(MOBILE_WALLET) | 其他(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

// ===== Data Structures =====

export interface ExpenseItem {
  expense_id: string                          // data-from: expense-id
  expense_date: string                        // data-from: expense-expenseDate
  expense_category: ExpenseCategory           // data-from: expense-category
  expense_subCategory: string | null          // data-from: expense-subCategory
  expense_description: string                 // data-from: expense-description
  expense_amount: number                      // data-from: expense-amount
  expense_sourceType: ExpenseSourceType       // data-from: expense-sourceType
  expense_paymentMethod: PaymentMethod | null // data-from: expense-paymentMethod
}

export interface TotalExpensesSummary {
  total_aggregated: number                    // aggregated
  total_system_generated: number              // aggregated
  total_manual: number                        // aggregated
}

// ===== Input / Output =====

export interface GetExpenseListInput {
  startDate?: string
  endDate?: string
  category?: string
  sourceType?: string
  subCategoryKeyword?: string
  page?: number
  pageSize?: number
}

export interface GetExpenseListOutput {
  list: ExpenseItem[]
  summary: TotalExpensesSummary
  total: number
}

export interface DeleteExpenseInput {
  expense_id: string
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

export const getExpenseList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetExpenseListInput): Promise<GetExpenseListOutput> => {
    const {
      startDate,
      endDate,
      category,
      sourceType,
      subCategoryKeyword,
      page = 1,
      pageSize = 20
    } = input

    const where: any = {}

    if (startDate) {
      where.expenseDate = { ...where.expenseDate, gte: new Date(startDate) }
    }
    
    if (endDate) {
      where.expenseDate = { ...where.expenseDate, lte: new Date(endDate) }
    }

    if (category) {
      where.category = category.toUpperCase()
    }
    
    if (sourceType) {
      where.sourceType = sourceType.toUpperCase()
    }

    if (subCategoryKeyword && subCategoryKeyword.trim() !== '') {
      where.subCategory = { contains: subCategoryKeyword.trim() }
    }

    const skip = (Math.max(1, page) - 1) * pageSize
    const take = pageSize

    const [records, total, groupTotals] = await Promise.all([
      prisma.expense.findMany({
        where,
        skip,
        take,
        orderBy: { expenseDate: 'desc' }
      }),
      prisma.expense.count({ where }),
      prisma.expense.groupBy({
        by: ['sourceType'],
        where,
        _sum: { amount: true }
      })
    ])

    let total_aggregated = 0
    let total_system_generated = 0
    let total_manual = 0

    for (const group of groupTotals) {
      const amount = group._sum.amount?.toNumber() || 0
      total_aggregated += amount
      if (group.sourceType === 'MANUAL') {
        total_manual += amount
      } else {
        total_system_generated += amount
      }
    }

    const list: ExpenseItem[] = records.map((record) => ({
      expense_id: record.id,
      expense_date: record.expenseDate.toISOString(),
      expense_category: record.category as ExpenseCategory,
      expense_subCategory: record.subCategory,
      expense_description: record.description,
      expense_amount: record.amount.toNumber(),
      expense_sourceType: record.sourceType as ExpenseSourceType,
      expense_paymentMethod: record.paymentMethod as PaymentMethod | null
    }))

    return {
      list,
      summary: {
        total_aggregated,
        total_system_generated,
        total_manual
      },
      total
    }
  })
)

export const deleteExpense = requireRole([UserRole.ADMIN])(
  withResult(async (input: DeleteExpenseInput): Promise<void> => {
    const { expense_id } = input
    const { userId } = getAuthContext()

    const expense = await prisma.expense.findUnique({
      where: { id: expense_id }
    })

    if (!expense) {
      throw new Error('Expense record not found.')
    }

    if (expense.sourceType !== 'MANUAL') {
      throw new Error('Cannot delete system-generated expense. Only manual external expenses can be deleted.')
    }

    await prisma.$transaction(async (tx) => {
      const deletedExpense = await tx.expense.delete({
        where: { id: expense_id }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'DELETE',
          entityType: 'expense',
          entityId: expense_id,
          userId: userId,
          oldValue: deletedExpense as any
        }
      })
    })
  })
)
