'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 
 * 费用分类：
 * 原材料(RAW_MATERIAL) | 工资(PAYROLL) | 外部/手动(EXTERNAL) 
 */
export type ExpenseCategory = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL'

/** 
 * 费用来源类型：
 * 手动录入(MANUAL) | 物料采购(MATERIAL_PURCHASE) | 薪资发放(SALARY_PAYMENT) 
 */
export type ExpenseSourceType = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT'

/** 
 * 统计粒度：
 * 日(DAILY) | 周(WEEKLY) | 月(MONTHLY) 
 */
export type Granularity = 'DAILY' | 'WEEKLY' | 'MONTHLY'

// ===== Data Structures =====

export interface ExpenseKpi {
  totalAmount: number           // aggregated: 周期内该项总金额
  percentageOfTotal: number     // aggregated: 占总支出的百分比 (0-100)
  popChangePercentage: number   // aggregated: 环比变化百分比 (正为增长，负为减少，0为持平)
}

export interface ExpenseTrendPoint {
  period: string                // aggregated: 周期标识 (如 2023-10-01, 2023-W40, 2023-10)
  rawMaterial: number           // aggregated: 该周期原材料支出
  payroll: number               // aggregated: 该周期工资支出
  external: number              // aggregated: 该周期外部支出
}

export interface ExpenseCategoryDetail {
  category: ExpenseCategory     // data-from: expense-category
  sourceType: ExpenseSourceType // data-from: expense-sourceType
  transactionCount: number      // aggregated: 交易笔数
  totalAmount: number           // aggregated: 总金额
  percentageOfTotal: number     // aggregated: 占总支出比例 (0-100)
  popTrendDirection: 'UP' | 'DOWN' | 'FLAT' // aggregated: 环比趋势方向
}

// ===== Input / Output =====

export interface GetExpenseAnalyticsInput {
  startDate?: string            // ISO 8601 格式或 YYYY-MM-DD
  endDate?: string              // ISO 8601 格式或 YYYY-MM-DD
  granularity?: Granularity     // 趋势图聚合粒度，默认 DAILY
}

export interface GetExpenseAnalyticsOutput {
  kpis: {
    total: ExpenseKpi
    rawMaterial: ExpenseKpi
    payroll: ExpenseKpi
    external: ExpenseKpi
  }
  trendData: ExpenseTrendPoint[]
  categoryDistribution: ExpenseCategoryDetail[]
}

// ===== Helper Functions =====

/**
 * 获取周标识字符串 (如 2023-W42)
 */
function getWeekString(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
  return `${d.getUTCFullYear()}-W${weekNo.toString().padStart(2, '0')}`
}

/**
 * 根据粒度格式化日期键值
 */
function formatPeriodKey(date: Date, granularity: Granularity): string {
  if (granularity === 'MONTHLY') {
    return date.toISOString().substring(0, 7) // YYYY-MM
  }
  if (granularity === 'WEEKLY') {
    return getWeekString(date) // YYYY-Wxx
  }
  return date.toISOString().split('T')[0] // YYYY-MM-DD (DAILY)
}

/**
 * 计算环比百分比变化
 */
function calculatePoPChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return Number((((current - previous) / previous) * 100).toFixed(2))
}

// ===== Actions =====

/**
 * 获取费用分析报表数据
 * 包含 KPI 汇总、趋势图数据、分类明细列表
 */
export const getExpenseAnalytics = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetExpenseAnalyticsInput): Promise<GetExpenseAnalyticsOutput> => {
    // 1. 处理日期范围与上一周期
    const now = new Date()
    // 默认当前月的第一天到今天
    const start = input.startDate 
      ? new Date(input.startDate) 
      : new Date(now.getFullYear(), now.getMonth(), 1)
    
    const end = input.endDate 
      ? new Date(input.endDate) 
      : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

    // 规整时间到一天的起止
    start.setHours(0, 0, 0, 0)
    end.setHours(23, 59, 59, 999)

    const granularity = input.granularity || 'DAILY'

    // 计算上一周期的起止时间用于环比 (Period-over-Period)
    const periodDurationMs = end.getTime() - start.getTime()
    const prevStart = new Date(start.getTime() - periodDurationMs - 1)
    const prevEnd = new Date(start.getTime() - 1)
    prevStart.setHours(0, 0, 0, 0)
    prevEnd.setHours(23, 59, 59, 999)

    // 2. 并行查询当前周期和上一周期的全部费用记录
    const [currentExpenses, prevExpenses] = await Promise.all([
      prisma.expense.findMany({
        where: { expenseDate: { gte: start, lte: end } },
        select: { category: true, sourceType: true, amount: true, expenseDate: true }
      }),
      prisma.expense.findMany({
        where: { expenseDate: { gte: prevStart, lte: prevEnd } },
        select: { category: true, sourceType: true, amount: true }
      })
    ])

    // 3. 聚合当前周期数据
    let totalCurrent = 0
    const currentByCategory = { RAW_MATERIAL: 0, PAYROLL: 0, EXTERNAL: 0 }
    
    // 用于数据表格的聚合：以 category + sourceType 为键
    const currentDetailMap = new Map<string, { count: number, sum: number }>()
    // 用于趋势图的聚合：以 formatPeriodKey 为键
    const trendMap = new Map<string, ExpenseTrendPoint>()

    for (const exp of currentExpenses) {
      const amount = exp.amount.toNumber()
      totalCurrent += amount
      
      const category = exp.category as ExpenseCategory
      const sourceType = exp.sourceType as ExpenseSourceType
      
      if (category in currentByCategory) {
        currentByCategory[category] += amount
      }

      // 明细聚合
      const detailKey = `${category}_${sourceType}`
      const existingDetail = currentDetailMap.get(detailKey) || { count: 0, sum: 0 }
      existingDetail.count += 1
      existingDetail.sum += amount
      currentDetailMap.set(detailKey, existingDetail)

      // 趋势聚合
      const periodKey = formatPeriodKey(exp.expenseDate, granularity)
      const existingTrend = trendMap.get(periodKey) || { period: periodKey, rawMaterial: 0, payroll: 0, external: 0 }
      if (category === 'RAW_MATERIAL') existingTrend.rawMaterial += amount
      if (category === 'PAYROLL') existingTrend.payroll += amount
      if (category === 'EXTERNAL') existingTrend.external += amount
      trendMap.set(periodKey, existingTrend)
    }

    // 4. 聚合上一周期数据 (用于环比比较)
    let totalPrev = 0
    const prevByCategory = { RAW_MATERIAL: 0, PAYROLL: 0, EXTERNAL: 0 }
    const prevDetailMap = new Map<string, number>()

    for (const exp of prevExpenses) {
      const amount = exp.amount.toNumber()
      totalPrev += amount
      
      const category = exp.category as ExpenseCategory
      const sourceType = exp.sourceType as ExpenseSourceType
      
      if (category in prevByCategory) {
        prevByCategory[category] += amount
      }

      const detailKey = `${category}_${sourceType}`
      prevDetailMap.set(detailKey, (prevDetailMap.get(detailKey) || 0) + amount)
    }

    // 5. 构造输出数据
    
    // KPI 卡片
    const kpis = {
      total: {
        totalAmount: totalCurrent,
        percentageOfTotal: totalCurrent > 0 ? 100 : 0,
        popChangePercentage: calculatePoPChange(totalCurrent, totalPrev)
      },
      rawMaterial: {
        totalAmount: currentByCategory.RAW_MATERIAL,
        percentageOfTotal: totalCurrent > 0 ? Number(((currentByCategory.RAW_MATERIAL / totalCurrent) * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.RAW_MATERIAL, prevByCategory.RAW_MATERIAL)
      },
      payroll: {
        totalAmount: currentByCategory.PAYROLL,
        percentageOfTotal: totalCurrent > 0 ? Number(((currentByCategory.PAYROLL / totalCurrent) * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.PAYROLL, prevByCategory.PAYROLL)
      },
      external: {
        totalAmount: currentByCategory.EXTERNAL,
        percentageOfTotal: totalCurrent > 0 ? Number(((currentByCategory.EXTERNAL / totalCurrent) * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.EXTERNAL, prevByCategory.EXTERNAL)
      }
    }

    // 趋势图 (按周期排序)
    const trendData = Array.from(trendMap.values()).sort((a, b) => a.period.localeCompare(b.period))

    // 分类明细列表 (Category Distribution Table)
    const categoryDistribution: ExpenseCategoryDetail[] = Array.from(currentDetailMap.entries()).map(([key, data]) => {
      const [categoryStr, sourceTypeStr] = key.split('_')
      const category = categoryStr as ExpenseCategory
      const sourceType = sourceTypeStr as ExpenseSourceType
      
      const prevSum = prevDetailMap.get(key) || 0
      const popChange = calculatePoPChange(data.sum, prevSum)
      let trendDirection: 'UP' | 'DOWN' | 'FLAT' = 'FLAT'
      if (popChange > 0) trendDirection = 'UP'
      if (popChange < 0) trendDirection = 'DOWN'

      return {
        category,
        sourceType,
        transactionCount: data.count,
        totalAmount: data.sum,
        percentageOfTotal: totalCurrent > 0 ? Number(((data.sum / totalCurrent) * 100).toFixed(2)) : 0,
        popTrendDirection: trendDirection
      }
    }).sort((a, b) => b.totalAmount - a.totalAmount) // 默认按金额倒序排列

    return {
      kpis,
      trendData,
      categoryDistribution
    }
  })
)
