'use server'

// ===== Enums =====
/** Supplier Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type SupplierStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
export interface SupplierOption {
  supplier_id: string          // data-from: supplier-id
  supplier_name: string        // data-from: supplier-name
  supplier_code: string        // data-from: supplier-supplierCode
}

export interface SupplierSnapshot {
  supplier_id: string                   // data-from: supplier-id
  supplier_code: string                 // data-from: supplier-supplierCode
  supplier_name: string                 // data-from: supplier-name
  supplier_status: SupplierStatus       // data-from: supplier-status
  supplier_outstandingBalance: number   // data-from: supplier-outstandingBalance
}

// ===== Input / Output =====
export interface GetSuppliersForSelectInput {
  keyword?: string
}
export interface GetSuppliersForSelectOutput {
  list: SupplierOption[]
}

export interface GetSupplierSnapshotInput {
  supplier_id: string
}
export interface GetSupplierSnapshotOutput {
  supplier: SupplierSnapshot | null
}

export interface GetMaterialTypesOutput {
  list: string[]
}

export interface GetMeasurementUnitsOutput {
  list: string[]
}

export interface CreateRawMaterialInput {
  rawmaterial_name: string
  rawmaterial_materialType: string
  rawmaterial_measurementUnit: string
  rawmaterial_quantity: number
  rawmaterial_lowStockThreshold: number
  rawmaterial_unitPrice: number
  rawmaterial_supplierId?: string | null
}
export interface CreateRawMaterialOutput {
  rawmaterial_id: string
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

export const getSuppliersForSelect = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSuppliersForSelectInput): Promise<GetSuppliersForSelectOutput> => {
    const suppliers = await prisma.supplier.findMany({
      where: {
        status: 'ACTIVE',
        ...(input.keyword ? {
          OR: [
            { name: { contains: input.keyword } },
            { supplierCode: { contains: input.keyword } }
          ]
        } : {})
      },
      select: {
        id: true,
        name: true,
        supplierCode: true
      },
      orderBy: { name: 'asc' },
      take: 50
    })

    return {
      list: suppliers.map(s => ({
        supplier_id: s.id,
        supplier_name: s.name,
        supplier_code: s.supplierCode
      }))
    }
  })
)

export const getSupplierSnapshot = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierSnapshotInput): Promise<GetSupplierSnapshotOutput> => {
    if (!input.supplier_id) {
      return { supplier: null }
    }

    const supplier = await prisma.supplier.findUnique({
      where: { id: input.supplier_id },
      select: {
        id: true,
        supplierCode: true,
        name: true,
        status: true,
        outstandingBalance: true
      }
    })

    if (!supplier) {
      return { supplier: null }
    }

    return {
      supplier: {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        supplier_status: supplier.status as SupplierStatus,
        supplier_outstandingBalance: supplier.outstandingBalance.toNumber()
      }
    }
  })
)

export const getMaterialTypesForSelect = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetMaterialTypesOutput> => {
    const types = await prisma.rawmaterial.findMany({
      select: { materialType: true },
      distinct: ['materialType']
    })
    
    return {
      list: types
        .map(t => t.materialType)
        .filter(t => t && t.trim() !== '')
    }
  })
)

export const getMeasurementUnitsForSelect = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetMeasurementUnitsOutput> => {
    const units = await prisma.rawmaterial.findMany({
      select: { measurementUnit: true },
      distinct: ['measurementUnit']
    })
    
    return {
      list: units
        .map(u => u.measurementUnit)
        .filter(u => u && u.trim() !== '')
    }
  })
)

export const createRawMaterial = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateRawMaterialInput): Promise<CreateRawMaterialOutput> => {
    const auth = getAuthContext()

    if (input.rawmaterial_quantity < 0) {
      throw new Error("Opening quantity cannot be negative.")
    }
    if (input.rawmaterial_unitPrice < 0) {
      throw new Error("Unit price cannot be negative.")
    }

    // Material code generation
    const materialCode = `RM-${Date.now()}`
    
    // Derived domain value
    const totalValue = input.rawmaterial_quantity * input.rawmaterial_unitPrice

    const resultId = await prisma.$transaction(async (tx) => {
      // 1. Create Raw Material master record
      const newMaterial = await tx.rawmaterial.create({
        data: {
          materialCode,
          name: input.rawmaterial_name,
          materialType: input.rawmaterial_materialType,
          measurementUnit: input.rawmaterial_measurementUnit,
          quantity: input.rawmaterial_quantity,
          unitPrice: input.rawmaterial_unitPrice,
          totalValue: totalValue,
          lowStockThreshold: input.rawmaterial_lowStockThreshold,
          supplierId: input.rawmaterial_supplierId || null,
        }
      })

      // 2. Create inventory movement if opening quantity > 0
      if (input.rawmaterial_quantity > 0) {
        await tx.inventorymovement.create({
          data: {
            itemType: 'RAW_MATERIAL',
            movementType: 'OPENING_BALANCE',
            rawMaterialId: newMaterial.id,
            quantity: input.rawmaterial_quantity,
            quantityBefore: 0,
            quantityAfter: input.rawmaterial_quantity,
            sourceType: 'OPENING_BALANCE',
            sourceId: newMaterial.id,
            createdById: auth.userId,
            notes: 'Initial opening balance on creation'
          }
        })
      }

      // 3. Low stock notification trigger if opening stock falls below threshold
      if (input.rawmaterial_quantity < input.rawmaterial_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `Initial stock for raw material ${newMaterial.name} is below the defined threshold.`,
            relatedType: 'rawmaterial',
            relatedId: newMaterial.id,
          }
        })
      }

      // 4. Audit Log entry for master data creation
      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'rawmaterial',
          entityId: newMaterial.id,
          userId: auth.userId,
          newValue: {
            name: newMaterial.name,
            materialCode: newMaterial.materialCode,
            quantity: input.rawmaterial_quantity,
            unitPrice: input.rawmaterial_unitPrice,
            totalValue: totalValue,
            lowStockThreshold: input.rawmaterial_lowStockThreshold
          }
        }
      })

      return newMaterial.id
    })

    return { rawmaterial_id: resultId }
  })
)
