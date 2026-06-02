'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) | 停售(DISCONTINUED) */
export type FinalProductStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'

// ===== Data Structures =====
export interface FinalProductDetail {
  finalproduct_id: string                // data-from: finalproduct-id
  finalproduct_productCode: string       // data-from: finalproduct-productCode
  finalproduct_name: string              // data-from: finalproduct-name
  finalproduct_category: string | null   // data-from: finalproduct-category
  finalproduct_unitPrice: number         // data-from: finalproduct-unitPrice
  finalproduct_lowStockThreshold: number // data-from: finalproduct-lowStockThreshold
  finalproduct_status: FinalProductStatus // data-from: finalproduct-status
  finalproduct_quantity: number          // data-from: finalproduct-quantity
  finalproduct_totalValue: number        // data-from: finalproduct-totalValue
  finalproduct_updatedAt: string         // data-from: finalproduct-updatedAt
}

// ===== Input / Output =====
export interface GetFinalProductForEditInput {
  finalproduct_id: string
}

export interface GetFinalProductForEditOutput {
  product: FinalProductDetail
}

export interface UpdateFinalProductInput {
  finalproduct_id: string
  finalproduct_productCode: string
  finalproduct_name: string
  finalproduct_category: string | null
  finalproduct_unitPrice: number
  finalproduct_lowStockThreshold: number
  finalproduct_status: FinalProductStatus
}

export interface UpdateFinalProductOutput {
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

// ===== Actions =====

/**
 * Fetch final product master data and thresholds for editing
 */
export const getFinalProductForEdit = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetFinalProductForEditInput): Promise<GetFinalProductForEditOutput> => {
    const product = await prisma.finalproduct.findUnique({
      where: { id: input.finalproduct_id }
    })

    if (!product) {
      throw new Error('Product not found')
    }

    return {
      product: {
        finalproduct_id: product.id,
        finalproduct_productCode: product.productCode,
        finalproduct_name: product.name,
        finalproduct_category: product.category,
        finalproduct_unitPrice: product.unitPrice.toNumber(),
        finalproduct_lowStockThreshold: product.lowStockThreshold.toNumber(),
        finalproduct_status: product.status as FinalProductStatus,
        finalproduct_quantity: product.quantity.toNumber(),
        finalproduct_totalValue: product.totalValue.toNumber(),
        finalproduct_updatedAt: product.updatedAt.toISOString(),
      }
    }
  })
)

/**
 * Update final product master data, validate status transitions, and enforce closed-loop constraints
 */
export const updateFinalProduct = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: UpdateFinalProductInput): Promise<UpdateFinalProductOutput> => {
    const { userId } = getAuthContext()

    const existingProduct = await prisma.finalproduct.findUnique({
      where: { id: input.finalproduct_id }
    })

    if (!existingProduct) {
      throw new Error('Product not found')
    }

    // Domain Constraint: DISCONTINUED cannot be reverted
    if (existingProduct.status === 'DISCONTINUED' && input.finalproduct_status !== 'DISCONTINUED') {
      throw new Error('Discontinued products cannot be reactivated')
    }

    // Unique Constraint: Check if product code is being changed to an existing one
    if (existingProduct.productCode !== input.finalproduct_productCode) {
      const codeExists = await prisma.finalproduct.findUnique({
        where: { productCode: input.finalproduct_productCode }
      })
      if (codeExists) {
        throw new Error('Product code already exists')
      }
    }

    // Domain Constraint: Recalculate total value based on current read-only quantity
    const currentQuantity = existingProduct.quantity.toNumber()
    const newTotalValue = currentQuantity * input.finalproduct_unitPrice

    // Prepare JSON for Audit Log
    const oldValueJson = {
      productCode: existingProduct.productCode,
      name: existingProduct.name,
      category: existingProduct.category,
      unitPrice: existingProduct.unitPrice.toNumber(),
      lowStockThreshold: existingProduct.lowStockThreshold.toNumber(),
      status: existingProduct.status
    }

    const newValueJson = {
      productCode: input.finalproduct_productCode,
      name: input.finalproduct_name,
      category: input.finalproduct_category,
      unitPrice: input.finalproduct_unitPrice,
      lowStockThreshold: input.finalproduct_lowStockThreshold,
      status: input.finalproduct_status
    }

    await prisma.$transaction(async (tx) => {
      // 1. Update Final Product
      await tx.finalproduct.update({
        where: { id: input.finalproduct_id },
        data: {
          productCode: input.finalproduct_productCode,
          name: input.finalproduct_name,
          category: input.finalproduct_category ?? null,
          unitPrice: input.finalproduct_unitPrice,
          totalValue: newTotalValue,
          lowStockThreshold: input.finalproduct_lowStockThreshold,
          status: input.finalproduct_status
        }
      })

      // 2. Audit Log (Required for all privileged write operations)
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'finalproduct',
          entityId: input.finalproduct_id,
          oldValue: oldValueJson,
          newValue: newValueJson
        }
      })

      // 3. Domain Constraint: Immediate low-stock re-evaluation triggered by threshold update
      if (currentQuantity < input.finalproduct_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `Final product ${input.finalproduct_name} is below the low stock threshold.`,
            relatedType: 'finalproduct',
            relatedId: input.finalproduct_id
          }
        })
      }
    })

    return { success: true }
  })
)
