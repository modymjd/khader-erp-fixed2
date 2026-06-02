'use server'

// ===== Enums =====
/** Session Concurrency Strategy: Allow Multiple(ALLOW_MULTIPLE) | Terminate Previous(TERMINATE_PREVIOUS) | Block New Login(BLOCK_NEW) */
export type SecurityConcurrencyControl = 'ALLOW_MULTIPLE' | 'TERMINATE_PREVIOUS' | 'BLOCK_NEW'

// ===== Data Structures =====
export interface PasswordPolicyData {
  policy_min_length: number               // data-from: systemsetting-settingValue
  policy_require_uppercase: boolean       // data-from: systemsetting-settingValue
  policy_require_lowercase: boolean       // data-from: systemsetting-settingValue
  policy_require_numbers: boolean         // data-from: systemsetting-settingValue
  policy_require_symbols: boolean         // data-from: systemsetting-settingValue
  policy_expiration_days: number          // data-from: systemsetting-settingValue
  policy_history_retention: number        // data-from: systemsetting-settingValue
}

export interface TwoFactorRoleMetric {
  metric_role: string                     // aggregated
  metric_active_count: number             // aggregated
  metric_is_enforced: boolean             // data-from: systemsetting-settingValue
}

export interface LockoutPolicyData {
  policy_attempt_threshold: number        // data-from: systemsetting-settingValue
  policy_lockout_duration_minutes: number // data-from: systemsetting-settingValue
  policy_require_manual_unlock: boolean   // data-from: systemsetting-settingValue
}

export interface SessionPolicyData {
  policy_idle_timeout_minutes: number     // data-from: systemsetting-settingValue
  policy_absolute_lifespan_hours: number  // data-from: systemsetting-settingValue
  policy_concurrency_control: SecurityConcurrencyControl // data-from: systemsetting-settingValue
}

export interface IpRuleItem {
  rule_id: string                         // data-from: systemsetting-settingValue
  rule_ip_range: string                   // data-from: systemsetting-settingValue
  rule_description: string                // data-from: systemsetting-settingValue
}

// ===== Input / Output =====
export interface GetSecuritySettingsOutput {
  password_policy: PasswordPolicyData
  two_factor_matrix: TwoFactorRoleMetric[]
  lockout_policy: LockoutPolicyData
  session_policy: SessionPolicyData
}

export interface UpdateSecuritySettingsInput {
  password_policy: PasswordPolicyData
  two_factor_enforcement: Record<string, boolean> // Key: UserRole, Value: is_enforced
  lockout_policy: LockoutPolicyData
  session_policy: SessionPolicyData
}

export interface GetIpAllowlistOutput {
  rules: IpRuleItem[]
}

export interface AddIpRuleInput {
  rule_ip_range: string
  rule_description: string
}

export interface RemoveIpRuleInput {
  rule_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Constants =====
const SETTING_KEY_PASSWORD = 'SECURITY_PASSWORD_POLICY'
const SETTING_KEY_2FA = 'SECURITY_2FA_ENFORCEMENT'
const SETTING_KEY_LOCKOUT = 'SECURITY_LOCKOUT_POLICY'
const SETTING_KEY_SESSION = 'SECURITY_SESSION_POLICY'
const SETTING_KEY_IP_ALLOWLIST = 'SECURITY_IP_ALLOWLIST'

// ===== Actions =====

/**
 * Fetch all global security settings (Password, 2FA, Lockout, Session)
 */
export const getSecuritySettings = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetSecuritySettingsOutput> => {
    // 1. Fetch all relevant system settings
    const settings = await prisma.systemsetting.findMany({
      where: {
        settingKey: {
          in: [SETTING_KEY_PASSWORD, SETTING_KEY_2FA, SETTING_KEY_LOCKOUT, SETTING_KEY_SESSION]
        }
      }
    })

    const settingsMap = settings.reduce((acc, curr) => {
      acc[curr.settingKey] = curr.settingValue as any
      return acc
    }, {} as Record<string, any>)

    // 2. Safely extract and fallback JSON values
    const pwd = settingsMap[SETTING_KEY_PASSWORD]
    const password_policy: PasswordPolicyData = {
      policy_min_length: pwd?.policy_min_length ?? 8,
      policy_require_uppercase: pwd?.policy_require_uppercase ?? true,
      policy_require_lowercase: pwd?.policy_require_lowercase ?? true,
      policy_require_numbers: pwd?.policy_require_numbers ?? true,
      policy_require_symbols: pwd?.policy_require_symbols ?? true,
      policy_expiration_days: pwd?.policy_expiration_days ?? 90,
      policy_history_retention: pwd?.policy_history_retention ?? 3,
    }

    const loc = settingsMap[SETTING_KEY_LOCKOUT]
    const lockout_policy: LockoutPolicyData = {
      policy_attempt_threshold: loc?.policy_attempt_threshold ?? 5,
      policy_lockout_duration_minutes: loc?.policy_lockout_duration_minutes ?? 30,
      policy_require_manual_unlock: loc?.policy_require_manual_unlock ?? false,
    }

    const sess = settingsMap[SETTING_KEY_SESSION]
    const session_policy: SessionPolicyData = {
      policy_idle_timeout_minutes: sess?.policy_idle_timeout_minutes ?? 60,
      policy_absolute_lifespan_hours: sess?.policy_absolute_lifespan_hours ?? 24,
      policy_concurrency_control: sess?.policy_concurrency_control ?? 'BLOCK_NEW',
    }

    const tfa = settingsMap[SETTING_KEY_2FA] || {}

    // 3. Fetch active accounts count grouped by role for the 2FA Matrix
    const activeCounts = await prisma.accountuser.groupBy({
      by: ['role'],
      where: { status: 'ACTIVE' },
      _count: { _all: true }
    })

    const countMap = activeCounts.reduce((acc, curr) => {
      acc[curr.role] = curr._count._all
      return acc
    }, {} as Record<string, number>)

    const allRoles = [
      UserRole.ADMIN,
      UserRole.SALES_MANAGER,
      UserRole.INVENTORY_MANAGER,
      UserRole.HR_MANAGER
    ]

    const two_factor_matrix: TwoFactorRoleMetric[] = allRoles.map(role => ({
      metric_role: role,
      metric_active_count: countMap[role] ?? 0,
      metric_is_enforced: tfa?.[role] ?? false
    }))

    return {
      password_policy,
      two_factor_matrix,
      lockout_policy,
      session_policy
    }
  })
)

/**
 * Update identity, authentication, session, and threat mitigation policies
 */
export const updateSecuritySettings = requireRole([UserRole.ADMIN])(
  withResult(async (input: UpdateSecuritySettingsInput): Promise<{ success: boolean }> => {
    const user = getAuthContext()

    // Enforce business constraints on data (e.g. minimum acceptable safety limits if needed, omitted here to trust admin input)
    
    await prisma.$transaction(async (tx) => {
      // Helper to upsert settings within the transaction
      const upsertSetting = async (key: string, value: any) => {
        await tx.systemsetting.upsert({
          where: { settingKey: key },
          update: { settingValue: value },
          create: {
            settingKey: key,
            settingValue: { type: 'object', value },
            description: `Security Configuration: ${key}`
          }
        })
      }

      await upsertSetting(SETTING_KEY_PASSWORD, input.password_policy)
      await upsertSetting(SETTING_KEY_2FA, input.two_factor_enforcement)
      await upsertSetting(SETTING_KEY_LOCKOUT, input.lockout_policy)
      await upsertSetting(SETTING_KEY_SESSION, input.session_policy)

      // Audit log mandatory for global security updates
      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: 'SECURITY_EVENT',
          entityType: 'systemsetting',
          entityId: 'global_security_policies',
          newValue: input as any,
          ipAddress: null, // Ideally captured from request context if available
        }
      })
    })

    return { success: true }
  })
)

/**
 * Fetch the IP Access Control allowlist
 */
export const getIpAllowlist = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetIpAllowlistOutput> => {
    const setting = await prisma.systemsetting.findUnique({
      where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
    })

    const rulesData = (setting?.settingValue as any)?.rules
    const rules: IpRuleItem[] = Array.isArray(rulesData) ? rulesData.map((r: any) => ({
      rule_id: r?.rule_id ?? '',
      rule_ip_range: r?.rule_ip_range ?? '',
      rule_description: r?.rule_description ?? ''
    })) : []

    return { rules }
  })
)

/**
 * Add a new IP range rule to the allowlist
 */
export const addIpRule = requireRole([UserRole.ADMIN])(
  withResult(async (input: AddIpRuleInput): Promise<{ rule_id: string }> => {
    const user = getAuthContext()
    
    if (!input.rule_ip_range || input.rule_ip_range.trim() === '') {
      throw new Error('IP range cannot be empty.')
    }

    const newRuleId = `iprule-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    
    await prisma.$transaction(async (tx) => {
      const setting = await tx.systemsetting.findUnique({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
      })

      const existingRules = Array.isArray((setting?.settingValue as any)?.rules) 
        ? (setting?.settingValue as any).rules 
        : []

      const newRule = {
        rule_id: newRuleId,
        rule_ip_range: input.rule_ip_range.trim(),
        rule_description: input.rule_description.trim()
      }

      const updatedRules = [...existingRules, newRule]

      await tx.systemsetting.upsert({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST },
        update: { settingValue: { rules: updatedRules } },
        create: {
          settingKey: SETTING_KEY_IP_ALLOWLIST,
          settingValue: { type: 'array', rules: updatedRules },
          description: 'Network IP Restrictions Allowlist'
        }
      })

      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: 'SECURITY_EVENT',
          entityType: 'systemsetting',
          entityId: 'SECURITY_IP_ALLOWLIST',
          newValue: newRule as any
        }
      })
    })

    return { rule_id: newRuleId }
  })
)

/**
 * Remove an IP range rule from the allowlist
 */
export const removeIpRule = requireRole([UserRole.ADMIN])(
  withResult(async (input: RemoveIpRuleInput): Promise<{ success: boolean }> => {
    const user = getAuthContext()

    await prisma.$transaction(async (tx) => {
      const setting = await tx.systemsetting.findUnique({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
      })

      if (!setting) {
        throw new Error('IP allowlist setting not found.')
      }

      const existingRules = Array.isArray((setting.settingValue as any)?.rules) 
        ? (setting.settingValue as any).rules 
        : []

      const initialLength = existingRules.length
      const updatedRules = existingRules.filter((r: any) => r?.rule_id !== input.rule_id)

      if (updatedRules.length === initialLength) {
        throw new Error('IP rule not found.')
      }

      await tx.systemsetting.update({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST },
        data: { settingValue: { rules: updatedRules } }
      })

      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: 'SECURITY_EVENT',
          entityType: 'systemsetting',
          entityId: 'SECURITY_IP_ALLOWLIST',
          oldValue: { removed_rule_id: input.rule_id } as any
        }
      })
    })

    return { success: true }
  })
)
