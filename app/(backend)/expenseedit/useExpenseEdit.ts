'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { ExpenseEdit, ExpenseList } from '@/backend/route-params'
import type {
  ExpenseDetailData,
  UpdateExpenseInput,
  ExpenseCategory,
  ExpenseSourceType,
  PaymentMethod
} from '@/backend/actions/ExpenseEdit'
import {
  getExpenseDetail,
  updateExpense
} from '@/backend/actions/ExpenseEdit'

// Export States
export interface ExpenseEditState {
  /** 是否正在加载详情 */
  loading: boolean
  /** 是否正在提交更新 */
  submitting: boolean
  /** 支出详情原始数据 */
  expense: ExpenseDetailData | null
  /** 表单编辑数据 */
  formData: UpdateExpenseInput | null
  /** 是否为系统生成记录（只读） */
  isSystemGenerated: boolean
  /** 是否允许编辑 */
  isEditable: boolean
}

// Export Handlers
export interface ExpenseEditHandlers {
  /** 更新表单字段 */
  handleFieldChange: <K extends keyof UpdateExpenseInput>(field: K, value: UpdateExpenseInput[K]) => void
  /** 取消并返回列表页 */
  handleCancel: () => void
  /** 保存表单更改 */
  handleSaveChanges: () => Promise<void>
}

export const useExpenseEdit = (): { state: ExpenseEditState, handlers: ExpenseEditHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const routeParams = useMemo(() => ExpenseEdit.getParams(searchParams), [searchParams])

  // ===== State =====
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [expense, setExpense] = useState<ExpenseDetailData | null>(null)
  const [formData, setFormData] = useState<UpdateExpenseInput | null>(null)

  // ===== Effects =====
  useEffect(() => {
    if (!routeParams.expenseId) {
      ExpenseList.navigateTo(router)
      return
    }

    let isMounted = true
    const fetchExpense = async () => {
      try {
        setLoading(true)
        const data = await getExpenseDetail({ expenseId: routeParams.expenseId })
        if (isMounted) {
          setExpense(data)
          setFormData({
            expense_id: data.expense_id,
            expense_category: data.expense_category,
            expense_subCategory: data.expense_subCategory,
            expense_amount: data.expense_amount,
            expense_paymentMethod: data.expense_paymentMethod,
            expense_date: data.expense_date.split('T')[0], // Extract YYYY-MM-DD for input type="date"
            expense_description: data.expense_description,
            expense_notes: data.expense_notes,
          })
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load expense details')
        ExpenseList.navigateTo(router)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchExpense()

    return () => {
      isMounted = false
    }
  }, [routeParams.expenseId, router])

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof UpdateExpenseInput>(field: K, value: UpdateExpenseInput[K]) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null)
  }, [])

  const handleCancel = useCallback(() => {
    ExpenseList.navigateTo(router)
  }, [router])

  const handleSaveChanges = useCallback(async () => {
    if (!formData) return

    try {
      setSubmitting(true)
      
      const payload: UpdateExpenseInput = {
        ...formData,
        expense_subCategory: formData.expense_subCategory || null,
        expense_notes: formData.expense_notes || null,
      }

      await updateExpense(payload)
      toast.success('Expense updated successfully')
      
      // Refresh data
      const updatedData = await getExpenseDetail({ expenseId: formData.expense_id })
      setExpense(updatedData)
      
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update expense')
    } finally {
      setSubmitting(false)
    }
  }, [formData])

  // ===== Computed =====
  const isSystemGenerated = expense ? expense.expense_sourceType !== 'MANUAL' : false
  const isEditable = !isSystemGenerated

  return {
    state: {
      loading,
      submitting,
      expense,
      formData,
      isSystemGenerated,
      isEditable
    },
    handlers: {
      handleFieldChange,
      handleCancel,
      handleSaveChanges
    }
  }
}
