'use server'

// ===== Enums =====
/** 
 * Status: Active(ACTIVE) | Inactive(INACTIVE) | Discontinued(DISCONTINUED) 
 */
export type FinalProductStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'

// ===== Data Structures =====
// No complex nested data structures needed for this page

// ===== Input / Output =====
export interface CreateFinalProductInput {
  finalproduct_code?: string
  finalproduct_name: string
  finalproduct_category?: string
  finalproduct_status: FinalProductStatus
  finalproduct_unitPrice: number
  finalproduct_openingQuantity: number
  finalproduct_lowStockThreshold: number
}

export interface CreateFinalProductOutput {
  finalproduct_id: string // data-from: finalproduct-id
}

export interface GetFinalProductCategoriesOutput {
  categories: string[] // data-from: finalproduct-category
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * Retrieves a list of unique existing categories to populate the searchable dropdown
 */
export const getFinalProductCategories = requireRole([
  UserRole.ADMIN,
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (): Promise<GetFinalProductCategoriesOutput> => {
    const items = await prisma.finalproduct.findMany({
      select: { category: true },
      distinct: ['category'],
      where: {
        category: { not: null }
      }
    })
    
    return {
      categories: items
        .map(item => item.category as string)
        .filter(c => c.trim().length > 0)
    }
  })
)

/**
 * Creates a new final product, initializes its valuation, registers movement, and evaluates low stock
 */
export const createFinalProduct = requireRole([
  UserRole.ADMIN, 
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (input: CreateFinalProductInput): Promise<CreateFinalProductOutput> => {
    const { userId } = getAuthContext()
    
    const productCode = input.finalproduct_code?.trim() || `FP-${Date.now()}`
    
    const result = await prisma.$transaction(async (tx) => {
      // 1. Uniqueness check for product code
      const existingProduct = await tx.finalproduct.findUnique({
        where: { productCode }
      })
      if (existingProduct) {
        throw new Error('Product code already exists. Please choose a different code or leave it blank to auto-generate.')
      }
      
      const totalValue = input.finalproduct_openingQuantity * input.finalproduct_unitPrice
      
      // 2. Create master record
      const product = await tx.finalproduct.create({
        data: {
          productCode,
          name: input.finalproduct_name,
          category: input.finalproduct_category || null,
          quantity: input.finalproduct_openingQuantity,
          unitPrice: input.finalproduct_unitPrice,
          totalValue,
          lowStockThreshold: input.finalproduct_lowStockThreshold,
          status: input.finalproduct_status,
        }
      })
      
      // 3. Register Opening Balance inventory movement if quantity > 0
      if (input.finalproduct_openingQuantity > 0) {
        await tx.inventorymovement.create({
          data: {
            itemType: 'FINAL_PRODUCT',
            movementType: 'OPENING_BALANCE',
            finalProductId: product.id,
            quantity: input.finalproduct_openingQuantity,
            quantityBefore: 0,
            quantityAfter: input.finalproduct_openingQuantity,
            sourceType: 'OPENING_BALANCE',
            sourceId: product.id,
            createdById: userId,
          }
        })
      }
      
      // 4. Evaluate low stock notification constraint
      if (input.finalproduct_openingQuantity < input.finalproduct_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert: Initialization',
            message: `The initial quantity for final product "${product.name}" is below the configured low-stock threshold.`,
            relatedType: 'LOW_STOCK',
            relatedId: product.id,
          }
        })
      }
      
      // 5. Append immutable audit trail
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'finalproduct',
          entityId: product.id,
          newValue: {
            productCode: product.productCode,
            name: product.name,
            category: product.category,
            quantity: input.finalproduct_openingQuantity,
            unitPrice: input.finalproduct_unitPrice,
            totalValue,
            lowStockThreshold: input.finalproduct_lowStockThreshold,
            status: product.status,
          }
        }
      })
      
      return product
    })
    
    return { finalproduct_id: result.id }
  })
)
