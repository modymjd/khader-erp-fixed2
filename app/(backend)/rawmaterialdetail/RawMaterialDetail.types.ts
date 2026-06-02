'use server'

// ===== Enums =====
/** Timeframe Selection: 7 Days | 30 Days | Year-to-Date */
export type TimeframeSelection = '7D' | '30D' | 'YTD'

/** Inventory Movement Type */
export type InventoryMovementType =
  | 'OPENING_BALANCE'
  | 'PURCHASE'
  | 'PRODUCTION_CONSUMPTION'
  | 'PRODUCTION_OUTPUT'
  | 'SALE'
  | 'CUSTOMER_RETURN'
  | 'SUPPLIER_RETURN'
  | 'DAMAGE'
  | 'ADJUSTMENT'

/** Purchase Payment Status */
export type PurchasePaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

// ===== Data Structures =====
export interface RawMaterialDetailInfo {
  material_id: string             // data-from: rawmaterial-id
  material_code: string           // data-from: rawmaterial-materialCode
  material_name: string           // data-from: rawmaterial-name
  material_type: string           // data-from: rawmaterial-materialType
  measurement_unit: string        // data-from: rawmaterial-measurementUnit
  current_quantity: number        // data-from: rawmaterial-quantity
  unit_price: number              // data-from: rawmaterial-unitPrice
  total_value: number             // data-from: rawmaterial-totalValue
  low_stock_threshold: number     // data-from: rawmaterial-lowStockThreshold
  is_low_stock: boolean           // aggregated
  created_at: string              // data-from: rawmaterial-createdAt
  supplier_id: string | null      // data-from: rawmaterial-supplierId
  supplier_name: string | null    // data-from: supplier-name
  last_purchase_date: string | null // data-from: rawmaterial-lastPurchaseDate
}

export interface ConsumptionChartPoint {
  date_label: string              // aggregated (formatted date)
  consumed_quantity: number       // aggregated (sum of consumedQuantity)
}

export interface ProductionUsageOrder {
  order_id: string                // data-from: productionorder-id
  order_code: string              // data-from: productionorder-productionCode
  product_name: string            // data-from: finalproduct-name
  consumed_quantity: number       // data-from: productionmaterial-consumedQuantity
  completion_date: string | null  // data-from: productionorder-completionDate
}

export interface InventoryMovementLogItem {
  movement_id: string             // data-from: inventorymovement-id
  timestamp: string               // data-from: inventorymovement-createdAt
  movement_type: InventoryMovementType // data-from: inventorymovement-movementType
  quantity_before: number         // data-from: inventorymovement-quantityBefore
  quantity_after: number          // data-from: inventorymovement-quantityAfter
  net_change: number              // aggregated
  source_reference: string | null // data-from: inventorymovement-sourceId
  operator_name: string | null    // data-from: accountuser-fullName
  notes: string | null            // data-from: inventorymovement-notes
}

export interface LinkedPurchaseHistoryItem {
  item_id: string                 // data-from: materialpurchaseitem-id
  purchase_id: string             // data-from: materialpurchase-id
  purchase_code: string           // data-from: materialpurchase-purchaseCode
  purchase_date: string           // data-from: materialpurchase-purchaseDate
  supplier_name: string           // data-from: supplier-name
  purchased_quantity: number      // data-from: materialpurchaseitem-quantity
  line_total: number              // data-from: materialpurchaseitem-lineTotal
  payment_status: PurchasePaymentStatus // data-from: materialpurchase-paymentStatus
}

// ===== Input / Output =====
export interface GetRawMaterialDetailInput {
  material_id: string
}
export interface GetRawMaterialDetailOutput {
  detail: RawMaterialDetailInfo
}

export interface GetConsumptionSummaryInput {
  material_id: string
  timeframe: TimeframeSelection
}
export interface GetConsumptionSummaryOutput {
  chart_data: ConsumptionChartPoint[]
  recent_usage: ProductionUsageOrder[]
}

export interface GetMovementLogInput {
  material_id: string
  date_from?: string
  date_to?: string
  movement_type?: InventoryMovementType
  page: number
  page_size: number
}
export interface GetMovementLogOutput {
  list: InventoryMovementLogItem[]
  total: number
}

export interface GetLinkedPurchasesInput {
  material_id: string
  date_from?: string
  date_to?: string
  page: number
  page_size: number
}
export interface GetLinkedPurchasesOutput {
  list: LinkedPurchaseHistoryItem[]
  total: number
}

export interface LogManualMovementInput {
  material_id: string
  net_change: number
  notes: string
}
export interface LogManualMovementOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helpers =====
function parseDateFilter(dateStr?: string, isEnd?: boolean): Date | undefined {
  if (!dateStr) return undefined
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return undefined
  if (isEnd) {
    // startOfNextDay for exclusive end range
    d.setDate(d.getDate() + 1)
    d.setHours(0, 0, 0, 0)
  } else {
    d.setHours(0, 0, 0, 0)
  }
  return d
}

// ===== Actions =====

/**
 * Fetch core identity & metrics for a specific raw material
 */
export const getRawMaterialDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetRawMaterialDetailInput): Promise<GetRawMaterialDetailOutput> => {
    const material = await prisma.rawmaterial.findUnique({
      where: { id: input.material_id },
      include: { supplier: true }
    })

    if (!material) {
      throw new Error('Raw material not found')
    }

    const currentQty = material.quantity.toNumber()
    const threshold = material.lowStockThreshold.toNumber()

    return {
      detail: {
        material_id: material.id,
        material_code: material.materialCode,
        material_name: material.name,
        material_type: material.materialType,
        measurement_unit: material.measurementUnit,
        current_quantity: currentQty,
        unit_price: material.unitPrice.toNumber(),
        total_value: material.totalValue.toNumber(),
        low_stock_threshold: threshold,
        is_low_stock: currentQty < threshold,
        created_at: material.createdAt.toISOString(),
        supplier_id: material.supplierId,
        supplier_name: material.supplier?.name || null,
        last_purchase_date: material.lastPurchaseDate?.toISOString() || null
      }
    }
  })
)

/**
 * Fetch consumption summary data for trends chart and recent usage list
 */
export const getRawMaterialConsumptionSummary = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetConsumptionSummaryInput): Promise<GetConsumptionSummaryOutput> => {
    const now = new Date()
    let startDate = new Date()
    startDate.setHours(0, 0, 0, 0)

    if (input.timeframe === '7D') {
      startDate.setDate(now.getDate() - 7)
    } else if (input.timeframe === '30D') {
      startDate.setDate(now.getDate() - 30)
    } else if (input.timeframe === 'YTD') {
      startDate = new Date(now.getFullYear(), 0, 1)
    }

    // Fetch related production materials that fall within the timeframe
    const consumptions = await prisma.productionmaterial.findMany({
      where: {
        rawMaterialId: input.material_id,
        consumedQuantity: { gt: 0 },
        productionOrder: {
          productionDate: { gte: startDate }
        }
      },
      include: {
        productionOrder: {
          include: { product: true }
        }
      },
      orderBy: {
        productionOrder: { productionDate: 'asc' }
      }
    })

    // Aggregate for Chart
    const chartMap = new Map<string, number>()
    const recentUsage: ProductionUsageOrder[] = []

    for (const item of consumptions) {
      const dateLabel = item.productionOrder.productionDate.toISOString().split('T')[0]
      const consumedQty = item.consumedQuantity.toNumber()

      // Chart aggregation
      chartMap.set(dateLabel, (chartMap.get(dateLabel) || 0) + consumedQty)

      // Recent usage list (will sort desc later)
      recentUsage.push({
        order_id: item.productionOrder.id,
        order_code: item.productionOrder.productionCode,
        product_name: item.productionOrder.product.name,
        consumed_quantity: consumedQty,
        completion_date: item.productionOrder.completionDate?.toISOString() || null
      })
    }

    const chart_data = Array.from(chartMap.entries()).map(([date_label, consumed_quantity]) => ({
      date_label,
      consumed_quantity
    }))

    // Sort recent usage by most recent completion or production date
    recentUsage.sort((a, b) => {
      const dateA = a.completion_date || ''
      const dateB = b.completion_date || ''
      return dateB.localeCompare(dateA)
    })

    return {
      chart_data,
      recent_usage: recentUsage.slice(0, 20) // Limit to top 20 recent records
    }
  })
)

/**
 * Fetch inventory movement logs for the specified raw material
 */
export const getRawMaterialMovements = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetMovementLogInput): Promise<GetMovementLogOutput> => {
    const page = input.page > 0 ? input.page : 1
    const pageSize = input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    const whereClause: any = {
      rawMaterialId: input.material_id,
      itemType: 'RAW_MATERIAL'
    }

    if (input.movement_type) {
      whereClause.movementType = input.movement_type
    }

    const dateFrom = parseDateFilter(input.date_from, false)
    const dateTo = parseDateFilter(input.date_to, true)
    
    if (dateFrom || dateTo) {
      whereClause.createdAt = {}
      if (dateFrom) whereClause.createdAt.gte = dateFrom
      if (dateTo) whereClause.createdAt.lt = dateTo
    }

    const [total, records] = await Promise.all([
      prisma.inventorymovement.count({ where: whereClause }),
      prisma.inventorymovement.findMany({
        where: whereClause,
        include: { createdBy: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: pageSize
      })
    ])

    const list: InventoryMovementLogItem[] = records.map(record => {
      const qBefore = record.quantityBefore.toNumber()
      const qAfter = record.quantityAfter.toNumber()
      return {
        movement_id: record.id,
        timestamp: record.createdAt.toISOString(),
        movement_type: record.movementType as InventoryMovementType,
        quantity_before: qBefore,
        quantity_after: qAfter,
        net_change: qAfter - qBefore,
        source_reference: record.sourceId || null,
        operator_name: record.createdBy?.fullName || null,
        notes: record.notes || null
      }
    })

    return { list, total }
  })
)

/**
 * Fetch linked purchase history for the raw material
 */
export const getRawMaterialPurchases = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetLinkedPurchasesInput): Promise<GetLinkedPurchasesOutput> => {
    const page = input.page > 0 ? input.page : 1
    const pageSize = input.page_size > 0 ? input.page_size : 20
    const skip = (page - 1) * pageSize

    const whereClause: any = {
      rawMaterialId: input.material_id
    }

    const dateFrom = parseDateFilter(input.date_from, false)
    const dateTo = parseDateFilter(input.date_to, true)

    if (dateFrom || dateTo) {
      whereClause.purchase = { purchaseDate: {} }
      if (dateFrom) whereClause.purchase.purchaseDate.gte = dateFrom
      if (dateTo) whereClause.purchase.purchaseDate.lt = dateTo
    }

    const [total, records] = await Promise.all([
      prisma.materialpurchaseitem.count({ where: whereClause }),
      prisma.materialpurchaseitem.findMany({
        where: whereClause,
        include: {
          purchase: {
            include: { supplier: true }
          }
        },
        orderBy: { purchase: { purchaseDate: 'desc' } },
        skip,
        take: pageSize
      })
    ])

    const list: LinkedPurchaseHistoryItem[] = records.map(record => ({
      item_id: record.id,
      purchase_id: record.purchase.id,
      purchase_code: record.purchase.purchaseCode,
      purchase_date: record.purchase.purchaseDate.toISOString(),
      supplier_name: record.purchase.supplier.name,
      purchased_quantity: record.quantity.toNumber(),
      line_total: record.lineTotal.toNumber(),
      payment_status: record.purchase.paymentStatus as PurchasePaymentStatus
    }))

    return { list, total }
  })
)

/**
 * Log a manual inventory adjustment
 */
export const logManualMovement = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: LogManualMovementInput): Promise<LogManualMovementOutput> => {
    if (input.net_change === 0) {
      throw new Error('Net change must not be zero')
    }

    const { userId } = getAuthContext()

    await prisma.$transaction(async (tx) => {
      // 1. Lock and fetch current material
      const material = await tx.rawmaterial.findUnique({
        where: { id: input.material_id }
      })

      if (!material) {
        throw new Error('Raw material not found')
      }

      const qBefore = material.quantity.toNumber()
      const qAfter = qBefore + input.net_change

      if (qAfter < 0) {
        throw new Error('Adjustment cannot result in negative inventory')
      }

      // 2. Update material quantity and value
      const newTotalValue = (qAfter * material.unitPrice.toNumber())
      const updatedMaterial = await tx.rawmaterial.update({
        where: { id: material.id },
        data: { 
          quantity: qAfter,
          totalValue: newTotalValue
        }
      })

      // 3. Create inventory movement
      const movement = await tx.inventorymovement.create({
        data: {
          itemType: 'RAW_MATERIAL',
          movementType: 'ADJUSTMENT',
          rawMaterialId: material.id,
          quantity: Math.abs(input.net_change),
          quantityBefore: qBefore,
          quantityAfter: qAfter,
          sourceType: 'MANUAL',
          sourceId: null,
          notes: input.notes,
          createdById: userId
        }
      })

      // 4. Create Audit Log
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'UPDATE',
          entityType: 'rawmaterial',
          entityId: material.id,
          oldValue: { quantity: qBefore, totalValue: material.totalValue.toNumber() },
          newValue: { quantity: qAfter, totalValue: newTotalValue }
        }
      })

      // 5. Evaluate Low Stock Threshold and notify
      if (qAfter < updatedMaterial.lowStockThreshold.toNumber()) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `Raw material ${updatedMaterial.name} is below the threshold. Current quantity: ${qAfter} ${updatedMaterial.measurementUnit}.`,
            relatedType: 'rawmaterial',
            relatedId: material.id
          }
        })
      }
    })

    return { success: true }
  })
)
