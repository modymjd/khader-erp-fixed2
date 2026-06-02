'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { MaterialPurchaseCreate, MaterialPurchaseList } from '@/backend/route-params'

// Imports from Server Actions
import type { 
  SupplierOption, 
  RawMaterialOption, 
  PaymentMethodType, 
  CreateMaterialPurchaseInput 
} from '@/backend/actions/MaterialPurchaseCreate'
import { 
  getSupplierOptions, 
  getRawMaterialOptions, 
  createMaterialPurchase 
} from '@/backend/actions/MaterialPurchaseCreate'

// ===== Local Interfaces & Types =====
export interface LocalPurchaseItem {
  id: string
  rawMaterialId: string
  quantityStr: string
  unitPriceStr: string
}

export type PaymentStatusType = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

// ===== Constants Mapping =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
}

const PAYMENT_STATUS_LABELS: Record<PaymentStatusType, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
}

// Export States
export interface MaterialPurchaseCreateState {
  /** 供应商选项列表 */
  supplierOptions: SupplierOption[]
  /** 原材料选项列表 */
  rawMaterialOptions: RawMaterialOption[]
  /** 页面数据加载状态 */
  loadingOptions: boolean
  /** 提交中状态 */
  isSubmitting: boolean
  /** 选中的供应商ID */
  supplierId: string
  /** 采购日期 */
  purchaseDate: string
  /** 备注 */
  notes: string
  /** 采购明细项列表 */
  items: LocalPurchaseItem[]
  /** 支付方式 */
  paymentMethod: PaymentMethodType
  /** 支付日期 */
  paymentDate: string
  /** 支付参考号 */
  paymentReference: string
  /** 支付备注 */
  paymentNotes: string
  /** 已付金额字符串 */
  paidAmountStr: string
  /** 计算得出的各项财务指标 */
  derivedCalculations: {
    totalItems: number
    totalQuantity: number
    subtotal: number
    paidAmountNum: number
    remainingAmount: number
    paymentStatus: PaymentStatusType
  }
  /** 支付方式标签映射 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string>
  /** 支付状态标签映射 */
  PAYMENT_STATUS_LABELS: Record<PaymentStatusType, string>
}

// Export Handlers
export interface MaterialPurchaseCreateHandlers {
  /** 设置供应商 */
  setSupplierId: (id: string) => void
  /** 设置采购日期 */
  setPurchaseDate: (date: string) => void
  /** 设置备注 */
  setNotes: (notes: string) => void
  /** 添加采购项 */
  handleAddItem: () => void
  /** 移除采购项 */
  handleRemoveItem: (id: string) => void
  /** 修改采购项属性 */
  handleItemChange: <K extends keyof LocalPurchaseItem>(id: string, field: K, value: LocalPurchaseItem[K]) => void
  /** 设置支付方式 */
  setPaymentMethod: (method: PaymentMethodType) => void
  /** 设置支付日期 */
  setPaymentDate: (date: string) => void
  /** 设置支付参考 */
  setPaymentReference: (ref: string) => void
  /** 设置支付备注 */
  setPaymentNotes: (notes: string) => void
  /** 设置已付金额 */
  setPaidAmountStr: (amt: string) => void
  /** 提交采购单 */
  handlePostPurchase: () => Promise<void>
  /** 取消并返回列表 */
  onCancel: () => void
}

export const useMaterialPurchaseCreate = (): {
  state: MaterialPurchaseCreateState
  handlers: MaterialPurchaseCreateHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // ===== Data Options State =====
  const [supplierOptions, setSupplierOptions] = useState<SupplierOption[]>([])
  const [rawMaterialOptions, setRawMaterialOptions] = useState<RawMaterialOption[]>([])
  const [loadingOptions, setLoadingOptions] = useState<boolean>(true)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  // ===== Form State =====
  const [supplierId, setSupplierId] = useState<string>('')
  const [purchaseDate, setPurchaseDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0]
  })
  const [notes, setNotes] = useState<string>('')

  // ===== Grid State =====
  const [items, setItems] = useState<LocalPurchaseItem[]>([])

  // ===== Financial State =====
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('CASH')
  const [paymentDate, setPaymentDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0]
  })
  const [paymentReference, setPaymentReference] = useState<string>('')
  const [paymentNotes, setPaymentNotes] = useState<string>('')
  const [paidAmountStr, setPaidAmountStr] = useState<string>('')

  // ===== Initialization Effect =====
  useEffect(() => {
    let isMounted = true

    const fetchInitialData = async () => {
      setLoadingOptions(true)
      try {
        const [suppliersResult, materialsResult] = await Promise.all([
          getSupplierOptions(),
          getRawMaterialOptions()
        ])

        if (!isMounted) return

        setSupplierOptions(suppliersResult.list)
        setRawMaterialOptions(materialsResult.list)

        const params = MaterialPurchaseCreate.getParams(searchParams)
        
        if (params.supplierId) {
          setSupplierId(params.supplierId)
        }

        if (params.rawMaterialId) {
          setItems([{
            id: Date.now().toString(),
            rawMaterialId: params.rawMaterialId,
            quantityStr: '',
            unitPriceStr: ''
          }])
        }

      } catch (error) {
        if (isMounted) {
          toast.error(error instanceof Error ? error.message : 'Failed to load options')
        }
      } finally {
        if (isMounted) {
          setLoadingOptions(false)
        }
      }
    }

    fetchInitialData()

    return () => {
      isMounted = false
    }
  }, [searchParams])

  // ===== Derived State (Calculations) =====
  const derivedCalculations = useMemo(() => {
    let totalQty = 0
    let subtotal = 0

    items.forEach(item => {
      const q = Number(item.quantityStr) || 0
      const p = Number(item.unitPriceStr) || 0
      totalQty += q
      subtotal += q * p
    })

    const paidAmt = Number(paidAmountStr) || 0
    const remainingAmt = Math.max(0, subtotal - paidAmt)

    let status: PaymentStatusType = 'UNPAID'
    if (subtotal > 0 && paidAmt >= subtotal) {
      status = 'FULLY_PAID'
    } else if (paidAmt > 0) {
      status = 'PARTIALLY_PAID'
    }

    return {
      totalItems: items.length,
      totalQuantity: totalQty,
      subtotal: subtotal,
      paidAmountNum: paidAmt,
      remainingAmount: remainingAmt,
      paymentStatus: status
    }
  }, [items, paidAmountStr])

  // ===== Grid Handlers =====
  const handleAddItem = () => {
    setItems(prev => [
      ...prev,
      {
        id: Date.now().toString() + Math.random(),
        rawMaterialId: '',
        quantityStr: '',
        unitPriceStr: ''
      }
    ])
  }

  const handleRemoveItem = (idToRemove: string) => {
    setItems(prev => prev.filter(item => item.id !== idToRemove))
  }

  const handleItemChange = <K extends keyof LocalPurchaseItem>(id: string, field: K, value: LocalPurchaseItem[K]) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // ===== Submit Handler =====
  const handlePostPurchase = async () => {
    if (!supplierId) {
      toast.error('Please select a supplier')
      return
    }

    if (items.length === 0) {
      toast.error('Please add at least one material to purchase')
      return
    }

    const hasInvalidItem = items.some(i => !i.rawMaterialId || Number(i.quantityStr) <= 0 || Number(i.unitPriceStr) <= 0)
    if (hasInvalidItem) {
      toast.error('Please fill all raw materials correctly with positive quantity and price')
      return
    }

    if (derivedCalculations.remainingAmount < 0) {
      toast.error('Paid amount cannot exceed total amount')
      return
    }

    setIsSubmitting(true)
    try {
      const payload: CreateMaterialPurchaseInput = {
        supplier_id: supplierId,
        purchase_date: new Date(purchaseDate).toISOString(),
        notes: notes || undefined,
        items: items.map(i => ({
          raw_material_id: i.rawMaterialId,
          quantity: Number(i.quantityStr),
          unit_price: Number(i.unitPriceStr)
        }))
      }

      if (derivedCalculations.paidAmountNum > 0) {
        payload.payment = {
          amount: derivedCalculations.paidAmountNum,
          payment_method: paymentMethod,
          payment_date: new Date(paymentDate).toISOString(),
          reference: paymentReference || undefined,
          notes: paymentNotes || undefined
        }
      }

      await createMaterialPurchase(payload)
      toast.success('Material purchase created successfully')
      MaterialPurchaseList.navigateTo(router)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Submission failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const onCancel = () => {
    MaterialPurchaseList.navigateTo(router)
  }

  return {
    state: {
      supplierOptions,
      rawMaterialOptions,
      loadingOptions,
      isSubmitting,
      supplierId,
      purchaseDate,
      notes,
      items,
      paymentMethod,
      paymentDate,
      paymentReference,
      paymentNotes,
      paidAmountStr,
      derivedCalculations,
      PAYMENT_METHOD_LABELS,
      PAYMENT_STATUS_LABELS
    },
    handlers: {
      setSupplierId,
      setPurchaseDate,
      setNotes,
      handleAddItem,
      handleRemoveItem,
      handleItemChange,
      setPaymentMethod,
      setPaymentDate,
      setPaymentReference,
      setPaymentNotes,
      setPaidAmountStr,
      handlePostPurchase,
      onCancel
    }
  }
}
