'use server'

// ===== Enums =====

/** 产品状态：激活(ACTIVE) | 停用(INACTIVE) | 停售(DISCONTINUED) */
export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'

/** 库存变化类型：期初(OPENING_BALANCE) | 采购(PURCHASE) | 生产消耗(PRODUCTION_CONSUMPTION) | 生产产出(PRODUCTION_OUTPUT) | 销售(SALE) | 客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 损耗(DAMAGE) | 调整(ADJUSTMENT) */
export type MovementType = 'OPENING_BALANCE' | 'PURCHASE' | 'PRODUCTION_CONSUMPTION' | 'PRODUCTION_OUTPUT' | 'SALE' | 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'DAMAGE' | 'ADJUSTMENT'

/** 生产状态：已计划(PLANNED) | 进行中(IN_PROGRESS) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

/** 订单状态：草稿(DRAFT) | 待处理(PENDING) | 已确认(CONFIRMED) | 生产中(IN_PRODUCTION) | 备好(READY) | 已发货(DELIVERED) | 已完成(COMPLETED) | 已取消(CANCELLED) | 已退货(RETURNED) */
export type OrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** 退货类型：客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 内部退货/损耗(INTERNAL_RETURN) */
export type ReturnType = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN'

/** 退货单状态：草稿(DRAFT) | 已处理(PROCESSED) | 已取消(CANCELLED) */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'

// ===== Data Structures =====

export interface FinalProductProfile {
  product_id: string                    // data-from: finalproduct-id
  product_code: string                  // data-from: finalproduct-productCode
  product_name: string                  // data-from: finalproduct-name
  product_category: string | null       // data-from: finalproduct-category
  product_quantity: number              // data-from: finalproduct-quantity
  product_unit_price: number            // data-from: finalproduct-unitPrice
  product_total_value: number           // data-from: finalproduct-totalValue
  product_low_stock_threshold: number   // data-from: finalproduct-lowStockThreshold
  product_status: ProductStatus         // data-from: finalproduct-status
}

export interface MovementItem {
  movement_id: string                   // data-from: inventorymovement-id
  movement_date: string                 // data-from: inventorymovement-createdAt
  movement_type: MovementType           // data-from: inventorymovement-movementType
  movement_quantity_change: number      // data-from: inventorymovement-quantity
  movement_quantity_after: number       // data-from: inventorymovement-quantityAfter
  source_id: string | null              // data-from: inventorymovement-sourceId
  movement_notes: string | null         // data-from: inventorymovement-notes
}

export interface ProductionOrderItem {
  production_order_id: string           // data-from: productionorder-id
  production_code: string               // data-from: productionorder-productionCode
  production_date: string               // data-from: productionorder-productionDate
  planned_quantity: number              // data-from: productionorder-plannedQuantity
  produced_quantity: number             // data-from: productionorder-producedQuantity
  waste_quantity: number                // data-from: productionorder-wasteQuantity
  production_status: ProductionStatus   // data-from: productionorder-status
}

export interface SalesHistoryItem {
  order_item_id: string                 // data-from: orderitem-id
  order_id: string                      // data-from: salesorder-id
  order_code: string                    // data-from: salesorder-orderCode
  customer_name: string                 // data-from: customer-name
  order_date: string                    // data-from: salesorder-orderDate
  quantity_sold: number                 // data-from: orderitem-quantity
  unit_price: number                    // data-from: orderitem-unitPrice
  line_total: number                    // data-from: orderitem-lineTotal
  order_status: OrderStatus             // data-from: salesorder-status
}

export interface ReturnsHistoryItem {
  return_item_id: string                // data-from: returndocitem-id
  return_id: string                     // data-from: returndoc-id
  return_code: string                   // data-from: returndoc-returnCode
  return_date: string                   // data-from: returndoc-returnDate
  return_type: ReturnType               // data-from: returndoc-type
  quantity_returned: number             // data-from: returndocitem-quantity
  line_impact: number                   // data-from: returndocitem-lineImpact
  return_status: ReturnStatus           // data-from: returndoc-status
  return_reason: string                 // data-from: returndoc-reason
}

// ===== Input / Output =====

export interface GetFinalProductProfileInput {
  product_id: string
}

export interface GetFinalProductProfileOutput {
  profile: FinalProductProfile
}

export interface GetFinalProductMovementsInput {
  product_id: string
  page?: number
  page_size?: number
}

export interface GetFinalProductMovementsOutput {
  list: MovementItem[]
  total: number
}

export interface GetFinalProductProductionOrdersInput {
  product_id: string
  page?: number
  page_size?: number
}

export interface GetFinalProductProductionOrdersOutput {
  list: ProductionOrderItem[]
  total: number
}

export interface GetFinalProductSalesHistoryInput {
  product_id: string
  page?: number
  page_size?: number
}

export interface GetFinalProductSalesHistoryOutput {
  list: SalesHistoryItem[]
  total: number
}

export interface GetFinalProductReturnsHistoryInput {
  product_id: string
  page?: number
  page_size?: number
}

export interface GetFinalProductReturnsHistoryOutput {
  list: ReturnsHistoryItem[]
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

export const getFinalProductProfile = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductProfileInput): Promise<GetFinalProductProfileOutput> => {
    const product = await prisma.finalproduct.findUnique({
      where: { id: input.product_id }
    })

    if (!product) {
      throw new Error('Product not found')
    }

    return {
      profile: {
        product_id: product.id,
        product_code: product.productCode,
        product_name: product.name,
        product_category: product.category,
        product_quantity: product.quantity.toNumber(),
        product_unit_price: product.unitPrice.toNumber(),
        product_total_value: product.totalValue.toNumber(),
        product_low_stock_threshold: product.lowStockThreshold.toNumber(),
        product_status: product.status as ProductStatus
      }
    }
  })
)

export const getFinalProductMovements = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductMovementsInput): Promise<GetFinalProductMovementsOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const [total, records] = await prisma.$transaction([
      prisma.inventorymovement.count({
        where: { finalProductId: input.product_id }
      }),
      prisma.inventorymovement.findMany({
        where: { finalProductId: input.product_id },
        orderBy: { createdAt: 'desc' },
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(record => ({
        movement_id: record.id,
        movement_date: record.createdAt.toISOString(),
        movement_type: record.movementType as MovementType,
        movement_quantity_change: record.quantity.toNumber(),
        movement_quantity_after: record.quantityAfter.toNumber(),
        source_id: record.sourceId,
        movement_notes: record.notes
      }))
    }
  })
)

export const getFinalProductProductionOrders = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductProductionOrdersInput): Promise<GetFinalProductProductionOrdersOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const [total, records] = await prisma.$transaction([
      prisma.productionorder.count({
        where: { productId: input.product_id }
      }),
      prisma.productionorder.findMany({
        where: { productId: input.product_id },
        orderBy: { createdAt: 'desc' },
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(record => ({
        production_order_id: record.id,
        production_code: record.productionCode,
        production_date: record.productionDate.toISOString(),
        planned_quantity: record.plannedQuantity.toNumber(),
        produced_quantity: record.producedQuantity.toNumber(),
        waste_quantity: record.wasteQuantity.toNumber(),
        production_status: record.status as ProductionStatus
      }))
    }
  })
)

export const getFinalProductSalesHistory = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductSalesHistoryInput): Promise<GetFinalProductSalesHistoryOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const [total, records] = await prisma.$transaction([
      prisma.orderitem.count({
        where: { productId: input.product_id }
      }),
      prisma.orderitem.findMany({
        where: { productId: input.product_id },
        include: {
          order: {
            include: {
              customer: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(record => ({
        order_item_id: record.id,
        order_id: record.order.id,
        order_code: record.order.orderCode,
        customer_name: record.order.customer.name,
        order_date: record.order.orderDate.toISOString(),
        quantity_sold: record.quantity.toNumber(),
        unit_price: record.unitPrice.toNumber(),
        line_total: record.lineTotal.toNumber(),
        order_status: record.order.status as OrderStatus
      }))
    }
  })
)

export const getFinalProductReturnsHistory = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductReturnsHistoryInput): Promise<GetFinalProductReturnsHistoryOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const [total, records] = await prisma.$transaction([
      prisma.returndocitem.count({
        where: { finalProductId: input.product_id }
      }),
      prisma.returndocitem.findMany({
        where: { finalProductId: input.product_id },
        include: {
          returnDoc: true
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take
      })
    ])

    return {
      total,
      list: records.map(record => ({
        return_item_id: record.id,
        return_id: record.returnDoc.id,
        return_code: record.returnDoc.returnCode,
        return_date: record.returnDoc.returnDate.toISOString(),
        return_type: record.returnDoc.type as ReturnType,
        quantity_returned: record.quantity.toNumber(),
        line_impact: record.lineImpact.toNumber(),
        return_status: record.returnDoc.status as ReturnStatus,
        return_reason: record.returnDoc.reason
      }))
    }
  })
)
