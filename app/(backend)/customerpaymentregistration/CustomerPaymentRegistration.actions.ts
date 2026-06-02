'use server'

// ===== Enums =====
/** 支付方式：现金(CASH) | 银行转账(BANK_TRANSFER) | 银行卡(CARD) | 支票(CHEQUE) | 移动钱包(MOBILE_WALLET) | 其他(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** 订单状态：草稿(DRAFT) | 待处理(PENDING) | 已确认(CONFIRMED) | 生产中(IN_PRODUCTION) | 就绪(READY) | 已发货(DELIVERED) | 已完成(COMPLETED) | 已取消(CANCELLED) | 已退货(RETURNED) */
export type OrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** 支付状态：未支付(UNPAID) | 部分支付(PARTIALLY_PAID) | 已全额支付(FULLY_PAID) */
export type PaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

// ===== Data Structures =====
export interface CustomerOption {
  customer_id: string       // data-from: customer-id
  customer_code: string     // data-from: customer-customerCode
  customer_name: string     // data-from: customer-name
  contact_info: string | null // aggregated: phone or email
}

export interface OpenOrderAllocationItem {
  order_id: string          // data-from: salesorder-id
  order_code: string        // data-from: salesorder-orderCode
  order_date: string        // data-from: salesorder-orderDate
  order_status: OrderStatus // data-from: salesorder-status
  total_amount: number      // data-from: salesorder-totalAmount
  paid_amount: number       // data-from: salesorder-paidAmount
  remaining_amount: number  // data-from: salesorder-remainingAmount
}

export interface CustomerFinancialContext {
  customer_id: string       // data-from: customer-id
  customer_code: string     // data-from: customer-customerCode
  customer_name: string     // data-from: customer-name
  primary_contact: string | null // data-from: customer-phone
  current_total_debt: number // data-from: customer-remainingBalance
}

// ===== Input / Output =====
export interface SearchCustomersInput {
  keyword?: string
}
export interface SearchCustomersOutput {
  customers: CustomerOption[]
}

export interface GetPaymentContextInput {
  customer_id?: string
  order_id?: string
}
export interface GetPaymentContextOutput {
  customer: CustomerFinancialContext
  open_orders: OpenOrderAllocationItem[]
  prefill_order_id?: string
}

export interface AllocationInput {
  order_id: string
  allocated_amount: number
}

export interface RegisterPaymentInput {
  customer_id: string
  payment_amount: number
  payment_method: PaymentMethod
  payment_date: string // ISO Date string
  reference?: string
  notes?: string
  allocations: AllocationInput[]
}

export interface RegisterPaymentOutput {
  payment_id: string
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

/**
 * Search for active customers to select for payment registration
 */
export const searchCustomersForPayment = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: SearchCustomersInput): Promise<SearchCustomersOutput> => {
    const customers = await prisma.customer.findMany({
      where: {
        status: 'ACTIVE',
        ...(input.keyword
          ? {
              OR: [
                { name: { contains: input.keyword } },
                { customerCode: { contains: input.keyword } }
              ]
            }
          : {})
      },
      take: 20,
      orderBy: { updatedAt: 'desc' }
    })

    return {
      customers: customers.map((c) => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        contact_info: c.phone || c.email || null
      }))
    }
  })
)

/**
 * Get customer context and open orders for allocation.
 * If order_id is provided, it automatically resolves the customer and flags the order for pre-fill.
 */
export const getPaymentContext = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetPaymentContextInput): Promise<GetPaymentContextOutput> => {
    let targetCustomerId = input.customer_id
    let prefillOrderId = input.order_id

    // If only order_id is provided, find its customer first
    if (!targetCustomerId && input.order_id) {
      const order = await prisma.salesorder.findUnique({
        where: { id: input.order_id },
        select: { customerId: true }
      })
      if (!order) {
        throw new Error('Order not found.')
      }
      targetCustomerId = order.customerId
    }

    if (!targetCustomerId) {
      throw new Error('Customer ID is required to fetch context.')
    }

    // Fetch customer context
    const customer = await prisma.customer.findUnique({
      where: { id: targetCustomerId }
    })

    if (!customer) {
      throw new Error('Customer not found.')
    }

    // Fetch open orders (not fully paid and not cancelled/draft)
    const openOrders = await prisma.salesorder.findMany({
      where: {
        customerId: targetCustomerId,
        paymentStatus: { in: ['UNPAID', 'PARTIALLY_PAID'] },
        status: { notIn: ['DRAFT', 'CANCELLED'] }
      },
      orderBy: { orderDate: 'asc' } // Oldest first for auto-allocation
    })

    // If prefillOrderId is set but order is not in the open list (e.g. fully paid), clear it
    if (prefillOrderId && !openOrders.some((o) => o.id === prefillOrderId)) {
      prefillOrderId = undefined
    }

    return {
      customer: {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        primary_contact: customer.phone,
        current_total_debt: customer.remainingBalance.toNumber()
      },
      open_orders: openOrders.map((o) => ({
        order_id: o.id,
        order_code: o.orderCode,
        order_date: o.orderDate.toISOString(),
        order_status: o.status as OrderStatus,
        total_amount: o.totalAmount.toNumber(),
        paid_amount: o.paidAmount.toNumber(),
        remaining_amount: o.remainingAmount.toNumber()
      })),
      prefill_order_id: prefillOrderId
    }
  })
)

/**
 * Core action: Register a customer payment and allocate it to orders.
 * Handles domain closure: Orders update, Customer update, Revenue creation, Audit log.
 */
export const registerPayment = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: RegisterPaymentInput): Promise<RegisterPaymentOutput> => {
    const { userId } = getAuthContext()
    
    // Validation
    if (input.payment_amount <= 0) {
      throw new Error('Payment amount must be greater than zero.')
    }

    const totalAllocated = input.allocations.reduce((sum, a) => sum + a.allocated_amount, 0)
    
    // Using a tiny epsilon for float comparison to avoid precision issues
    if (Math.abs(totalAllocated - input.payment_amount) > 0.01) {
      throw new Error('Total allocated amount must exactly match the payment amount.')
    }

    const paymentResult = await prisma.$transaction(async (tx) => {
      // 1. Verify customer exists
      const customer = await tx.customer.findUnique({
        where: { id: input.customer_id }
      })
      if (!customer) throw new Error('Customer not found.')

      // 2. Create the Customer Payment record
      const paymentCode = `PAY-${Date.now()}`
      const payment = await tx.customerpayment.create({
        data: {
          paymentCode,
          customerId: input.customer_id,
          amount: input.payment_amount,
          paymentMethod: input.payment_method,
          paymentDate: new Date(input.payment_date),
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId
        }
      })

      // 3. Process each allocation
      for (const alloc of input.allocations) {
        if (alloc.allocated_amount <= 0) continue

        // Fetch current order state within transaction
        const order = await tx.salesorder.findUnique({
          where: { id: alloc.order_id }
        })
        if (!order) throw new Error(`Order ${alloc.order_id} not found.`)
        if (order.customerId !== input.customer_id) throw new Error(`Order ${order.orderCode} does not belong to this customer.`)

        const currentRemaining = order.remainingAmount.toNumber()
        if (alloc.allocated_amount > currentRemaining + 0.01) {
          throw new Error(`Allocation for order ${order.orderCode} exceeds its remaining balance.`)
        }

        // Calculate new order balances
        const newPaidAmount = order.paidAmount.toNumber() + alloc.allocated_amount
        const newRemainingAmount = Math.max(0, currentRemaining - alloc.allocated_amount)
        
        const newPaymentStatus: PaymentStatus = newRemainingAmount <= 0 
          ? 'FULLY_PAID' 
          : (newPaidAmount > 0 ? 'PARTIALLY_PAID' : 'UNPAID')

        // Create allocation record
        await tx.customerpaymentallocation.create({
          data: {
            customerPaymentId: payment.id,
            orderId: order.id,
            allocatedAmount: alloc.allocated_amount
          }
        })

        // Update order
        await tx.salesorder.update({
          where: { id: order.id },
          data: {
            paidAmount: newPaidAmount,
            remainingAmount: newRemainingAmount,
            paymentStatus: newPaymentStatus
          }
        })
      }

      // 4. Update Customer balances
      const currentCustTotalPaid = customer.totalPaid.toNumber()
      const currentCustRemaining = customer.remainingBalance.toNumber()
      
      const newCustTotalPaid = currentCustTotalPaid + input.payment_amount
      const newCustRemaining = Math.max(0, currentCustRemaining - input.payment_amount)
      
      const newCustPaymentStatus: PaymentStatus = newCustRemaining <= 0
        ? 'FULLY_PAID'
        : (newCustTotalPaid > 0 ? 'PARTIALLY_PAID' : 'UNPAID')

      await tx.customer.update({
        where: { id: customer.id },
        data: {
          totalPaid: newCustTotalPaid,
          remainingBalance: newCustRemaining,
          paymentStatus: newCustPaymentStatus
        }
      })

      // 5. Create Revenue record (sourceType = ORDER_PAYMENT)
      const revenueCode = `REV-${Date.now()}`
      await tx.revenue.create({
        data: {
          revenueCode,
          sourceType: 'ORDER_PAYMENT',
          customerPaymentId: payment.id,
          description: `Payment ${paymentCode} from customer ${customer.name}`,
          amount: input.payment_amount,
          paymentMethod: input.payment_method,
          revenueDate: new Date(input.payment_date),
          notes: input.notes || null,
          createdById: userId
        }
      })

      // 6. Write Audit Log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'customerpayment',
          entityId: payment.id,
          newValue: {
            paymentCode,
            amount: input.payment_amount,
            method: input.payment_method,
            allocatedOrders: input.allocations.map(a => a.order_id)
          }
        }
      })

      return payment
    })

    return { payment_id: paymentResult.id }
  })
)
