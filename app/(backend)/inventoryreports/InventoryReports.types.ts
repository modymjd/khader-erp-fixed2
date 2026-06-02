'use server'

// ===== Enums =====

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

/** 库存流水类型：期初(OPENING_BALANCE) | 采购(PURCHASE) | 生产消耗(PRODUCTION_CONSUMPTION) | 生产产出(PRODUCTION_OUTPUT) | 销售(SALE) | 客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 损耗(DAMAGE) | 调整(ADJUSTMENT) */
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

// ===== Data Structures =====

export interface DashboardKpis {
  total_inventory_value: number       // aggregated: sum of rawmaterial.totalValue + finalproduct.totalValue
  raw_material_value: number          // aggregated: sum of rawmaterial.totalValue
  final_product_value: number         // aggregated: sum of finalproduct.totalValue
  active_low_stock_count: number      // aggregated: count where quantity < lowStockThreshold
  aging_items_count: number           // aggregated: count of items with no movement in last 30 days
  total_transactions: number          // aggregated: count of inventorymovement in date range
}

export interface MovementTrendPoint {
  date: string                        // aggregated: YYYY-MM-DD from inventorymovement.createdAt
  inbound_volume: number              // aggregated: sum of quantity for inbound movements
  outbound_volume: number             // aggregated: sum of quantity for outbound movements
}

export interface AssetAllocationData {
  category_name: string               // data-from: rawmaterial.materialType or finalproduct.category
  total_value: number                 // aggregated: sum of totalValue per category
  item_type: InventoryItemType        // internal-tag
}

export interface LowStockItem {
  item_id: string                     // data-from: rawmaterial.id | finalproduct.id
  item_code: string                   // data-from: rawmaterial.materialCode | finalproduct.productCode
  item_name: string                   // data-from: rawmaterial.name | finalproduct.name
  item_type: InventoryItemType        // aggregated: RAW_MATERIAL | FINAL_PRODUCT
  category: string | null             // data-from: rawmaterial.materialType | finalproduct.category
  current_quantity: number            // data-from: rawmaterial.quantity | finalproduct.quantity
  threshold_limit: number             // data-from: rawmaterial.lowStockThreshold | finalproduct.lowStockThreshold
}

export interface AgingItem {
  item_id: string                     // data-from: rawmaterial.id | finalproduct.id
  item_code: string                   // data-from: rawmaterial.materialCode | finalproduct.productCode
  item_name: string                   // data-from: rawmaterial.name | finalproduct.name
  item_type: InventoryItemType        // aggregated: RAW_MATERIAL | FINAL_PRODUCT
  category: string | null             // data-from: rawmaterial.materialType | finalproduct.category
  current_quantity: number            // data-from: rawmaterial.quantity | finalproduct.quantity
  last_movement_date: string | null   // data-from: inventorymovement.createdAt (max)
  days_idle: number                   // aggregated: current date - last_movement_date
}

// ===== Input / Output =====

export interface GetInventoryKpisInput {
  item_type?: InventoryItemType
  start_date?: string // ISO string
  end_date?: string   // ISO string
}

export interface GetInventoryKpisOutput {
  kpis: DashboardKpis
}

export interface GetStockMovementTrendInput {
  item_type?: InventoryItemType
  start_date?: string
  end_date?: string
}

export interface GetStockMovementTrendOutput {
  trends: MovementTrendPoint[]
}

export interface GetAssetAllocationInput {
  item_type?: InventoryItemType
}

export interface GetAssetAllocationOutput {
  allocation: AssetAllocationData[]
}

export interface GetLowStockAlertsInput {
  item_type?: InventoryItemType
}

export interface GetLowStockAlertsOutput {
  alerts: LowStockItem[]
}

export interface GetAgingItemsInput {
  item_type?: InventoryItemType
}

export interface GetAgingItemsOutput {
  items: AgingItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Helper Constants & Functions =====
const INBOUND_MOVEMENTS: string[] = ['OPENING_BALANCE', 'PURCHASE', 'PRODUCTION_OUTPUT', 'CUSTOMER_RETURN']
const OUTBOUND_MOVEMENTS: string[] = ['PRODUCTION_CONSUMPTION', 'SALE', 'SUPPLIER_RETURN', 'DAMAGE']

const AGING_THRESHOLD_DAYS = 30

function getThirtyDaysAgo(): Date {
  const d = new Date()
  d.setDate(d.getDate() - AGING_THRESHOLD_DAYS)
  return d
}

// ===== Actions =====

/**
 * 获取库存看板核心指标 (Executive KPI Row)
 */
export const getInventoryKpis = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetInventoryKpisInput): Promise<GetInventoryKpisOutput> => {
    let totalRawValue = 0
    let totalFinalValue = 0
    let lowStockCount = 0
    let agingItemsCount = 0

    const thirtyDaysAgo = getThirtyDaysAgo()

    // 1. Raw Materials Data
    if (!input.item_type || input.item_type === 'RAW_MATERIAL') {
      const rawMaterials = await prisma.rawmaterial.findMany({
        select: {
          totalValue: true,
          quantity: true,
          lowStockThreshold: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true }
          }
        }
      })

      for (const rm of rawMaterials) {
        totalRawValue += rm.totalValue.toNumber()
        if (rm.quantity.toNumber() < rm.lowStockThreshold.toNumber()) {
          lowStockCount++
        }
        const lastMovement = rm.inventoryMovements[0]?.createdAt
        if (!lastMovement || lastMovement < thirtyDaysAgo) {
          agingItemsCount++
        }
      }
    }

    // 2. Final Products Data
    if (!input.item_type || input.item_type === 'FINAL_PRODUCT') {
      const finalProducts = await prisma.finalproduct.findMany({
        where: { status: 'ACTIVE' },
        select: {
          totalValue: true,
          quantity: true,
          lowStockThreshold: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true }
          }
        }
      })

      for (const fp of finalProducts) {
        totalFinalValue += fp.totalValue.toNumber()
        if (fp.quantity.toNumber() < fp.lowStockThreshold.toNumber()) {
          lowStockCount++
        }
        const lastMovement = fp.inventoryMovements[0]?.createdAt
        if (!lastMovement || lastMovement < thirtyDaysAgo) {
          agingItemsCount++
        }
      }
    }

    // 3. Transactions Count
    const movementWhere: any = {}
    if (input.item_type) movementWhere.itemType = input.item_type
    if (input.start_date || input.end_date) {
      movementWhere.createdAt = {}
      if (input.start_date) movementWhere.createdAt.gte = new Date(input.start_date)
      if (input.end_date) movementWhere.createdAt.lte = new Date(input.end_date)
    }

    const totalTransactions = await prisma.inventorymovement.count({
      where: movementWhere
    })

    return {
      kpis: {
        total_inventory_value: totalRawValue + totalFinalValue,
        raw_material_value: totalRawValue,
        final_product_value: totalFinalValue,
        active_low_stock_count: lowStockCount,
        aging_items_count: agingItemsCount,
        total_transactions: totalTransactions
      }
    }
  })
)

/**
 * 获取库存流转趋势 (Stock Movement Trend Chart)
 */
export const getStockMovementTrend = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetStockMovementTrendInput): Promise<GetStockMovementTrendOutput> => {
    const where: any = {}
    if (input.item_type) where.itemType = input.item_type
    
    // 如果没有提供日期，默认查询过去30天
    const end = input.end_date ? new Date(input.end_date) : new Date()
    const start = input.start_date ? new Date(input.start_date) : getThirtyDaysAgo()
    
    where.createdAt = { gte: start, lte: end }

    const movements = await prisma.inventorymovement.findMany({
      where,
      select: {
        createdAt: true,
        movementType: true,
        quantity: true
      },
      orderBy: { createdAt: 'asc' }
    })

    const trendMap = new Map<string, MovementTrendPoint>()

    for (const mov of movements) {
      // 归一化为 YYYY-MM-DD
      const dateStr = mov.createdAt.toISOString().split('T')[0]
      if (!trendMap.has(dateStr)) {
        trendMap.set(dateStr, { date: dateStr, inbound_volume: 0, outbound_volume: 0 })
      }
      
      const point = trendMap.get(dateStr)!
      const qty = mov.quantity.toNumber()
      
      if (INBOUND_MOVEMENTS.includes(mov.movementType)) {
        point.inbound_volume += qty
      } else if (OUTBOUND_MOVEMENTS.includes(mov.movementType)) {
        point.outbound_volume += qty
      }
    }

    return {
      trends: Array.from(trendMap.values()).sort((a, b) => a.date.localeCompare(b.date))
    }
  })
)

/**
 * 获取资产分配情况 (Current Stock Summary)
 */
export const getAssetAllocation = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetAssetAllocationInput): Promise<GetAssetAllocationOutput> => {
    const allocation: AssetAllocationData[] = []

    if (!input.item_type || input.item_type === 'RAW_MATERIAL') {
      const rawMaterials = await prisma.rawmaterial.findMany({
        select: { materialType: true, totalValue: true }
      })
      
      const rmMap = new Map<string, number>()
      for (const rm of rawMaterials) {
        const cat = rm.materialType || 'Uncategorized Raw Material'
        rmMap.set(cat, (rmMap.get(cat) || 0) + rm.totalValue.toNumber())
      }
      
      for (const [cat, val] of rmMap.entries()) {
        if (val > 0) {
          allocation.push({ category_name: cat, total_value: val, item_type: 'RAW_MATERIAL' })
        }
      }
    }

    if (!input.item_type || input.item_type === 'FINAL_PRODUCT') {
      const finalProducts = await prisma.finalproduct.findMany({
        where: { status: 'ACTIVE' },
        select: { category: true, totalValue: true }
      })
      
      const fpMap = new Map<string, number>()
      for (const fp of finalProducts) {
        const cat = fp.category || 'Uncategorized Final Product'
        fpMap.set(cat, (fpMap.get(cat) || 0) + fp.totalValue.toNumber())
      }
      
      for (const [cat, val] of fpMap.entries()) {
        if (val > 0) {
          allocation.push({ category_name: cat, total_value: val, item_type: 'FINAL_PRODUCT' })
        }
      }
    }

    // Sort descending by value
    allocation.sort((a, b) => b.total_value - a.total_value)

    return { allocation }
  })
)

/**
 * 获取低库存警告列表 (Low-Stock Alerts List)
 */
export const getLowStockAlerts = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetLowStockAlertsInput): Promise<GetLowStockAlertsOutput> => {
    const alerts: LowStockItem[] = []

    if (!input.item_type || input.item_type === 'RAW_MATERIAL') {
      const rawMaterials = await prisma.rawmaterial.findMany({
        select: {
          id: true,
          materialCode: true,
          name: true,
          materialType: true,
          quantity: true,
          lowStockThreshold: true
        }
      })

      for (const rm of rawMaterials) {
        const qty = rm.quantity.toNumber()
        const threshold = rm.lowStockThreshold.toNumber()
        if (qty < threshold) {
          alerts.push({
            item_id: rm.id,
            item_code: rm.materialCode,
            item_name: rm.name,
            item_type: 'RAW_MATERIAL',
            category: rm.materialType,
            current_quantity: qty,
            threshold_limit: threshold
          })
        }
      }
    }

    if (!input.item_type || input.item_type === 'FINAL_PRODUCT') {
      const finalProducts = await prisma.finalproduct.findMany({
        where: { status: 'ACTIVE' },
        select: {
          id: true,
          productCode: true,
          name: true,
          category: true,
          quantity: true,
          lowStockThreshold: true
        }
      })

      for (const fp of finalProducts) {
        const qty = fp.quantity.toNumber()
        const threshold = fp.lowStockThreshold.toNumber()
        if (qty < threshold) {
          alerts.push({
            item_id: fp.id,
            item_code: fp.productCode,
            item_name: fp.name,
            item_type: 'FINAL_PRODUCT',
            category: fp.category,
            current_quantity: qty,
            threshold_limit: threshold
          })
        }
      }
    }

    // Sort by most critical (largest deficit relative to threshold)
    alerts.sort((a, b) => {
      const aDeficit = a.threshold_limit - a.current_quantity
      const bDeficit = b.threshold_limit - b.current_quantity
      return bDeficit - aDeficit
    })

    return { alerts: alerts.slice(0, 50) } // Return top 50 critical items for dashboard performance
  })
)

/**
 * 获取滞销/未移动库存列表 (Aging & Non-moving Items Summary)
 */
export const getAgingItems = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetAgingItemsInput): Promise<GetAgingItemsOutput> => {
    const agingItems: AgingItem[] = []
    const now = new Date()
    const thirtyDaysAgo = getThirtyDaysAgo()

    if (!input.item_type || input.item_type === 'RAW_MATERIAL') {
      const rawMaterials = await prisma.rawmaterial.findMany({
        where: {
          quantity: { gt: 0 } // Only consider items that actually have stock
        },
        select: {
          id: true,
          materialCode: true,
          name: true,
          materialType: true,
          quantity: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true }
          }
        }
      })

      for (const rm of rawMaterials) {
        const lastMovementDate = rm.inventoryMovements[0]?.createdAt
        if (!lastMovementDate || lastMovementDate < thirtyDaysAgo) {
          const daysIdle = lastMovementDate 
            ? Math.floor((now.getTime() - lastMovementDate.getTime()) / (1000 * 3600 * 24))
            : 999 // Represents "never moved" or deeply aged

          agingItems.push({
            item_id: rm.id,
            item_code: rm.materialCode,
            item_name: rm.name,
            item_type: 'RAW_MATERIAL',
            category: rm.materialType,
            current_quantity: rm.quantity.toNumber(),
            last_movement_date: lastMovementDate ? lastMovementDate.toISOString() : null,
            days_idle: daysIdle
          })
        }
      }
    }

    if (!input.item_type || input.item_type === 'FINAL_PRODUCT') {
      const finalProducts = await prisma.finalproduct.findMany({
        where: {
          status: 'ACTIVE',
          quantity: { gt: 0 }
        },
        select: {
          id: true,
          productCode: true,
          name: true,
          category: true,
          quantity: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true }
          }
        }
      })

      for (const fp of finalProducts) {
        const lastMovementDate = fp.inventoryMovements[0]?.createdAt
        if (!lastMovementDate || lastMovementDate < thirtyDaysAgo) {
          const daysIdle = lastMovementDate 
            ? Math.floor((now.getTime() - lastMovementDate.getTime()) / (1000 * 3600 * 24))
            : 999

          agingItems.push({
            item_id: fp.id,
            item_code: fp.productCode,
            item_name: fp.name,
            item_type: 'FINAL_PRODUCT',
            category: fp.category,
            current_quantity: fp.quantity.toNumber(),
            last_movement_date: lastMovementDate ? lastMovementDate.toISOString() : null,
            days_idle: daysIdle
          })
        }
      }
    }

    // Sort by longest idle time
    agingItems.sort((a, b) => b.days_idle - a.days_idle)

    return { items: agingItems.slice(0, 50) } // Return top 50 for dashboard
  })
)
