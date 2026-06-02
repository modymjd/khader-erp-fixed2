'use server'

// ===== Enums =====
/** Classification Type: REVENUE | EXPENSE | PAYROLL */
export type ClassificationType = 'REVENUE' | 'EXPENSE' | 'PAYROLL'

/** Group By Period: DAY | WEEK | MONTH */
export type GroupByPeriod = 'DAY' | 'WEEK' | 'MONTH'

/** Expense Category: RAW_MATERIAL | PAYROLL | EXTERNAL */
export type ExpenseCategory = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL'

/** Revenue Source Type: ORDER_PAYMENT | MANUAL_REVENUE */
export type RevenueSourceType = 'ORDER_PAYMENT' | 'MANUAL_REVENUE'

/** Expense Source Type: MANUAL | MATERIAL_PURCHASE | SALARY_PAYMENT */
export type ExpenseSourceType = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT'

// ===== Data Structures =====
export interface ProfitLossSummary {
  totalRevenue: number   // aggregated
  totalExpense: number   // aggregated
  totalPayroll: number   // aggregated
  netProfit: number      // aggregated
}

export interface ChartDataPoint {
  period: string         // aggregated
  revenue: number        // aggregated
  expense: number        // aggregated
  payroll: number        // aggregated
  netProfit: number      // aggregated
}

export interface TransactionItem {
  id: string                                        // data-from: revenue-id | expense-id
  date: string                                      // data-from: revenue-revenueDate | expense-expenseDate
  classification: ClassificationType                // aggregated
  category: ExpenseCategory | null                  // data-from: expense-category
  sourceType: RevenueSourceType | ExpenseSourceType // data-from: revenue-sourceType | expense-sourceType
  referenceCode: string                             // data-from: revenue-revenueCode | expense-expenseCode
  description: string                               // data-from: revenue-description | expense-description
  inflow: number                                    // data-from: revenue-amount
  outflow: number                                   // data-from: expense-amount
}

// ===== Input / Output =====
export interface GetProfitLossSummaryInput {
  startDate: string
  endDate: string
}

export interface GetProfitLossChartDataInput {
  startDate: string
  endDate: string
  groupBy: GroupByPeriod
}

export interface GetProfitLossTransactionsInput {
  startDate: string
  endDate: string
  classification?: ClassificationType
  category?: string
  sourceType?: string
  keyword?: string
  page?: number
  pageSize?: number
}

export interface GetProfitLossTransactionsOutput {
  list: TransactionItem[]
  total: number
  summary: {
    totalInflow: number
    totalOutflow: number
    netProfit: number
  }
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Functions =====
function getGroupKey(dateStr: Date | string, groupBy: GroupByPeriod): string {
  const d = new Date(dateStr)
  if (groupBy === 'MONTH') {
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`
  }
  if (groupBy === 'WEEK') {
    const day = d.getUTCDay()
    const diff = d.getUTCDate() - day + (day === 0 ? -6 : 1)
    const monday = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), diff))
    return `${monday.getUTCFullYear()}-${String(monday.getUTCMonth() + 1).padStart(2, '0')}-${String(monday.getUTCDate()).padStart(2, '0')}`
  }
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`
}

// ===== Actions =====

export const getProfitLossSummary = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetProfitLossSummaryInput): Promise<ProfitLossSummary> => {
    const start = new Date(input.startDate)
    const end = new Date(input.endDate)

    const [revAgg, expAgg, payAgg] = await Promise.all([
      prisma.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: start, lte: end } }
      }),
      prisma.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: start, lte: end }, category: { not: 'PAYROLL' } }
      }),
      prisma.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: start, lte: end }, category: 'PAYROLL' }
      })
    ])

    const totalRevenue = revAgg._sum.amount?.toNumber() || 0
    const totalExpense = expAgg._sum.amount?.toNumber() || 0
    const totalPayroll = payAgg._sum.amount?.toNumber() || 0

    return {
      totalRevenue,
      totalExpense,
      totalPayroll,
      netProfit: totalRevenue - totalExpense - totalPayroll
    }
  })
)

export const getProfitLossChartData = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetProfitLossChartDataInput): Promise<ChartDataPoint[]> => {
    const start = new Date(input.startDate)
    const end = new Date(input.endDate)

    const [revenues, expenses] = await Promise.all([
      prisma.revenue.findMany({
        where: { revenueDate: { gte: start, lte: end } },
        select: { revenueDate: true, amount: true }
      }),
      prisma.expense.findMany({
        where: { expenseDate: { gte: start, lte: end } },
        select: { expenseDate: true, amount: true, category: true }
      })
    ])

    const chartDataMap: Record<string, ChartDataPoint> = {}

    for (const r of revenues) {
      const key = getGroupKey(r.revenueDate, input.groupBy)
      if (!chartDataMap[key]) {
        chartDataMap[key] = { period: key, revenue: 0, expense: 0, payroll: 0, netProfit: 0 }
      }
      chartDataMap[key].revenue += r.amount.toNumber()
    }

    for (const e of expenses) {
      const key = getGroupKey(e.expenseDate, input.groupBy)
      if (!chartDataMap[key]) {
        chartDataMap[key] = { period: key, revenue: 0, expense: 0, payroll: 0, netProfit: 0 }
      }
      const amt = e.amount.toNumber()
      if (e.category === 'PAYROLL') {
        chartDataMap[key].payroll += amt
      } else {
        chartDataMap[key].expense += amt
      }
    }

    const chartData = Object.values(chartDataMap).sort((a, b) => a.period.localeCompare(b.period))
    for (const point of chartData) {
      point.netProfit = point.revenue - point.expense - point.payroll
    }

    return chartData
  })
)

export const getProfitLossTransactions = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetProfitLossTransactionsInput): Promise<GetProfitLossTransactionsOutput> => {
    const start = new Date(input.startDate)
    const end = new Date(input.endDate)

    const validRevenueSources = ['ORDER_PAYMENT', 'MANUAL_REVENUE']
    const validExpenseSources = ['MANUAL', 'MATERIAL_PURCHASE', 'SALARY_PAYMENT']
    const validExpenseCategories = ['RAW_MATERIAL', 'PAYROLL', 'EXTERNAL']

    // 1. Build Revenue query
    const includeRevenue = !input.classification || input.classification === 'REVENUE'
    let fetchRevenue = includeRevenue
    const revenueWhere: Record<string, any> = {
      revenueDate: { gte: start, lte: end }
    }

    if (input.category) fetchRevenue = false
    
    if (input.sourceType) {
      if (validRevenueSources.includes(input.sourceType)) {
        revenueWhere.sourceType = input.sourceType
      } else {
        fetchRevenue = false
      }
    }
    if (input.keyword) {
      revenueWhere.OR = [
        { revenueCode: { contains: input.keyword } },
        { description: { contains: input.keyword } }
      ]
    }

    // 2. Build Expense query
    const includeExpense = !input.classification || input.classification === 'EXPENSE' || input.classification === 'PAYROLL'
    let fetchExpense = includeExpense
    const expenseWhere: Record<string, any> = {
      expenseDate: { gte: start, lte: end }
    }

    if (input.classification === 'PAYROLL') {
      expenseWhere.category = 'PAYROLL'
    } else if (input.classification === 'EXPENSE') {
      expenseWhere.category = { not: 'PAYROLL' }
    }

    if (input.category) {
      if (validExpenseCategories.includes(input.category)) {
        if (input.classification === 'EXPENSE' && input.category === 'PAYROLL') {
          fetchExpense = false
        } else {
          expenseWhere.category = input.category
        }
      } else {
        fetchExpense = false
      }
    }

    if (input.sourceType) {
      if (validExpenseSources.includes(input.sourceType)) {
        expenseWhere.sourceType = input.sourceType
      } else {
        fetchExpense = false
      }
    }
    if (input.keyword) {
      expenseWhere.OR = [
        { expenseCode: { contains: input.keyword } },
        { description: { contains: input.keyword } }
      ]
    }

    // 3. Fetch data
    const [revenues, expenses] = await Promise.all([
      fetchRevenue ? prisma.revenue.findMany({ where: revenueWhere }) : Promise.resolve([]),
      fetchExpense ? prisma.expense.findMany({ where: expenseWhere }) : Promise.resolve([])
    ])

    // 4. Map and Combine
    const combined: TransactionItem[] = []
    
    for (const r of revenues) {
      combined.push({
        id: r.id,
        date: r.revenueDate.toISOString(),
        classification: 'REVENUE',
        category: null,
        sourceType: r.sourceType as RevenueSourceType,
        referenceCode: r.revenueCode,
        description: r.description,
        inflow: r.amount.toNumber(),
        outflow: 0
      })
    }

    for (const e of expenses) {
      combined.push({
        id: e.id,
        date: e.expenseDate.toISOString(),
        classification: e.category === 'PAYROLL' ? 'PAYROLL' : 'EXPENSE',
        category: e.category as ExpenseCategory,
        sourceType: e.sourceType as ExpenseSourceType,
        referenceCode: e.expenseCode,
        description: e.description,
        inflow: 0,
        outflow: e.amount.toNumber()
      })
    }

    // 5. Sort by date desc
    combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    // 6. Calculate Summaries
    let totalInflow = 0
    let totalOutflow = 0
    for (const item of combined) {
      totalInflow += item.inflow
      totalOutflow += item.outflow
    }

    // 7. Paginate
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * pageSize
    const list = combined.slice(skip, skip + pageSize)

    return {
      list,
      total: combined.length,
      summary: {
        totalInflow,
        totalOutflow,
        netProfit: totalInflow - totalOutflow
      }
    }
  })
)
