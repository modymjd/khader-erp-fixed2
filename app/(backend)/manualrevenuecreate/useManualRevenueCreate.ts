'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { RevenueList } from '@/backend/route-params'
import type { RevenuePaymentMethod } from '@/backend/actions/ManualRevenueCreate'
import { createManualRevenue } from '@/backend/actions/ManualRevenueCreate'
import { toast } from 'sonner'

// Inner Function
function getLocalDateString() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// Types
interface FormFields {
  description: string
  amount: string
  paymentMethod: RevenuePaymentMethod | ''
  date: string
  notes: string
}

export interface ManualRevenueCreateState {
  /** 表单数据 */
  formData: FormFields
  /** 是否正在提交 */
  isSubmitting: boolean
  /** 支付方式选项映射 */
  paymentMethodLabels: Record<RevenuePaymentMethod, string>
}

export interface ManualRevenueCreateHandlers {
  /** 处理字段变更 */
  handleFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 处理表单提交 */
  handleSubmit: (e: React.FormEvent) => Promise<void>
  /** 处理取消返回 */
  handleCancel: () => void
}

const PAYMENT_METHOD_LABELS: Record<RevenuePaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
}

export function useManualRevenueCreate(): {
  state: ManualRevenueCreateState
  handlers: ManualRevenueCreateHandlers
} {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [formData, setFormData] = useState<FormFields>({
    description: '',
    amount: '',
    paymentMethod: '',
    date: getLocalDateString(),
    notes: '',
  })

  const handleFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const handleCancel = useCallback(() => {
    RevenueList.navigateTo(router)
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.description.trim()) {
      toast.error('Description is required')
      return
    }
    const numAmount = Number(formData.amount)
    if (!formData.amount || isNaN(numAmount) || numAmount <= 0) {
      toast.error('A valid amount greater than zero is required')
      return
    }
    if (!formData.paymentMethod) {
      toast.error('Payment method is required')
      return
    }
    if (!formData.date) {
      toast.error('Revenue date is required')
      return
    }

    setIsSubmitting(true)
    try {
      const isoDate = new Date(formData.date).toISOString()

      await createManualRevenue({
        revenue_description: formData.description,
        revenue_amount: numAmount,
        revenue_paymentMethod: formData.paymentMethod as RevenuePaymentMethod,
        revenue_date: isoDate,
        revenue_notes: formData.notes,
      })

      toast.success('Manual revenue created successfully')
      RevenueList.navigateTo(router)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create manual revenue')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    state: {
      formData,
      isSubmitting,
      paymentMethodLabels: PAYMENT_METHOD_LABELS,
    },
    handlers: {
      handleFieldChange,
      handleSubmit,
      handleCancel,
    },
  }
}
