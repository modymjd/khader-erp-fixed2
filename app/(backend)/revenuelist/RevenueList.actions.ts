'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====
/** 收入来源类型：订单付款(ORDER_PAYMENT) | 手工收入(MANUAL_REVENUE) */
export type RevenueSourceTypeEnum = 'ORDER_PAYMENT' | 'MANUAL_REVENUE'

/** 支付方式：现金(CASH) | 银行转账(BANK_TRANSFER) | 银行卡(CARD) | 支票(CHEQUE) | 移动钱包(MOBILE_WALLET) | 其他(OTHER) */
export type PaymentMethodEnum = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** 支付状态：已全额支付(FULLY_PAID) | 部分支付(PARTIALLY_PAID) | 未支付(UNPAID) */
export type PaymentStatusEnum = 'FULLY_PAID' | 'PARTIALLY_PAID' | 'UNPAID'

// ===== Data Structures =====
export interface RevenueItem {
  revenue_id: string                 // data-from: revenue-id
  revenue_code: string               // data-from: revenue-revenueCode
  revenue_date: string               // data-from: revenue-revenueDate
  source_type: RevenueSourceTypeEnum // data-from: revenue-sourceType
  source_reference: string           // aggregated (derived from customerpayment reference or order code)
  order_id: string | null            // aggregated (linked order id for navigation)
  description: string                // data-from: revenue-description
  amount: number                     // data-from: revenue-amount
  payment_method: PaymentMethodEnum | null // data-from: revenue-paymentMethod
  payment_status: PaymentStatusEnum  // aggregated (derived from linked order or implicitly FULLY_PAID for manual)
}

export interface RevenueSummary {
  total_revenue: number              // aggregated
  order_revenue: number              // aggregated
  manual_revenue: number             // aggregated
}

// ===== Input / Output =====
export interface GetRevenueListInput {
  keyword?: string
  sourceType?: RevenueSourceTypeEnum
  startDate?: string
  endDate?: string
  paymentMethod?: PaymentMethodEnum
  paymentStatus?: PaymentStatusEnum
  page?: number
  page_size?: number
}

export interface GetRevenueListOutput {
  list: RevenueItem[]
  total: number
  summary: RevenueSummary
}

// ===== Actions =====
export const getRevenueList = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetRevenueListInput): Promise<GetRevenueListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20

    const andConditions: any[] = []

    if (input.keyword) {
      andConditions.push({
        OR: [
          { revenueCode: { contains: input.keyword } },
          { description: { contains: input.keyword } },
          { customerPayment: { reference: { contains: input.keyword } } },
          { customerPayment: { paymentCode: { contains: input.keyword } } },
        ]
      })
    }

    if (input.sourceType) {
      andConditions.push({ sourceType: input.sourceType })
    }

    if (input.paymentMethod) {
      andConditions.push({ paymentMethod: input.paymentMethod })
    }

    if (input.paymentStatus) {
      if (input.paymentStatus === 'FULLY_PAID') {
        // Manual revenues are implicitly fully paid as they represent realized direct income
        andConditions.push({
          OR: [
            { sourceType: 'MANUAL_REVENUE' },
            {
              customerPayment: {
                allocations: {
                  some: { order: { paymentStatus: 'FULLY_PAID' } }
                }
              }
            }
          ]
        })
      } else {
        andConditions.push({
          customerPayment: {
            allocations: {
              some: { order: { paymentStatus: input.paymentStatus } }
            }
          }
        })
      }
    }

    if (input.startDate || input.endDate) {
      const dateCondition: any = {}
      if (input.startDate) {
        dateCondition.gte = new Date(input.startDate)
      }
      if (input.endDate) {
        const end = new Date(input.endDate)
        end.setUTCHours(23, 59, 59, 999) // Cover the whole end day
        dateCondition.lte = end
      }
      andConditions.push({ revenueDate: dateCondition })
    }

    const where = andConditions.length > 0 ? { AND: andConditions } : {}

    const [total, records, summaryGroups] = await Promise.all([
      prisma.revenue.count({ where }),
      prisma.revenue.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { revenueDate: 'desc' },
        include: {
          customerPayment: {
            include: {
              allocations: {
                include: {
                  order: true
                }
              }
            }
          }
        }
      }),
      prisma.revenue.groupBy({
        by: ['sourceType'],
        where,
        _sum: { amount: true }
      })
    ])

    // Compute Summary
    let totalRevenue = 0
    let orderRevenue = 0
    let manualRevenue = 0

    for (const group of summaryGroups) {
      const amt = group._sum.amount?.toNumber() || 0
      totalRevenue += amt
      if (group.sourceType === 'ORDER_PAYMENT') {
        orderRevenue += amt
      } else if (group.sourceType === 'MANUAL_REVENUE') {
        manualRevenue += amt
      }
    }

    // Map Records
    const list: RevenueItem[] = records.map(r => {
      let order_id: string | null = null
      let source_reference = r.customerPayment?.reference || r.customerPayment?.paymentCode || ''
      let payment_status: PaymentStatusEnum = 'FULLY_PAID' // Default to fully paid for manual entries

      if (r.sourceType === 'ORDER_PAYMENT' && r.customerPayment) {
        const firstAllocation = r.customerPayment.allocations?.[0]
        if (firstAllocation?.order) {
          order_id = firstAllocation.order.id
          if (!source_reference) {
            source_reference = firstAllocation.order.orderCode
          }
          payment_status = firstAllocation.order.paymentStatus as PaymentStatusEnum
        }
      } else {
        if (!source_reference) {
          source_reference = r.revenueCode
        }
      }

      return {
        revenue_id: r.id,
        revenue_code: r.revenueCode,
        revenue_date: r.revenueDate.toISOString(),
        source_type: r.sourceType as RevenueSourceTypeEnum,
        source_reference,
        order_id,
        description: r.description,
        amount: r.amount.toNumber(),
        payment_method: r.paymentMethod as PaymentMethodEnum | null,
        payment_status
      }
    })

    return {
      list,
      total,
      summary: {
        total_revenue: totalRevenue,
        order_revenue: orderRevenue,
        manual_revenue: manualRevenue
      }
    }
  })
)
