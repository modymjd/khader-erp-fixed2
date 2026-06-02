'use server'

// ===== Enums =====
/** 角色枚举，映射系统用户角色 */
export type SystemRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER' | 'EMPLOYEE'

/** 交易类型：收入(INBOUND) | 支出(OUTBOUND) */
export type TransactionDirection = 'INBOUND' | 'OUTBOUND'

/** 库存告警严重程度：低库存(LOW_STOCK) | 缺货(OUT_OF_STOCK) */
export type AlertSeverity = 'LOW_STOCK' | 'OUT_OF_STOCK'

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type DashboardItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

/** 订单状态 */
export type DashboardOrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** 生产状态 */
export type DashboardProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====

export interface DashboardKPIs {
  totalSales: number          // aggregated: sum of revenue
  totalSalesGrowth: number    // aggregated: percentage growth
  totalExpenses: number       // aggregated: sum of expense
  totalExpensesGrowth: number // aggregated: percentage growth
  totalSalaries: number       // aggregated: sum of payroll expense
  totalSalariesGrowth: number // aggregated: percentage growth
  netProfit: number           // aggregated: totalSales - totalExpenses
  netProfitGrowth: number     // aggregated: percentage growth
}

export interface ChartDataPoint {
  date: string                // aggregated: YYYY-MM-DD
  sales: number               // aggregated: daily sum
  expenses: number            // aggregated: daily sum
}

export interface PaymentActivityItem {
  activity_id: string         // data-from: customerpayment-id / supplierpayment-id
  direction: TransactionDirection // aggregated
  entity_name: string         // data-from: customer-name / supplier-name
  timestamp: string           // data-from: customerpayment-paymentDate / supplierpayment-paymentDate
  amount: number              // data-from: customerpayment-amount / supplierpayment-amount
  method: string              // data-from: customerpayment-paymentMethod / supplierpayment-paymentMethod
}

export interface InventoryAlertItem {
  item_id: string             // data-from: rawmaterial-id / finalproduct-id
  item_type: DashboardItemType // aggregated
  item_name: string           // data-from: rawmaterial-name / finalproduct-name
  item_code: string           // data-from: rawmaterial-materialCode / finalproduct-productCode
  current_quantity: number    // data-from: rawmaterial-quantity / finalproduct-quantity
  threshold: number           // data-from: rawmaterial-lowStockThreshold / finalproduct-lowStockThreshold
  severity: AlertSeverity     // aggregated
}

export interface OrderWorkflowItem {
  status: DashboardOrderStatus // data-from: salesorder-status
  count: number                // aggregated: count of orders
}

export interface AttendanceSnapshot {
  present: number             // aggregated: count of PRESENT
  absent: number              // aggregated: count of ABSENT
  late: number                // aggregated: count of LATE
  onLeave: number             // aggregated: count of ON_LEAVE
}

export interface ProductionSnapshotItem {
  production_id: string       // data-from: productionorder-id
  product_name: string        // data-from: finalproduct-name
  planned_qty: number         // data-from: productionorder-plannedQuantity
  produced_qty: number        // data-from: productionorder-producedQuantity
  status: DashboardProductionStatus // data-from: productionorder-status
}

// ===== Input / Output =====

export interface GetDashboardKPIsInput {
  startDate: string
  endDate: string
}
export interface GetDashboardKPIsOutput {
  kpis: DashboardKPIs
}

export interface GetSalesVsExpensesChartInput {
  startDate: string
  endDate: string
}
export interface GetSalesVsExpensesChartOutput {
  chartData: ChartDataPoint[]
}

export interface GetRecentPaymentActivityOutput {
  feed: PaymentActivityItem[]
}

export interface GetInventoryAlertsOutput {
  alerts: InventoryAlertItem[]
}

export interface GetOrderWorkflowSummaryOutput {
  summary: OrderWorkflowItem[]
}

export interface GetFloorOperationsSnapshotOutput {
  attendance: AttendanceSnapshot
  production: ProductionSnapshotItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/backend/action_utils'

// ===== Helpers =====
const ALLOWED_DASHBOARD_ROLES = [UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.INVENTORY_MANAGER, UserRole.HR_MANAGER]

function parseDateRange(startDate: string, endDate: string) {
  const currentStart = new Date(`${startDate}T00:00:00.000Z`)
  const currentEnd = new Date(`${endDate}T23:59:59.999Z`)
  const durationMs = currentEnd.getTime() - currentStart.getTime()
  
  const previousEnd = new Date(currentStart.getTime() - 1)
  const previousStart = new Date(previousEnd.getTime() - durationMs)
  
  return { currentStart, currentEnd, previousStart, previousEnd }
}

function calculateGrowth(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return Number((((current - previous) / previous) * 100).toFixed(2))
}

// ===== Actions =====

export const getDashboardKPIs = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (input: GetDashboardKPIsInput): Promise<GetDashboardKPIsOutput> => {
    const { role } = getAuthContext()
    const { currentStart, currentEnd, previousStart, previousEnd } = parseDateRange(input.startDate, input.endDate)

    const canViewSales = role === UserRole.ADMIN || role === UserRole.SALES_MANAGER
    const canViewExpenses = role === UserRole.ADMIN || role === UserRole.INVENTORY_MANAGER || role === UserRole.HR_MANAGER
    const canViewSalaries = role === UserRole.ADMIN || role === UserRole.HR_MANAGER

    // Current Period
    let currentSales = 0
    let currentExpenses = 0
    let currentSalaries = 0

    if (canViewSales) {
      const revCurrent = await prisma.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: currentStart, lte: currentEnd } }
      })
      currentSales = revCurrent._sum.amount?.toNumber() || 0
    }

    if (canViewExpenses) {
      const expCurrent = await prisma.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: currentStart, lte: currentEnd } }
      })
      currentExpenses = expCurrent._sum.amount?.toNumber() || 0
    }

    if (canViewSalaries) {
      const salCurrent = await prisma.expense.aggregate({
        _sum: { amount: true },
        where: { category: 'PAYROLL', expenseDate: { gte: currentStart, lte: currentEnd } }
      })
      currentSalaries = salCurrent._sum.amount?.toNumber() || 0
    }

    // Previous Period
    let prevSales = 0
    let prevExpenses = 0
    let prevSalaries = 0

    if (canViewSales) {
      const revPrev = await prisma.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: previousStart, lte: previousEnd } }
      })
      prevSales = revPrev._sum.amount?.toNumber() || 0
    }

    if (canViewExpenses) {
      const expPrev = await prisma.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: previousStart, lte: previousEnd } }
      })
      prevExpenses = expPrev._sum.amount?.toNumber() || 0
    }

    if (canViewSalaries) {
      const salPrev = await prisma.expense.aggregate({
        _sum: { amount: true },
        where: { category: 'PAYROLL', expenseDate: { gte: previousStart, lte: previousEnd } }
      })
      prevSalaries = salPrev._sum.amount?.toNumber() || 0
    }

    const currentNetProfit = currentSales - currentExpenses
    const prevNetProfit = prevSales - prevExpenses

    return {
      kpis: {
        totalSales: currentSales,
        totalSalesGrowth: calculateGrowth(currentSales, prevSales),
        totalExpenses: currentExpenses,
        totalExpensesGrowth: calculateGrowth(currentExpenses, prevExpenses),
        totalSalaries: currentSalaries,
        totalSalariesGrowth: calculateGrowth(currentSalaries, prevSalaries),
        netProfit: currentNetProfit,
        netProfitGrowth: calculateGrowth(currentNetProfit, prevNetProfit)
      }
    }
  })
)

export const getSalesVsExpensesChart = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (input: GetSalesVsExpensesChartInput): Promise<GetSalesVsExpensesChartOutput> => {
    const { role } = getAuthContext()
    const { currentStart, currentEnd } = parseDateRange(input.startDate, input.endDate)

    const canViewSales = role === UserRole.ADMIN || role === UserRole.SALES_MANAGER
    const canViewExpenses = role === UserRole.ADMIN || role === UserRole.INVENTORY_MANAGER || role === UserRole.HR_MANAGER

    // Initialize daily map
    const dailyMap = new Map<string, ChartDataPoint>()
    let curr = new Date(currentStart)
    while (curr <= currentEnd) {
      const dateStr = curr.toISOString().split('T')[0]
      dailyMap.set(dateStr, { date: dateStr, sales: 0, expenses: 0 })
      curr.setDate(curr.getDate() + 1)
    }

    if (canViewSales) {
      const revenues = await prisma.revenue.findMany({
        where: { revenueDate: { gte: currentStart, lte: currentEnd } },
        select: { revenueDate: true, amount: true }
      })
      revenues.forEach(r => {
        const dStr = r.revenueDate.toISOString().split('T')[0]
        if (dailyMap.has(dStr)) {
          dailyMap.get(dStr)!.sales += r.amount.toNumber()
        }
      })
    }

    if (canViewExpenses) {
      const expenses = await prisma.expense.findMany({
        where: { expenseDate: { gte: currentStart, lte: currentEnd } },
        select: { expenseDate: true, amount: true }
      })
      expenses.forEach(e => {
        const dStr = e.expenseDate.toISOString().split('T')[0]
        if (dailyMap.has(dStr)) {
          dailyMap.get(dStr)!.expenses += e.amount.toNumber()
        }
      })
    }

    return {
      chartData: Array.from(dailyMap.values()).sort((a, b) => a.date.localeCompare(b.date))
    }
  })
)

export const getRecentPaymentActivity = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (): Promise<GetRecentPaymentActivityOutput> => {
    const { role } = getAuthContext()
    
    const canViewInbound = role === UserRole.ADMIN || role === UserRole.SALES_MANAGER
    const canViewOutbound = role === UserRole.ADMIN || role === UserRole.INVENTORY_MANAGER || role === UserRole.HR_MANAGER

    const feed: PaymentActivityItem[] = []

    if (canViewInbound) {
      const inbound = await prisma.customerpayment.findMany({
        take: 20,
        orderBy: { paymentDate: 'desc' },
        include: { customer: { select: { name: true } } }
      })
      inbound.forEach(p => {
        feed.push({
          activity_id: p.id,
          direction: 'INBOUND',
          entity_name: p.customer.name,
          timestamp: p.paymentDate.toISOString(),
          amount: p.amount.toNumber(),
          method: p.paymentMethod as string
        })
      })
    }

    if (canViewOutbound) {
      const outbound = await prisma.supplierpayment.findMany({
        take: 20,
        orderBy: { paymentDate: 'desc' },
        include: { supplier: { select: { name: true } } }
      })
      outbound.forEach(p => {
        feed.push({
          activity_id: p.id,
          direction: 'OUTBOUND',
          entity_name: p.supplier.name,
          timestamp: p.paymentDate.toISOString(),
          amount: p.amount.toNumber(),
          method: p.paymentMethod as string
        })
      })
    }

    // Sort combined feed descending and take top 20
    feed.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    
    return {
      feed: feed.slice(0, 20)
    }
  })
)

export const getInventoryAlerts = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (): Promise<GetInventoryAlertsOutput> => {
    const { role } = getAuthContext()
    const canViewInventory = role === UserRole.ADMIN || role === UserRole.INVENTORY_MANAGER
    
    if (!canViewInventory) {
      return { alerts: [] }
    }

    const alerts: InventoryAlertItem[] = []

    // Fetch Raw Materials below threshold
    const rawMaterials = await prisma.rawmaterial.findMany({
      where: {
        quantity: { lte: prisma.rawmaterial.fields.lowStockThreshold }
      },
      select: { id: true, name: true, materialCode: true, quantity: true, lowStockThreshold: true }
    })

    rawMaterials.forEach(rm => {
      const qty = rm.quantity.toNumber()
      const threshold = rm.lowStockThreshold.toNumber()
      if (qty <= threshold) {
        alerts.push({
          item_id: rm.id,
          item_type: 'RAW_MATERIAL',
          item_name: rm.name,
          item_code: rm.materialCode,
          current_quantity: qty,
          threshold: threshold,
          severity: qty === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK'
        })
      }
    })

    // Fetch Final Products below threshold
    const finalProducts = await prisma.finalproduct.findMany({
      where: {
        quantity: { lte: prisma.finalproduct.fields.lowStockThreshold }
      },
      select: { id: true, name: true, productCode: true, quantity: true, lowStockThreshold: true }
    })

    finalProducts.forEach(fp => {
      const qty = fp.quantity.toNumber()
      const threshold = fp.lowStockThreshold.toNumber()
      if (qty <= threshold) {
        alerts.push({
          item_id: fp.id,
          item_type: 'FINAL_PRODUCT',
          item_name: fp.name,
          item_code: fp.productCode,
          current_quantity: qty,
          threshold: threshold,
          severity: qty === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK'
        })
      }
    })

    // Sort OUT_OF_STOCK first, then by lowest quantity
    alerts.sort((a, b) => {
      if (a.severity === 'OUT_OF_STOCK' && b.severity !== 'OUT_OF_STOCK') return -1
      if (b.severity === 'OUT_OF_STOCK' && a.severity !== 'OUT_OF_STOCK') return 1
      return a.current_quantity - b.current_quantity
    })

    return { alerts }
  })
)

export const getOrderWorkflowSummary = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (): Promise<GetOrderWorkflowSummaryOutput> => {
    const { role } = getAuthContext()
    const canViewSales = role === UserRole.ADMIN || role === UserRole.SALES_MANAGER

    if (!canViewSales) {
      return { summary: [] }
    }

    const groups = await prisma.salesorder.groupBy({
      by: ['status'],
      _count: { id: true }
    })

    const summary: OrderWorkflowItem[] = groups.map(g => ({
      status: g.status as DashboardOrderStatus,
      count: g._count.id
    }))

    return { summary }
  })
)

export const getFloorOperationsSnapshot = requireRole(ALLOWED_DASHBOARD_ROLES)(
  withResult(async (): Promise<GetFloorOperationsSnapshotOutput> => {
    const { role } = getAuthContext()
    const canViewHR = role === UserRole.ADMIN || role === UserRole.HR_MANAGER
    const canViewProduction = role === UserRole.ADMIN || role === UserRole.INVENTORY_MANAGER

    const attendanceSnapshot: AttendanceSnapshot = { present: 0, absent: 0, late: 0, onLeave: 0 }
    const productionSnapshot: ProductionSnapshotItem[] = []

    if (canViewHR) {
      const today = new Date()
      const startOfDay = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 0, 0, 0))
      const endOfDay = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 23, 59, 59, 999))

      const attendanceRecords = await prisma.attendance.groupBy({
        by: ['status'],
        where: { attendanceDate: { gte: startOfDay, lte: endOfDay } },
        _count: { id: true }
      })

      attendanceRecords.forEach(record => {
        if (record.status === 'PRESENT') attendanceSnapshot.present = record._count.id
        if (record.status === 'ABSENT') attendanceSnapshot.absent = record._count.id
        if (record.status === 'LATE') attendanceSnapshot.late = record._count.id
      })

      const employeesOnLeave = await prisma.employee.count({
        where: { status: 'ON_LEAVE' }
      })
      attendanceSnapshot.onLeave = employeesOnLeave
    }

    if (canViewProduction) {
      const activeProductions = await prisma.productionorder.findMany({
        where: { status: { in: ['PLANNED', 'IN_PROGRESS'] } },
        include: { product: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10
      })

      activeProductions.forEach(prod => {
        productionSnapshot.push({
          production_id: prod.id,
          product_name: prod.product.name,
          planned_qty: prod.plannedQuantity.toNumber(),
          produced_qty: prod.producedQuantity.toNumber(),
          status: prod.status as DashboardProductionStatus
        })
      })
    }

    return {
      attendance: attendanceSnapshot,
      production: productionSnapshot
    }
  })
)
