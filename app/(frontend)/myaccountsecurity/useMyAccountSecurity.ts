'use client'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { MyAccountSecurity, EmployeePersonalDashboard } from '@/frontend/route-params'
import { useUserSession } from '@/tools/FrontendSession'
import type {
  MyProfileData,
  SessionItem,
  UserStatus,
  LanguagePreference,
} from '@/frontend/actions/MyAccountSecurity'
import {
  getMyAccountProfile,
  updateLanguage,
  updatePassword,
  getActiveSessions,
  revokeSession,
  revokeAllOtherSessions,
  toggle2FA,
  generate2FARecoveryCodes,
} from '@/frontend/actions/MyAccountSecurity'

// Inner Function
interface PasswordFormFields {
  current_password: string
  new_password: string
  confirm_password: string
}

export interface MyAccountSecurityState {
  /** 个人资料数据 */
  profile: MyProfileData | null
  /** 个人资料加载状态 */
  loadingProfile: boolean
  /** 活动会话列表 */
  sessions: SessionItem[]
  /** 会话列表加载状态 */
  loadingSessions: boolean
  /** 密码修改表单字段 */
  passwordForm: PasswordFormFields
  /** 密码修改提交中状态 */
  isPasswordSubmitting: boolean
  /** 恢复码弹窗是否打开 */
  codesDialogOpen: boolean
  /** 已生成的恢复码列表 */
  generatedCodes: string[]
}

export interface MyAccountSecurityHandlers {
  /** 处理密码表单字段变更 */
  handlePasswordFormChange: <K extends keyof PasswordFormFields>(field: K, value: PasswordFormFields[K]) => void
  /** 切换系统语言偏好 */
  handleLanguageChange: (val: LanguagePreference) => Promise<void>
  /** 提交密码修改表单 */
  handlePasswordSubmit: () => Promise<void>
  /** 切换双因素认证状态 */
  handleToggle2FA: () => Promise<void>
  /** 生成新的 2FA 恢复码 */
  handleGenerateCodes: () => Promise<void>
  /** 撤销指定的会话 */
  handleRevokeSession: (sessionId: string) => Promise<void>
  /** 撤销所有其他活动会话 */
  handleRevokeAllOtherSessions: () => Promise<void>
  /** 控制恢复码弹窗显示隐藏 */
  setCodesDialogOpen: (open: boolean) => void
  /** 导航回仪表盘 */
  handleNavigateToDashboard: () => void
}

export const useMyAccountSecurity = (): {
  state: MyAccountSecurityState
  handlers: MyAccountSecurityHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const params = useMemo(() => MyAccountSecurity.getParams(searchParams), [searchParams])
  const { set: setSessionState } = useUserSession()

  // ===== State =====
  const [profile, setProfile] = useState<MyProfileData | null>(null)
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [sessions, setSessions] = useState<SessionItem[]>([])
  const [loadingSessions, setLoadingSessions] = useState(true)
  const [passwordForm, setPasswordForm] = useState<PasswordFormFields>({
    current_password: '',
    new_password: '',
    confirm_password: '',
  })
  const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false)
  const [codesDialogOpen, setCodesDialogOpen] = useState(false)
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([])

  // ===== Data Loaders =====
  const loadProfile = useCallback(async () => {
    try {
      setLoadingProfile(true)
      const data = await getMyAccountProfile()
      setProfile(data.profile)
    } catch (error) {
      // Framework handles toast
    } finally {
      setLoadingProfile(false)
    }
  }, [])

  const loadSessions = useCallback(async () => {
    try {
      setLoadingSessions(true)
      const data = await getActiveSessions()
      setSessions(data.sessions)
    } catch (error) {
      // Framework handles toast
    } finally {
      setLoadingSessions(false)
    }
  }, [])

  // ===== Effects =====
  useEffect(() => {
    loadProfile()
    loadSessions()
  }, [loadProfile, loadSessions])

  // ===== Handlers =====
  const handlePasswordFormChange = useCallback(
    <K extends keyof PasswordFormFields>(field: K, value: PasswordFormFields[K]) => {
      setPasswordForm((prev) => ({ ...prev, [field]: value }))
    },
    []
  )

  const handleLanguageChange = async (val: LanguagePreference) => {
    try {
      await updateLanguage({ preferred_language: val })
      setSessionState({ language: val })
      toast.success('System language preference updated successfully.')
      loadProfile()
    } catch (error) {}
  }

  const handlePasswordSubmit = async () => {
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      toast.error('New passwords do not match.')
      return
    }
    if (!passwordForm.current_password || !passwordForm.new_password) {
      return
    }

    try {
      setIsPasswordSubmitting(true)
      await updatePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      })
      toast.success('Cryptographic keys updated and other sessions revoked.')
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
      loadSessions()
    } catch (error) {
    } finally {
      setIsPasswordSubmitting(false)
    }
  }

  const handleToggle2FA = async () => {
    if (!profile) return
    try {
      await toggle2FA({ enable: !profile.two_factor_enabled })
      toast.success(profile.two_factor_enabled ? 'Two-Factor Authentication Disabled.' : 'Two-Factor Authentication Enabled.')
      loadProfile()
    } catch (error) {}
  }

  const handleGenerateCodes = async () => {
    try {
      const data = await generate2FARecoveryCodes()
      setGeneratedCodes(data.new_codes)
      setCodesDialogOpen(true)
      loadProfile()
    } catch (error) {}
  }

  const handleRevokeSession = async (sessionId: string) => {
    try {
      await revokeSession({ session_id: sessionId })
      toast.success('Session revoked successfully.')
      loadSessions()
    } catch (error) {}
  }

  const handleRevokeAllOtherSessions = async () => {
    try {
      await revokeAllOtherSessions()
      toast.success('All unauthorized sessions terminated.')
      loadSessions()
    } catch (error) {}
  }

  const handleNavigateToDashboard = () => {
    EmployeePersonalDashboard.navigateToDefault(router)
  }

  return {
    state: {
      profile,
      loadingProfile,
      sessions,
      loadingSessions,
      passwordForm,
      isPasswordSubmitting,
      codesDialogOpen,
      generatedCodes,
    },
    handlers: {
      handlePasswordFormChange,
      handleLanguageChange,
      handlePasswordSubmit,
      handleToggle2FA,
      handleGenerateCodes,
      handleRevokeSession,
      handleRevokeAllOtherSessions,
      setCodesDialogOpen,
      handleNavigateToDashboard,
    },
  }
}
