'use server'

// ===== Enums =====

/** 状态：激活(ACTIVE) | 停用(INACTIVE) | 待审批(PENDING_APPROVAL) | 锁定(LOCKED) */
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING_APPROVAL' | 'LOCKED'

/** 语言偏好：阿拉伯语(ar) | 英语(en) */
export type LanguagePreference = 'ar' | 'en'

// ===== Data Structures =====

export interface MyProfileData {
  account_id: string                 // data-from: accountuser-id
  full_name: string                  // data-from: accountuser-fullName
  account_username: string           // data-from: accountuser-account
  email: string                      // data-from: accountuser-email
  employee_code: string | null       // data-from: employee-employeeCode
  employee_position: string | null   // data-from: employee-position
  status: UserStatus                 // data-from: accountuser-status
  preferred_language: LanguagePreference // data-from: accountuser-preferredLanguage
  two_factor_enabled: boolean        // data-from: accountuser-twoFactorEnabled
  recovery_codes_count: number       // aggregated
}

export interface SessionItem {
  session_id: string                 // data-from: usersession-id
  device_info: string | null         // data-from: usersession-deviceInfo
  ip_address: string | null          // data-from: usersession-ipAddress
  last_activity_at: string           // data-from: usersession-lastActivityAt
  is_current: boolean                // aggregated
}

// ===== Input / Output =====

export interface GetMyProfileOutput {
  profile: MyProfileData
}

export interface UpdateLanguageInput {
  preferred_language: LanguagePreference
}
export interface UpdateLanguageOutput {
  success: boolean
}

export interface UpdatePasswordInput {
  current_password: string
  new_password: string
}
export interface UpdatePasswordOutput {
  success: boolean
}

export interface GetActiveSessionsOutput {
  sessions: SessionItem[]
}

export interface RevokeSessionInput {
  session_id: string
}
export interface RevokeSessionOutput {
  success: boolean
}

export interface RevokeAllOtherSessionsOutput {
  success: boolean
}

export interface Toggle2FAInput {
  enable: boolean
}
export interface Toggle2FAOutput {
  success: boolean
}

export interface GenerateRecoveryCodesOutput {
  new_codes: string[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import { Prisma } from '@prisma/client'






import {
  requireRole,
  getAuthContext,
  withResult,
  hashPassword,
  UserRole
} from '@/frontend/action_utils'

// ===== Actions =====

export const getMyAccountProfile = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<GetMyProfileOutput> => {
    const { userId } = getAuthContext()

    const user = await prisma.accountuser.findUnique({
      where: { id: userId },
      include: { employee: true }
    })

    if (!user) {
      throw new Error('Account record not found.')
    }

    const recoveryCodes = (user.twoFactorRecoveryCodes as string[] | null) || []

    return {
      profile: {
        account_id: user.id,
        full_name: user.fullName,
        account_username: user.account,
        email: user.email,
        employee_code: user.employee?.employeeCode || null,
        employee_position: user.employee?.position || null,
        status: user.status as UserStatus,
        preferred_language: user.preferredLanguage as LanguagePreference,
        two_factor_enabled: user.twoFactorEnabled,
        recovery_codes_count: recoveryCodes.length
      }
    }
  })
)

type AuditLogInput = Parameters<typeof prisma.auditlog.create>[0]['data']

export const updateLanguage = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: UpdateLanguageInput): Promise<UpdateLanguageOutput> => {
    const { userId } = getAuthContext()

    await prisma.accountuser.update({
      where: { id: userId },
      data: { preferredLanguage: input.preferred_language }
    })

    return { success: true }
  })
)

export const updatePassword = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: UpdatePasswordInput): Promise<UpdatePasswordOutput> => {
    const { userId } = getAuthContext()

    const user = await prisma.accountuser.findUnique({
      where: { id: userId }
    })

    if (!user) {
      throw new Error('Account not found.')
    }

    if (user.password !== hashPassword(input.current_password)) {
      throw new Error('The current password you entered is incorrect.')
    }

    // Determine the most likely current session to keep it active
    const activeSessions = await prisma.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: 'desc' },
      take: 1
    })
    const currentSessionId = activeSessions[0]?.id

    await prisma.$transaction([
      prisma.accountuser.update({
        where: { id: userId },
        data: {
          password: hashPassword(input.new_password)
        }
      }),
      // Revoke all OTHER sessions
      prisma.usersession.deleteMany({
        where: {
          userId,
          ...(currentSessionId ? { id: { not: currentSessionId } } : {})
        }
      }),
      // Audit log as required by domain constraints
      prisma.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: 'PASSWORD_RESET',
          entityType: 'accountuser',
          entityId: userId,
          newValue: { action: 'password_updated_by_user', sessions_revoked: true }
        }
      })
    ])

    return { success: true }
  })
)

export const getActiveSessions = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<GetActiveSessionsOutput> => {
    const { userId } = getAuthContext()

    const sessions = await prisma.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: 'desc' }
    })

    return {
      sessions: sessions.map((session, index) => ({
        session_id: session.id,
        device_info: session.deviceInfo,
        ip_address: session.ipAddress,
        last_activity_at: session.lastActivityAt.toISOString(),
        is_current: index === 0 // The most recently active session is considered current
      }))
    }
  })
)

export const revokeSession = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: RevokeSessionInput): Promise<RevokeSessionOutput> => {
    const { userId } = getAuthContext()

    const session = await prisma.usersession.findFirst({
      where: { id: input.session_id, userId }
    })

    if (!session) {
      throw new Error('Session not found or already terminated.')
    }

    await prisma.$transaction([
      prisma.usersession.delete({
        where: { id: input.session_id }
      }),
      prisma.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: 'SECURITY_EVENT',
          entityType: 'accountuser',
          entityId: userId,
          newValue: { action: 'revoke_single_session', target_session: input.session_id }
        }
      })
    ])

    return { success: true }
  })
)

export const revokeAllOtherSessions = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<RevokeAllOtherSessionsOutput> => {
    const { userId } = getAuthContext()

    const activeSessions = await prisma.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: 'desc' },
      take: 1
    })
    
    const currentSessionId = activeSessions[0]?.id

    if (!currentSessionId) {
      throw new Error('No active sessions found to identify current context.')
    }

    await prisma.$transaction([
      prisma.usersession.deleteMany({
        where: { userId, id: { not: currentSessionId } }
      }),
      prisma.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: 'SECURITY_EVENT',
          entityType: 'accountuser',
          entityId: userId,
          newValue: { action: 'revoke_all_other_sessions' }
        }
      })
    ])

    return { success: true }
  })
)

export const toggle2FA = requireRole([UserRole.EMPLOYEE])(
  withResult(async (input: Toggle2FAInput): Promise<Toggle2FAOutput> => {
    const { userId } = getAuthContext()

    if (input.enable) {
      // Mocking TOTP secret and recovery codes generation since specific libraries are restricted
      const secret = `MOCK_TOTP_SECRET_${Date.now()}`
      const recoveryCodes = Array.from({ length: 10 }, () => 
        Math.random().toString(36).substring(2, 10).toUpperCase()
      )

      await prisma.$transaction([
        prisma.accountuser.update({
          where: { id: userId },
          data: {
            twoFactorEnabled: true,
            twoFactorSecret: secret,
            twoFactorRecoveryCodes: recoveryCodes
          }
        }),
        prisma.auditlog.create({
          data: {
            user: { connect: { id: userId } },
            actionType: 'SECURITY_EVENT',
            entityType: 'accountuser',
            entityId: userId,
            newValue: { action: 'enable_2fa' }
          }
        })
      ])
    } else {
      await prisma.$transaction([
        prisma.accountuser.update({
          where: { id: userId },
          data: {
            twoFactorEnabled: false,
            twoFactorSecret: null,
            twoFactorRecoveryCodes: Prisma.DbNull
          }
        }),
        prisma.auditlog.create({
          data: {
            user: { connect: { id: userId } },
            actionType: 'SECURITY_EVENT',
            entityType: 'accountuser',
            entityId: userId,
            newValue: { action: 'disable_2fa' }
          }
        })
      ])
    }

    return { success: true }
  })
)

export const generate2FARecoveryCodes = requireRole([UserRole.EMPLOYEE])(
  withResult(async (): Promise<GenerateRecoveryCodesOutput> => {
    const { userId } = getAuthContext()

    const user = await prisma.accountuser.findUnique({
      where: { id: userId }
    })

    if (!user || !user.twoFactorEnabled) {
      throw new Error('Two-Factor Authentication is not enabled for this account.')
    }

    const newCodes = Array.from({ length: 10 }, () => 
      Math.random().toString(36).substring(2, 10).toUpperCase()
    )

    await prisma.$transaction([
      prisma.accountuser.update({
        where: { id: userId },
        data: { twoFactorRecoveryCodes: newCodes }
      }),
      prisma.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: 'SECURITY_EVENT',
          entityType: 'accountuser',
          entityId: userId,
          newValue: { action: 'regenerate_2fa_recovery_codes' }
        }
      })
    ])

    return { new_codes: newCodes }
  })
)