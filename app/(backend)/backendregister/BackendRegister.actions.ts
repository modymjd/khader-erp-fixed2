'use server'

// ===== Enums =====
/** Requested Role: Admin(ADMIN) | Sales Manager(SALES_MANAGER) | Inventory Manager(INVENTORY_MANAGER) | HR Manager(HR_MANAGER) */
export type RequestedManagementRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER'

// ===== Data Structures =====
// No complex read queries required for this page.

// ===== Input / Output =====
export interface SubmitRegisterRequestInput {
  account: string
  email: string
  password: string // plain text password from the client
  requestedRole: RequestedManagementRole
  staffIdentifier?: string | null
}

export interface SubmitRegisterRequestOutput {
  success: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  tryGetAuthContext,
  withResult,
  hashPassword,
} from '@/backend/action_utils'

// ===== Actions =====
export const submitBackendRegisterRequest = withResult(
  async (input: SubmitRegisterRequestInput): Promise<SubmitRegisterRequestOutput> => {
    // This is a GUEST page. Try to get context but do not enforce it.
    tryGetAuthContext()

    const account = input.account?.trim()
    const email = input.email?.trim()
    const password = input.password
    const requestedRole = input.requestedRole?.toUpperCase() as RequestedManagementRole
    const staffIdentifier = input.staffIdentifier?.trim() || null

    // 1. Validate Required Fields
    if (!account || !email || !password || !requestedRole) {
      throw new Error('Please fill in all required fields.')
    }

    // 2. Validate Requested Role
    const validRoles: RequestedManagementRole[] = ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER']
    if (!validRoles.includes(requestedRole)) {
      throw new Error('Invalid requested role. Must be a management role.')
    }

    // 3. Domain Constraint: Check if account or email is already occupied by an existing user
    const existingUser = await prisma.accountuser.findFirst({
      where: {
        OR: [
          { account: account },
          { email: email }
        ]
      }
    })

    if (existingUser) {
      throw new Error('This account or email is already registered.')
    }

    // 4. Domain Constraint: Check if there is already a pending request for this account or email
    const existingRequest = await prisma.accessrequest.findFirst({
      where: {
        status: 'PENDING',
        OR: [
          { account: account },
          { email: email }
        ]
      }
    })

    if (existingRequest) {
      throw new Error('A pending registration request for this account or email already exists.')
    }

    // 5. Hash the password before saving
    const passwordHash = hashPassword(password)

    // 6. Create the backend access request
    await prisma.accessrequest.create({
      data: {
        requestType: 'BACKEND_REGISTER' as any,
        requestedRole: requestedRole as any,
        status: 'PENDING' as any,
        account: account,
        email: email,
        passwordHash: passwordHash,
        staffIdentifier: staffIdentifier
      }
    })

    return { success: true }
  }
)
