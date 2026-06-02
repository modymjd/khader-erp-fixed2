'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 生产状态：计划中(PLANNED) | 生产中(IN_PROGRESS) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====

export interface ProductionOrderListItem {
  productionOrder_id: string              // data-from: productionorder-id
  productionOrder_code: string            // data-from: productionorder-productionCode
  product_id: string                      // data-from: productionorder-productId
  product_name: string                    // data-from: finalproduct-name
  productionOrder_status: ProductionStatus// data-from: productionorder-status
  productionOrder_plannedQuantity: number // data-from: productionorder-plannedQuantity
  productionOrder_producedQuantity: number// data-from: productionorder-producedQuantity
  productionOrder_wasteQuantity: number   // data-from: productionorder-wasteQuantity
  productionOrder_date: string            // data-from: productionorder-productionDate
  productionOrder_completionDate: string | null // data-from: productionorder-completionDate
}

export interface ProductionOrderSummary {
  planned_count: number          // aggregated
  planned_volume: number         // aggregated
  inProgress_count: number       // aggregated
  inProgress_volume: number      // aggregated
  completed_count: number        // aggregated
  completed_volume: number       // aggregated
  cancelled_count: number        // aggregated
  cancelled_volume: number       // aggregated
}

export interface FinalProductOption {
  product_id: string             // data-from: finalproduct-id
  product_name: string           // data-from: finalproduct-name
}

// ===== Input / Output =====

export interface GetProductionOrderListInput {
  searchKeyword?: string
  status?: ProductionStatus
  productId?: string
  startDate?: string
  endDate?: string
  page?: number
  pageSize?: number
}

export interface GetProductionOrderListOutput {
  list: ProductionOrderListItem[]
  total: number
}

export interface GetProductionOrderSummaryInput {
  status?: ProductionStatus
  productId?: string
  startDate?: string
  endDate?: string
}

export interface GetProductionOrderSummaryOutput {
  summary: ProductionOrderSummary
}

export interface GetFinalProductsOutput {
  products: FinalProductOption[]
}


// ===== Actions =====

/**
 * 获取用于下拉筛选的成品列表
 */
export const getFinalProductOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetFinalProductsOutput> => {
    const products = await prisma.finalproduct.findMany({
      select: {
        id: true,
        name: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return {
      products: products.map(p => ({
        product_id: p.id,
        product_name: p.name
      }))
    }
  })
)

/**
 * 获取生产订单状态统计概览
 */
export const getProductionOrderSummary = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetProductionOrderSummaryInput): Promise<GetProductionOrderSummaryOutput> => {
    const where: any = {}

    if (input.status) {
      where.status = input.status.toUpperCase()
    }
    if (input.productId) {
      where.productId = input.productId
    }
    if (input.startDate || input.endDate) {
      where.productionDate = {}
      if (input.startDate) {
        where.productionDate.gte = new Date(input.startDate)
      }
      if (input.endDate) {
        where.productionDate.lte = new Date(input.endDate)
      }
    }

    const [plannedAggr, inProgressAggr, completedAggr, cancelledAggr] = await Promise.all([
      prisma.productionorder.aggregate({
        where: { ...where, status: 'PLANNED' },
        _count: { id: true },
        _sum: { plannedQuantity: true }
      }),
      prisma.productionorder.aggregate({
        where: { ...where, status: 'IN_PROGRESS' },
        _count: { id: true },
        _sum: { plannedQuantity: true } // "active volume" is represented by planned volume during progress
      }),
      prisma.productionorder.aggregate({
        where: { ...where, status: 'COMPLETED' },
        _count: { id: true },
        _sum: { producedQuantity: true }
      }),
      prisma.productionorder.aggregate({
        where: { ...where, status: 'CANCELLED' },
        _count: { id: true },
        _sum: { wasteQuantity: true }
      })
    ])

    return {
      summary: {
        planned_count: plannedAggr._count.id,
        planned_volume: plannedAggr._sum.plannedQuantity?.toNumber() || 0,
        inProgress_count: inProgressAggr._count.id,
        inProgress_volume: inProgressAggr._sum.plannedQuantity?.toNumber() || 0,
        completed_count: completedAggr._count.id,
        completed_volume: completedAggr._sum.producedQuantity?.toNumber() || 0,
        cancelled_count: cancelledAggr._count.id,
        cancelled_volume: cancelledAggr._sum.wasteQuantity?.toNumber() || 0
      }
    }
  })
)

/**
 * 获取生产订单列表（分页）
 */
export const getProductionOrderList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetProductionOrderListInput): Promise<GetProductionOrderListOutput> => {
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20
    const skip = (page - 1) * pageSize

    const where: any = {}

    if (input.searchKeyword?.trim()) {
      where.productionCode = {
        contains: input.searchKeyword.trim()
      }
    }
    if (input.status) {
      where.status = input.status.toUpperCase()
    }
    if (input.productId) {
      where.productId = input.productId
    }
    if (input.startDate || input.endDate) {
      where.productionDate = {}
      if (input.startDate) {
        where.productionDate.gte = new Date(input.startDate)
      }
      if (input.endDate) {
        where.productionDate.lte = new Date(input.endDate)
      }
    }

    const [total, records] = await Promise.all([
      prisma.productionorder.count({ where }),
      prisma.productionorder.findMany({
        where,
        include: {
          product: {
            select: { name: true }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: pageSize
      })
    ])

    const list: ProductionOrderListItem[] = records.map(record => ({
      productionOrder_id: record.id,
      productionOrder_code: record.productionCode,
      product_id: record.productId,
      product_name: record.product.name,
      productionOrder_status: record.status as ProductionStatus,
      productionOrder_plannedQuantity: record.plannedQuantity.toNumber(),
      productionOrder_producedQuantity: record.producedQuantity.toNumber(),
      productionOrder_wasteQuantity: record.wasteQuantity.toNumber(),
      productionOrder_date: record.productionDate.toISOString(),
      productionOrder_completionDate: record.completionDate ? record.completionDate.toISOString() : null
    }))

    return {
      list,
      total
    }
  })
)
