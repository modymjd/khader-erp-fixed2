'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** Payment Status: Unpaid(UNPAID) | Partially Paid(PARTIALLY_PAID) | Fully Paid(FULLY_PAID) */
export type PurchasePaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** Payment Method: Cash(CASH) | Bank Transfer(BANK_TRANSFER) | Card(CARD) | Cheque(CHEQUE) | Mobile Wallet(MOBILE_WALLET) | Other(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** Supplier Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type SupplierStatus = 'ACTIVE' | 'INACTIVE'


// ===== Data Structures =====

export interface PurchaseSupplierInfo {
  supplier_id: string                 // data-from: supplier-id
  supplier_code: string               // data-from: supplier-supplierCode
  supplier_name: string               // data-from: supplier-name
  supplier_phone: string | null       // data-from: supplier-phone
  supplier_email: string | null       // data-from: supplier-email
  supplier_status: SupplierStatus     // data-from: supplier-status
  outstanding_balance: number         // data-from: supplier-outstandingBalance
}

export interface PurchaseItemLine {
  item_id: string                     // data-from: materialpurchaseitem-id
  raw_material_id: string             // data-from: materialpurchaseitem-rawMaterialId
  material_code: string               // data-from: rawmaterial-materialCode
  material_name: string               // data-from: rawmaterial-name
  measurement_unit: string            // data-from: rawmaterial-measurementUnit
  quantity: number                    // data-from: materialpurchaseitem-quantity
  unit_price: number                  // data-from: materialpurchaseitem-unitPrice
  line_total: number                  // data-from: materialpurchaseitem-lineTotal
}

export interface PurchasePaymentLine {
  payment_id: string                  // data-from: supplierpayment-id
  payment_code: string                // data-from: supplierpayment-paymentCode
  payment_date: string                // data-from: supplierpayment-paymentDate
  payment_method: PaymentMethod       // data-from: supplierpayment-paymentMethod
  reference: string | null            // data-from: supplierpayment-reference
  amount: number                      // data-from: supplierpayment-amount
  created_by_name: string | null      // data-from: accountuser-fullName
}


// ===== Input / Output =====

export interface GetMaterialPurchaseDetailInput {
  purchaseId: string
}

export interface GetMaterialPurchaseDetailOutput {
  purchase_id: string                             // data-from: materialpurchase-id
  purchase_code: string                           // data-from: materialpurchase-purchaseCode
  purchase_date: string                           // data-from: materialpurchase-purchaseDate
  total_amount: number                            // data-from: materialpurchase-totalAmount
  paid_amount: number                             // data-from: materialpurchase-paidAmount
  remaining_amount: number                        // data-from: materialpurchase-remainingAmount
  payment_status: PurchasePaymentStatus           // data-from: materialpurchase-paymentStatus
  notes: string | null                            // data-from: materialpurchase-notes
  created_at: string                              // data-from: materialpurchase-createdAt
  updated_at: string                              // data-from: materialpurchase-updatedAt
  created_by_id: string | null                    // data-from: materialpurchase-createdById
  created_by_name: string | null                  // data-from: accountuser-fullName

  supplier: PurchaseSupplierInfo
  items: PurchaseItemLine[]
  payments: PurchasePaymentLine[]
}

export interface RegisterSupplierPaymentInput {
  purchaseId: string
  amount: number
  paymentMethod: PaymentMethod
  paymentDate: string
  reference?: string
  notes?: string
}

export interface RegisterSupplierPaymentOutput {
  success: boolean
  payment_id: string                              // data-from: supplierpayment-id
}


// ===== Actions =====

/**
 * Fetch detailed view of a specific material purchase, including its supplier, items, and payment history.
 */
export const getMaterialPurchaseDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetMaterialPurchaseDetailInput): Promise<GetMaterialPurchaseDetailOutput> => {
    if (!input.purchaseId) {
      throw new Error('Purchase ID is required.')
    }

    const purchase = await prisma.materialpurchase.findUnique({
      where: { id: input.purchaseId },
      include: {
        supplier: true,
        createdBy: {
          select: { fullName: true }
        },
        items: {
          include: {
            rawMaterial: {
              select: {
                materialCode: true,
                name: true,
                measurementUnit: true
              }
            }
          },
          orderBy: { createdAt: 'asc' }
        },
        payments: {
          include: {
            createdBy: {
              select: { fullName: true }
            }
          },
          orderBy: { paymentDate: 'desc' }
        }
      }
    })

    if (!purchase) {
      throw new Error('Material purchase record not found.')
    }

    return {
      purchase_id: purchase.id,
      purchase_code: purchase.purchaseCode,
      purchase_date: purchase.purchaseDate.toISOString(),
      total_amount: purchase.totalAmount.toNumber(),
      paid_amount: purchase.paidAmount.toNumber(),
      remaining_amount: purchase.remainingAmount.toNumber(),
      payment_status: purchase.paymentStatus as PurchasePaymentStatus,
      notes: purchase.notes,
      created_at: purchase.createdAt.toISOString(),
      updated_at: purchase.updatedAt.toISOString(),
      created_by_id: purchase.createdById,
      created_by_name: purchase.createdBy?.fullName ?? null,

      supplier: {
        supplier_id: purchase.supplier.id,
        supplier_code: purchase.supplier.supplierCode,
        supplier_name: purchase.supplier.name,
        supplier_phone: purchase.supplier.phone,
        supplier_email: purchase.supplier.email,
        supplier_status: purchase.supplier.status as SupplierStatus,
        outstanding_balance: purchase.supplier.outstandingBalance.toNumber(),
      },

      items: purchase.items.map(item => ({
        item_id: item.id,
        raw_material_id: item.rawMaterialId,
        material_code: item.rawMaterial.materialCode,
        material_name: item.rawMaterial.name,
        measurement_unit: item.rawMaterial.measurementUnit,
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        line_total: item.lineTotal.toNumber(),
      })),

      payments: purchase.payments.map(payment => ({
        payment_id: payment.id,
        payment_code: payment.paymentCode,
        payment_date: payment.paymentDate.toISOString(),
        payment_method: payment.paymentMethod as PaymentMethod,
        reference: payment.reference,
        amount: payment.amount.toNumber(),
        created_by_name: payment.createdBy?.fullName ?? null,
      }))
    }
  })
)

/**
 * Register a payment for a specific material purchase.
 * Updates the purchase outstanding balance and the global supplier balance.
 */
export const registerSupplierPayment = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: RegisterSupplierPaymentInput): Promise<RegisterSupplierPaymentOutput> => {
    const { userId } = getAuthContext()

    if (!input.purchaseId || input.amount <= 0) {
      throw new Error('Valid Purchase ID and positive amount are required.')
    }

    const parsedPaymentDate = new Date(input.paymentDate)
    if (isNaN(parsedPaymentDate.getTime())) {
      throw new Error('Invalid payment date format.')
    }

    return await prisma.$transaction(async (tx) => {
      // 1. Fetch current purchase to validate outstanding balance
      const purchase = await tx.materialpurchase.findUnique({
        where: { id: input.purchaseId },
        select: {
          id: true,
          supplierId: true,
          totalAmount: true,
          paidAmount: true,
          remainingAmount: true,
          paymentStatus: true
        }
      })

      if (!purchase) {
        throw new Error('Material purchase record not found.')
      }

      const currentRemaining = purchase.remainingAmount.toNumber()
      if (input.amount > currentRemaining) {
        throw new Error(`Payment amount (${input.amount}) exceeds the remaining balance (${currentRemaining}).`)
      }

      // 2. Fetch Supplier
      const supplier = await tx.supplier.findUnique({
        where: { id: purchase.supplierId },
        select: { id: true, outstandingBalance: true }
      })

      if (!supplier) {
        throw new Error('Supplier not found for this purchase.')
      }

      // 3. Calculate new values
      const newPaidAmount = purchase.paidAmount.toNumber() + input.amount
      const newRemainingAmount = currentRemaining - input.amount
      const newPaymentStatus = newRemainingAmount <= 0 ? 'FULLY_PAID' : 'PARTIALLY_PAID'
      const newSupplierOutstandingBalance = supplier.outstandingBalance.toNumber() - input.amount

      // 4. Create the supplier payment record
      const paymentCode = `SPAY-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`
      const newPayment = await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: supplier.id,
          purchaseId: purchase.id,
          amount: input.amount,
          paymentMethod: input.paymentMethod,
          paymentDate: parsedPaymentDate,
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId
        }
      })

      // 5. Update Material Purchase
      await tx.materialpurchase.update({
        where: { id: purchase.id },
        data: {
          paidAmount: newPaidAmount,
          remainingAmount: newRemainingAmount,
          paymentStatus: newPaymentStatus
        }
      })

      // 6. Update Supplier Outstanding Balance
      await tx.supplier.update({
        where: { id: supplier.id },
        data: {
          outstandingBalance: newSupplierOutstandingBalance
        }
      })

      // 7. Create Audit Log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'supplierpayment',
          entityId: newPayment.id,
          newValue: {
            amount: input.amount,
            purchaseId: purchase.id,
            paymentMethod: input.paymentMethod
          }
        }
      })

      return {
        success: true,
        payment_id: newPayment.id
      }
    })
  })
)
