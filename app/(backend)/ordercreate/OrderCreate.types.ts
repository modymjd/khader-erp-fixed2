'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** Payment Methods: Cash | Bank Transfer | Card | Cheque | Mobile Wallet | Other */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** Order Status */
export type OrderStatus = 'DRAFT' | 'PENDING'

// ===== Data Structures =====

export interface CustomerOption {
  customer_id: string          // data-from: customer-id
  customer_name: string        // data-from: customer-name
  customer_code: string        // data-from: customer-customerCode
}

export interface ProductOption {
  product_id: string           // data-from: finalproduct-id
  product_name: string         // data-from: finalproduct-name
  product_code: string         // data-from: finalproduct-productCode
  unit_price: number           // data-from: finalproduct-unitPrice
  available_quantity: number   // data-from: finalproduct-quantity
}

export interface OrderItemInput {
  product_id: string
  quantity: number
  unit_price: number
  discount_amount: number
  tax_amount: number
}

export interface InitialPaymentInput {
  amount: number
  payment_method: PaymentMethod
  reference?: string
}

// ===== Input / Output =====

export interface SearchCustomersInput {
  keyword?: string
  customer_id?: string // For pre-populating specific customer
  limit?: number
}

export interface SearchCustomersOutput {
  customers: CustomerOption[]
}

export interface SearchProductsInput {
  keyword?: string
  limit?: number
}

export interface SearchProductsOutput {
  products: ProductOption[]
}

export interface CreateSalesOrderInput {
  customer_id: string
  order_date: string // ISO date string
  delivery_date?: string // ISO date string
  notes?: string
  items: OrderItemInput[]
  initial_payment?: InitialPaymentInput
  is_submit: boolean // false = DRAFT, true = PENDING
}

export interface CreateSalesOrderOutput {
  order_id: string // data-from: salesorder-id
}

// ===== Actions =====

/**
 * Search active customers for the dropdown
 */
export const searchCustomers = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: SearchCustomersInput): Promise<SearchCustomersOutput> => {
    const limit = input.limit || 20

    const whereClause: any = {
      status: 'ACTIVE'
    }

    if (input.customer_id) {
      whereClause.id = input.customer_id
    } else if (input.keyword) {
      whereClause.OR = [
        { name: { contains: input.keyword } },
        { customerCode: { contains: input.keyword } },
        { phone: { contains: input.keyword } }
      ]
    }

    const customers = await prisma.customer.findMany({
      where: whereClause,
      select: {
        id: true,
        name: true,
        customerCode: true,
      },
      take: limit,
      orderBy: { name: 'asc' }
    })

    return {
      customers: customers.map(c => ({
        customer_id: c.id,
        customer_name: c.name,
        customer_code: c.customerCode
      }))
    }
  })
)

/**
 * Search active products for the order line items
 */
export const searchProducts = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: SearchProductsInput): Promise<SearchProductsOutput> => {
    const limit = input.limit || 50

    const products = await prisma.finalproduct.findMany({
      where: {
        status: 'ACTIVE',
        ...(input.keyword ? {
          OR: [
            { name: { contains: input.keyword } },
            { productCode: { contains: input.keyword } }
          ]
        } : {})
      },
      select: {
        id: true,
        name: true,
        productCode: true,
        unitPrice: true,
        quantity: true
      },
      take: limit,
      orderBy: { name: 'asc' }
    })

    return {
      products: products.map(p => ({
        product_id: p.id,
        product_name: p.name,
        product_code: p.productCode,
        unit_price: p.unitPrice.toNumber(),
        available_quantity: p.quantity.toNumber()
      }))
    }
  })
)

/**
 * Create a new sales order (Draft or Pending)
 */
export const createSalesOrder = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: CreateSalesOrderInput): Promise<CreateSalesOrderOutput> => {
    const { userId } = getAuthContext()

    if (!input.items || input.items.length === 0) {
      throw new Error('Order must contain at least one product line')
    }

    // 1. Fetch Master Data
    const customer = await prisma.customer.findUnique({
      where: { id: input.customer_id }
    })
    if (!customer) throw new Error('Customer not found')
    if (customer.status !== 'ACTIVE') throw new Error('Cannot create order for an inactive customer')

    const productIds = input.items.map(item => item.product_id)
    const products = await prisma.finalproduct.findMany({
      where: { id: { in: productIds } }
    })
    const productMap = new Map(products.map(p => [p.id, p]))

    // 2. Validate Products and Calculate Totals
    let subtotalAmount = 0
    let discountAmount = 0
    let taxAmount = 0

    const enrichedItems = input.items.map(item => {
      const product = productMap.get(item.product_id)
      if (!product) throw new Error(`Product ID ${item.product_id} not found`)
      if (product.status !== 'ACTIVE') throw new Error(`Product ${product.name} is not active`)
      if (item.quantity <= 0) throw new Error(`Quantity for ${product.name} must be greater than zero`)
      if (item.unit_price < 0) throw new Error(`Unit price for ${product.name} cannot be negative`)

      const lineSubtotal = item.quantity * item.unit_price
      const lineTotal = lineSubtotal - item.discount_amount + item.tax_amount

      subtotalAmount += lineSubtotal
      discountAmount += item.discount_amount
      taxAmount += item.tax_amount

      return {
        ...item,
        productName: product.name,
        lineTotal
      }
    })

    const totalAmount = subtotalAmount - discountAmount + taxAmount
    let paidAmount = 0

    if (input.initial_payment && input.initial_payment.amount > 0) {
      if (input.initial_payment.amount > totalAmount) {
        throw new Error('Initial payment amount cannot exceed the order grand total')
      }
      paidAmount = input.initial_payment.amount
    }

    const remainingAmount = totalAmount - paidAmount

    // 3. Determine Statuses
    const orderStatus = input.is_submit ? 'PENDING' : 'DRAFT'
    let orderPaymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID'
    if (paidAmount > 0) {
      orderPaymentStatus = remainingAmount <= 0 ? 'FULLY_PAID' : 'PARTIALLY_PAID'
    }

    // 4. Build Invoice Snapshot
    const invoiceSnapshot = {
      customer: {
        name: customer.name,
        phone: customer.phone || undefined,
        address: customer.address || undefined
      },
      items: enrichedItems.map(item => ({
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unit_price,
        discount: item.discount_amount,
        tax: item.tax_amount,
        lineTotal: item.lineTotal
      })),
      totals: {
        subtotal: subtotalAmount,
        discount: discountAmount,
        tax: taxAmount,
        total: totalAmount
      },
      notes: input.notes
    }

    const orderCode = `SO-${Date.now()}`
    const orderDate = new Date(input.order_date)
    const deliveryDate = input.delivery_date ? new Date(input.delivery_date) : null

    // 5. Execute Transaction
    const result = await prisma.$transaction(async (tx) => {
      // 5.1 Create Order and Items
      const order = await tx.salesorder.create({
        data: {
          orderCode,
          customerId: input.customer_id,
          orderDate,
          deliveryDate,
          status: orderStatus,
          paymentStatus: orderPaymentStatus,
          subtotalAmount,
          discountAmount,
          taxAmount,
          totalAmount,
          paidAmount,
          remainingAmount,
          invoiceSnapshot: invoiceSnapshot as any,
          notes: input.notes,
          createdById: userId,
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

      // 5.2 Process Initial Payment if provided
      if (input.initial_payment && input.initial_payment.amount > 0) {
        const paymentCode = `CP-${Date.now()}`
        
        const customerPayment = await tx.customerpayment.create({
          data: {
            paymentCode,
            customerId: input.customer_id,
            amount: paidAmount,
            paymentMethod: input.initial_payment.payment_method,
            reference: input.initial_payment.reference,
            paymentDate: orderDate,
            createdById: userId,
            allocations: {
              create: {
                orderId: order.id,
                allocatedAmount: paidAmount
              }
            }
          }
        })

        // Create Revenue Record
        await tx.revenue.create({
          data: {
            revenueCode: `REV-${Date.now()}`,
            sourceType: 'ORDER_PAYMENT',
            customerPaymentId: customerPayment.id,
            description: `Initial payment for order ${orderCode}`,
            amount: paidAmount,
            paymentMethod: input.initial_payment.payment_method,
            revenueDate: orderDate,
            createdById: userId
          }
        })
      }

      // 5.3 Update Customer Balances
      const newCustomerTotalSales = customer.totalSalesValue.toNumber() + totalAmount
      const newCustomerTotalPaid = customer.totalPaid.toNumber() + paidAmount
      const newCustomerRemaining = customer.remainingBalance.toNumber() + remainingAmount
      
      let customerPaymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID'
      if (newCustomerRemaining <= 0 && newCustomerTotalSales > 0) {
        customerPaymentStatus = 'FULLY_PAID'
      } else if (newCustomerTotalPaid > 0) {
        customerPaymentStatus = 'PARTIALLY_PAID'
      }

      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          totalSalesValue: newCustomerTotalSales,
          totalPaid: newCustomerTotalPaid,
          remainingBalance: newCustomerRemaining,
          paymentStatus: customerPaymentStatus
        }
      })

      // 5.4 Write Audit Log
      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'salesorder',
          entityId: order.id,
          userId,
          newValue: {
            orderCode: order.orderCode,
            status: order.status,
            totalAmount: order.totalAmount.toNumber()
          }
        }
      })

      return order
    })

    return {
      order_id: result.id
    }
  })
)
