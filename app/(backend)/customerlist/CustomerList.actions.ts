'use server'

// ===== Enums =====
/** 
 * 客户状态：激活(ACTIVE) | 停用(INACTIVE) 
 */
export type CustomerStatus = 'ACTIVE' | 'INACTIVE'

/** 
 * 付款状态：已结清(FULLY_PAID) | 部分付款(PARTIALLY_PAID) | 未付款(UNPAID) 
 */
export type CustomerPaymentStatus = 'FULLY_PAID' | 'PARTIALLY_PAID' | 'UNPAID'


// ===== Data Structures =====
export interface CustomerMetrics {
  total_active_customers: number       // aggregated
  total_outstanding_debt: number       // aggregated
  unpaid_accounts_count: number        // aggregated
}

export interface CustomerItem {
  customer_id: string                  // data-from: customer-id
  customer_code: string                // data-from: customer-customerCode
  customer_name: string                // data-from: customer-name
  customer_phone: string | null        // data-from: customer-phone
  customer_category: string | null     // data-from: customer-category
  total_purchased_quantity: number     // data-from: customer-totalPurchasedQuantity
  total_debt: number                   // data-from: customer-remainingBalance
  payment_status: CustomerPaymentStatus// data-from: customer-paymentStatus
  customer_status: CustomerStatus      // data-from: customer-status
}


// ===== Input / Output =====
export interface GetCustomerListInput {
  keyword?: string
  category?: string
  payment_status?: string
  min_debt?: number
  max_debt?: number
  page?: number
  page_size?: number
}

export interface GetCustomerListOutput {
  list: CustomerItem[]
  total: number
  metrics: CustomerMetrics
}

export interface GetCustomerCategoriesOutput {
  categories: string[]
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'


// ===== Actions =====

/**
 * 获取客户列表，并附带全局统计指标
 */
export const getCustomerList = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerListInput): Promise<GetCustomerListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    // 构建查询条件
    const where: any = {}

    if (input.keyword && input.keyword.trim() !== '') {
      where.OR = [
        { customerCode: { contains: input.keyword.trim() } },
        { name: { contains: input.keyword.trim() } },
        { phone: { contains: input.keyword.trim() } },
      ]
    }

    if (input.category && input.category.trim() !== '') {
      where.category = input.category.trim()
    }

    if (input.payment_status && input.payment_status.trim() !== '') {
      // 处理枚举大小写陷阱
      where.paymentStatus = input.payment_status.trim().toUpperCase()
    }

    if (input.min_debt !== undefined || input.max_debt !== undefined) {
      where.remainingBalance = {}
      if (input.min_debt !== undefined) {
        where.remainingBalance.gte = input.min_debt
      }
      if (input.max_debt !== undefined) {
        where.remainingBalance.lte = input.max_debt
      }
    }

    // 并行执行所有查询，包括列表、总数和仪表盘全局统计指标
    const [total, customers, activeCount, debtAgg, unpaidCount] = await Promise.all([
      prisma.customer.count({ where }),
      prisma.customer.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' }
      }),
      // 全局统计：所有活跃客户数
      prisma.customer.count({ where: { status: 'ACTIVE' } }),
      // 全局统计：所有总欠款
      prisma.customer.aggregate({ _sum: { remainingBalance: true } }),
      // 全局统计：所有未付款账户数
      prisma.customer.count({ where: { paymentStatus: 'UNPAID' } })
    ])

    return {
      list: customers.map(c => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        customer_phone: c.phone,
        customer_category: c.category,
        total_purchased_quantity: c.totalPurchasedQuantity.toNumber(),
        total_debt: c.remainingBalance.toNumber(),
        payment_status: c.paymentStatus as CustomerPaymentStatus,
        customer_status: c.status as CustomerStatus,
      })),
      total,
      metrics: {
        total_active_customers: activeCount,
        total_outstanding_debt: debtAgg._sum.remainingBalance ? debtAgg._sum.remainingBalance.toNumber() : 0,
        unpaid_accounts_count: unpaidCount
      }
    }
  })
)

/**
 * 获取所有可用的客户分类，用于列表页的下拉筛选
 */
export const getCustomerCategories = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetCustomerCategoriesOutput> => {
    const result = await prisma.customer.findMany({
      select: { category: true },
      distinct: ['category'],
      where: {
        category: { not: null }
      }
    })

    return {
      categories: result
        .map(r => r.category as string)
        .filter(c => c.trim() !== '')
    }
  })
)
