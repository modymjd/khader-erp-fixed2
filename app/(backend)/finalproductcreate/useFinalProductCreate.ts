'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { FinalProductList } from '@/backend/route-params'
import {
  createFinalProduct,
  getFinalProductCategories
} from '@/backend/actions/FinalProductCreate'
import type {
  FinalProductStatus,
  CreateFinalProductInput
} from '@/backend/actions/FinalProductCreate'

// 内部类型定义
interface FormFields {
  code: string
  name: string
  category: string
  status: FinalProductStatus
  unitPrice: string
  openingQuantity: string
  lowStockThreshold: string
}

// 内部静态映射
const STATUS_LABELS: Record<FinalProductStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued'
}

export interface FinalProductCreateState {
  /** 表单数据对象 */
  form: FormFields
  /** 可选的分类列表 */
  categories: string[]
  /** 分类数据是否正在加载 */
  isCategoriesLoading: boolean
  /** 表单是否正在提交 */
  isSubmitting: boolean
  /** 实时计算的财务与库存预览数据 */
  previewData: {
    quantity: number
    price: number
    threshold: number
    total: number
  }
  /** 状态枚举对应的展示文本映射 */
  statusLabels: Record<FinalProductStatus, string>
}

export interface FinalProductCreateHandlers {
  /** 处理表单字段变更 */
  onFormChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 处理取消并放弃修改 */
  onDiscard: () => void
  /** 处理表单提交逻辑 */
  onSubmit: () => Promise<void>
}

export const useFinalProductCreate = (): {
  state: FinalProductCreateState
  handlers: FinalProductCreateHandlers
} => {
  const router = useRouter()

  // ===== State =====
  const [form, setForm] = useState<FormFields>({
    code: '',
    name: '',
    category: '',
    status: 'ACTIVE',
    unitPrice: '0',
    openingQuantity: '0',
    lowStockThreshold: '0'
  })

  const [categories, setCategories] = useState<string[]>([])
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // ===== Effects =====
  useEffect(() => {
    let mounted = true

    const fetchCategories = async () => {
      try {
        setIsCategoriesLoading(true)
        const data = await getFinalProductCategories()
        if (mounted) {
          setCategories(data.categories)
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load categories')
      } finally {
        if (mounted) {
          setIsCategoriesLoading(false)
        }
      }
    }

    fetchCategories()

    return () => {
      mounted = false
    }
  }, [])

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleDiscard = useCallback(() => {
    FinalProductList.navigateTo(router)
  }, [router])

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error('Product Name is required')
      return
    }

    const price = Number(form.unitPrice)
    const quantity = Number(form.openingQuantity)
    const threshold = Number(form.lowStockThreshold)

    if (isNaN(price) || price < 0) {
      toast.error('Unit Price must be a valid positive number')
      return
    }
    if (isNaN(quantity) || quantity < 0) {
      toast.error('Opening Quantity must be a valid positive number')
      return
    }
    if (isNaN(threshold) || threshold < 0) {
      toast.error('Low-Stock Threshold must be a valid positive number')
      return
    }

    try {
      setIsSubmitting(true)
      const payload: CreateFinalProductInput = {
        finalproduct_code: form.code.trim() || undefined,
        finalproduct_name: form.name.trim(),
        finalproduct_category: form.category.trim() || undefined,
        finalproduct_status: form.status,
        finalproduct_unitPrice: price,
        finalproduct_openingQuantity: quantity,
        finalproduct_lowStockThreshold: threshold
      }

      await createFinalProduct(payload)
      toast.success('Final product created successfully')
      FinalProductList.navigateTo(router)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create final product')
    } finally {
      setIsSubmitting(false)
    }
  }

  // ===== Derived State =====
  const previewData = useMemo(() => {
    const q = Number(form.openingQuantity) || 0
    const p = Number(form.unitPrice) || 0
    const t = Number(form.lowStockThreshold) || 0
    return {
      quantity: q,
      price: p,
      threshold: t,
      total: q * p
    }
  }, [form.openingQuantity, form.unitPrice, form.lowStockThreshold])

  return {
    state: {
      form,
      categories,
      isCategoriesLoading,
      isSubmitting,
      previewData,
      statusLabels: STATUS_LABELS
    },
    handlers: {
      onFormChange: handleFormChange,
      onDiscard: handleDiscard,
      onSubmit: handleSubmit
    }
  }
}
