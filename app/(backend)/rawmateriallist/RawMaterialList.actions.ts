'use server'

// ===== Enums =====
/** Stock Status: Low Stock(LOW_STOCK) | Normal(NORMAL) */
export type StockStatus = 'LOW_STOCK' | 'NORMAL'

// ===== Data Structures =====
export interface SupplierBasicInfo {
  supplier_id: string               // data-from: supplier-id
  supplier_name: string             // data-from: supplier-name
}

export interface RawMaterialItem {
  rawmaterial_id: string                // data-from: rawmaterial-id
  rawmaterial_materialCode: string      // data-from: rawmaterial-materialCode
  rawmaterial_name: string              // data-from: rawmaterial-name
  rawmaterial_materialType: string      // data-from: rawmaterial-materialType
  rawmaterial_measurementUnit: string   // data-from: rawmaterial-measurementUnit
  rawmaterial_quantity: number          // data-from: rawmaterial-quantity
  rawmaterial_unitPrice: number         // data-from: rawmaterial-unitPrice
  rawmaterial_totalValue: number        // data-from: rawmaterial-totalValue
  rawmaterial_lowStockThreshold: number // data-from: rawmaterial-lowStockThreshold
  rawmaterial_supplierId: string | null // data-from: rawmaterial-supplierId
  rawmaterial_stockStatus: StockStatus  // aggregated
  supplier: SupplierBasicInfo | null    // data-from: supplier
}

export interface RawMaterialKpiInsights {
  total_materials_count: number   // aggregated
  total_inventory_value: number   // aggregated
  low_stock_items_count: number   // aggregated
  active_suppliers_count: number  // aggregated
}

// ===== Input / Output =====
export interface GetRawMaterialListInput {
  search_keyword?: string
  filter_materialType?: string
  filter_supplierId?: string
  filter_stockStatus?: StockStatus
  page?: number
  page_size?: number
}

export interface GetRawMaterialListOutput {
  items: RawMaterialItem[]
  total_count: number
  kpi_insights: RawMaterialKpiInsights
}

export interface GetFilterOptionsOutput {
  material_types: string[]
  suppliers: SupplierBasicInfo[]
}

export interface ExportRawMaterialListInput {
  search_keyword?: string
  filter_materialType?: string
  filter_supplierId?: string
  filter_stockStatus?: StockStatus
}

export interface ExportRawMaterialListOutput {
  items: RawMaterialItem[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getRawMaterialList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetRawMaterialListInput): Promise<GetRawMaterialListOutput> => {
    // 1. Calculate global KPIs (unfiltered)
    const allForKpi = await prisma.rawmaterial.findMany({
      select: {
        quantity: true,
        lowStockThreshold: true,
        totalValue: true,
        supplierId: true,
      }
    })

    let total_inventory_value = 0
    let low_stock_items_count = 0
    const activeSuppliers = new Set<string>()

    for (const item of allForKpi) {
      total_inventory_value += item.totalValue.toNumber()
      if (item.quantity.toNumber() < item.lowStockThreshold.toNumber()) {
        low_stock_items_count++
      }
      if (item.supplierId) {
        activeSuppliers.add(item.supplierId)
      }
    }

    const kpi_insights: RawMaterialKpiInsights = {
      total_materials_count: allForKpi.length,
      total_inventory_value,
      low_stock_items_count,
      active_suppliers_count: activeSuppliers.size
    }

    // 2. Fetch filtered data
    const whereClause: any = {}
    if (input.search_keyword) {
      whereClause.OR = [
        { name: { contains: input.search_keyword } },
        { materialCode: { contains: input.search_keyword } }
      ]
    }
    if (input.filter_materialType) {
      whereClause.materialType = input.filter_materialType
    }
    if (input.filter_supplierId) {
      whereClause.supplierId = input.filter_supplierId
    }

    const listData = await prisma.rawmaterial.findMany({
      where: whereClause,
      include: {
        supplier: {
          select: { id: true, name: true }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })

    // 3. Apply memory filters for stockStatus
    const filteredList = listData.filter(item => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber()
      if (input.filter_stockStatus === 'LOW_STOCK') return isLowStock
      if (input.filter_stockStatus === 'NORMAL') return !isLowStock
      return true
    })

    // 4. Pagination
    const page = input.page && input.page > 0 ? input.page : 1
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20
    const total_count = filteredList.length
    const paginatedList = filteredList.slice((page - 1) * pageSize, page * pageSize)

    // 5. Map to Output
    const items = paginatedList.map(item => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber()
      return {
        rawmaterial_id: item.id,
        rawmaterial_materialCode: item.materialCode,
        rawmaterial_name: item.name,
        rawmaterial_materialType: item.materialType,
        rawmaterial_measurementUnit: item.measurementUnit,
        rawmaterial_quantity: item.quantity.toNumber(),
        rawmaterial_unitPrice: item.unitPrice.toNumber(),
        rawmaterial_totalValue: item.totalValue.toNumber(),
        rawmaterial_lowStockThreshold: item.lowStockThreshold.toNumber(),
        rawmaterial_supplierId: item.supplierId,
        rawmaterial_stockStatus: isLowStock ? 'LOW_STOCK' : 'NORMAL' as StockStatus,
        supplier: item.supplier ? {
          supplier_id: item.supplier.id,
          supplier_name: item.supplier.name
        } : null
      }
    })

    return {
      items,
      total_count,
      kpi_insights
    }
  })
)

export const getRawMaterialFilterOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetFilterOptionsOutput> => {
    const types = await prisma.rawmaterial.findMany({
      select: { materialType: true },
      distinct: ['materialType']
    })
    
    const suppliers = await prisma.supplier.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, name: true },
      orderBy: { name: 'asc' }
    })

    return {
      material_types: types.map(t => t.materialType).filter(Boolean),
      suppliers: suppliers.map(s => ({
        supplier_id: s.id,
        supplier_name: s.name
      }))
    }
  })
)

export const exportRawMaterialList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: ExportRawMaterialListInput): Promise<ExportRawMaterialListOutput> => {
    const whereClause: any = {}
    if (input.search_keyword) {
      whereClause.OR = [
        { name: { contains: input.search_keyword } },
        { materialCode: { contains: input.search_keyword } }
      ]
    }
    if (input.filter_materialType) {
      whereClause.materialType = input.filter_materialType
    }
    if (input.filter_supplierId) {
      whereClause.supplierId = input.filter_supplierId
    }

    const listData = await prisma.rawmaterial.findMany({
      where: whereClause,
      include: {
        supplier: {
          select: { id: true, name: true }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })

    const filteredList = listData.filter(item => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber()
      if (input.filter_stockStatus === 'LOW_STOCK') return isLowStock
      if (input.filter_stockStatus === 'NORMAL') return !isLowStock
      return true
    })

    const items = filteredList.map(item => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber()
      return {
        rawmaterial_id: item.id,
        rawmaterial_materialCode: item.materialCode,
        rawmaterial_name: item.name,
        rawmaterial_materialType: item.materialType,
        rawmaterial_measurementUnit: item.measurementUnit,
        rawmaterial_quantity: item.quantity.toNumber(),
        rawmaterial_unitPrice: item.unitPrice.toNumber(),
        rawmaterial_totalValue: item.totalValue.toNumber(),
        rawmaterial_lowStockThreshold: item.lowStockThreshold.toNumber(),
        rawmaterial_supplierId: item.supplierId,
        rawmaterial_stockStatus: isLowStock ? 'LOW_STOCK' : 'NORMAL' as StockStatus,
        supplier: item.supplier ? {
          supplier_id: item.supplier.id,
          supplier_name: item.supplier.name
        } : null
      }
    })

    return { items }
  })
)
