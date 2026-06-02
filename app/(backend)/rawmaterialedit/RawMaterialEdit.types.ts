'use server'

// ===== Enums =====
/** Stock level status for UI evaluation (derived, not in DB) */
export type UIStockStatus = 'NORMAL' | 'LOW_STOCK'

// ===== Data Structures =====
export interface RawMaterialEditDetail {
  id: string                      // data-from: rawmaterial-id
  materialCode: string            // data-from: rawmaterial-materialCode
  name: string                    // data-from: rawmaterial-name
  materialType: string            // data-from: rawmaterial-materialType
  measurementUnit: string         // data-from: rawmaterial-measurementUnit
  quantity: number                // data-from: rawmaterial-quantity
  unitPrice: number               // data-from: rawmaterial-unitPrice
  totalValue: number              // data-from: rawmaterial-totalValue
  lowStockThreshold: number       // data-from: rawmaterial-lowStockThreshold
  supplierId: string | null       // data-from: rawmaterial-supplierId
  lastPurchaseDate: string | null // data-from: rawmaterial-lastPurchaseDate
}

export interface SupplierOption {
  id: string                      // data-from: supplier-id
  name: string                    // data-from: supplier-name
}

// ===== Input / Output =====
export interface GetRawMaterialEditDetailInput {
  id: string
}

export interface GetRawMaterialEditDetailOutput {
  detail: RawMaterialEditDetail
}

export interface GetActiveSuppliersOutput {
  list: SupplierOption[]
}

export interface UpdateRawMaterialInput {
  id: string
  name: string
  materialType: string
  measurementUnit: string
  unitPrice: number
  lowStockThreshold: number
  supplierId: string | null
}

export interface UpdateRawMaterialOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireAuth,
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getRawMaterialEditDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetRawMaterialEditDetailInput): Promise<GetRawMaterialEditDetailOutput> => {
    const rawMaterial = await prisma.rawmaterial.findUnique({
      where: { id: input.id },
      select: {
        id: true,
        materialCode: true,
        name: true,
        materialType: true,
        measurementUnit: true,
        quantity: true,
        unitPrice: true,
        totalValue: true,
        lowStockThreshold: true,
        supplierId: true,
        lastPurchaseDate: true
      }
    })

    if (!rawMaterial) {
      throw new Error('Raw material not found.')
    }

    return {
      detail: {
        id: rawMaterial.id,
        materialCode: rawMaterial.materialCode,
        name: rawMaterial.name,
        materialType: rawMaterial.materialType,
        measurementUnit: rawMaterial.measurementUnit,
        quantity: rawMaterial.quantity.toNumber(),
        unitPrice: rawMaterial.unitPrice.toNumber(),
        totalValue: rawMaterial.totalValue.toNumber(),
        lowStockThreshold: rawMaterial.lowStockThreshold.toNumber(),
        supplierId: rawMaterial.supplierId,
        lastPurchaseDate: rawMaterial.lastPurchaseDate ? rawMaterial.lastPurchaseDate.toISOString() : null
      }
    }
  })
)

export const getActiveSuppliers = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetActiveSuppliersOutput> => {
    const suppliers = await prisma.supplier.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        name: true
      },
      orderBy: {
        name: 'asc'
      }
    })

    return {
      list: suppliers.map(s => ({
        id: s.id,
        name: s.name
      }))
    }
  })
)

export const updateRawMaterial = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: UpdateRawMaterialInput): Promise<UpdateRawMaterialOutput> => {
    const { userId } = getAuthContext()

    return await prisma.$transaction(async (tx) => {
      const current = await tx.rawmaterial.findUnique({
        where: { id: input.id }
      })

      if (!current) {
        throw new Error('Raw material not found.')
      }

      const currentQuantity = current.quantity.toNumber()
      const currentThreshold = current.lowStockThreshold.toNumber()
      
      // Recalculate total value based on read-only current quantity and new unit price
      const newTotalValue = currentQuantity * input.unitPrice

      const updated = await tx.rawmaterial.update({
        where: { id: input.id },
        data: {
          name: input.name,
          materialType: input.materialType,
          measurementUnit: input.measurementUnit,
          unitPrice: input.unitPrice,
          totalValue: newTotalValue,
          lowStockThreshold: input.lowStockThreshold,
          supplierId: input.supplierId
        }
      })

      // Domain constraint: Evaluate low stock status immediately upon threshold change
      // If it wasn't low stock before, but now the threshold has been raised above current quantity
      const wasLowStock = currentQuantity < currentThreshold
      const isNowLowStock = currentQuantity < input.lowStockThreshold

      if (!wasLowStock && isNowLowStock) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `Raw material ${current.materialCode} (${updated.name}) has dropped below the newly set threshold.`,
            relatedType: 'rawmaterial',
            relatedId: current.id,
            readStatus: 'UNREAD'
          }
        })
      }

      // Domain constraint: Write to audit log for all updates
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'rawmaterial',
          entityId: current.id,
          oldValue: {
            name: current.name,
            materialType: current.materialType,
            measurementUnit: current.measurementUnit,
            unitPrice: current.unitPrice.toNumber(),
            totalValue: current.totalValue.toNumber(),
            lowStockThreshold: currentThreshold,
            supplierId: current.supplierId
          },
          newValue: {
            name: updated.name,
            materialType: updated.materialType,
            measurementUnit: updated.measurementUnit,
            unitPrice: updated.unitPrice.toNumber(),
            totalValue: updated.totalValue.toNumber(),
            lowStockThreshold: updated.lowStockThreshold.toNumber(),
            supplierId: updated.supplierId
          }
        }
      })

      return { success: true }
    })
  })
)
