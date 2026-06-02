'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  RevenueList as RouteRevenueList,
  ManualRevenueCreate,
  OrderDetail
} from '@/backend/route-params'
import type {
  GetRevenueListInput,
  RevenueItem,
  RevenueSummary,
  RevenueSourceTypeEnum,
  PaymentMethodEnum,
  PaymentStatusEnum
} from '@/backend/actions/RevenueList'
import { getRevenueList } from '@/backend/actions/RevenueList'
import { toast } from 'sonner'

// 内部类型定义
interface FilterForm {
  keyword: string
  sourceType: RevenueSourceTypeEnum | 'ALL'
  paymentStatus: PaymentStatusEnum | 'ALL'
  paymentMethod: PaymentMethodEnum | 'ALL'
  startDate: string
  endDate: string
  page: number
  pageSize: number
}

// ===== 枚举映射 =====
export const REVENUE_SOURCE_TYPE_LABELS: Record<RevenueSourceTypeEnum, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue',
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethodEnum, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatusEnum, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid',
}

export interface RevenueListState {
  /** 是否正在加载数据 */
  loading: boolean
  /** 收入列表数据 */
  list: RevenueItem[]
  /** 数据总条数 */
  total: number
  /** 收入汇总信息 */
  summary: RevenueSummary
  /** 筛选表单状态 */
  filters: FilterForm
  /** 本地搜索关键词（处理输入法抖动） */
  localKeyword: string
}

export interface RevenueListHandlers {
  /** 改变筛选字段 */
  handleFilterChange: <K extends keyof FilterForm>(field: K, value: FilterForm[K]) => void
  /** 重置所有筛选条件 */
  handleClearFilters: () => void
  /** 切换页码 */
  handlePageChange: (newPage: number) => void
  /** 切换每页条数 */
  handlePageSizeChange: (newSize: string) => void
  /** 格式化货币显示 */
  formatCurrency: (amount: number) => string
  /** 格式化日期显示 */
  formatDate: (isoString: string) => string
  /** 跳转到手动新增收入页面 */
  handleNavigateToAddManual: () => void
  /** 跳转到订单详情页面 */
  handleNavigateToOrderDetail: (orderId: string) => void
  /** 处理输入框输入 */
  handleKeywordChange: (value: string) => void
  /** 处理输入法开始 */
  handleCompositionStart: () => void
  /** 处理输入法结束 */
  handleCompositionEnd: (value: string) => void
  /** 导出数据 */
  handleExport: () => void
}

export const useRevenueList = (): { state: RevenueListState, handlers: RevenueListHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // 读取 URL 初始参数
  const urlParams = RouteRevenueList.getParams(searchParams)

  // ===== State =====
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState<RevenueItem[]>([])
  const [total, setTotal] = useState(0)
  const [summary, setSummary] = useState<RevenueSummary>({
    total_revenue: 0,
    order_revenue: 0,
    manual_revenue: 0
  })

  const [filters, setFilters] = useState<FilterForm>({
    keyword: '',
    sourceType: (urlParams.sourceType as RevenueSourceTypeEnum) || 'ALL',
    paymentStatus: 'ALL',
    paymentMethod: 'ALL',
    startDate: urlParams.startDate || '',
    endDate: urlParams.endDate || '',
    page: 1,
    pageSize: 20
  })

  const isComposingRef = useRef(false)
  const [localKeyword, setLocalKeyword] = useState('')

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterForm>(field: K, value: FilterForm[K]) => {
    setFilters((prev) => ({ ...prev, [field]: value, page: 1 }))
  }

  const handleClearFilters = () => {
    setLocalKeyword('')
    setFilters({
      keyword: '',
      sourceType: 'ALL',
      paymentStatus: 'ALL',
      paymentMethod: 'ALL',
      startDate: '',
      endDate: '',
      page: 1,
      pageSize: 20
    })
  }

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }))
  }

  const handlePageSizeChange = (newSize: string) => {
    setFilters((prev) => ({ ...prev, pageSize: Number(newSize), page: 1 }))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  const formatDate = (isoString: string) => {
    return isoString.split('T')[0]
  }

  const handleNavigateToAddManual = () => {
    ManualRevenueCreate.navigateTo(router)
  }

  const handleNavigateToOrderDetail = (orderId: string) => {
    OrderDetail.navigateToWithOrderId(router, { orderId })
  }

  const handleKeywordChange = (value: string) => {
    setLocalKeyword(value)
    if (!isComposingRef.current) {
      handleFilterChange('keyword', value)
    }
  }

  const handleCompositionStart = () => {
    isComposingRef.current = true
  }

  const handleCompositionEnd = (value: string) => {
    isComposingRef.current = false
    handleFilterChange('keyword', value)
  }

  const handleExport = () => {
    toast('Exporting data...')
  }

  // ===== Effects =====
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const payload: GetRevenueListInput = {
          keyword: filters.keyword || undefined,
          sourceType: filters.sourceType === 'ALL' ? undefined : (filters.sourceType as RevenueSourceTypeEnum),
          paymentStatus: filters.paymentStatus === 'ALL' ? undefined : (filters.paymentStatus as PaymentStatusEnum),
          paymentMethod: filters.paymentMethod === 'ALL' ? undefined : (filters.paymentMethod as PaymentMethodEnum),
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
          page: filters.page,
          page_size: filters.pageSize,
        }

        const data = await getRevenueList(payload)
        setList(data.list)
        setTotal(data.total)
        setSummary(data.summary)
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast(error.message)
        } else {
          toast('Failed to load revenue data')
        }
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [
    filters.keyword,
    filters.sourceType,
    filters.paymentStatus,
    filters.paymentMethod,
    filters.startDate,
    filters.endDate,
    filters.page,
    filters.pageSize
  ])

  return {
    state: {
      loading,
      list,
      total,
      summary,
      filters,
      localKeyword,
    },
    handlers: {
      handleFilterChange,
      handleClearFilters,
      handlePageChange,
      handlePageSizeChange,
      formatCurrency,
      formatDate,
      handleNavigateToAddManual,
      handleNavigateToOrderDetail,
      handleKeywordChange,
      handleCompositionStart,
      handleCompositionEnd,
      handleExport,
    }
  }
}
