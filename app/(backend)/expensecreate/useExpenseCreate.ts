'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ExpenseCreate, ExpenseList } from '@/backend/route-params'
import {
  getExpenseSubCategoryOptions,
  createExpense
} from '@/backend/actions/ExpenseCreate'
import type {
  ExpenseCategory,
  PaymentMethod,
  CreateExpenseInput
} from '@/backend/actions/ExpenseCreate'
import { toast } from 'sonner'

// Export States
export interface ExpenseCreateState {
  /** 表单数据 */
  form: CreateExpenseInput
  /** 子类别选项列表 */
  subCategories: string[]
  /** 是否正在提交中 */
  isSubmitting: boolean
}

// Export Handlers
export interface ExpenseCreateHandlers {
  /** 字段变更处理函数 */
  handleFormFieldChange: <K extends keyof CreateExpenseInput>(field: K, value: CreateExpenseInput[K]) => void
  /** 重置表单 */
  handleReset: () => void
  /** 提交表单 */
  handleSubmit: (e: React.FormEvent) => Promise<void>
}

export function useExpenseCreate(): {
  state: ExpenseCreateState
  handlers: ExpenseCreateHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()

  // ===== 页面入参 =====
  const { category: urlCategory } = useMemo(() => ExpenseCreate.getParams(searchParams), [searchParams])

  // ===== 默认值推导 =====
  const defaultDate = useMemo(() => {
    const today = new Date()
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  }, [])

  const initialCategory: ExpenseCategory = useMemo(() => {
    const validCategories: ExpenseCategory[] = ['RAW_MATERIAL', 'PAYROLL', 'EXTERNAL']
    if (validCategories.includes(urlCategory as ExpenseCategory)) {
      return urlCategory as ExpenseCategory
    }
    return 'EXTERNAL' // Default to external for manual creation
  }, [urlCategory])

  // ===== State =====
  const [form, setForm] = useState<CreateExpenseInput>({
    expense_category: initialCategory,
    expense_subCategory: '',
    expense_description: '',
    expense_amount: 0,
    expense_paymentMethod: undefined,
    expense_expenseDate: defaultDate,
    expense_notes: ''
  })

  const [subCategories, setSubCategories] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // ===== Effects =====
  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        const data = await getExpenseSubCategoryOptions({ expense_category: form.expense_category })
        setSubCategories(data.expense_subCategories)
      } catch (error: any) {
        toast.error(error.message || 'Failed to load sub-categories')
      }
    }
    fetchSubCategories()
  }, [form.expense_category])

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof CreateExpenseInput>(field: K, value: CreateExpenseInput[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleReset = () => {
    setForm({
      expense_category: initialCategory,
      expense_subCategory: '',
      expense_description: '',
      expense_amount: 0,
      expense_paymentMethod: undefined,
      expense_expenseDate: defaultDate,
      expense_notes: ''
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (form.expense_amount <= 0) {
      toast.error('Expense amount must be greater than 0')
      return
    }
    if (!form.expense_description.trim()) {
      toast.error('Description is required')
      return
    }
    if (!form.expense_expenseDate) {
      toast.error('Expense date is required')
      return
    }

    setIsSubmitting(true)
    try {
      await createExpense(form)
      toast.success('Expense recorded successfully')
      ExpenseList.navigateTo(router)
    } catch (error: any) {
      toast.error(error.message || 'Failed to record expense')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    state: {
      form,
      subCategories,
      isSubmitting
    },
    handlers: {
      handleFormFieldChange,
      handleReset,
      handleSubmit
    }
  }
}
