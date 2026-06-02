'use server'

// ===== Enums =====
/** Access Request Type: Frontend Register (FRONTEND_REGISTER) | Backend Register (BACKEND_REGISTER) | Password Reset (PASSWORD_RESET) */
export type AccessRequestType = 'FRONTEND_REGISTER' | 'BACKEND_REGISTER' | 'PASSWORD_RESET'

/** User Role: Employee (EMPLOYEE) */
export type SystemUserRole = 'EMPLOYEE'

/** Access Request Status: Pending (PENDING) | Approved (APPROVED) | Rejected (REJECTED) */
export type AccessRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

/** Audit Action Type: Create (CREATE) */
export type AuditActionType = 'CREATE'

// ===== Data Structures =====
export interface RegistrationResult {
  request_id: string      // data-from: accessrequest-id
  status: string          // data-from: accessrequest-status
}

// ===== Input / Output =====
export interface SubmitRegistrationRequestInput {
  employee_code: string
  account_designation: string
  email_address: string
  access_key: string
}

export interface SubmitRegistrationRequestOutput {
  result: RegistrationResult
  message: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  hashPassword,
} from '@/frontend/action_utils'

// ===== Actions =====
export const submitRegistrationRequest = withResult(
  async (input: SubmitRegistrationRequestInput): Promise<SubmitRegistrationRequestOutput> => {
    // 1. Validation for existing active users
    const existingUser = await prisma.accountuser.findFirst({
      where: {
        OR: [
          { account: input.account_designation },
          { email: input.email_address }
        ]
      }
    })

    if (existingUser) {
      throw new Error('An account with this designation or email already exists.')
    }

    // 2. Validation for existing pending requests
    const existingRequest = await prisma.accessrequest.findFirst({
      where: {
        status: 'PENDING',
        OR: [
          { account: input.account_designation },
          { email: input.email_address }
        ]
      }
    })

    if (existingRequest) {
      throw new Error('An access request for this account or email is already pending approval.')
    }

    // 3. Process inside a transaction to ensure audit log is created alongside the request
    const result = await prisma.$transaction(async (tx) => {
      // 3a. Validate employee record if employee_code is provided and exists
      if (input.employee_code) {
        const emp = await tx.employee.findUnique({
          where: { employeeCode: input.employee_code }
        })
        
        // If employee exists but is not ACTIVE, block registration according to domain constraints
        if (emp && emp.status !== 'ACTIVE') {
          throw new Error('The matched employee record is not active. Authorization request denied.')
        }
      }

      // 3b. Create Access Request
      const hashedPassword = hashPassword(input.access_key)
      
      const newRequest = await tx.accessrequest.create({
        data: {
          requestType: 'FRONTEND_REGISTER',
          requestedRole: 'EMPLOYEE',
          status: 'PENDING',
          account: input.account_designation,
          email: input.email_address,
          passwordHash: hashedPassword,
          employeeCode: input.employee_code || null,
        }
      })

      // 3c. Create Audit Log (Guest action, so userId is null)
      await tx.auditlog.create({
        data: {
          actionType: 'CREATE',
          entityType: 'accessrequest',
          entityId: newRequest.id,
          newValue: {
            account: input.account_designation,
            email: input.email_address,
            employeeCode: input.employee_code,
            requestType: 'FRONTEND_REGISTER',
            requestedRole: 'EMPLOYEE'
          },
          // IP and browser information could be added here if available in context
        }
      })

      return newRequest
    })

    return {
      result: {
        request_id: result.id,
        status: result.status,
      },
      message: 'Authorization request submitted successfully and is pending administrator clearance.'
    }
  }
)
