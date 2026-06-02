'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====
/** Order Status: DRAFT | PENDING | CONFIRMED | IN_PRODUCTION | READY | DELIVERED | COMPLETED | CANCELLED | RETURNED */
export type OrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** Order Payment Status: UNPAID | PARTIALLY_PAID | FULLY_PAID */
export type OrderPaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** Customer Status: ACTIVE | INACTIVE */
export type CustomerStatus = 'ACTIVE' | 'INACTIVE'

/** Product Status: ACTIVE | INACTIVE | DISCONTINUED */
export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'


// ===== Data Structures =====
export interface CustomerOption {
  customer_id: string          // data-from: customer-id
  customer_code: string        // data-from: customer-customerCode
  customer_name: string        // data-from: customer-name
  remaining_balance: number    // data-from: customer-remainingBalance
  category: string | null      // data-from: customer-category
}

export interface ProductOption {
  product_id: string           // data-from: finalproduct-id
  product_code: string         // data-from: finalproduct-productCode
  product_name: string         // data-from: finalproduct-name
  stock_quantity: number       // data-from: finalproduct-quantity
  unit_price: number           // data-from: finalproduct-unitPrice
}

export interface OrderItemStruct {
  item_id: string              // data-from: orderitem-id
  product_id: string           // data-from: orderitem-productId
  product_code: string         // data-from: finalproduct-productCode
  product_name: string         // data-from: finalproduct-name
  stock_quantity: number       // data-from: finalproduct-quantity
  quantity: number             // data-from: orderitem-quantity
  unit_price: number           // data-from: orderitem-unitPrice
  discount_amount: number      // data-from: orderitem-discountAmount
  tax_amount: number           // data-from: orderitem-taxAmount
  line_total: number           // data-from: orderitem-lineTotal
}

export interface OrderDetailsStruct {
  order_id: string             // data-from: salesorder-id
  order_code: string           // data-from: salesorder-orderCode
  status: OrderStatus          // data-from: salesorder-status
  payment_status: OrderPaymentStatus // data-from: salesorder-paymentStatus
  customer_id: string          // data-from: salesorder-customerId
  customer_name: string        // data-from: customer-name
  customer_balance: number     // data-from: customer-remainingBalance
  customer_category: string | null // data-from: customer-category
  order_date: string           // data-from: salesorder-orderDate
  delivery_date: string | null // data-from: salesorder-deliveryDate
  invoice_number: string | null// data-from: salesorder-invoiceNumber
  notes: string | null         // data-from: salesorder-notes (parsed)
  internal_memo: string | null // data-from: salesorder-notes (parsed)
  subtotal_amount: number      // data-from: salesorder-subtotalAmount
  discount_amount: number      // data-from: salesorder-discountAmount
  tax_amount: number           // data-from: salesorder-taxAmount
  total_amount: number         // data-from: salesorder-totalAmount
  paid_amount: number          // data-from: salesorder-paidAmount
  remaining_amount: number     // data-from: salesorder-remainingAmount
  items: OrderItemStruct[]     // data-from: orderitem
}


// ===== Input / Output =====
export interface GetCustomerOptionsOutput {
  list: CustomerOption[]
}

export interface GetProductOptionsOutput {
  list: ProductOption[]
}

export interface UpdateOrderInputItem {
  product_id: string
  quantity: number
  unit_price: number
  discount_amount: number
  tax_amount: number
}

export interface UpdateOrderInput {
  order_id: string
  customer_id: string
  order_date: string
  delivery_date?: string | null
  invoice_number?: string | null
  notes?: string | null
  internal_memo?: string | null
  items: UpdateOrderInputItem[]
}


// ===== Actions =====

/**
 * Get active customers for the dropdown selection
 */
export const getCustomerOptions = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetCustomerOptionsOutput> => {
    const customers = await prisma.customer.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        customerCode: true,
        name: true,
        remainingBalance: true,
        category: true
      },
      orderBy: { name: 'asc' }
    })

    return {
      list: customers.map(c => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        remaining_balance: c.remainingBalance.toNumber(),
        category: c.category
      }))
    }
  })
)

/**
 * Get active final products for the item grid combobox
 */
export const getProductOptions = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetProductOptionsOutput> => {
    const products = await prisma.finalproduct.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        productCode: true,
        name: true,
        quantity: true,
        unitPrice: true
      },
      orderBy: { name: 'asc' }
    })

    return {
      list: products.map(p => ({
        product_id: p.id,
        product_code: p.productCode,
        product_name: p.name,
        stock_quantity: p.quantity.toNumber(),
        unit_price: p.unitPrice.toNumber()
      }))
    }
  })
)

/**
 * Get full order details for the Edit Page
 */
export const getOrderDetails = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (salesorderId: string): Promise<OrderDetailsStruct> => {
    const order = await prisma.salesorder.findUnique({
      where: { id: salesorderId },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        }
      }
    })

    if (!order) {
      throw new Error('Order not found')
    }

    // Parse combined notes field (Order Notes + Internal Memo)
    let parsedNotes = ''
    let parsedMemo = ''
    if (order.notes) {
      try {
        const parsed = JSON.parse(order.notes)
        parsedNotes = parsed.orderNotes || ''
        parsedMemo = parsed.internalMemo || ''
      } catch (e) {
        // Fallback if notes wasn't saved as JSON previously
        parsedNotes = order.notes
      }
    }

    return {
      order_id: order.id,
      order_code: order.orderCode,
      status: order.status as OrderStatus,
      payment_status: order.paymentStatus as OrderPaymentStatus,
      customer_id: order.customerId,
      customer_name: order.customer.name,
      customer_balance: order.customer.remainingBalance.toNumber(),
      customer_category: order.customer.category,
      order_date: order.orderDate.toISOString(),
      delivery_date: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      invoice_number: order.invoiceNumber,
      notes: parsedNotes,
      internal_memo: parsedMemo,
      subtotal_amount: order.subtotalAmount.toNumber(),
      discount_amount: order.discountAmount.toNumber(),
      tax_amount: order.taxAmount.toNumber(),
      total_amount: order.totalAmount.toNumber(),
      paid_amount: order.paidAmount.toNumber(),
      remaining_amount: order.remainingAmount.toNumber(),
      items: order.items.map(item => ({
        item_id: item.id,
        product_id: item.productId,
        product_code: item.product.productCode,
        product_name: item.product.name,
        stock_quantity: item.product.quantity.toNumber(),
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        discount_amount: item.discountAmount.toNumber(),
        tax_amount: item.taxAmount.toNumber(),
        line_total: item.lineTotal.toNumber()
      }))
    }
  })
)

/**
 * Update the sales order, recalculate totals, and synchronize customer balances
 */
export const updateSalesOrder = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: UpdateOrderInput): Promise<{ success: boolean }> => {
    const { userId } = getAuthContext()

    if (!input.items || input.items.length === 0) {
      throw new Error('Order must contain at least one item')
    }

    return await prisma.$transaction(async (tx) => {
      // 1. Fetch old order and validate
      const oldOrder = await tx.salesorder.findUnique({
        where: { id: input.order_id },
        include: { items: true }
      })

      if (!oldOrder) {
        throw new Error('Order not found')
      }

      if (oldOrder.status !== 'DRAFT' && oldOrder.status !== 'PENDING') {
        throw new Error('Order is locked for editing due to its current lifecycle stage')
      }

      // 2. Calculate new totals safely
      let subtotal = 0
      let discount = 0
      let tax = 0

      for (const item of input.items) {
        if (item.quantity <= 0) throw new Error('Item quantity must be greater than 0')
        subtotal += item.quantity * item.unit_price
        discount += item.discount_amount
        tax += item.tax_amount
      }

      const newTotal = subtotal - discount + tax
      const oldTotal = oldOrder.totalAmount.toNumber()
      const paidAmount = oldOrder.paidAmount.toNumber()
      const newRemaining = newTotal - paidAmount

      // Determine Payment Status
      let paymentStatus: OrderPaymentStatus = 'UNPAID'
      if (paidAmount > 0) {
        paymentStatus = newRemaining <= 0 ? 'FULLY_PAID' : 'PARTIALLY_PAID'
      }

      // Calculate quantity diffs for customer stats
      const oldQtySum = oldOrder.items.reduce((sum, item) => sum + item.quantity.toNumber(), 0)
      const newQtySum = input.items.reduce((sum, item) => sum + item.quantity, 0)

      // 3. Helper to synchronize customer totals based on Domain Constraints
      const adjustCustomerStats = async (custId: string, qtyDiff: number, amountDiff: number) => {
        const cust = await tx.customer.findUnique({ where: { id: custId } })
        if (!cust) return

        const nextSalesValue = cust.totalSalesValue.toNumber() + amountDiff
        const nextRemaining = cust.remainingBalance.toNumber() + amountDiff
        const nextQty = cust.totalPurchasedQuantity.toNumber() + qtyDiff
        
        const isFullyPaid = nextRemaining <= 0 && cust.totalPaid.toNumber() > 0
        const isUnpaid = cust.totalPaid.toNumber() === 0
        const custPaymentStatus = isFullyPaid ? 'FULLY_PAID' : (isUnpaid ? 'UNPAID' : 'PARTIALLY_PAID')

        await tx.customer.update({
          where: { id: custId },
          data: {
            totalSalesValue: nextSalesValue,
            remainingBalance: nextRemaining,
            totalPurchasedQuantity: nextQty,
            paymentStatus: custPaymentStatus
          }
        })
      }

      // 4. Update Customer aggregates
      if (oldOrder.customerId === input.customer_id) {
        const diffQty = newQtySum - oldQtySum
        const diffAmount = newTotal - oldTotal
        if (diffQty !== 0 || diffAmount !== 0) {
          await adjustCustomerStats(oldOrder.customerId, diffQty, diffAmount)
        }
      } else {
        // Customer was changed: reverse from old, apply to new
        await adjustCustomerStats(oldOrder.customerId, -oldQtySum, -oldTotal)
        await adjustCustomerStats(input.customer_id, newQtySum, newTotal)
      }

      // 5. Replace items and update order header
      await tx.orderitem.deleteMany({ where: { orderId: input.order_id } })

      const combinedNotes = JSON.stringify({
        orderNotes: input.notes || '',
        internalMemo: input.internal_memo || ''
      })

      await tx.salesorder.update({
        where: { id: input.order_id },
        data: {
          customerId: input.customer_id,
          orderDate: new Date(input.order_date),
          deliveryDate: input.delivery_date ? new Date(input.delivery_date) : null,
          invoiceNumber: input.invoice_number,
          notes: combinedNotes,
          subtotalAmount: subtotal,
          discountAmount: discount,
          taxAmount: tax,
          totalAmount: newTotal,
          remainingAmount: newRemaining,
          paymentStatus: paymentStatus,
          items: {
            create: input.items.map(item => ({
              productId: item.product_id,
              quantity: item.quantity,
              unitPrice: item.unit_price,
              discountAmount: item.discount_amount,
              taxAmount: item.tax_amount,
              lineTotal: (item.quantity * item.unit_price) - item.discount_amount + item.tax_amount
            }))
          }
        }
      })

      // 6. Write to Audit Log
      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'salesorder',
          entityId: input.order_id,
          userId: userId,
        }
      })

      return { success: true }
    })
  })
)
