'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 
 * Order Status: 
 * DRAFT | PENDING | CONFIRMED | IN_PRODUCTION | READY | DELIVERED | COMPLETED | CANCELLED | RETURNED 
 */
export type OrderStatus =
  | 'DRAFT'
  | 'PENDING'
  | 'CONFIRMED'
  | 'IN_PRODUCTION'
  | 'READY'
  | 'DELIVERED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'RETURNED'

/** Order Payment Status: UNPAID | PARTIALLY_PAID | FULLY_PAID */
export type OrderPaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** Payment Method: CASH | BANK_TRANSFER | CARD | CHEQUE | MOBILE_WALLET | OTHER */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** Return Type: CUSTOMER_RETURN | SUPPLIER_RETURN | INTERNAL_RETURN */
export type ReturnType = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN'

/** Return Status: DRAFT | PROCESSED | CANCELLED */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'

// ===== Data Structures =====

export interface CustomerSnapshot {
  id: string              // data-from: customer-id
  customerCode: string    // data-from: customer-customerCode
  name: string            // data-from: customer-name
  status: string          // data-from: customer-status
}

export interface OrderItemStruct {
  id: string              // data-from: orderitem-id
  productId: string       // data-from: orderitem-productId
  productCode: string     // data-from: finalproduct-productCode
  productName: string     // data-from: finalproduct-name
  quantity: number        // data-from: orderitem-quantity
  unitPrice: number       // data-from: orderitem-unitPrice
  discountAmount: number  // data-from: orderitem-discountAmount
  taxAmount: number       // data-from: orderitem-taxAmount
  lineTotal: number       // data-from: orderitem-lineTotal
}

export interface PaymentRecordStruct {
  id: string              // data-from: customerpaymentallocation-id
  paymentCode: string     // data-from: customerpayment-paymentCode
  paymentDate: string     // data-from: customerpayment-paymentDate
  paymentMethod: PaymentMethod // data-from: customerpayment-paymentMethod
  allocatedAmount: number // data-from: customerpaymentallocation-allocatedAmount
  reference: string | null// data-from: customerpayment-reference
}

export interface ReturnRecordStruct {
  id: string              // data-from: returndoc-id
  returnCode: string      // data-from: returndoc-returnCode
  returnDate: string      // data-from: returndoc-returnDate
  type: ReturnType        // data-from: returndoc-type
  financialImpact: number // data-from: returndoc-financialImpact
  status: ReturnStatus    // data-from: returndoc-status
}

export interface AuditSnapshotStruct {
  createdByName: string | null // data-from: accountuser-fullName
  createdAt: string            // data-from: salesorder-createdAt
  updatedAt: string            // data-from: salesorder-updatedAt
}

export interface InvoiceSnapshotStruct {
  customer: {
    name: string
    phone?: string
    address?: string
  }
  items: Array<{
    productName: string
    quantity: number
    unitPrice: number
    discount: number
    tax: number
    lineTotal: number
  }>
  totals: {
    subtotal: number
    discount: number
    tax: number
    total: number
  }
  notes?: string
}

// ===== Input / Output =====

export interface GetOrderDetailInput {
  orderId: string
}

export interface GetOrderDetailOutput {
  id: string                     // data-from: salesorder-id
  orderCode: string              // data-from: salesorder-orderCode
  orderDate: string              // data-from: salesorder-orderDate
  deliveryDate: string | null    // data-from: salesorder-deliveryDate
  status: OrderStatus            // data-from: salesorder-status
  paymentStatus: OrderPaymentStatus // data-from: salesorder-paymentStatus
  subtotalAmount: number         // data-from: salesorder-subtotalAmount
  discountAmount: number         // data-from: salesorder-discountAmount
  taxAmount: number              // data-from: salesorder-taxAmount
  totalAmount: number            // data-from: salesorder-totalAmount
  paidAmount: number             // data-from: salesorder-paidAmount
  remainingAmount: number        // data-from: salesorder-remainingAmount
  invoiceNumber: string | null   // data-from: salesorder-invoiceNumber
  invoiceSnapshot: InvoiceSnapshotStruct | null // data-from: salesorder-invoiceSnapshot
  notes: string | null           // data-from: salesorder-notes
  
  customer: CustomerSnapshot
  items: OrderItemStruct[]
  payments: PaymentRecordStruct[]
  returns: ReturnRecordStruct[]
  audit: AuditSnapshotStruct
}

export interface UpdateOrderStatusInput {
  orderId: string
  newStatus: OrderStatus
}

export interface UpdateOrderStatusOutput {
  success: boolean
}

export interface GenerateInvoiceSnapshotInput {
  orderId: string
}

export interface GenerateInvoiceSnapshotOutput {
  invoiceSnapshot: InvoiceSnapshotStruct
}

export interface CreateCustomerReturnDraftInput {
  orderId: string
}

export interface CreateCustomerReturnDraftOutput {
  returnDocId: string
}

// ===== Actions =====

/**
 * Retrieve complete details of a specific sales order
 */
export const getOrderDetail = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetOrderDetailInput): Promise<GetOrderDetailOutput> => {
    const order = await prisma.salesorder.findUnique({
      where: { id: input.orderId },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        },
        payments: {
          include: {
            customerPayment: true
          },
          orderBy: { createdAt: 'desc' }
        },
        returns: {
          orderBy: { createdAt: 'desc' }
        },
        createdBy: true
      }
    })

    if (!order) {
      throw new Error('Order not found')
    }

    return {
      id: order.id,
      orderCode: order.orderCode,
      orderDate: order.orderDate.toISOString(),
      deliveryDate: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      status: order.status as OrderStatus,
      paymentStatus: order.paymentStatus as OrderPaymentStatus,
      subtotalAmount: order.subtotalAmount.toNumber(),
      discountAmount: order.discountAmount.toNumber(),
      taxAmount: order.taxAmount.toNumber(),
      totalAmount: order.totalAmount.toNumber(),
      paidAmount: order.paidAmount.toNumber(),
      remainingAmount: order.remainingAmount.toNumber(),
      invoiceNumber: order.invoiceNumber,
      invoiceSnapshot: order.invoiceSnapshot as unknown as InvoiceSnapshotStruct | null,
      notes: order.notes,
      
      customer: {
        id: order.customer.id,
        customerCode: order.customer.customerCode,
        name: order.customer.name,
        status: order.customer.status,
      },
      
      items: order.items.map(item => ({
        id: item.id,
        productId: item.productId,
        productCode: item.product.productCode,
        productName: item.product.name,
        quantity: item.quantity.toNumber(),
        unitPrice: item.unitPrice.toNumber(),
        discountAmount: item.discountAmount.toNumber(),
        taxAmount: item.taxAmount.toNumber(),
        lineTotal: item.lineTotal.toNumber()
      })),
      
      payments: order.payments.map(alloc => ({
        id: alloc.id,
        paymentCode: alloc.customerPayment.paymentCode,
        paymentDate: alloc.customerPayment.paymentDate.toISOString(),
        paymentMethod: alloc.customerPayment.paymentMethod as PaymentMethod,
        allocatedAmount: alloc.allocatedAmount.toNumber(),
        reference: alloc.customerPayment.reference
      })),
      
      returns: order.returns.map(ret => ({
        id: ret.id,
        returnCode: ret.returnCode,
        returnDate: ret.returnDate.toISOString(),
        type: ret.type as ReturnType,
        financialImpact: ret.financialImpact.toNumber(),
        status: ret.status as ReturnStatus
      })),
      
      audit: {
        createdByName: order.createdBy?.fullName || null,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString()
      }
    }
  })
)

/**
 * Update Order Status along with business rules and inventory impacts
 */
export const updateOrderStatus = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: UpdateOrderStatusInput): Promise<UpdateOrderStatusOutput> => {
    const { userId } = getAuthContext()
    const { orderId, newStatus } = input

    return await prisma.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: orderId },
        include: { items: true }
      })

      if (!order) throw new Error('Order not found')

      const currentStatus = order.status as OrderStatus

      // 1. Validate State Transitions
      const validTransitions: Record<string, string[]> = {
        'DRAFT': ['PENDING', 'CANCELLED'],
        'PENDING': ['CONFIRMED', 'CANCELLED'],
        'CONFIRMED': ['IN_PRODUCTION', 'CANCELLED'],
        'IN_PRODUCTION': ['READY', 'CANCELLED'],
        'READY': ['DELIVERED', 'CANCELLED'],
        'DELIVERED': ['COMPLETED', 'RETURNED'],
        'COMPLETED': ['RETURNED'],
        'CANCELLED': [],
        'RETURNED': []
      }

      if (!validTransitions[currentStatus]?.includes(newStatus)) {
        throw new Error(`Invalid status transition from ${currentStatus} to ${newStatus}`)
      }

      // 2. Validate COMPLETED rules
      if (newStatus === 'COMPLETED') {
        if (order.remainingAmount.toNumber() !== 0 || order.paymentStatus !== 'FULLY_PAID') {
          throw new Error('Cannot complete order: Remaining amount must be 0 and payment status must be fully paid.')
        }
      }

      // 3. Process DELIVERED: deduct stock and create inventory movement
      if (newStatus === 'DELIVERED') {
        for (const item of order.items) {
          const product = await tx.finalproduct.findUnique({
            where: { id: item.productId }
          })
          
          if (!product) throw new Error(`Product missing for item ${item.id}`)
          
          const currentQty = product.quantity.toNumber()
          const reduceQty = item.quantity.toNumber()
          
          if (currentQty < reduceQty) {
            throw new Error(`Insufficient inventory for product: ${product.name}`)
          }
          
          const newQty = currentQty - reduceQty

          await tx.finalproduct.update({
            where: { id: product.id },
            data: { quantity: newQty }
          })

          await tx.inventorymovement.create({
            data: {
              itemType: 'FINAL_PRODUCT',
              movementType: 'SALE',
              finalProductId: product.id,
              quantity: reduceQty,
              quantityBefore: currentQty,
              quantityAfter: newQty,
              sourceType: 'salesorder',
              sourceId: order.id,
              notes: `Order Delivery: ${order.orderCode}`,
              createdById: userId
            }
          })
        }
      }

      // 4. Update the order
      await tx.salesorder.update({
        where: { id: orderId },
        data: {
          status: newStatus as any
        }
      })

      // 5. Audit Log
      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'salesorder',
          entityId: orderId,
          oldValue: { status: currentStatus },
          newValue: { status: newStatus },
          userId: userId
        }
      })

      return { success: true }
    })
  })
)

/**
 * Generate (or re-generate) an Invoice Snapshot for the Order
 */
export const generateInvoiceSnapshot = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GenerateInvoiceSnapshotInput): Promise<GenerateInvoiceSnapshotOutput> => {
    const { userId } = getAuthContext()
    
    return await prisma.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: input.orderId },
        include: {
          customer: true,
          items: { include: { product: true } }
        }
      })

      if (!order) throw new Error('Order not found')

      const invoiceSnapshot: InvoiceSnapshotStruct = {
        customer: {
          name: order.customer.name,
          phone: order.customer.phone || undefined,
          address: order.customer.address || undefined
        },
        items: order.items.map(item => ({
          productName: item.product.name,
          quantity: item.quantity.toNumber(),
          unitPrice: item.unitPrice.toNumber(),
          discount: item.discountAmount.toNumber(),
          tax: item.taxAmount.toNumber(),
          lineTotal: item.lineTotal.toNumber()
        })),
        totals: {
          subtotal: order.subtotalAmount.toNumber(),
          discount: order.discountAmount.toNumber(),
          tax: order.taxAmount.toNumber(),
          total: order.totalAmount.toNumber()
        },
        notes: order.notes || undefined
      }

      await tx.salesorder.update({
        where: { id: order.id },
        data: {
          invoiceSnapshot: invoiceSnapshot as any,
          invoiceNumber: order.invoiceNumber || `INV-${order.orderCode}`
        }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'salesorder',
          entityId: order.id,
          newValue: { invoiceGenerated: true },
          userId: userId
        }
      })

      return { invoiceSnapshot }
    })
  })
)

/**
 * Initiate a Customer Return (Creates DRAFT) for an existing Sales Order
 */
export const createCustomerReturnDraft = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: CreateCustomerReturnDraftInput): Promise<CreateCustomerReturnDraftOutput> => {
    const { userId } = getAuthContext()
    
    return await prisma.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: input.orderId },
        include: { items: true }
      })

      if (!order) throw new Error('Order not found')
        
      if (!['DELIVERED', 'COMPLETED', 'RETURNED'].includes(order.status)) {
        throw new Error('Order must be DELIVERED or COMPLETED to initiate a return')
      }

      const returnCode = `RTN-${Date.now()}`

      const returnDoc = await tx.returndoc.create({
        data: {
          returnCode,
          type: 'CUSTOMER_RETURN',
          status: 'DRAFT',
          orderId: order.id,
          customerId: order.customerId,
          returnDate: new Date(),
          financialImpact: 0, // Impact is 0 while DRAFT
          reason: 'Initiated from Order Detail',
          createdById: userId,
          items: {
            create: order.items.map(item => ({
              itemType: 'FINAL_PRODUCT',
              orderItemId: item.id,
              finalProductId: item.productId,
              quantity: 0, // Frontend handles filling return quantities
              unitPrice: item.unitPrice,
              lineImpact: 0
            }))
          }
        }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'returndoc',
          entityId: returnDoc.id,
          newValue: { orderId: order.id, returnCode },
          userId: userId
        }
      })

      return { returnDocId: returnDoc.id }
    })
  })
)
