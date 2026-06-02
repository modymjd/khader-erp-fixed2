'use server'

// ===== Enums =====

/** 
 * Payment Method: 
 * Cash (CASH) | Bank Transfer (BANK_TRANSFER) | Card (CARD) | Cheque (CHEQUE) | Mobile Wallet (MOBILE_WALLET) | Other (OTHER) 
 */
export type RevenuePaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

// ===== Data Structures =====

// (No complex shared data structures needed for a pure Create page)

// ===== Input / Output =====

export interface CreateManualRevenueInput {
  revenue_description: string
  revenue_amount: number
  revenue_paymentMethod: RevenuePaymentMethod
  revenue_date: string // ISO string from frontend
  revenue_notes?: string
}

export interface CreateManualRevenueOutput {
  revenue_id: string // data-from: revenue-id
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
 * Create a manual revenue record
 * Only ADMIN and SALES_MANAGER can perform this action.
 */
export const createManualRevenue = requireRole([UserRole.ADMIN, UserRole.SALES_MANAGER])(
  withResult(async (input: CreateManualRevenueInput): Promise<CreateManualRevenueOutput> => {
    const { userId } = getAuthContext()

    // 1. Validation
    if (!input.revenue_description?.trim()) {
      throw new Error('Revenue description is required.')
    }
    if (input.revenue_amount <= 0) {
      throw new Error('Revenue amount must be greater than zero.')
    }
    if (!input.revenue_paymentMethod) {
      throw new Error('Payment method is required.')
    }
    if (!input.revenue_date) {
      throw new Error('Revenue date is required.')
    }

    // 2. Date Normalization
    // Business date fields represent the factory business day. Normalize to 00:00:00 UTC to prevent time zone shifts.
    const normalizedDate = new Date(input.revenue_date)
    if (isNaN(normalizedDate.getTime())) {
      throw new Error('Invalid revenue date format.')
    }
    normalizedDate.setUTCHours(0, 0, 0, 0)

    // 3. Generate Unique Code
    const revenueCode = `MREV-${Date.now()}`

    // 4. Execute Transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create the manual revenue record
      const newRevenue = await tx.revenue.create({
        data: {
          revenueCode: revenueCode,
          sourceType: 'MANUAL_REVENUE', // Enforced domain rule
          description: input.revenue_description.trim(),
          amount: input.revenue_amount,
          paymentMethod: input.revenue_paymentMethod,
          revenueDate: normalizedDate,
          notes: input.revenue_notes?.trim() || null,
          createdById: userId,
        }
      })

      // Domain constraint: Write audit log for the creation
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'CREATE',
          entityType: 'revenue',
          entityId: newRevenue.id,
          newValue: JSON.stringify({
            revenueCode: newRevenue.revenueCode,
            amount: newRevenue.amount.toNumber(),
            sourceType: newRevenue.sourceType,
            date: newRevenue.revenueDate
          })
        }
      })

      return newRevenue
    })

    return {
      revenue_id: result.id
    }
  })
)
