'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ReturnList, ReturnCreate, ReturnDetail } from '@/backend/route-params'
import type {
  ReturnType,
  ReturnStatus,
  ReturnListItem,
  GetReturnListInput
} from '@/backend/actions/ReturnList'
import { getReturnList } from '@/backend/actions/ReturnList'

// Internal constants
const TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return',
}

const STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled',
}

type FilterFields = Omit<GetReturnListInput, 'page' | 'page_size'>

export interface ReturnListState {
  /** 筛选表单字段 */
  filters: FilterFields
  /** 当前页码 */
  page: number
  /** 每页条数 */
  pageSize: number
  /** 退货列表数据 */
  list: ReturnListItem[]
  /** 总条数 */
  total: number
  /** 加载状态 */
  loading: boolean
  /** 搜索输入框本地状态 */
  localKeyword: string
  /** 待处理草单数量 (KPI) */
  pendingDrafts: number
  /** 已处理财务影响金额 (KPI) */
  processedImpact: number
  /** 总退货体积/数量 (KPI) */
  totalVolume: number
  /** 总页数 */
  totalPages: number
  /** 类型映射表 */
  TYPE_LABELS: Record<ReturnType, string>
  /** 状态映射表 */
  STATUS_LABELS: Record<ReturnStatus, string>
}

export interface ReturnListHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: <K extends keyof FilterFields>(field: K, value: FilterFields[K]) => void
  /** 处理搜索词变更 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** 处理输入法开始 */
  handleCompositionStart: () => void
  /** 处理输入法结束 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void
  /** 重置筛选条件 */
  handleClearFilters: () => void
  /** 跳转创建退货页 */
  handleCreateReturn: (type: string) => void
  /** 跳转退货详情/编辑页 */
  handleViewDetail: (id: string) => void
  /** 处理翻页 */
  handlePageChange: (newPage: number) => void
  /** 处理每页条数变更 */
  handlePageSizeChange: (val: string) => void
}

export const useReturnList = (): { state: ReturnListState; handlers: ReturnListHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // 页面入参
  const urlParams = useMemo(() => ReturnList.getParams(searchParams), [searchParams])

  // State
  const [filters, setFilters] = useState<FilterFields>({
    keyword: '',
    type: (urlParams.type as ReturnType) || undefined,
    status: (urlParams.status as ReturnStatus) || undefined,
    startDate: urlParams.startDate || undefined,
    endDate: urlParams.endDate || undefined,
  })

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [list, setList] = useState<ReturnListItem[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  // IME 搜索状态
  const isComposingRef = useRef(false)
  const [localKeyword, setLocalKeyword] = useState(filters.keyword || '')

  // Handlers
  const handleFilterChange = useCallback(
    <K extends keyof FilterFields>(field: K, value: FilterFields[K]) => {
      setFilters((prev) => ({ ...prev, [field]: value }))
      setPage(1)
    },
    []
  )

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setLocalKeyword(val)
    if (!isComposingRef.current) {
      handleFilterChange('keyword', val)
    }
  }

  const handleCompositionStart = () => {
    isComposingRef.current = true
  }

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false
    const val = (e.target as HTMLInputElement).value
    setLocalKeyword(val)
    handleFilterChange('keyword', val)
  }

  const handleClearFilters = () => {
    setFilters({
      keyword: '',
      type: undefined,
      status: undefined,
      startDate: undefined,
      endDate: undefined,
    })
    setLocalKeyword('')
    setPage(1)
  }

  const handleCreateReturn = (type: string) => {
    if (type) {
      ReturnCreate.navigateToWithType(router, { type })
    }
  }

  const handleViewDetail = (id: string) => {
    ReturnDetail.navigateToWithId(router, { id })
  }

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= Math.ceil(total / pageSize)) {
      setPage(newPage)
    }
  }

  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val))
    setPage(1)
  }

  // Effects
  const fetchList = useCallback(async () => {
    setLoading(true)
    try {
      const result = await getReturnList({
        ...filters,
        page,
        page_size: pageSize,
      })
      setList(result.list)
      setTotal(result.total)
    } catch (error) {
      setList([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [
    filters.keyword,
    filters.type,
    filters.status,
    filters.startDate,
    filters.endDate,
    page,
    pageSize,
  ])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  // KPIs
  const pendingDrafts = useMemo(
    () => list.filter((item) => item.returndoc_status === 'DRAFT').length,
    [list]
  )
  const processedImpact = useMemo(
    () =>
      list
        .filter((item) => item.returndoc_status === 'PROCESSED')
        .reduce((sum, item) => sum + item.returndoc_financialImpact, 0),
    [list]
  )
  const totalVolume = useMemo(
    () => list.reduce((sum, item) => sum + item.returndoc_totalQuantity, 0),
    [list]
  )

  const totalPages = Math.ceil(total / pageSize)

  const state: ReturnListState = {
    filters,
    page,
    pageSize,
    list,
    total,
    loading,
    localKeyword,
    pendingDrafts,
    processedImpact,
    totalVolume,
    totalPages,
    TYPE_LABELS,
    STATUS_LABELS,
  }

  const handlers: ReturnListHandlers = {
    handleFilterChange,
    handleSearchChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleClearFilters,
    handleCreateReturn,
    handleViewDetail,
    handlePageChange,
    handlePageSizeChange,
  }

  return { state, handlers }
}
