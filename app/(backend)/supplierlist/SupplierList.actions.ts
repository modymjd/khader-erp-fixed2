'use server'

// ===== Enums =====

/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type SupplierStatus = 'ACTIVE' | 'INACTIVE'

/** 余额筛选：全部(ALL) | 有欠款(HAS_BALANCE) | 已结清(CLEARED) */
export type SupplierBalanceFilter = 'ALL' | 'HAS_BALANCE' | 'CLEARED'

// ===== Data Structures =====

export interface SupplierPerformanceMetrics {
  supplier_delivery_reliability?: number   // data-from: supplier-performanceMetrics.deliveryReliability
  supplier_average_lead_time_days?: number // data-from: supplier-performanceMetrics.averageLeadTimeDays
  supplier_return_rate?: number            // data-from: supplier-performanceMetrics.returnRate
}

export interface SupplierListItem {
  supplier_id: string                                   // data-from: supplier-id
  supplier_code: string                                 // data-from: supplier-supplierCode
  supplier_name: string                                 // data-from: supplier-name
  supplier_phone: string | null                         // data-from: supplier-phone
  supplier_email: string | null                         // data-from: supplier-email
  supplier_material_types: string[]                     // data-from: supplier-materialTypes
  supplier_payment_terms: string | null                 // data-from: supplier-paymentTerms
  supplier_outstanding_balance: number                  // data-from: supplier-outstandingBalance
  supplier_status: SupplierStatus                       // data-from: supplier-status
  supplier_performance_metrics: SupplierPerformanceMetrics | null // data-from: supplier-performanceMetrics
}

export interface SupplierAnalyticsData {
  supplier_total_active: number     // aggregated
  supplier_total_balance: number    // aggregated
  supplier_debt_count: number       // aggregated
  supplier_avg_reliability: number  // aggregated
}

// ===== Input / Output =====

export interface GetSupplierListInput {
  supplier_keyword?: string
  supplier_status?: SupplierStatus
  supplier_material_types?: string[]
  supplier_balance_filter?: SupplierBalanceFilter
  page?: number
  page_size?: number
  sort_by?: 'supplierCode' | 'name' | 'outstandingBalance' | 'createdAt'
  sort_order?: 'asc' | 'desc'
}

export interface GetSupplierListOutput {
  list: SupplierListItem[]
  total: number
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
 * 获取供应商列表
 */
export const getSupplierList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierListInput): Promise<GetSupplierListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    // 构建查询条件
    const where: any = {}

    if (input.supplier_keyword?.trim()) {
      const keyword = input.supplier_keyword.trim()
      where.OR = [
        { supplierCode: { contains: keyword } },
        { name: { contains: keyword } },
        { phone: { contains: keyword } }
      ]
    }

    if (input.supplier_status) {
      where.status = input.supplier_status
    }

    if (input.supplier_balance_filter) {
      if (input.supplier_balance_filter === 'HAS_BALANCE') {
        where.outstandingBalance = { gt: 0 }
      } else if (input.supplier_balance_filter === 'CLEARED') {
        where.outstandingBalance = { equals: 0 }
      }
    }

    if (input.supplier_material_types && input.supplier_material_types.length > 0) {
      where.AND = input.supplier_material_types.map(type => ({
        materialTypes: { array_contains: type }
      }))
    }

    // 排序字段安全校验
    const validSortFields = ['supplierCode', 'name', 'outstandingBalance', 'createdAt']
    const sortBy = validSortFields.includes(input.sort_by as string) ? input.sort_by : 'createdAt'
    const sortOrder = input.sort_order === 'asc' ? 'asc' : 'desc'

    const [total, suppliers] = await Promise.all([
      prisma.supplier.count({ where }),
      prisma.supplier.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: {
          [sortBy as string]: sortOrder
        }
      })
    ])

    const list: SupplierListItem[] = suppliers.map(supplier => {
      let materialTypes: string[] = []
      if (supplier.materialTypes && Array.isArray(supplier.materialTypes)) {
        materialTypes = supplier.materialTypes.map(String)
      }

      let performanceMetrics: SupplierPerformanceMetrics | null = null
      if (supplier.performanceMetrics) {
        performanceMetrics = {
          supplier_delivery_reliability: (supplier.performanceMetrics as any)?.deliveryReliability,
          supplier_average_lead_time_days: (supplier.performanceMetrics as any)?.averageLeadTimeDays,
          supplier_return_rate: (supplier.performanceMetrics as any)?.returnRate
        }
      }

      return {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        supplier_phone: supplier.phone,
        supplier_email: supplier.email,
        supplier_material_types: materialTypes,
        supplier_payment_terms: supplier.paymentTerms,
        supplier_outstanding_balance: supplier.outstandingBalance.toNumber(),
        supplier_status: supplier.status as SupplierStatus,
        supplier_performance_metrics: performanceMetrics
      }
    })

    return {
      list,
      total
    }
  })
)

/**
 * 获取供应商顶部分析数据 (Summary Widget)
 */
export const getSupplierAnalytics = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<SupplierAnalyticsData> => {
    // 依据领域规则，财务分析主要基于真实已过账数据，supplier.outstandingBalance 为准确来源
    const [activeCount, balanceAgg, debtCount, metricsData] = await Promise.all([
      prisma.supplier.count({ where: { status: 'ACTIVE' } }),
      prisma.supplier.aggregate({ _sum: { outstandingBalance: true } }),
      prisma.supplier.count({ where: { outstandingBalance: { gt: 0 } } }),
      prisma.supplier.findMany({
        select: { performanceMetrics: true }
      })
    ])

    const totalBalance = balanceAgg._sum.outstandingBalance?.toNumber() || 0

    // 在内存中计算平均交付可靠性
    let totalReliability = 0
    let reliabilityCount = 0

    metricsData.forEach(item => {
      if (item.performanceMetrics) {
        const metrics = item.performanceMetrics as Record<string, any>
        if (typeof metrics.deliveryReliability === 'number') {
          totalReliability += metrics.deliveryReliability
          reliabilityCount++
        }
      }
    })

    const avgReliability = reliabilityCount > 0 ? (totalReliability / reliabilityCount) : 0

    return {
      supplier_total_active: activeCount,
      supplier_total_balance: totalBalance,
      supplier_debt_count: debtCount,
      supplier_avg_reliability: Number(avgReliability.toFixed(2))
    }
  })
)

/**
 * 获取所有可选的原材料类型 (用于前端筛选下拉框)
 */
export const getSupplierMaterialTypeOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<string[]> => {
    const suppliers = await prisma.supplier.findMany({
      select: { materialTypes: true }
    })

    const typesSet = new Set<string>()
    suppliers.forEach(supplier => {
      if (supplier.materialTypes && Array.isArray(supplier.materialTypes)) {
        supplier.materialTypes.forEach(t => typesSet.add(String(t)))
      }
    })

    return Array.from(typesSet).sort()
  })
)
