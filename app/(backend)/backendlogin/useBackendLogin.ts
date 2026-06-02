'use client'

import { useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { BackendLogin, BackendPasswordResetRequest, BackendRegister, MainDashboard } from '@/backend/route-params'
import { loginBackend } from '@/backend/actions/BackendLogin'
import type { BackendLoginInput, ManagementRole } from '@/backend/actions/BackendLogin'
import { useAdminSession } from '@/tools/BackendSession'

// Inner Constants
const ROLE_LABELS: Record<ManagementRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager'
}

const DICT = {
  en: {
    title: 'Khader Factory ERP',
    subtitle: 'Management Access Terminal',
    roleAuth: 'Role Authorization',
    account: 'Account',
    password: 'Password',
    code2FA: '2FA Verification Code',
    authenticate: 'Authenticate',
    authenticating: 'Authenticating...',
    forgotPassword: 'Forgot Password?',
    register: 'Request System Access',
    notice: 'End-to-End Encrypted | IP Logged',
    selectRole: 'Select Role'
  },
  ar: {
    title: 'نظام تخطيط موارد مصنع خضر',
    subtitle: 'محطة وصول الإدارة',
    roleAuth: 'تفويض الدور',
    account: 'الحساب',
    password: 'كلمة المرور',
    code2FA: 'رمز التحقق الثنائي',
    authenticate: 'مصادقة',
    authenticating: 'جاري المصادقة...',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    register: 'طلب الوصول للنظام',
    notice: 'مشفر من النهاية إلى النهاية | يتم تسجيل IP',
    selectRole: 'اختر الدور'
  }
}

interface FormFields {
  user_account: string
  user_password: string
  user_role: ManagementRole
  user_2faCode: string
}

export interface BackendLoginState {
  /** 语言设置 */
  language: 'en' | 'ar'
  /** 当前语言对应的文本字典 */
  text: typeof DICT['en']
  /** 表单字段数据 */
  formFields: FormFields
  /** 是否正在登录中 */
  isLoading: boolean
  /** 是否需要 2FA 验证 */
  requires2FA: boolean
  /** 是否显示明文密码 */
  showPassword: boolean
  /** 角色选项映射 */
  ROLE_LABELS: Record<ManagementRole, string>
}

export interface BackendLoginHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 切换语言 */
  handleLanguageToggle: () => void
  /** 处理登录提交 */
  handleSubmit: (e: React.FormEvent) => Promise<void>
  /** 切换密码显示状态 */
  togglePasswordVisibility: () => void
  /** 导航至重置密码页面 */
  navigateToReset: () => void
  /** 导航至注册页面 */
  navigateToRegister: () => void
}

export const useBackendLogin = (): {
  state: BackendLoginState
  handlers: BackendLoginHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { language, set: setSession } = useAdminSession()
  
  const { role: urlRole, redirectUrl } = BackendLogin.getParams(searchParams)

  const initialRole: ManagementRole = Object.keys(ROLE_LABELS).includes(urlRole) 
    ? (urlRole as ManagementRole) 
    : 'ADMIN'

  const [formFields, setFormFields] = useState<FormFields>({
    user_account: '',
    user_password: '',
    user_role: initialRole,
    user_2faCode: ''
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [requires2FA, setRequires2FA] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const text = DICT[language] || DICT.en

  const handleFormFieldChange = useCallback(<K extends keyof FormFields>(
    field: K,
    value: FormFields[K]
  ) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }))
  }, [])

  const handleLanguageToggle = () => {
    setSession({ language: language === 'en' ? 'ar' : 'en' })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev)
  }

  const navigateToReset = () => {
    BackendPasswordResetRequest.navigateTo(router)
  }

  const navigateToRegister = () => {
    BackendRegister.navigateTo(router)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const payload: BackendLoginInput = {
        user_account: formFields.user_account,
        user_password: formFields.user_password,
        user_role: formFields.user_role
      }
      
      if (requires2FA) {
        payload.user_2faCode = formFields.user_2faCode
      }

      const data = await loginBackend(payload)

      if (data.requires_2fa) {
        setRequires2FA(true)
        toast.info('Two-Factor Authentication is required for this account.')
      } else {
        setSession({ 
          token: data.token, 
          role: formFields.user_role, 
          username: formFields.user_account 
        })
        toast.success('Authentication successful')
        
        if (redirectUrl) {
          router.push(redirectUrl)
        } else {
          MainDashboard.navigateTo(router)
        }
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('An unexpected error occurred.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return {
    state: {
      language,
      text,
      formFields,
      isLoading,
      requires2FA,
      showPassword,
      ROLE_LABELS
    },
    handlers: {
      handleFormFieldChange,
      handleLanguageToggle,
      handleSubmit,
      togglePasswordVisibility,
      navigateToReset,
      navigateToRegister
    }
  }
}
