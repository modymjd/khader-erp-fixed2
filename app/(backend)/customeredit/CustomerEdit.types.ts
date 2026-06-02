'use server'

// ===== Enums =====
/** 客户状态：激活(ACTIVE) | 停用(INACTIVE) */
export type CustomerStatus = 'ACTIVE' | 'INACTIVE'

/** 支付状态：已结清(FULLY_PAID) | 部分支付(PARTIALLY_PAID) | 未支付(UNPAID) */
export type CustomerPaymentStatus = 'FULLY_PAID' | 'PARTIALLY_PAID' | 'UNPAID'

// ===== Data Structures =====
export interface CustomerEditInfo {
  customer_id: string                            // data-from: customer-id
  customer_code: string                          // data-from: customer-customerCode
  customer_name: string                          // data-from: customer-name
  customer_category: string | null               // data-from: customer-category
  customer_phone: string | null                  // data-from: customer-phone
  customer_email: string | null                  // data-from: customer-email
  customer_address: string | null                // data-from: customer-address
  customer_notes: string | null                  // data-from: customer-notes
  customer_status: CustomerStatus                // data-from: customer-status
  
  // Financial Context
  customer_payment_status: CustomerPaymentStatus // data-from: customer-paymentStatus
  customer_remaining_balance: string             // data-from: customer-remainingBalance
  customer_total_sales_value: string             // data-from: customer-totalSalesValue
  customer_total_paid: string                    // data-from: customer-totalPaid
  
  // Lifecycle Metadata
  customer_created_at: string                    // data-from: customer-createdAt
  customer_updated_at: string                    // data-from: customer-updatedAt
}

// ===== Input / Output =====
export interface GetCustomerEditInfoInput {
  customer_id: string
}

export interface GetCustomerEditInfoOutput {
  customer: CustomerEditInfo
}

export interface UpdateCustomerInput {
  customer_id: string
  customer_name: string
  customer_category?: string | null
  customer_phone?: string | null
  customer_email?: string | null
  customer_address?: string | null
  customer_notes?: string | null
  customer_status: CustomerStatus
}

export interface UpdateCustomerOutput {
  success: boolean
}

export interface GetCustomerCategoriesOutput {
  categories: string[]                           // aggregated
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

export const getCustomerEditInfo = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: GetCustomerEditInfoInput): Promise<GetCustomerEditInfoOutput> => {
    const customer = await prisma.customer.findUnique({
      where: { id: input.customer_id }
    })
    
    if (!customer) {
      throw new Error('Customer not found')
    }

    return {
      customer: {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        customer_category: customer.category,
        customer_phone: customer.phone,
        customer_email: customer.email,
        customer_address: customer.address,
        customer_notes: customer.notes,
        customer_status: customer.status as CustomerStatus,
        customer_payment_status: customer.paymentStatus as CustomerPaymentStatus,
        customer_remaining_balance: customer.remainingBalance.toString(),
        customer_total_sales_value: customer.totalSalesValue.toString(),
        customer_total_paid: customer.totalPaid.toString(),
        customer_created_at: customer.createdAt.toISOString(),
        customer_updated_at: customer.updatedAt.toISOString(),
      }
    }
  })
)

export const updateCustomer = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: UpdateCustomerInput): Promise<UpdateCustomerOutput> => {
    const { userId } = getAuthContext()

    if (!input.customer_name || input.customer_name.trim() === '') {
      throw new Error('Customer name is required')
    }

    const existingCustomer = await prisma.customer.findUnique({
      where: { id: input.customer_id }
    })

    if (!existingCustomer) {
      throw new Error('Customer not found')
    }

    await prisma.$transaction(async (tx) => {
      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          name: input.customer_name,
          category: input.customer_category ?? null,
          phone: input.customer_phone ?? null,
          email: input.customer_email ?? null,
          address: input.customer_address ?? null,
          notes: input.customer_notes ?? null,
          status: input.customer_status
        }
      })

      // 写入审计日志
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'UPDATE',
          entityType: 'customer',
          entityId: input.customer_id,
          oldValue: {
            name: existingCustomer.name,
            category: existingCustomer.category,
            phone: existingCustomer.phone,
            email: existingCustomer.email,
            address: existingCustomer.address,
            notes: existingCustomer.notes,
            status: existingCustomer.status
          },
          newValue: {
            name: input.customer_name,
            category: input.customer_category ?? null,
            phone: input.customer_phone ?? null,
            email: input.customer_email ?? null,
            address: input.customer_address ?? null,
            notes: input.customer_notes ?? null,
            status: input.customer_status
          }
        }
      })
    })

    return { success: true }
  })
)

export const getCustomerCategories = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (): Promise<GetCustomerCategoriesOutput> => {
    const categories = await prisma.customer.findMany({
      select: { category: true },
      distinct: ['category'],
      where: {
        category: { not: null }
      }
    })

    return {
      categories: categories
        .map(c => c.category as string)
        .filter(c => c.trim() !== '')
    }
  })
)
