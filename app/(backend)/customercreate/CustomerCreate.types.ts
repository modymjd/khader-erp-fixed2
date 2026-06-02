'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** Customer Status: Active (ACTIVE) | Inactive (INACTIVE) */
export type CustomerStatus = 'ACTIVE' | 'INACTIVE'

// ===== Data Structures =====

// (No complex shared item structures needed as this page primarily handles creation and simple reference lists)

// ===== Input / Output =====

export interface CreateCustomerInput {
  name: string
  phone?: string | null
  email?: string | null
  address?: string | null
  category?: string | null
  status: CustomerStatus
  notes?: string | null
  openingBalance: number
}

export interface CreateCustomerOutput {
  customer_id: string // data-from: customer-id
}

export interface GetCustomerCategoriesOutput {
  categories: string[] // aggregated
}

// ===== Actions =====

/**
 * Creates a new customer record.
 * Generates initial financial state based on opening balance.
 * Requires ADMIN or SALES_MANAGER roles.
 */
export const createCustomer = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: CreateCustomerInput): Promise<CreateCustomerOutput> => {
    const { userId } = getAuthContext()

    // Validate required fields
    if (!input.name?.trim()) {
      throw new Error('Customer name is required.')
    }

    // Process financial defaults based on domain constraints
    // If no opening balance is explicitly entered, it is 0
    const openingBalance = input.openingBalance && input.openingBalance > 0 ? input.openingBalance : 0
    
    // paymentStatus derived from balance: UNPAID if they owe money from the start, otherwise FULLY_PAID
    const paymentStatus = openingBalance > 0 ? 'UNPAID' : 'FULLY_PAID'

    // Perform database operations within a transaction to guarantee audit log consistency
    const result = await prisma.$transaction(async (tx) => {
      // Generate a unique customer code
      const customerCode = `CUS-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`

      const newCustomer = await tx.customer.create({
        data: {
          customerCode,
          name: input.name.trim(),
          phone: input.phone?.trim() || null,
          email: input.email?.trim() || null,
          address: input.address?.trim() || null,
          category: input.category?.trim() || null,
          status: input.status,
          notes: input.notes?.trim() || null,
          openingBalance: openingBalance,
          remainingBalance: openingBalance,
          paymentStatus: paymentStatus,
          // Other financial fields (totalPurchasedQuantity, totalSalesValue, totalPaid) 
          // default to 0 as defined in Prisma schema
        }
      })

      // Write mandatory audit log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'customer',
          entityId: newCustomer.id,
          newValue: JSON.parse(JSON.stringify(newCustomer))
        }
      })

      return newCustomer
    })

    return { customer_id: result.id }
  })
)

/**
 * Fetches distinct existing customer categories to populate the category selection dropdown.
 */
export const getCustomerCategories = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetCustomerCategoriesOutput> => {
    const records = await prisma.customer.findMany({
      select: { category: true },
      where: { category: { not: null } },
      distinct: ['category']
    })

    const categories = records
      .map(r => r.category)
      .filter((c): c is string => Boolean(c))
      .sort()

    return { categories }
  })
)
