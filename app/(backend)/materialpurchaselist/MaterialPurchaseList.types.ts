'use server'

// ===== Enums =====
/** Purchase Payment Status: UNPAID | PARTIALLY_PAID | FULLY_PAID */
export type PurchasePaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** View Tab Filters: ALL | PENDING | RECENT */
export type ViewTab = 'ALL' | 'PENDING' | 'RECENT'

/** Payment Method: CASH | BANK_TRANSFER | CARD | CHEQUE | MOBILE_WALLET | OTHER */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

// ===== Data Structures =====
export interface PurchaseItem {
  purchaseId: string                   // data-from: materialpurchase-id
  purchaseCode: string                 // data-from: materialpurchase-purchaseCode
  supplierId: string                   // data-from: materialpurchase-supplierId
  supplierName: string                 // data-from: supplier-name
  supplierCode: string                 // data-from: supplier-supplierCode
  purchaseDate: string                 // data-from: materialpurchase-purchaseDate
  itemsCount: number                   // aggregated
  totalAmount: number                  // data-from: materialpurchase-totalAmount
  paidAmount: number                   // data-from: materialpurchase-paidAmount
  remainingAmount: number              // data-from: materialpurchase-remainingAmount
  paymentStatus: PurchasePaymentStatus // data-from: materialpurchase-paymentStatus
}

export interface PurchaseKPIs {
  totalPurchaseVolume: number          // aggregated
  totalSpendAmount: number             // aggregated
  outstandingBalance: number           // aggregated
}

export interface SupplierOption {
  id: string                           // data-from: supplier-id
  name: string                         // data-from: supplier-name
  code: string                         // data-from: supplier-supplierCode
}

// ===== Input / Output =====
export interface GetMaterialPurchaseListInput {
  keyword?: string
  supplierId?: string
  paymentStatus?: PurchasePaymentStatus[]
  startDate?: string
  endDate?: string
  viewTab?: ViewTab
  page?: number
  pageSize?: number
}

export interface GetMaterialPurchaseListOutput {
  list: PurchaseItem[]
  total: number
  kpis: PurchaseKPIs
}

export interface RecordPaymentInput {
  purchaseId: string
  amount: number
  paymentMethod: PaymentMethod
  paymentDate: string
  reference?: string
  notes?: string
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

export const getSupplierOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<SupplierOption[]> => {
    const suppliers = await prisma.supplier.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        name: true,
        supplierCode: true
      },
      orderBy: { name: 'asc' }
    })
    return suppliers.map(s => ({
      id: s.id,
      name: s.name,
      code: s.supplierCode
    }))
  })
)

export const getMaterialPurchaseList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetMaterialPurchaseListInput): Promise<GetMaterialPurchaseListOutput> => {
    const where: any = {}

    // 1. Keyword filter
    if (input.keyword) {
      where.OR = [
        { purchaseCode: { contains: input.keyword } },
        { id: { contains: input.keyword } }
      ]
    }

    // 2. Supplier filter
    if (input.supplierId) {
      where.supplierId = input.supplierId
    }

    // 3. ViewTab and Date filters
    if (input.viewTab === 'RECENT') {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      where.purchaseDate = { gte: thirtyDaysAgo }
    }

    if (input.startDate || input.endDate) {
      where.purchaseDate = where.purchaseDate || {}
      if (input.startDate) {
        where.purchaseDate.gte = new Date(input.startDate)
      }
      if (input.endDate) {
        where.purchaseDate.lte = new Date(input.endDate)
      }
    }

    // 4. Payment status & ViewTab intersection
    const statuses = input.paymentStatus || []
    let finalStatuses: string[] = statuses

    if (input.viewTab === 'PENDING') {
      const pendingStatuses = ['UNPAID', 'PARTIALLY_PAID']
      if (statuses.length > 0) {
        finalStatuses = statuses.filter(s => pendingStatuses.includes(s))
      } else {
        finalStatuses = pendingStatuses
      }
    }

    if (finalStatuses.length > 0) {
      where.paymentStatus = {
        in: finalStatuses as ("UNPAID" | "PARTIALLY_PAID" | "FULLY_PAID")[]
      }
    }

    // KPIs Aggregation
    const kpiAggr = await prisma.materialpurchase.aggregate({
      where,
      _count: { id: true },
      _sum: {
        totalAmount: true,
        remainingAmount: true
      }
    })

    const total = kpiAggr._count.id
    const kpis: PurchaseKPIs = {
      totalPurchaseVolume: total,
      totalSpendAmount: kpiAggr._sum.totalAmount ? kpiAggr._sum.totalAmount.toNumber() : 0,
      outstandingBalance: kpiAggr._sum.remainingAmount ? kpiAggr._sum.remainingAmount.toNumber() : 0
    }

    // Pagination defaults
    const page = input.page ?? 1
    const pageSize = input.pageSize ?? 20
    const skip = (page - 1) * pageSize

    // List Query
    const list = await prisma.materialpurchase.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { purchaseDate: 'desc' },
      select: {
        id: true,
        purchaseCode: true,
        purchaseDate: true,
        totalAmount: true,
        paidAmount: true,
        remainingAmount: true,
        paymentStatus: true,
        supplier: {
          select: {
            id: true,
            name: true,
            supplierCode: true
          }
        },
        _count: {
          select: { items: true }
        }
      }
    })

    const formattedList: PurchaseItem[] = list.map(item => ({
      purchaseId: item.id,
      purchaseCode: item.purchaseCode,
      supplierId: item.supplier.id,
      supplierName: item.supplier.name,
      supplierCode: item.supplier.supplierCode,
      purchaseDate: item.purchaseDate.toISOString(),
      itemsCount: item._count.items,
      totalAmount: item.totalAmount.toNumber(),
      paidAmount: item.paidAmount.toNumber(),
      remainingAmount: item.remainingAmount.toNumber(),
      paymentStatus: item.paymentStatus as PurchasePaymentStatus
    }))

    return {
      list: formattedList,
      total,
      kpis
    }
  })
)

export const recordPurchasePayment = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: RecordPaymentInput): Promise<void> => {
    const { userId } = getAuthContext()

    if (input.amount <= 0) {
      throw new Error('Payment amount must be greater than zero.')
    }

    await prisma.$transaction(async (tx) => {
      const purchase = await tx.materialpurchase.findUnique({
        where: { id: input.purchaseId }
      })

      if (!purchase) {
        throw new Error('Purchase record not found.')
      }

      const amountNumber = Number(input.amount)
      const currentPaid = purchase.paidAmount.toNumber()
      const currentRemaining = purchase.remainingAmount.toNumber()

      if (amountNumber > currentRemaining) {
        throw new Error('Payment amount cannot exceed remaining amount.')
      }

      const newPaid = currentPaid + amountNumber
      const newRemaining = currentRemaining - amountNumber

      let newStatus: PurchasePaymentStatus = 'UNPAID'
      if (newRemaining <= 0) {
        newStatus = 'FULLY_PAID'
      } else if (newPaid > 0) {
        newStatus = 'PARTIALLY_PAID'
      }

      // 1. Create Supplier Payment
      const paymentCode = `SPY-${Date.now()}`
      await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: purchase.supplierId,
          purchaseId: purchase.id,
          amount: amountNumber,
          paymentMethod: input.paymentMethod as "CASH" | "BANK_TRANSFER" | "CARD" | "CHEQUE" | "MOBILE_WALLET" | "OTHER",
          paymentDate: new Date(input.paymentDate),
          reference: input.reference,
          notes: input.notes,
          createdById: userId
        }
      })

      // 2. Update Material Purchase
      await tx.materialpurchase.update({
        where: { id: purchase.id },
        data: {
          paidAmount: newPaid,
          remainingAmount: newRemaining,
          paymentStatus: newStatus as "UNPAID" | "PARTIALLY_PAID" | "FULLY_PAID"
        }
      })

      // 3. Update Supplier Outstanding Balance
      await tx.supplier.update({
        where: { id: purchase.supplierId },
        data: {
          outstandingBalance: { decrement: amountNumber }
        }
      })

      // 4. Audit Log (Domain constraint)
      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'materialpurchase',
          entityId: purchase.id,
          userId: userId,
          newValue: {
            event: 'RECORD_PAYMENT',
            amount: amountNumber,
            paymentMethod: input.paymentMethod,
            newStatus
          }
        }
      })
    })
  })
)
