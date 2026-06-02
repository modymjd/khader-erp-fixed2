'use server'

// ===== Enums =====
// No specific enums needed for this page's interaction as it's a simple submit

// ===== Data Structures =====
// No complex lists to return for this page

// ===== Input / Output =====
export interface SubmitPasswordResetRequestInput {
  accountuser_account: string
  accountuser_email: string
  employee_employeeCode: string
}

export interface SubmitPasswordResetRequestOutput {
  accessrequest_id: string // data-from: accessrequest-id
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  withResult,
  UserRole
} from '@/frontend/action_utils'

// ===== Actions =====
export const submitPasswordResetRequest = withResult(
  async (input: SubmitPasswordResetRequestInput): Promise<SubmitPasswordResetRequestOutput> => {
    // 1. Verify if the account exists and matches the provided email and employee code
    // Domain constraint: "账号和邮箱必须匹配现有账号", "前台重置必须匹配员工身份信息"
    const user = await prisma.accountuser.findFirst({
      where: {
        account: input.accountuser_account,
        email: input.accountuser_email,
        role: UserRole.EMPLOYEE,
        employee: {
          employeeCode: input.employee_employeeCode
        }
      },
      include: {
        employee: true
      }
    });

    if (!user) {
      throw new Error('Invalid account, email, or employee code combination. Identity verification failed.');
    }

    // 2. Check if a pending request already exists to avoid duplicates
    const existingRequest = await prisma.accessrequest.findFirst({
      where: {
        account: input.accountuser_account,
        requestType: 'PASSWORD_RESET',
        status: 'PENDING'
      }
    });

    if (existingRequest) {
      throw new Error('A password reset request is already pending for this account. Please wait for Master Control review.');
    }

    // 3. Create the access request
    const request = await prisma.accessrequest.create({
      data: {
        requestType: 'PASSWORD_RESET',
        requestedRole: UserRole.EMPLOYEE,
        status: 'PENDING',
        account: input.accountuser_account,
        email: input.accountuser_email,
        employeeCode: input.employee_employeeCode,
        reason: 'User initialized reset sequence from frontend terminal',
      }
    });

    return {
      accessrequest_id: request.id
    };
  }
)
