'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type SupplierStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====
// No specific shared data structures needed for a pure create page, using Input/Output directly.

// ===== Input / Output =====
export interface CreateSupplierInput {
  supplier_name: string             // data-from: supplier-name
  supplier_phone?: string           // data-from: supplier-phone
  supplier_email?: string           // data-from: supplier-email
  supplier_address?: string         // data-from: supplier-address
  supplier_materialTypes?: string[] // data-from: supplier-materialTypes | data-comment: Json array of strings
  supplier_paymentTerms?: string    // data-from: supplier-paymentTerms
  supplier_status: SupplierStatus   // data-from: supplier-status
  supplier_notes?: string           // data-from: supplier-notes
}

export interface CreateSupplierOutput {
  supplier_id: string               // data-from: supplier-id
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
export const createSupplier = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateSupplierInput): Promise<CreateSupplierOutput> => {
    const { userId } = getAuthContext()

    if (!input.supplier_name || input.supplier_name.trim() === '') {
      throw new Error('Supplier name is required.')
    }

    // Generate a unique supplier code
    const supplierCode = `SUP-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    // Execute creation and audit logging within a transaction as per domain constraints
    const newSupplier = await prisma.$transaction(async (tx) => {
      // 1. Create the supplier master record
      const supplier = await tx.supplier.create({
        data: {
          supplierCode,
          name: input.supplier_name.trim(),
          phone: input.supplier_phone?.trim() || null,
          email: input.supplier_email?.trim() || null,
          address: input.supplier_address?.trim() || null,
          // Handle Prisma Json? field safely
          materialTypes: (input.supplier_materialTypes && input.supplier_materialTypes.length > 0)
            ? input.supplier_materialTypes 
            : undefined,
          paymentTerms: input.supplier_paymentTerms?.trim() || null,
          status: input.supplier_status,
          notes: input.supplier_notes?.trim() || null,
          outstandingBalance: 0, // Explicitly initialize financial field to 0
        }
      })

      // 2. Write to audit log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'supplier',
          entityId: supplier.id,
          newValue: {
            supplierCode: supplier.supplierCode,
            name: supplier.name,
            status: supplier.status,
            materialTypes: supplier.materialTypes
          }
        }
      })

      return supplier
    })

    return {
      supplier_id: newSupplier.id
    }
  })
)
