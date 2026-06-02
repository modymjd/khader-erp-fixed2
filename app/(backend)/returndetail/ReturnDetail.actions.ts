'use server'

import prisma from '@/tools/prisma'
import {
  requireAuth,
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 返回类型：客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 内部退货/损耗(INTERNAL_RETURN) */
export type ReturnType = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN'

/** 返回状态：草稿(DRAFT) | 已处理(PROCESSED) | 已取消(CANCELLED) */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

// ===== Data Structures =====

export interface ReturnDetailItem {
  id: string                  // data-from: returndocitem-id
  item_type: InventoryItemType // data-from: returndocitem-itemType
  raw_material_id: string | null // data-from: returndocitem-rawMaterialId
  final_product_id: string | null // data-from: returndocitem-finalProductId
  item_code: string | null    // data-from: rawmaterial-materialCode | finalproduct-productCode
  item_name: string | null    // data-from: rawmaterial-name | finalproduct-name
  source_line_id: string | null // data-from: returndocitem-orderItemId (if applicable)
  quantity: number            // data-from: returndocitem-quantity
  unit_price: number          // data-from: returndocitem-unitPrice
  line_impact: number         // data-from: returndocitem-lineImpact
}

export interface ReturnDetailSummary {
  id: string                  // data-from: returndoc-id
  return_code: string         // data-from: returndoc-returnCode
  type: ReturnType            // data-from: returndoc-type
  status: ReturnStatus        // data-from: returndoc-status
  return_date: string         // data-from: returndoc-returnDate
  financial_impact: number    // data-from: returndoc-financialImpact
  reason: string              // data-from: returndoc-reason
  notes: string | null        // data-from: returndoc-notes
  
  // Associated entities
  order_id: string | null     // data-from: returndoc-orderId
  order_code: string | null   // data-from: salesorder-orderCode
  purchase_id: string | null  // data-from: returndoc-purchaseId
  purchase_code: string | null // data-from: materialpurchase-purchaseCode
  customer_id: string | null  // data-from: returndoc-customerId
  customer_name: string | null // data-from: customer-name
  supplier_id: string | null  // data-from: returndoc-supplierId
  supplier_name: string | null // data-from: supplier-name
  
  created_by_id: string | null // data-from: returndoc-createdById
  created_by_name: string | null // data-from: accountuser-fullName
  created_at: string          // data-from: returndoc-createdAt
  updated_at: string          // data-from: returndoc-updatedAt
  
  items: ReturnDetailItem[]
}

// ===== Input / Output =====

export interface GetReturnDetailInput {
  id: string
}

export interface ProcessReturnInput {
  id: string
}

export interface CancelReturnInput {
  id: string
}

// ===== Actions =====

/**
 * Get Return Document Detail
 */
export const getReturnDetail = requireRole([
  UserRole.ADMIN,
  UserRole.SALES_MANAGER,
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (input: GetReturnDetailInput): Promise<ReturnDetailSummary> => {
    const doc = await prisma.returndoc.findUnique({
      where: { id: input.id },
      include: {
        order: { select: { orderCode: true } },
        purchase: { select: { purchaseCode: true } },
        customer: { select: { name: true } },
        supplier: { select: { name: true } },
        createdBy: { select: { fullName: true } },
        items: {
          include: {
            rawMaterial: { select: { materialCode: true, name: true } },
            finalProduct: { select: { productCode: true, name: true } }
          }
        }
      }
    })

    if (!doc) {
      throw new Error('Return document not found')
    }

    return {
      id: doc.id,
      return_code: doc.returnCode,
      type: doc.type as ReturnType,
      status: doc.status as ReturnStatus,
      return_date: doc.returnDate.toISOString(),
      financial_impact: doc.financialImpact.toNumber(),
      reason: doc.reason,
      notes: doc.notes,
      order_id: doc.orderId,
      order_code: doc.order?.orderCode ?? null,
      purchase_id: doc.purchaseId,
      purchase_code: doc.purchase?.purchaseCode ?? null,
      customer_id: doc.customerId,
      customer_name: doc.customer?.name ?? null,
      supplier_id: doc.supplierId,
      supplier_name: doc.supplier?.name ?? null,
      created_by_id: doc.createdById,
      created_by_name: doc.createdBy?.fullName ?? null,
      created_at: doc.createdAt.toISOString(),
      updated_at: doc.updatedAt.toISOString(),
      items: doc.items.map(item => ({
        id: item.id,
        item_type: item.itemType as InventoryItemType,
        raw_material_id: item.rawMaterialId,
        final_product_id: item.finalProductId,
        item_code: item.rawMaterial?.materialCode ?? item.finalProduct?.productCode ?? null,
        item_name: item.rawMaterial?.name ?? item.finalProduct?.name ?? null,
        source_line_id: item.orderItemId,
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        line_impact: item.lineImpact.toNumber()
      }))
    }
  })
)

/**
 * Process Return Document (Applies inventory and financial impacts)
 */
export const processReturn = requireRole([
  UserRole.ADMIN,
  UserRole.SALES_MANAGER,
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (input: ProcessReturnInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    await prisma.$transaction(async (tx) => {
      const doc = await tx.returndoc.findUnique({
        where: { id: input.id },
        include: { items: true }
      })

      if (!doc) {
        throw new Error('Return document not found')
      }

      if (doc.status !== 'DRAFT') {
        throw new Error('Only DRAFT returns can be processed')
      }

      const financialImpact = doc.financialImpact.toNumber()

      // 1. Process CUSTOMER_RETURN
      if (doc.type === 'CUSTOMER_RETURN') {
        if (!doc.orderId || !doc.customerId) {
          throw new Error('Customer return must be linked to an order and customer')
        }

        // Inventory update
        for (const item of doc.items) {
          if (!item.finalProductId) continue
          const product = await tx.finalproduct.findUnique({ where: { id: item.finalProductId } })
          if (!product) continue

          const qtyBefore = product.quantity.toNumber()
          const qtyAdded = item.quantity.toNumber()
          const qtyAfter = qtyBefore + qtyAdded

          await tx.finalproduct.update({
            where: { id: product.id },
            data: { quantity: qtyAfter, totalValue: qtyAfter * product.unitPrice.toNumber() }
          })

          await tx.inventorymovement.create({
            data: {
              itemType: 'FINAL_PRODUCT',
              movementType: 'CUSTOMER_RETURN',
              finalProductId: product.id,
              quantity: qtyAdded,
              quantityBefore: qtyBefore,
              quantityAfter: qtyAfter,
              sourceType: 'CUSTOMER_RETURN',
              sourceId: doc.id,
              createdById: userId
            }
          })
        }

        // Financial update
        const order = await tx.salesorder.findUnique({ where: { id: doc.orderId } })
        if (order) {
          const newOrderTotal = Math.max(0, order.totalAmount.toNumber() - financialImpact)
          const newOrderRemaining = Math.max(0, newOrderTotal - order.paidAmount.toNumber())
          
          let paymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID'
          if (newOrderRemaining === 0 && newOrderTotal > 0) paymentStatus = 'FULLY_PAID'
          else if (order.paidAmount.toNumber() > 0 && newOrderRemaining > 0) paymentStatus = 'PARTIALLY_PAID'

          await tx.salesorder.update({
            where: { id: order.id },
            data: {
              totalAmount: newOrderTotal,
              remainingAmount: newOrderRemaining,
              paymentStatus
            }
          })
        }

        const customer = await tx.customer.findUnique({ where: { id: doc.customerId } })
        if (customer) {
          const newSalesValue = Math.max(0, customer.totalSalesValue.toNumber() - financialImpact)
          const newRemaining = Math.max(0, customer.remainingBalance.toNumber() - financialImpact)
          
          let paymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID'
          if (newRemaining <= 0 && newSalesValue > 0) paymentStatus = 'FULLY_PAID'
          else if (customer.totalPaid.toNumber() > 0 && newRemaining > 0) paymentStatus = 'PARTIALLY_PAID'

          await tx.customer.update({
            where: { id: customer.id },
            data: {
              totalSalesValue: newSalesValue,
              remainingBalance: newRemaining,
              paymentStatus
            }
          })
        }
      }

      // 2. Process SUPPLIER_RETURN
      else if (doc.type === 'SUPPLIER_RETURN') {
        if (!doc.purchaseId || !doc.supplierId) {
          throw new Error('Supplier return must be linked to a purchase and supplier')
        }

        // Inventory update
        for (const item of doc.items) {
          if (!item.rawMaterialId) continue
          const material = await tx.rawmaterial.findUnique({ where: { id: item.rawMaterialId } })
          if (!material) continue

          const qtyBefore = material.quantity.toNumber()
          const qtyReduced = item.quantity.toNumber()
          const qtyAfter = qtyBefore - qtyReduced

          if (qtyAfter < 0) {
            throw new Error(`Insufficient stock for material ${material.materialCode} to process supplier return`)
          }

          await tx.rawmaterial.update({
            where: { id: material.id },
            data: { quantity: qtyAfter, totalValue: qtyAfter * material.unitPrice.toNumber() }
          })

          await tx.inventorymovement.create({
            data: {
              itemType: 'RAW_MATERIAL',
              movementType: 'SUPPLIER_RETURN',
              rawMaterialId: material.id,
              quantity: qtyReduced,
              quantityBefore: qtyBefore,
              quantityAfter: qtyAfter,
              sourceType: 'SUPPLIER_RETURN',
              sourceId: doc.id,
              createdById: userId
            }
          })
        }

        // Financial update
        const purchase = await tx.materialpurchase.findUnique({ where: { id: doc.purchaseId } })
        if (purchase) {
          const newPurchaseTotal = Math.max(0, purchase.totalAmount.toNumber() - financialImpact)
          const newPurchaseRemaining = Math.max(0, newPurchaseTotal - purchase.paidAmount.toNumber())
          
          let paymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID'
          if (newPurchaseRemaining === 0 && newPurchaseTotal > 0) paymentStatus = 'FULLY_PAID'
          else if (purchase.paidAmount.toNumber() > 0 && newPurchaseRemaining > 0) paymentStatus = 'PARTIALLY_PAID'

          await tx.materialpurchase.update({
            where: { id: purchase.id },
            data: {
              totalAmount: newPurchaseTotal,
              remainingAmount: newPurchaseRemaining,
              paymentStatus
            }
          })
        }

        const supplier = await tx.supplier.findUnique({ where: { id: doc.supplierId } })
        if (supplier) {
          const newOutstanding = Math.max(0, supplier.outstandingBalance.toNumber() - financialImpact)
          await tx.supplier.update({
            where: { id: supplier.id },
            data: { outstandingBalance: newOutstanding }
          })
        }
      }

      // 3. Process INTERNAL_RETURN
      else if (doc.type === 'INTERNAL_RETURN') {
        for (const item of doc.items) {
          const qtyLost = item.quantity.toNumber()
          const costImpact = item.lineImpact.toNumber()

          if (item.itemType === 'RAW_MATERIAL' && item.rawMaterialId) {
            const material = await tx.rawmaterial.findUnique({ where: { id: item.rawMaterialId } })
            if (!material) continue
            
            const qtyBefore = material.quantity.toNumber()
            const qtyAfter = qtyBefore - qtyLost
            if (qtyAfter < 0) throw new Error(`Insufficient stock for material to process internal return`)

            await tx.rawmaterial.update({
              where: { id: material.id },
              data: { quantity: qtyAfter, totalValue: qtyAfter * material.unitPrice.toNumber() }
            })

            const damagedRecord = await tx.damagedinventory.create({
              data: {
                damageCode: `DMG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                itemType: 'RAW_MATERIAL',
                rawMaterialId: material.id,
                quantityLost: qtyLost,
                costImpact: costImpact,
                reason: doc.reason,
                damageDate: doc.returnDate,
                createdById: userId
              }
            })

            await tx.inventorymovement.create({
              data: {
                itemType: 'RAW_MATERIAL',
                movementType: 'DAMAGE',
                rawMaterialId: material.id,
                quantity: qtyLost,
                quantityBefore: qtyBefore,
                quantityAfter: qtyAfter,
                sourceType: 'DAMAGE',
                sourceId: damagedRecord.id,
                createdById: userId
              }
            })
          } 
          else if (item.itemType === 'FINAL_PRODUCT' && item.finalProductId) {
            const product = await tx.finalproduct.findUnique({ where: { id: item.finalProductId } })
            if (!product) continue

            const qtyBefore = product.quantity.toNumber()
            const qtyAfter = qtyBefore - qtyLost
            if (qtyAfter < 0) throw new Error(`Insufficient stock for product to process internal return`)

            await tx.finalproduct.update({
              where: { id: product.id },
              data: { quantity: qtyAfter, totalValue: qtyAfter * product.unitPrice.toNumber() }
            })

            const damagedRecord = await tx.damagedinventory.create({
              data: {
                damageCode: `DMG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                itemType: 'FINAL_PRODUCT',
                finalProductId: product.id,
                quantityLost: qtyLost,
                costImpact: costImpact,
                reason: doc.reason,
                damageDate: doc.returnDate,
                createdById: userId
              }
            })

            await tx.inventorymovement.create({
              data: {
                itemType: 'FINAL_PRODUCT',
                movementType: 'DAMAGE',
                finalProductId: product.id,
                quantity: qtyLost,
                quantityBefore: qtyBefore,
                quantityAfter: qtyAfter,
                sourceType: 'DAMAGE',
                sourceId: damagedRecord.id,
                createdById: userId
              }
            })
          }
        }
      }

      // Update status
      await tx.returndoc.update({
        where: { id: input.id },
        data: { status: 'PROCESSED' }
      })

      // Audit Log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'returndoc',
          entityId: input.id,
          oldValue: { status: 'DRAFT' },
          newValue: { status: 'PROCESSED' }
        }
      })
    })

    return { success: true }
  })
)

/**
 * Cancel Draft Return Document
 */
export const cancelReturn = requireRole([
  UserRole.ADMIN,
  UserRole.SALES_MANAGER,
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (input: CancelReturnInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    await prisma.$transaction(async (tx) => {
      const doc = await tx.returndoc.findUnique({
        where: { id: input.id }
      })

      if (!doc) {
        throw new Error('Return document not found')
      }

      if (doc.status !== 'DRAFT') {
        throw new Error('Only DRAFT returns can be cancelled')
      }

      await tx.returndoc.update({
        where: { id: input.id },
        data: { status: 'CANCELLED' }
      })

      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'returndoc',
          entityId: input.id,
          oldValue: { status: 'DRAFT' },
          newValue: { status: 'CANCELLED' }
        }
      })
    })

    return { success: true }
  })
)
