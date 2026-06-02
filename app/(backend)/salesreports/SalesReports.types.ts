'use server'

// ===== Enums =====
/** 收入来源：订单付款(ORDER_PAYMENT) | 手工收入(MANUAL_REVENUE) */
export type RevenueSourceType = 'ORDER_PAYMENT' | 'MANUAL_REVENUE'

/** 订单状态：草稿(DRAFT) | 待定(PENDING) | 已确认(CONFIRMED) | 生产中(IN_PRODUCTION) | 就绪(READY) | 已发货(DELIVERED) | 已完成(COMPLETED) | 已取消(CANCELLED) | 已退货(RETURNED) */
export type OrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** 订单付款状态：未付(UNPAID) | 部分付款(PARTIALLY_PAID) | 已全款(FULLY_PAID) */
export type OrderPaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

// ===== Data Structures =====

export interface RevenueComposition {
  order_payments: number      // aggregated: revenue.amount
  manual_revenue: number      // aggregated: revenue.amount
}

export interface OrderConversionSummary {
  total_orders: number        // aggregated: salesorder count
  converted_orders: number    // aggregated: salesorder count (CONFIRMED, IN_PRODUCTION, READY, DELIVERED, COMPLETED)
  lost_orders: number         // aggregated: salesorder count (CANCELLED, RETURNED)
}

export interface PaymentStatusDistribution {
  fully_paid_amount: number   // aggregated: salesorder.totalAmount
  partially_paid_amount: number // aggregated: salesorder.totalAmount
  unpaid_amount: number       // aggregated: salesorder.totalAmount
}

export interface TimelineDataPoint {
  date: string                // data-from: revenue.revenueDate
  revenue: number             // aggregated: revenue.amount
}

export interface ProductRevenueItem {
  product_id: string          // data-from: finalproduct.id
  product_code: string        // data-from: finalproduct.productCode
  product_name: string        // data-from: finalproduct.name
  total_qty_sold: number      // aggregated: orderitem.quantity
  average_unit_price: number  // aggregated: derived (total_net_revenue / total_qty_sold)
  total_net_revenue: number   // aggregated: orderitem.lineTotal
}

export interface CustomerRevenueItem {
  customer_id: string         // data-from: customer.id
  customer_code: string       // data-from: customer.customerCode
  customer_name: string       // data-from: customer.name
  total_orders: number        // aggregated: salesorder count
  paid_revenue: number        // aggregated: salesorder.paidAmount
  outstanding_balance: number // data-from: customer.remainingBalance
}

// ===== Input / Output =====

export interface GetDashboardSummaryInput {
  start_date: string
  end_date: string
  comparison_start_date?: string
  comparison_end_date?: string
}

export interface GetDashboardSummaryOutput {
  total_revenue: number
  total_revenue_growth: number | null
  revenue_composition: RevenueComposition
  order_conversion: OrderConversionSummary
  payment_distribution: PaymentStatusDistribution
}

export interface GetRevenueTimelineInput {
  start_date: string
  end_date: string
  comparison_start_date?: string
  comparison_end_date?: string
}

export interface GetRevenueTimelineOutput {
  current_period: TimelineDataPoint[]
  comparison_period: TimelineDataPoint[]
}

export interface GetProductRevenueListInput {
  start_date: string
  end_date: string
  page?: number
  page_size?: number
}

export interface GetProductRevenueListOutput {
  list: ProductRevenueItem[]
  total: number
}

export interface GetCustomerRevenueListInput {
  start_date: string
  end_date: string
  page?: number
  page_size?: number
}

export interface GetCustomerRevenueListOutput {
  list: CustomerRevenueItem[]
  total: number
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Functions =====
const calculateGrowth = (current: number, comparison: number): number | null => {
  if (comparison === 0) return current > 0 ? 100 : 0
  return Number((((current - comparison) / comparison) * 100).toFixed(2))
}

const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0]
}

// ===== Actions =====

export const getDashboardSummary = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetDashboardSummaryInput): Promise<GetDashboardSummaryOutput> => {
    const startDate = new Date(input.start_date)
    const endDate = new Date(input.end_date)

    // 1. Revenue Composition (Current Period)
    const revenueAggr = await prisma.revenue.groupBy({
      by: ['sourceType'],
      _sum: { amount: true },
      where: {
        revenueDate: { gte: startDate, lte: endDate }
      }
    })

    let orderPayments = 0
    let manualRevenue = 0
    revenueAggr.forEach(item => {
      const amount = item._sum.amount?.toNumber() ?? 0
      if (item.sourceType === 'ORDER_PAYMENT') orderPayments += amount
      if (item.sourceType === 'MANUAL_REVENUE') manualRevenue += amount
    })
    const totalRevenue = orderPayments + manualRevenue

    // 2. Comparison Period Revenue
    let totalRevenueGrowth: number | null = null
    if (input.comparison_start_date && input.comparison_end_date) {
      const compStartDate = new Date(input.comparison_start_date)
      const compEndDate = new Date(input.comparison_end_date)
      
      const compRevenueAggr = await prisma.revenue.aggregate({
        _sum: { amount: true },
        where: {
          revenueDate: { gte: compStartDate, lte: compEndDate }
        }
      })
      const compTotalRevenue = compRevenueAggr._sum.amount?.toNumber() ?? 0
      totalRevenueGrowth = calculateGrowth(totalRevenue, compTotalRevenue)
    }

    // 3. Order Conversion Summary
    const orderStatusAggr = await prisma.salesorder.groupBy({
      by: ['status'],
      _count: { id: true },
      where: {
        orderDate: { gte: startDate, lte: endDate }
      }
    })

    let totalOrders = 0
    let convertedOrders = 0
    let lostOrders = 0

    const convertedStatuses = ['CONFIRMED', 'IN_PRODUCTION', 'READY', 'DELIVERED', 'COMPLETED']
    const lostStatuses = ['CANCELLED', 'RETURNED']

    orderStatusAggr.forEach(item => {
      const count = item._count.id
      totalOrders += count
      if (convertedStatuses.includes(item.status)) convertedOrders += count
      if (lostStatuses.includes(item.status)) lostOrders += count
    })

    // 4. Order Payment Status Distribution
    const paymentStatusAggr = await prisma.salesorder.groupBy({
      by: ['paymentStatus'],
      _sum: { totalAmount: true },
      where: {
        orderDate: { gte: startDate, lte: endDate },
        status: { notIn: ['CANCELLED', 'RETURNED'] }
      }
    })

    let fullyPaid = 0
    let partiallyPaid = 0
    let unpaid = 0

    paymentStatusAggr.forEach(item => {
      const amount = item._sum.totalAmount?.toNumber() ?? 0
      if (item.paymentStatus === 'FULLY_PAID') fullyPaid += amount
      if (item.paymentStatus === 'PARTIALLY_PAID') partiallyPaid += amount
      if (item.paymentStatus === 'UNPAID') unpaid += amount
    })

    return {
      total_revenue: totalRevenue,
      total_revenue_growth: totalRevenueGrowth,
      revenue_composition: {
        order_payments: orderPayments,
        manual_revenue: manualRevenue
      },
      order_conversion: {
        total_orders: totalOrders,
        converted_orders: convertedOrders,
        lost_orders: lostOrders
      },
      payment_distribution: {
        fully_paid_amount: fullyPaid,
        partially_paid_amount: partiallyPaid,
        unpaid_amount: unpaid
      }
    }
  })
)

export const getRevenueTimeline = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetRevenueTimelineInput): Promise<GetRevenueTimelineOutput> => {
    const startDate = new Date(input.start_date)
    const endDate = new Date(input.end_date)

    const currentRevenues = await prisma.revenue.findMany({
      where: { revenueDate: { gte: startDate, lte: endDate } },
      select: { revenueDate: true, amount: true }
    })

    const aggregateByDate = (records: typeof currentRevenues): TimelineDataPoint[] => {
      const map = new Map<string, number>()
      for (const record of records) {
        const dateStr = formatDate(record.revenueDate)
        const amount = record.amount.toNumber()
        map.set(dateStr, (map.get(dateStr) || 0) + amount)
      }
      return Array.from(map.entries())
        .map(([date, revenue]) => ({ date, revenue }))
        .sort((a, b) => a.date.localeCompare(b.date))
    }

    const currentPeriod = aggregateByDate(currentRevenues)
    let comparisonPeriod: TimelineDataPoint[] = []

    if (input.comparison_start_date && input.comparison_end_date) {
      const compStartDate = new Date(input.comparison_start_date)
      const compEndDate = new Date(input.comparison_end_date)
      
      const compRevenues = await prisma.revenue.findMany({
        where: { revenueDate: { gte: compStartDate, lte: compEndDate } },
        select: { revenueDate: true, amount: true }
      })
      comparisonPeriod = aggregateByDate(compRevenues)
    }

    return {
      current_period: currentPeriod,
      comparison_period: comparisonPeriod
    }
  })
)

export const getProductRevenueList = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetProductRevenueListInput): Promise<GetProductRevenueListOutput> => {
    const page = input.page ?? 1
    const pageSize = input.page_size ?? 20
    const startDate = new Date(input.start_date)
    const endDate = new Date(input.end_date)

    // Fetch products that have active sales orders in the date range
    const products = await prisma.finalproduct.findMany({
      where: {
        orderItems: {
          some: {
            order: {
              orderDate: { gte: startDate, lte: endDate },
              status: { notIn: ['CANCELLED', 'RETURNED', 'DRAFT'] }
            }
          }
        }
      },
      select: {
        id: true,
        productCode: true,
        name: true,
        orderItems: {
          where: {
            order: {
              orderDate: { gte: startDate, lte: endDate },
              status: { notIn: ['CANCELLED', 'RETURNED', 'DRAFT'] }
            }
          },
          select: {
            quantity: true,
            lineTotal: true
          }
        }
      }
    })

    // Aggregate in memory
    const aggregatedList: ProductRevenueItem[] = products.map(product => {
      let totalQty = 0
      let totalRevenue = 0

      for (const item of product.orderItems) {
        totalQty += item.quantity.toNumber()
        totalRevenue += item.lineTotal.toNumber()
      }

      return {
        product_id: product.id,
        product_code: product.productCode,
        product_name: product.name,
        total_qty_sold: totalQty,
        total_net_revenue: totalRevenue,
        average_unit_price: totalQty > 0 ? Number((totalRevenue / totalQty).toFixed(2)) : 0
      }
    })

    // Sort by revenue DESC, then by product name
    aggregatedList.sort((a, b) => {
      if (b.total_net_revenue !== a.total_net_revenue) {
        return b.total_net_revenue - a.total_net_revenue
      }
      return a.product_name.localeCompare(b.product_name)
    })

    // Paginate
    const total = aggregatedList.length
    const skip = (page - 1) * pageSize
    const paginatedList = aggregatedList.slice(skip, skip + pageSize)

    return {
      list: paginatedList,
      total
    }
  })
)

export const getCustomerRevenueList = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerRevenueListInput): Promise<GetCustomerRevenueListOutput> => {
    const page = input.page ?? 1
    const pageSize = input.page_size ?? 20
    const startDate = new Date(input.start_date)
    const endDate = new Date(input.end_date)

    // Fetch customers that have active orders in the date range
    const customers = await prisma.customer.findMany({
      where: {
        orders: {
          some: {
            orderDate: { gte: startDate, lte: endDate },
            status: { notIn: ['CANCELLED', 'RETURNED', 'DRAFT'] }
          }
        }
      },
      select: {
        id: true,
        customerCode: true,
        name: true,
        remainingBalance: true,
        orders: {
          where: {
            orderDate: { gte: startDate, lte: endDate },
            status: { notIn: ['CANCELLED', 'RETURNED', 'DRAFT'] }
          },
          select: {
            paidAmount: true
          }
        }
      }
    })

    // Aggregate in memory
    const aggregatedList: CustomerRevenueItem[] = customers.map(customer => {
      let paidRevenue = 0

      for (const order of customer.orders) {
        paidRevenue += order.paidAmount.toNumber()
      }

      return {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        total_orders: customer.orders.length,
        paid_revenue: paidRevenue,
        outstanding_balance: customer.remainingBalance.toNumber()
      }
    })

    // Sort by paid_revenue DESC, then by customer name
    aggregatedList.sort((a, b) => {
      if (b.paid_revenue !== a.paid_revenue) {
        return b.paid_revenue - a.paid_revenue
      }
      return a.customer_name.localeCompare(b.customer_name)
    })

    // Paginate
    const total = aggregatedList.length
    const skip = (page - 1) * pageSize
    const paginatedList = aggregatedList.slice(skip, skip + pageSize)

    return {
      list: paginatedList,
      total
    }
  })
)
