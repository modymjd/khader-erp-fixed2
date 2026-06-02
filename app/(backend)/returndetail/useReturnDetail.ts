'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  ReturnDetail,
  ReturnList,
  OrderDetail,
  MaterialPurchaseDetail,
  InventoryMovementLog
} from '@/backend/route-params'
import { toast } from 'sonner'
import type {
  ReturnDetailSummary
} from '@/backend/actions/ReturnDetail'
import {
  getReturnDetail,
  processReturn,
  cancelReturn
} from '@/backend/actions/ReturnDetail'

export interface ReturnDetailState {
  /** 加载状态 */
  isLoading: boolean
  /** 退货详情数据 */
  data: ReturnDetailSummary | null
  /** 处理确认弹窗显示状态 */
  isProcessDialogOpen: boolean
  /** 处理中状态 */
  isProcessing: boolean
  /** 取消确认弹窗显示状态 */
  isCancelDialogOpen: boolean
  /** 取消中状态 */
  isCancelling: boolean
  /** 退货项总数量 */
  totalQuantity: number
  /** 是否为草稿状态 */
  isDraft: boolean
}

export interface ReturnDetailHandlers {
  /** 处理退货逻辑 */
  handleProcess: () => Promise<void>
  /** 取消退货逻辑 */
  handleCancel: () => Promise<void>
  /** 跳转至关联的源单据（订单或采购单） */
  handleSourceNavigation: () => void
  /** 跳转至库存变动日志 */
  handleMovementLogNavigation: () => void
  /** 设置处理弹窗状态 */
  setIsProcessDialogOpen: (open: boolean) => void
  /** 设置取消弹窗状态 */
  setIsCancelDialogOpen: (open: boolean) => void
  /** 返回列表页 */
  navigateToBack: () => void
  /** 打印单据 */
  handlePrint: () => void
}

export const useReturnDetail = (): { state: ReturnDetailState, handlers: ReturnDetailHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Extract stable params
  const { id } = ReturnDetail.getParams(searchParams)

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState<ReturnDetailSummary | null>(null)

  const [isProcessDialogOpen, setIsProcessDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)

  // ===== Data Fetching =====
  const fetchData = useCallback(async () => {
    if (!id) {
      ReturnList.navigateTo(router)
      return
    }
    
    setIsLoading(true)
    try {
      const result = await getReturnDetail({ id })
      setData(result)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load return detail')
    } finally {
      setIsLoading(false)
    }
  }, [id, router])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // ===== Handlers =====
  const handleProcess = async () => {
    if (!id) return
    setIsProcessing(true)
    try {
      await processReturn({ id })
      toast.success('Return processed successfully')
      setIsProcessDialogOpen(false)
      fetchData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to process return')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCancel = async () => {
    if (!id) return
    setIsCancelling(true)
    try {
      await cancelReturn({ id })
      toast.success('Return cancelled successfully')
      setIsCancelDialogOpen(false)
      fetchData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to cancel return')
    } finally {
      setIsCancelling(false)
    }
  }

  const handleSourceNavigation = () => {
    if (!data) return
    if (data.type === 'CUSTOMER_RETURN' && data.order_id) {
      OrderDetail.navigateToWithOrderId(router, { orderId: data.order_id })
    } else if (data.type === 'SUPPLIER_RETURN' && data.purchase_id) {
      MaterialPurchaseDetail.navigateToWithPurchaseId(router, { purchaseId: data.purchase_id })
    }
  }

  const handleMovementLogNavigation = () => {
    if (!data) return
    InventoryMovementLog.navigateToWithMovementType(router, { movementType: data.type })
  }

  const navigateToBack = () => {
    ReturnList.navigateTo(router)
  }

  const handlePrint = () => {
    window.print()
  }

  // ===== Derived Data =====
  const totalQuantity = useMemo(() => {
    return data?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0
  }, [data?.items])

  const isDraft = data?.status === 'DRAFT'

  const state: ReturnDetailState = {
    isLoading,
    data,
    isProcessDialogOpen,
    isProcessing,
    isCancelDialogOpen,
    isCancelling,
    totalQuantity,
    isDraft
  }

  const handlers: ReturnDetailHandlers = {
    handleProcess,
    handleCancel,
    handleSourceNavigation,
    handleMovementLogNavigation,
    setIsProcessDialogOpen,
    setIsCancelDialogOpen,
    navigateToBack,
    handlePrint
  }

  return { state, handlers }
}
