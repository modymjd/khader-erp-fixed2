'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { SecuritySettings } from '@/backend/route-params'
import { getGeneralSettings, saveGeneralSettings } from '@/backend/actions/GeneralSettings'
import type { SystemLanguage, SaveGeneralSettingsInput } from '@/backend/actions/GeneralSettings'
import { toast } from 'sonner'
import { upload_image_file } from '@/tools/tools'

// Inner Constants（不导出的内部辅助常量）
const LANGUAGE_LABELS: Record<SystemLanguage, string> = {
  en: 'English',
  ar: 'Arabic'
}

const CURRENCY_OPTIONS = ['USD', 'SAR', 'AED', 'EUR', 'CNY']
const NUMBER_FORMAT_OPTIONS = ['1,000.00', '1.000,00', '1 000.00']
const DATE_TIME_FORMAT_OPTIONS = ['YYYY-MM-DD HH:mm', 'DD/MM/YYYY HH:mm', 'MM/DD/YYYY hh:mm A']

// Export States
export interface GeneralSettingsState {
  loading: boolean // 是否正在加载配置数据
  saving: boolean // 是否正在保存配置
  formData: SaveGeneralSettingsInput | null // 当前表单数据
  calculatedWorkingHours: number // 根据班次时间计算出的总工时
  languageLabels: Record<SystemLanguage, string> // 语言选项标签映射
  currencyOptions: string[] // 货币选项列表
  numberFormatOptions: string[] // 数字格式选项列表
  dateTimeFormatOptions: string[] // 日期时间格式选项列表
}

// Export Handlers
export interface GeneralSettingsHandlers {
  handleFormChange: <K extends keyof SaveGeneralSettingsInput>(field: K, value: SaveGeneralSettingsInput[K]) => void // 处理通用的表单字段变更
  handleLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void> // 处理工厂 Logo 的上传逻辑
  handleRemoveLogo: () => void // 移除已上传的 Logo
  handleDiscard: () => void // 放弃当前修改并还原到初始状态
  handleSave: () => Promise<void> // 提交并保存配置到后端
  navigateToSecuritySettings: () => void // 跳转到安全设置页面
}

export const useGeneralSettings = (): {
  state: GeneralSettingsState
  handlers: GeneralSettingsHandlers
} => {
  const router = useRouter()

  // ===== State =====
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [initialData, setInitialData] = useState<SaveGeneralSettingsInput | null>(null)
  const [formData, setFormData] = useState<SaveGeneralSettingsInput | null>(null)

  // ===== Effects =====
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true)
        const data = await getGeneralSettings()
        
        // Map output to input structure
        const mappedData: SaveGeneralSettingsInput = {
          factory_logo: data.settings.factory_logo,
          factory_name: data.settings.factory_name,
          factory_phone: data.settings.factory_phone,
          factory_email: data.settings.factory_email,
          factory_address: data.settings.factory_address,
          default_language: data.settings.default_language,
          base_currency: data.settings.base_currency,
          number_format: data.settings.number_format,
          date_time_format: data.settings.date_time_format,
          shift_name: data.settings.shift_name,
          shift_code: data.settings.shift_code,
          shift_start_time: data.settings.shift_start_time,
          shift_end_time: data.settings.shift_end_time,
          shift_late_grace_period: data.settings.shift_late_grace_period,
          shift_early_leave_allowance: data.settings.shift_early_leave_allowance,
          default_low_stock_raw_material: data.settings.default_low_stock_raw_material,
          default_low_stock_final_product: data.settings.default_low_stock_final_product,
        }
        
        setInitialData(mappedData)
        setFormData(mappedData)
      } catch (error: any) {
        toast.error(error.message || 'Failed to load settings')
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  // ===== Derived State =====
  const calculatedWorkingHours = useMemo(() => {
    if (!formData?.shift_start_time || !formData?.shift_end_time) return 0
    const [startH, startM] = formData.shift_start_time.split(':').map(Number)
    const [endH, endM] = formData.shift_end_time.split(':').map(Number)
    let diffH = endH - startH
    let diffM = endM - startM
    if (diffM < 0) { 
      diffH -= 1 
      diffM += 60 
    }
    let hours = diffH + diffM / 60
    if (hours < 0) hours += 24
    return Number(hours.toFixed(2))
  }, [formData?.shift_start_time, formData?.shift_end_time])

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof SaveGeneralSettingsInput>(
    field: K,
    value: SaveGeneralSettingsInput[K]
  ) => {
    setFormData((prev) => prev ? { ...prev, [field]: value } : prev)
  }, [])

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const url = await upload_image_file(file)
      handleFormChange('factory_logo', url)
      toast.success('Logo uploaded successfully')
    } catch (error: any) {
      toast.error(error.message || 'Failed to upload logo')
    }
  }

  const handleRemoveLogo = () => {
    handleFormChange('factory_logo', '')
  }

  const handleDiscard = () => {
    setFormData(initialData)
    toast.success('Changes discarded')
  }

  const handleSave = async () => {
    if (!formData) return

    try {
      setSaving(true)
      await saveGeneralSettings(formData)
      setInitialData(formData)
      toast.success('Configuration saved successfully')
    } catch (error: any) {
      toast.error(error.message || 'Failed to save configuration')
    } finally {
      setSaving(false)
    }
  }

  const navigateToSecuritySettings = () => {
    SecuritySettings.navigateTo(router)
  }

  return {
    state: {
      loading,
      saving,
      formData,
      calculatedWorkingHours,
      languageLabels: LANGUAGE_LABELS,
      currencyOptions: CURRENCY_OPTIONS,
      numberFormatOptions: NUMBER_FORMAT_OPTIONS,
      dateTimeFormatOptions: DATE_TIME_FORMAT_OPTIONS
    },
    handlers: {
      handleFormChange,
      handleLogoUpload,
      handleRemoveLogo,
      handleDiscard,
      handleSave,
      navigateToSecuritySettings
    }
  }
}
