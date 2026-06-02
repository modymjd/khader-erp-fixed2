'use server'

// ===== Enums =====
/** Customer Status: Active(ACTIVE) | Inactive(INACTIVE) */
export type CustomerStatus = 'ACTIVE' | 'INACTIVE'

/** Global Payment Status: Fully Paid(FULLY_PAID) | Partially Paid(PARTIALLY_PAID) | Unpaid(UNPAID) */
export type CustomerPaymentStatus = 'FULLY_PAID' | 'PARTIALLY_PAID' | 'UNPAID'

/** Order Status: Draft(DRAFT) | Pending(PENDING) | Confirmed(CONFIRMED) | In Production(IN_PRODUCTION) | Ready(READY) | Delivered(DELIVERED) | Completed(COMPLETED) | Cancelled(CANCELLED) | Returned(RETURNED) */
export type OrderStatus = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED'

/** Order Payment Status: Unpaid(UNPAID) | Partially Paid(PARTIALLY_PAID) | Fully Paid(FULLY_PAID) */
export type OrderPaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** Payment Method: Cash(CASH) | Bank Transfer(BANK_TRANSFER) | Card(CARD) | Cheque(CHEQUE) | Mobile Wallet(MOBILE_WALLET) | Other(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** Return Status: Draft(DRAFT) | Processed(PROCESSED) | Cancelled(CANCELLED) */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'

// ===== Data Structures =====
export interface CustomerProfileData {
  id: string                             // data-from: customer-id
  customerCode: string                   // data-from: customer-customerCode
  name: string                           // data-from: customer-name
  phone: string | null                   // data-from: customer-phone
  email: string | null                   // data-from: customer-email
  address: string | null                 // data-from: customer-address
  category: string | null                // data-from: customer-category
  status: CustomerStatus                 // data-from: customer-status
  registrationDate: string               // data-from: customer-createdAt
  notes: string | null                   // data-from: customer-notes
  totalPurchasedQuantity: number         // data-from: customer-totalPurchasedQuantity
  totalSalesValue: number                // data-from: customer-totalSalesValue
  totalPaid: number                      // data-from: customer-totalPaid
  remainingBalance: number               // data-from: customer-remainingBalance
  paymentStatus: CustomerPaymentStatus   // data-from: customer-paymentStatus
}

export interface DebtAgingData {
  notOverdue: number                     // aggregated
  overdue1To30: number                   // aggregated
  overdue31To60: number                  // aggregated
  overdue60Plus: number                  // aggregated
}

export interface OrderListItem {
  id: string                             // data-from: salesorder-id
  orderCode: string                      // data-from: salesorder-orderCode
  orderDate: string                      // data-from: salesorder-orderDate
  deliveryDate: string | null            // data-from: salesorder-deliveryDate
  totalAmount: number                    // data-from: salesorder-totalAmount
  paidAmount: number                     // data-from: salesorder-paidAmount
  remainingAmount: number                // data-from: salesorder-remainingAmount
  status: OrderStatus                    // data-from: salesorder-status
  paymentStatus: OrderPaymentStatus      // data-from: salesorder-paymentStatus
}

export interface PaymentListItem {
  id: string                             // data-from: customerpayment-id
  paymentCode: string                    // data-from: customerpayment-paymentCode
  paymentDate: string                    // data-from: customerpayment-paymentDate
  amount: number                         // data-from: customerpayment-amount
  allocatedAmount: number                // aggregated
  unallocatedAmount: number              // aggregated
  paymentMethod: PaymentMethod           // data-from: customerpayment-paymentMethod
  reference: string | null               // data-from: customerpayment-reference
  notes: string | null                   // data-from: customerpayment-notes
}

export interface ReturnListItem {
  id: string                             // data-from: returndoc-id
  returnCode: string                     // data-from: returndoc-returnCode
  returnDate: string                     // data-from: returndoc-returnDate
  orderId: string | null                 // data-from: returndoc-orderId
  orderCode: string | null               // data-from: salesorder-orderCode
  financialImpact: number                // data-from: returndoc-financialImpact
  reason: string                         // data-from: returndoc-reason
  status: ReturnStatus                   // data-from: returndoc-status
}

// ===== Input / Output =====
export interface GetCustomerDetailInput {
  customerId: string
}
export interface GetCustomerDetailOutput {
  profile: CustomerProfileData
  aging: DebtAgingData
}

export interface GetCustomerOrdersInput {
  customerId: string
  filter: 'OPEN' | 'ALL'
  page: number
  pageSize: number
}
export interface GetCustomerOrdersOutput {
  list: OrderListItem[]
  total: number
}

export interface GetCustomerPaymentsInput {
  customerId: string
  startDate?: string
  endDate?: string
  page: number
  pageSize: number
}
export interface GetCustomerPaymentsOutput {
  list: PaymentListItem[]
  total: number
}

export interface GetCustomerReturnsInput {
  customerId: string
  status?: ReturnStatus | 'ALL'
  page: number
  pageSize: number
}
export interface GetCustomerReturnsOutput {
  list: ReturnListItem[]
  total: number
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====
export const getCustomerDetail = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerDetailInput): Promise<GetCustomerDetailOutput> => {
    const { customerId } = input

    const customer = await prisma.customer.findUnique({
      where: { id: customerId }
    })

    if (!customer) {
      throw new Error('Customer not found')
    }

    const openOrders = await prisma.salesorder.findMany({
      where: { 
        customerId,
        remainingAmount: { gt: 0 },
        status: { notIn: ['CANCELLED', 'RETURNED'] }
      },
      select: { remainingAmount: true, deliveryDate: true, orderDate: true }
    })

    const now = new Date()
    let notOverdue = 0
    let overdue1To30 = 0
    let overdue31To60 = 0
    let overdue60Plus = 0

    for (const order of openOrders) {
      const remaining = order.remainingAmount.toNumber()
      const referenceDate = order.deliveryDate || order.orderDate
      
      const diffTime = now.getTime() - referenceDate.getTime()
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays <= 0) {
        notOverdue += remaining
      } else if (diffDays <= 30) {
        overdue1To30 += remaining
      } else if (diffDays <= 60) {
        overdue31To60 += remaining
      } else {
        overdue60Plus += remaining
      }
    }

    return {
      profile: {
        id: customer.id,
        customerCode: customer.customerCode,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        category: customer.category,
        status: customer.status as CustomerStatus,
        registrationDate: customer.createdAt.toISOString(),
        notes: customer.notes,
        totalPurchasedQuantity: customer.totalPurchasedQuantity.toNumber(),
        totalSalesValue: customer.totalSalesValue.toNumber(),
        totalPaid: customer.totalPaid.toNumber(),
        remainingBalance: customer.remainingBalance.toNumber(),
        paymentStatus: customer.paymentStatus as CustomerPaymentStatus
      },
      aging: {
        notOverdue,
        overdue1To30,
        overdue31To60,
        overdue60Plus
      }
    }
  })
)

export const getCustomerOrders = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerOrdersInput): Promise<GetCustomerOrdersOutput> => {
    const { customerId, filter, page = 1, pageSize = 20 } = input
    const skip = (page - 1) * pageSize

    const whereClause: any = { customerId }
    if (filter === 'OPEN') {
      whereClause.status = { notIn: ['COMPLETED', 'CANCELLED', 'RETURNED'] }
    }

    const [list, total] = await Promise.all([
      prisma.salesorder.findMany({
        where: whereClause,
        orderBy: { orderDate: 'desc' },
        skip,
        take: pageSize,
      }),
      prisma.salesorder.count({ where: whereClause })
    ])

    return {
      list: list.map(order => ({
        id: order.id,
        orderCode: order.orderCode,
        orderDate: order.orderDate.toISOString(),
        deliveryDate: order.deliveryDate?.toISOString() || null,
        totalAmount: order.totalAmount.toNumber(),
        paidAmount: order.paidAmount.toNumber(),
        remainingAmount: order.remainingAmount.toNumber(),
        status: order.status as OrderStatus,
        paymentStatus: order.paymentStatus as OrderPaymentStatus
      })),
      total
    }
  })
)

export const getCustomerPayments = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerPaymentsInput): Promise<GetCustomerPaymentsOutput> => {
    const { customerId, startDate, endDate, page = 1, pageSize = 20 } = input
    const skip = (page - 1) * pageSize

    const whereClause: any = { customerId }
    if (startDate || endDate) {
      whereClause.paymentDate = {}
      if (startDate) {
        whereClause.paymentDate.gte = new Date(startDate)
      }
      if (endDate) {
        const end = new Date(endDate)
        end.setDate(end.getDate() + 1)
        whereClause.paymentDate.lt = end
      }
    }

    const [list, total] = await Promise.all([
      prisma.customerpayment.findMany({
        where: whereClause,
        orderBy: { paymentDate: 'desc' },
        skip,
        take: pageSize,
        include: { allocations: { select: { allocatedAmount: true } } }
      }),
      prisma.customerpayment.count({ where: whereClause })
    ])

    return {
      list: list.map(payment => {
        const allocatedAmount = payment.allocations.reduce((sum, a) => sum + a.allocatedAmount.toNumber(), 0)
        const unallocatedAmount = payment.amount.toNumber() - allocatedAmount
        return {
          id: payment.id,
          paymentCode: payment.paymentCode,
          paymentDate: payment.paymentDate.toISOString(),
          amount: payment.amount.toNumber(),
          allocatedAmount,
          unallocatedAmount,
          paymentMethod: payment.paymentMethod as PaymentMethod,
          reference: payment.reference,
          notes: payment.notes
        }
      }),
      total
    }
  })
)

export const getCustomerReturns = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerReturnsInput): Promise<GetCustomerReturnsOutput> => {
    const { customerId, status, page = 1, pageSize = 20 } = input
    const skip = (page - 1) * pageSize

    const whereClause: any = { customerId, type: 'CUSTOMER_RETURN' }
    if (status && status !== 'ALL') {
      whereClause.status = status
    }

    const [list, total] = await Promise.all([
      prisma.returndoc.findMany({
        where: whereClause,
        orderBy: { returnDate: 'desc' },
        skip,
        take: pageSize,
        include: { order: { select: { orderCode: true } } }
      }),
      prisma.returndoc.count({ where: whereClause })
    ])

    return {
      list: list.map(ret => ({
        id: ret.id,
        returnCode: ret.returnCode,
        returnDate: ret.returnDate.toISOString(),
        orderId: ret.orderId,
        orderCode: ret.order?.orderCode || null,
        financialImpact: ret.financialImpact.toNumber(),
        reason: ret.reason,
        status: ret.status as ReturnStatus
      })),
      total
    }
  })
)
