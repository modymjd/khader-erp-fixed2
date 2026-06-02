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

/** 退货单类型：客户退货(CUSTOMER_RETURN) | 供应商退货(SUPPLIER_RETURN) | 内部损耗(INTERNAL_RETURN) */
export type ReturnType = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN'

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

/** 退货原因类别：瑕疵(DEFECTIVE) | 错发(INCORRECT_ITEM) | 积压(OVERSTOCK) | 损坏(DAMAGE) */
export type ReturnReasonCategory = 'DEFECTIVE' | 'INCORRECT_ITEM' | 'OVERSTOCK' | 'DAMAGE'


// ===== Data Structures =====

export interface SearchSalesOrderOutput {
  order_id: string          // data-from: salesorder-id
  order_code: string        // data-from: salesorder-orderCode
  customer_name: string     // data-from: customer-name
  customer_balance: number  // data-from: customer-remainingBalance
}

export interface SearchPurchaseOutput {
  purchase_id: string       // data-from: materialpurchase-id
  purchase_code: string     // data-from: materialpurchase-purchaseCode
  supplier_name: string     // data-from: supplier-name
  supplier_balance: number  // data-from: supplier-outstandingBalance
}

export interface SearchInventoryItemOutput {
  item_id: string           // data-from: rawmaterial-id | finalproduct-id
  item_type: InventoryItemType // aggregated
  item_name: string         // data-from: rawmaterial-name | finalproduct-name
  current_quantity: number  // data-from: rawmaterial-quantity | finalproduct-quantity
  unit_price: number        // data-from: rawmaterial-unitPrice | finalproduct-unitPrice
}

export interface OrderReturnItem {
  order_item_id: string           // data-from: orderitem-id
  item_type: InventoryItemType    // aggregated (fixed to FINAL_PRODUCT for orders)
  final_product_id: string        // data-from: orderitem-productId
  item_name: string               // data-from: finalproduct-name
  original_quantity: number       // data-from: orderitem-quantity
  max_returnable_quantity: number // aggregated
  unit_price: number              // data-from: orderitem-unitPrice
}

export interface PurchaseReturnItem {
  item_type: InventoryItemType    // aggregated (fixed to RAW_MATERIAL for purchases)
  raw_material_id: string         // data-from: materialpurchaseitem-rawMaterialId
  item_name: string               // data-from: rawmaterial-name
  original_quantity: number       // data-from: materialpurchaseitem-quantity
  max_returnable_quantity: number // aggregated
  unit_price: number              // data-from: materialpurchaseitem-unitPrice
}

export interface SalesOrderReturnContext {
  customer_id: string             // data-from: salesorder-customerId
  customer_name: string           // data-from: customer-name
  customer_balance: number        // data-from: customer-remainingBalance
  items: OrderReturnItem[]
}

export interface MaterialPurchaseReturnContext {
  supplier_id: string             // data-from: materialpurchase-supplierId
  supplier_name: string           // data-from: supplier-name
  supplier_balance: number        // data-from: supplier-outstandingBalance
  items: PurchaseReturnItem[]
}


// ===== Input / Output =====

export interface CreateReturnItemInput {
  item_type: InventoryItemType
  order_item_id?: string
  raw_material_id?: string
  final_product_id?: string
  return_quantity: number
  unit_price: number
  return_reason: ReturnReasonCategory
}

export interface CreateReturnDraftInput {
  type: ReturnType
  order_id?: string
  purchase_id?: string
  return_date: string // ISO date string
  global_reason: string
  internal_notes?: string
  items: CreateReturnItemInput[]
}

export interface CreateReturnDraftOutput {
  return_doc_id: string
}


// ===== Actions =====

/**
 * 搜索并列出可退货的销售订单（客户退货入口使用）
 */
export const searchSalesOrders = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (keyword?: string): Promise<SearchSalesOrderOutput[]> => {
    const orders = await prisma.salesorder.findMany({
      where: {
        status: { in: ['DELIVERED', 'COMPLETED', 'RETURNED'] }, // 领域约束：已发货后方可退货
        ...(keyword ? { orderCode: { contains: keyword } } : {})
      },
      take: 20,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        orderCode: true,
        customer: {
          select: {
            name: true,
            remainingBalance: true
          }
        }
      }
    })
    return orders.map(o => ({
      order_id: o.id,
      order_code: o.orderCode,
      customer_name: o.customer.name,
      customer_balance: o.customer.remainingBalance.toNumber()
    }))
  })
)

/**
 * 搜索并列出可退货的物料采购单（供应商退货入口使用）
 */
export const searchMaterialPurchases = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (keyword?: string): Promise<SearchPurchaseOutput[]> => {
    const purchases = await prisma.materialpurchase.findMany({
      where: keyword ? { purchaseCode: { contains: keyword } } : {},
      take: 20,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        purchaseCode: true,
        supplier: {
          select: {
            name: true,
            outstandingBalance: true
          }
        }
      }
    })
    return purchases.map(p => ({
      purchase_id: p.id,
      purchase_code: p.purchaseCode,
      supplier_name: p.supplier.name,
      supplier_balance: p.supplier.outstandingBalance.toNumber()
    }))
  })
)

/**
 * 搜索并列出库存物品（内部退货/损耗使用）
 */
export const searchInventoryItems = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (keyword?: string): Promise<SearchInventoryItemOutput[]> => {
    const [raw, fp] = await Promise.all([
      prisma.rawmaterial.findMany({
        where: keyword ? { name: { contains: keyword } } : {},
        take: 10,
        select: { id: true, name: true, quantity: true, unitPrice: true }
      }),
      prisma.finalproduct.findMany({
        where: keyword ? { name: { contains: keyword } } : {},
        take: 10,
        select: { id: true, name: true, quantity: true, unitPrice: true }
      })
    ])

    return [
      ...raw.map(r => ({
        item_id: r.id,
        item_type: 'RAW_MATERIAL' as InventoryItemType,
        item_name: r.name,
        current_quantity: r.quantity.toNumber(),
        unit_price: r.unitPrice.toNumber()
      })),
      ...fp.map(f => ({
        item_id: f.id,
        item_type: 'FINAL_PRODUCT' as InventoryItemType,
        item_name: f.name,
        current_quantity: f.quantity.toNumber(),
        unit_price: f.unitPrice.toNumber()
      }))
    ]
  })
)

/**
 * 获取特定销售订单的退货上下文，包含可退明细及剩余可退数量
 */
export const getSalesOrderReturnContext = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (orderId: string): Promise<SalesOrderReturnContext> => {
    const order = await prisma.salesorder.findUnique({
      where: { id: orderId },
      include: {
        customer: true,
        items: {
          include: { product: true }
        },
        returns: {
          where: { status: { not: 'CANCELLED' } },
          include: { items: true }
        }
      }
    })
    if (!order) {
      throw new Error("Sales order not found")
    }

    const returnedMap: Record<string, number> = {}
    order.returns.forEach(r => {
      r.items.forEach(ri => {
        if (ri.orderItemId) {
          returnedMap[ri.orderItemId] = (returnedMap[ri.orderItemId] || 0) + ri.quantity.toNumber()
        }
      })
    })

    return {
      customer_id: order.customerId,
      customer_name: order.customer.name,
      customer_balance: order.customer.remainingBalance.toNumber(),
      items: order.items.map(i => {
        const returnedCount = returnedMap[i.id] || 0
        const maxReturnable = Math.max(0, i.quantity.toNumber() - returnedCount)
        return {
          order_item_id: i.id,
          item_type: 'FINAL_PRODUCT',
          final_product_id: i.productId,
          item_name: i.product.name,
          original_quantity: i.quantity.toNumber(),
          max_returnable_quantity: maxReturnable,
          unit_price: i.unitPrice.toNumber()
        }
      })
    }
  })
)

/**
 * 获取特定物料采购单的退货上下文，包含可退明细及剩余可退数量
 */
export const getMaterialPurchaseReturnContext = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (purchaseId: string): Promise<MaterialPurchaseReturnContext> => {
    const purchase = await prisma.materialpurchase.findUnique({
      where: { id: purchaseId },
      include: {
        supplier: true,
        items: {
          include: { rawMaterial: true }
        },
        returns: {
          where: { status: { not: 'CANCELLED' } },
          include: { items: true }
        }
      }
    })
    if (!purchase) {
      throw new Error("Purchase order not found")
    }

    // 退货明细通过 rawMaterialId 聚合并防超退
    const returnedMap: Record<string, number> = {}
    purchase.returns.forEach(r => {
      r.items.forEach(ri => {
        if (ri.rawMaterialId) {
          returnedMap[ri.rawMaterialId] = (returnedMap[ri.rawMaterialId] || 0) + ri.quantity.toNumber()
        }
      })
    })

    return {
      supplier_id: purchase.supplierId,
      supplier_name: purchase.supplier.name,
      supplier_balance: purchase.supplier.outstandingBalance.toNumber(),
      items: purchase.items.map(i => {
        const returnedCount = returnedMap[i.rawMaterialId] || 0
        const maxReturnable = Math.max(0, i.quantity.toNumber() - returnedCount)
        return {
          item_type: 'RAW_MATERIAL',
          raw_material_id: i.rawMaterialId,
          item_name: i.rawMaterial.name,
          original_quantity: i.quantity.toNumber(),
          max_returnable_quantity: maxReturnable,
          unit_price: i.unitPrice.toNumber()
        }
      })
    }
  })
)

/**
 * 提交并保存退货单据草稿（状态：DRAFT，不直接影响库存和财务）
 */
export const createReturnDocDraft = requireAuth()(
  withResult(async (input: CreateReturnDraftInput): Promise<CreateReturnDraftOutput> => {
    const { role, userId } = getAuthContext()

    // 基于业务领域的角色鉴权细分
    if (input.type === 'CUSTOMER_RETURN' && ![UserRole.ADMIN, UserRole.SALES_MANAGER].includes(role)) {
      throw new Error("Insufficient permissions for processing customer returns")
    }
    if (['SUPPLIER_RETURN', 'INTERNAL_RETURN'].includes(input.type) && ![UserRole.ADMIN, UserRole.INVENTORY_MANAGER].includes(role)) {
      throw new Error("Insufficient permissions for processing supplier or internal returns")
    }

    if (!input.items || input.items.length === 0) {
      throw new Error("At least one return item must be provided")
    }

    let customerId: string | undefined = undefined
    let supplierId: string | undefined = undefined

    if (input.type === 'CUSTOMER_RETURN') {
      if (!input.order_id) throw new Error("A valid sales order is required for customer returns")
      const order = await prisma.salesorder.findUnique({ where: { id: input.order_id }, select: { customerId: true } })
      if (!order) throw new Error("Sales order not found")
      customerId = order.customerId
    } else if (input.type === 'SUPPLIER_RETURN') {
      if (!input.purchase_id) throw new Error("A valid purchase document is required for supplier returns")
      const purchase = await prisma.materialpurchase.findUnique({ where: { id: input.purchase_id }, select: { supplierId: true } })
      if (!purchase) throw new Error("Material purchase not found")
      supplierId = purchase.supplierId
    }

    // 重算总影响金额
    let totalImpact = 0
    input.items.forEach(item => {
      totalImpact += (item.return_quantity * item.unit_price)
    })

    const returnCode = `RTN-${Date.now()}`

    // 拼装行级理由至全局 notes，由于 schema 不包含 returndocitem.reason 字段，利用 notes 固化信息
    const lineReasonsContext = input.items.map(i => {
      const idRef = i.raw_material_id || i.final_product_id || i.order_item_id || 'UNKNOWN'
      return `[Item ${idRef}]: ${i.return_reason}`
    }).join('; ')
    const aggregatedNotes = input.internal_notes 
      ? `${input.internal_notes}\n\nLine Reasons Audit: ${lineReasonsContext}` 
      : `Line Reasons Audit: ${lineReasonsContext}`

    // 事务写入确保数据一致性
    const docId = await prisma.$transaction(async (tx) => {
      const returnDoc = await tx.returndoc.create({
        data: {
          returnCode,
          type: input.type,
          status: 'DRAFT', // 页面需求约定
          orderId: input.type === 'CUSTOMER_RETURN' ? input.order_id : null,
          purchaseId: input.type === 'SUPPLIER_RETURN' ? input.purchase_id : null,
          customerId,
          supplierId,
          returnDate: new Date(input.return_date),
          financialImpact: totalImpact,
          reason: input.global_reason,
          notes: aggregatedNotes,
          createdById: userId,
          items: {
            create: input.items.map(item => ({
              itemType: item.item_type,
              orderItemId: item.order_item_id,
              rawMaterialId: item.raw_material_id,
              finalProductId: item.final_product_id,
              quantity: item.return_quantity,
              unitPrice: item.unit_price,
              lineImpact: item.return_quantity * item.unit_price
            }))
          }
        }
      })

      // 写审计日志
      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'returndoc',
          entityId: returnDoc.id,
          userId: userId,
          newValue: { 
            returnCode, 
            type: input.type, 
            status: 'DRAFT', 
            financialImpact: totalImpact, 
            itemCount: input.items.length 
          }
        }
      })

      return returnDoc.id
    })

    return { return_doc_id: docId }
  })
)
