'use server'

// ===== Enums =====

/** Order Status: Draft | Pending | Confirmed | In Production | Ready | Delivered | Completed | Cancelled | Returned */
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

/** Order Payment Status: Unpaid | Partially Paid | Fully Paid */
export type OrderPaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'


// ===== Data Structures =====

export interface OrderListItem {
  order_id: string                // data-from: salesorder-id
  order_code: string              // data-from: salesorder-orderCode
  customer_id: string             // data-from: salesorder-customerId
  customer_name: string           // data-from: customer-name
  order_date: string              // data-from: salesorder-orderDate
  order_deliveryDate: string | null // data-from: salesorder-deliveryDate
  order_totalAmount: number       // data-from: salesorder-totalAmount
  order_paidAmount: number        // data-from: salesorder-paidAmount
  order_remainingAmount: number   // data-from: salesorder-remainingAmount
  order_status: OrderStatus       // data-from: salesorder-status
  order_paymentStatus: OrderPaymentStatus // data-from: salesorder-paymentStatus
}

export interface CustomerOption {
  customer_id: string             // data-from: customer-id
  customer_name: string           // data-from: customer-name
}

/** 
 * JSON Snapshot field for order invoices.
 * All fields are optional per rules for nested JSON. 
 */
export interface InvoiceSnapshot {
  customer?: {
    name?: string
    phone?: string
    address?: string
  }
  items?: Array<{
    productName?: string
    quantity?: number
    unitPrice?: number
    discount?: number
    tax?: number
    lineTotal?: number
  }>
  totals?: {
    subtotal?: number
    discount?: number
    tax?: number
    total?: number
  }
  notes?: string
}

export interface InvoiceSnapshotItem {
  order_id: string                // data-from: salesorder-id
  order_code: string              // data-from: salesorder-orderCode
  invoice_snapshot: InvoiceSnapshot | null // data-from: salesorder-invoiceSnapshot
}


// ===== Input / Output =====

export interface GetOrderListInput {
  keyword?: string
  customer_id?: string
  order_statuses?: OrderStatus[]
  payment_statuses?: OrderPaymentStatus[]
  start_date?: string
  end_date?: string
  page: number
  page_size: number
  sort_by?:
    | 'order_code'
    | 'order_date'
    | 'order_deliveryDate'
    | 'order_totalAmount'
    | 'order_paidAmount'
    | 'order_remainingAmount'
    | 'order_status'
    | 'order_paymentStatus'
    | 'customer_name'
  sort_order?: 'asc' | 'desc'
}

export interface GetOrderListOutput {
  list: OrderListItem[]
  total_count: number             // aggregated
  metrics_totalOrders: number     // aggregated
  metrics_totalValue: number      // aggregated
  metrics_totalRemaining: number  // aggregated
}

export interface GetCustomerOptionsOutput {
  list: CustomerOption[]
}

export interface GetInvoiceSnapshotsInput {
  order_ids: string[]
}

export interface GetInvoiceSnapshotsOutput {
  list: InvoiceSnapshotItem[]
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole,
} from '@/backend/action_utils'


// ===== Actions =====

/**
 * Fetch a paginated, filtered, and sorted list of Sales Orders along with ribbon metrics.
 */
export const getOrderList = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetOrderListInput): Promise<GetOrderListOutput> => {
    const skip = (Math.max(1, input.page) - 1) * Math.max(1, input.page_size)
    const take = Math.max(1, input.page_size)

    // 1. Build Where Clause
    const where: any = {}

    if (input.keyword) {
      where.OR = [
        { orderCode: { contains: input.keyword } },
        { customer: { name: { contains: input.keyword } } },
        { customer: { customerCode: { contains: input.keyword } } },
      ]
    }

    if (input.customer_id) {
      where.customerId = input.customer_id
    }

    if (input.order_statuses && input.order_statuses.length > 0) {
      where.status = { in: input.order_statuses }
    }

    if (input.payment_statuses && input.payment_statuses.length > 0) {
      where.paymentStatus = { in: input.payment_statuses }
    }

    if (input.start_date || input.end_date) {
      where.orderDate = {}
      if (input.start_date) {
        where.orderDate.gte = new Date(input.start_date)
      }
      if (input.end_date) {
        const endDate = new Date(input.end_date)
        // Adjust logic for [startOfDay, nextStartOfDay)
        endDate.setDate(endDate.getDate() + 1)
        where.orderDate.lt = endDate
      }
    }

    // 2. Build OrderBy Clause
    let orderBy: any = { createdAt: 'desc' } // Default sorting
    if (input.sort_by && input.sort_order) {
      if (input.sort_by === 'customer_name') {
        orderBy = { customer: { name: input.sort_order } }
      } else {
        const fieldName = input.sort_by.replace('order_', '')
        orderBy = { [fieldName]: input.sort_order }
      }
    }

    // 3. Execute Queries Concurrently
    const [orders, total_count, aggregates] = await Promise.all([
      prisma.salesorder.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          orderCode: true,
          customerId: true,
          orderDate: true,
          deliveryDate: true,
          totalAmount: true,
          paidAmount: true,
          remainingAmount: true,
          status: true,
          paymentStatus: true,
          customer: {
            select: { name: true },
          },
        },
      }),
      prisma.salesorder.count({ where }),
      prisma.salesorder.aggregate({
        where,
        _sum: {
          totalAmount: true,
          remainingAmount: true,
        },
      }),
    ])

    // 4. Map Results
    const list: OrderListItem[] = orders.map((order) => ({
      order_id: order.id,
      order_code: order.orderCode,
      customer_id: order.customerId,
      customer_name: order.customer.name,
      order_date: order.orderDate.toISOString(),
      order_deliveryDate: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      order_totalAmount: order.totalAmount.toNumber(),
      order_paidAmount: order.paidAmount.toNumber(),
      order_remainingAmount: order.remainingAmount.toNumber(),
      order_status: order.status as OrderStatus,
      order_paymentStatus: order.paymentStatus as OrderPaymentStatus,
    }))

    return {
      list,
      total_count,
      metrics_totalOrders: total_count,
      metrics_totalValue: aggregates._sum.totalAmount?.toNumber() ?? 0,
      metrics_totalRemaining: aggregates._sum.remainingAmount?.toNumber() ?? 0,
    }
  })
)

/**
 * Fetch customer list for the filter dropdown.
 */
export const getCustomerOptions = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetCustomerOptionsOutput> => {
    const customers = await prisma.customer.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: 'asc',
      },
    })

    return {
      list: customers.map((c) => ({
        customer_id: c.id,
        customer_name: c.name,
      })),
    }
  })
)

/**
 * Fetch Invoice Snapshots for bulk or single printing actions.
 */
export const getInvoiceSnapshots = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetInvoiceSnapshotsInput): Promise<GetInvoiceSnapshotsOutput> => {
    if (!input.order_ids || input.order_ids.length === 0) {
      return { list: [] }
    }

    const orders = await prisma.salesorder.findMany({
      where: {
        id: { in: input.order_ids },
      },
      select: {
        id: true,
        orderCode: true,
        invoiceSnapshot: true,
      },
    })

    return {
      list: orders.map((o) => ({
        order_id: o.id,
        order_code: o.orderCode,
        invoice_snapshot: (o.invoiceSnapshot as unknown as InvoiceSnapshot) || null,
      })),
    }
  })
)
