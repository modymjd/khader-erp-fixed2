'use server'

// ===== Enums =====
/** System Role: Admin(ADMIN) | Sales Manager(SALES_MANAGER) | Inventory Manager(INVENTORY_MANAGER) | HR Manager(HR_MANAGER) | Employee(EMPLOYEE) */
export type SystemRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER' | 'EMPLOYEE'

// ===== Data Structures =====
// No complex data structures returned for this specific page, just success status.

// ===== Input / Output =====
export interface SubmitResetRequestInput {
  request_account: string
  request_email: string
  request_role: SystemRole
}

export interface SubmitResetRequestOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { withResult } from '@/backend/action_utils'

// ===== Actions =====

/**
 * Submit a password reset request.
 * Accessible by guests (unauthenticated users).
 */
export const submitPasswordResetRequest = withResult(
  async (input: SubmitResetRequestInput): Promise<SubmitResetRequestOutput> => {
    // 1. Verify if the account, email, and role match an existing user
    const existingUser = await prisma.accountuser.findFirst({
      where: {
        account: input.request_account,
        email: input.request_email,
        // The enum values map directly to Prisma's user_role enum
        role: input.request_role as any 
      }
    })

    if (!existingUser) {
      throw new Error('The provided account information does not match our records.')
    }

    // 2. Check if there is already a pending password reset request for this account
    const existingRequest = await prisma.accessrequest.findFirst({
      where: {
        account: input.request_account,
        requestType: 'PASSWORD_RESET',
        status: 'PENDING'
      }
    })

    if (existingRequest) {
      throw new Error('A password reset request is already pending for this account.')
    }

    // 3. Create the access request
    await prisma.accessrequest.create({
      data: {
        requestType: 'PASSWORD_RESET',
        requestedRole: input.request_role as any,
        status: 'PENDING',
        account: input.request_account,
        email: input.request_email
      }
    })

    return {
      success: true
    }
  }
)
