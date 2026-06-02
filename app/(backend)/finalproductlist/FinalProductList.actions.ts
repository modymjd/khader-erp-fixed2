'use server'

// ===== Enums =====

/** 
 * Status of the Final Product 
 * ACTIVE: Normal product 
 * INACTIVE: Temporarily suspended 
 * DISCONTINUED: Permanently stopped 
 */
export type FinalProductStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'

/** 
 * Derived Inventory Health Status 
 * NORMAL: Quantity is above or equal to threshold 
 * LOW_STOCK: Quantity is above 0 but below threshold 
 * OUT_OF_STOCK: Quantity is 0 or below 
 */
export type StockLevel = 'NORMAL' | 'LOW_STOCK' | 'OUT_OF_STOCK'

/** 
 * Filter options for stock level 
 */
export type StockLevelFilter = 'ALL' | 'NORMAL' | 'LOW_STOCK' | 'OUT_OF_STOCK'


// ===== Data Structures =====

export interface FinalProductItem {
  finalproduct_id: string                 // data-from: finalproduct-id
  finalproduct_productCode: string        // data-from: finalproduct-productCode
  finalproduct_name: string               // data-from: finalproduct-name
  finalproduct_category: string | null    // data-from: finalproduct-category
  finalproduct_unitPrice: number          // data-from: finalproduct-unitPrice
  finalproduct_totalValue: number         // data-from: finalproduct-totalValue
  finalproduct_quantity: number           // data-from: finalproduct-quantity
  finalproduct_lowStockThreshold: number  // data-from: finalproduct-lowStockThreshold
  finalproduct_status: FinalProductStatus // data-from: finalproduct-status
  finalproduct_stockHealth: StockLevel    // aggregated
}


// ===== Input / Output =====

export interface GetFinalProductListInput {
  keyword?: string
  category?: string
  status?: FinalProductStatus
  stockLevel?: StockLevelFilter
  page?: number
  pageSize?: number
}

export interface GetFinalProductListOutput {
  list: FinalProductItem[]
  total: number
}

export interface GetFinalProductKPIsOutput {
  kpi_totalActive: number          // aggregated
  kpi_totalDiscontinued: number    // aggregated
  kpi_lowStockCount: number        // aggregated
  kpi_totalFinancialValue: number  // aggregated
}

export interface GetFinalProductCategoriesOutput {
  categories: string[]             // aggregated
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
 * Get a paginated list of Final Products with filtering and search
 */
export const getFinalProductList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductListInput): Promise<GetFinalProductListOutput> => {
    const {
      keyword,
      category,
      status,
      stockLevel = 'ALL',
      page = 1,
      pageSize = 20
    } = input

    // 1. Fetch from DB with standard filters
    // Using Prisma's standard where clause for DB-supported filters
    const products = await prisma.finalproduct.findMany({
      where: {
        ...(keyword ? {
          OR: [
            { productCode: { contains: keyword } },
            { name: { contains: keyword } }
          ]
        } : {}),
        ...(category ? { category } : {}),
        ...(status ? { status: status as any } : {})
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // 2. Process derived fields and apply complex filtering (like Stock Level) in memory
    // This ensures stability since Prisma doesn't natively support comparing two columns in `where` cleanly without raw SQL.
    let processedList: FinalProductItem[] = []

    for (const p of products) {
      const qty = p.quantity.toNumber()
      const threshold = p.lowStockThreshold.toNumber()
      
      let health: StockLevel = 'NORMAL'
      if (qty <= 0) {
        health = 'OUT_OF_STOCK'
      } else if (qty < threshold) {
        health = 'LOW_STOCK'
      }

      // Apply Stock Level Filter
      if (stockLevel !== 'ALL' && stockLevel !== health) {
        continue
      }

      processedList.push({
        finalproduct_id: p.id,
        finalproduct_productCode: p.productCode,
        finalproduct_name: p.name,
        finalproduct_category: p.category,
        finalproduct_unitPrice: p.unitPrice.toNumber(),
        finalproduct_totalValue: p.totalValue.toNumber(),
        finalproduct_quantity: qty,
        finalproduct_lowStockThreshold: threshold,
        finalproduct_status: p.status as FinalProductStatus,
        finalproduct_stockHealth: health
      })
    }

    // 3. Apply Pagination
    const total = processedList.length
    const paginatedList = processedList.slice((page - 1) * pageSize, page * pageSize)

    return {
      list: paginatedList,
      total
    }
  })
)

/**
 * Get KPI dashboard metrics for Final Products
 */
export const getFinalProductKPIs = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetFinalProductKPIsOutput> => {
    const allProducts = await prisma.finalproduct.findMany({
      select: {
        status: true,
        quantity: true,
        lowStockThreshold: true,
        totalValue: true
      }
    })

    let totalActive = 0
    let totalDiscontinued = 0
    let lowStockCount = 0
    let totalFinancialValue = 0

    for (const p of allProducts) {
      // Commercial Status logic
      if (p.status === 'ACTIVE') {
        totalActive++
      } else if (p.status === 'DISCONTINUED') {
        totalDiscontinued++
      }

      // Stock Alert logic (LOW_STOCK specifically means 0 < quantity < threshold)
      const qty = p.quantity.toNumber()
      const threshold = p.lowStockThreshold.toNumber()
      if (qty > 0 && qty < threshold) {
        lowStockCount++
      }

      // Financial Valuation logic (only active/inactive products in stock typically count, but we sum all physical value)
      totalFinancialValue += p.totalValue.toNumber()
    }

    return {
      kpi_totalActive: totalActive,
      kpi_totalDiscontinued: totalDiscontinued,
      kpi_lowStockCount: lowStockCount,
      kpi_totalFinancialValue: totalFinancialValue
    }
  })
)

/**
 * Get distinct categories for the filter dropdown
 */
export const getFinalProductCategoryOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetFinalProductCategoriesOutput> => {
    const records = await prisma.finalproduct.findMany({
      where: {
        category: {
          not: null
        }
      },
      select: {
        category: true
      },
      distinct: ['category']
    })

    const categories = records
      .map(r => r.category)
      .filter((c): c is string => c !== null && c.trim() !== '')

    return {
      categories
    }
  })
)
