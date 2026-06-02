'use server'

// ===== Enums =====

/** 退货类型：客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 内部退货/损耗(INTERNAL_RETURN) */
export type ReturnType = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN'

/** 状态：草稿(DRAFT) | 已处理(PROCESSED) | 已取消(CANCELLED) */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'

// ===== Data Structures =====

export interface ReturnListItem {
  returndoc_id: string                 // data-from: returndoc-id
  returndoc_returnCode: string         // data-from: returndoc-returnCode
  returndoc_type: ReturnType           // data-from: returndoc-type
  returndoc_status: ReturnStatus       // data-from: returndoc-status
  returndoc_returnDate: string         // data-from: returndoc-returnDate
  returndoc_financialImpact: number    // data-from: returndoc-financialImpact
  returndoc_sourceReference: string    // aggregated: orderCode or purchaseCode
  returndoc_itemsDescription: string   // aggregated: combination of first item name + count
  returndoc_totalQuantity: number      // aggregated: sum of all items quantity
  salesorder_id: string | null         // data-from: returndoc-orderId
  materialpurchase_id: string | null   // data-from: returndoc-purchaseId
}

// ===== Input / Output =====

export interface GetReturnListInput {
  keyword?: string
  type?: ReturnType
  status?: ReturnStatus
  startDate?: string
  endDate?: string
  page: number
  page_size: number
}

export interface GetReturnListOutput {
  list: ReturnListItem[]
  total: number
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

export const getReturnList = requireRole([
  UserRole.ADMIN,
  UserRole.SALES_MANAGER,
  UserRole.INVENTORY_MANAGER
])(
  withResult(async (input: GetReturnListInput): Promise<GetReturnListOutput> => {
    const { role } = getAuthContext()
    const { keyword, type, status, startDate, endDate, page = 1, page_size = 20 } = input

    // Build query conditions
    const andConditions: any[] = []

    // 1. Role-based Access Control
    if (role === UserRole.SALES_MANAGER) {
      andConditions.push({ type: 'CUSTOMER_RETURN' })
    } else if (role === UserRole.INVENTORY_MANAGER) {
      andConditions.push({ type: { in: ['SUPPLIER_RETURN', 'INTERNAL_RETURN'] } })
    }

    // 2. Filter criteria
    if (type) {
      andConditions.push({ type })
    }
    if (status) {
      andConditions.push({ status })
    }
    if (startDate) {
      andConditions.push({ returnDate: { gte: new Date(startDate) } })
    }
    if (endDate) {
      andConditions.push({ returnDate: { lte: new Date(endDate) } })
    }
    if (keyword) {
      andConditions.push({
        OR: [
          { returnCode: { contains: keyword } },
          { order: { orderCode: { contains: keyword } } },
          { purchase: { purchaseCode: { contains: keyword } } }
        ]
      })
    }

    const where = andConditions.length > 0 ? { AND: andConditions } : {}

    // Execute queries
    const skip = Math.max(0, (page - 1) * page_size)
    const [total, returndocs] = await Promise.all([
      prisma.returndoc.count({ where }),
      prisma.returndoc.findMany({
        where,
        skip,
        take: page_size,
        orderBy: { returnDate: 'desc' },
        include: {
          order: { select: { orderCode: true } },
          purchase: { select: { purchaseCode: true } },
          items: {
            include: {
              rawMaterial: { select: { name: true } },
              finalProduct: { select: { name: true } }
            }
          }
        }
      })
    ])

    // Map to output structure
    const list: ReturnListItem[] = returndocs.map(doc => {
      // Determine Source Reference
      let sourceReference = '-'
      if (doc.type === 'CUSTOMER_RETURN' && doc.order) {
        sourceReference = doc.order.orderCode
      } else if (doc.type === 'SUPPLIER_RETURN' && doc.purchase) {
        sourceReference = doc.purchase.purchaseCode
      }

      // Calculate aggregated items description and total quantity
      let itemsDescription = 'No Items'
      let totalQuantity = 0

      if (doc.items && doc.items.length > 0) {
        totalQuantity = doc.items.reduce((sum, item) => sum + item.quantity.toNumber(), 0)
        
        const firstItem = doc.items[0]
        const firstItemName = firstItem.finalProduct?.name || firstItem.rawMaterial?.name || 'Unknown Item'
        
        if (doc.items.length > 1) {
          itemsDescription = `${firstItemName} + ${doc.items.length - 1} items`
        } else {
          itemsDescription = firstItemName
        }
      }

      return {
        returndoc_id: doc.id,
        returndoc_returnCode: doc.returnCode,
        returndoc_type: doc.type as ReturnType,
        returndoc_status: doc.status as ReturnStatus,
        returndoc_returnDate: doc.returnDate.toISOString(),
        returndoc_financialImpact: doc.financialImpact.toNumber(),
        returndoc_sourceReference: sourceReference,
        returndoc_itemsDescription: itemsDescription,
        returndoc_totalQuantity: totalQuantity,
        salesorder_id: doc.orderId,
        materialpurchase_id: doc.purchaseId
      }
    })

    return {
      list,
      total
    }
  })
)
