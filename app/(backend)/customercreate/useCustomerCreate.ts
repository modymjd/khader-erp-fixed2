'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { CustomerList, CustomerDetail } from '@/backend/route-params'
import { createCustomer, getCustomerCategories } from '@/backend/actions/CustomerCreate'
import type { CustomerStatus, CreateCustomerInput } from '@/backend/actions/CustomerCreate'

// Inner Interface
interface FormFields {
  name: string
  category: string
  phone: string
  email: string
  address: string
  notes: string
  status: CustomerStatus
  openingBalance: string
}

// Export States
export interface CustomerCreateState {
  /** 表单字段数据 */
  formFields: FormFields
  /** 客户分类列表 */
  categories: string[]
  /** 是否正在加载分类 */
  isLoadingCategories: boolean
  /** 是否正在提交表单 */
  isSubmitting: boolean
  /** 状态枚举对应的显示文本 */
  STATUS_LABELS: Record<CustomerStatus, string>
}

// Export Handlers
export interface CustomerCreateHandlers {
  /** 处理输入框字段变更 */
  handleFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 取消并返回列表页 */
  handleCancel: () => void
  /** 提交创建表单 */
  handleSubmit: (e: React.FormEvent) => Promise<void>
}

export function useCustomerCreate(): {
  state: CustomerCreateState
  handlers: CustomerCreateHandlers
} {
  const router = useRouter()

  const STATUS_LABELS: Record<CustomerStatus, string> = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
  }

  // ===== State =====
  const [formFields, setFormFields] = useState<FormFields>({
    name: '',
    category: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
    status: 'ACTIVE',
    openingBalance: '0',
  })

  const [categories, setCategories] = useState<string[]>([])
  const [isLoadingCategories, setIsLoadingCategories] = useState<boolean>(true)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  // ===== Effects =====
  const fetchCategories = useCallback(async () => {
    try {
      setIsLoadingCategories(true)
      const data = await getCustomerCategories()
      setCategories(data.categories || [])
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load categories')
    } finally {
      setIsLoadingCategories(false)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  // ===== Handlers =====
  const handleFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormFields((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCancel = () => {
    CustomerList.navigateTo(router)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formFields.name.trim()) {
      toast.error('Customer name is required')
      return
    }

    const parsedBalance = parseFloat(formFields.openingBalance)
    if (isNaN(parsedBalance) || parsedBalance < 0) {
      toast.error('Opening balance must be a valid non-negative number')
      return
    }

    try {
      setIsSubmitting(true)
      const payload: CreateCustomerInput = {
        name: formFields.name.trim(),
        category: formFields.category.trim() || null,
        phone: formFields.phone.trim() || null,
        email: formFields.email.trim() || null,
        address: formFields.address.trim() || null,
        notes: formFields.notes.trim() || null,
        status: formFields.status,
        openingBalance: parsedBalance,
      }

      const result = await createCustomer(payload)
      toast.success('Customer created successfully')
      CustomerDetail.navigateToWithCustomerId(router, { customerId: result.customer_id })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create customer')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    state: {
      formFields,
      categories,
      isLoadingCategories,
      isSubmitting,
      STATUS_LABELS,
    },
    handlers: {
      handleFieldChange,
      handleCancel,
      handleSubmit,
    },
  }
}
