'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import {
  FinalProductList,
  FinalProductCreate,
  FinalProductDetail,
  FinalProductEdit
} from '@/backend/route-params'
import {
  getFinalProductList,
  getFinalProductKPIs,
  getFinalProductCategoryOptions
} from '@/backend/actions/FinalProductList'
import type {
  FinalProductItem,
  FinalProductStatus,
  StockLevel,
  StockLevelFilter,
  GetFinalProductKPIsOutput,
  GetFinalProductListInput
} from '@/backend/actions/FinalProductList'

// Export States
export interface FinalProductListState {
  /** 搜索关键词 */
  keyword: string
  /** 选中的分类 */
  category: string
  /** 选中的商业状态 */
  status: FinalProductStatus | '__ALL__'
  /** 选中的库存状态筛选 */
  stockLevel: StockLevelFilter
  /** 当前页码 */
  page: number
  /** 每页条数 */
  pageSize: number
  /** 产品列表数据 */
  list: FinalProductItem[]
  /** 数据总条数 */
  total: number
  /** KPI 指标数据 */
  kpis: GetFinalProductKPIsOutput | null
  /** 分类筛选配置项 */
  categoryOptions: string[]
  /** 列表加载状态 */
  isLoadingList: boolean
  /** KPI 加载状态 */
  isLoadingKpis: boolean
  /** 总页数 */
  totalPages: number
  /** 当前页起始记录序号 */
  startRecord: number
  /** 当前页结束记录序号 */
  endRecord: number
  /** 状态标签映射 */
  STATUS_LABELS: Record<FinalProductStatus, string>
  /** 库存等级标签映射 */
  STOCK_LEVEL_LABELS: Record<StockLevel, string>
  /** 库存筛选标签映射 */
  STOCK_FILTER_LABELS: Record<StockLevelFilter, string>
}

// Export Handlers
export interface FinalProductListHandlers {
  /** 处理关键词输入 */
  handleKeywordChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** 处理输入法开始输入 */
  handleCompositionStart: () => void
  /** 处理输入法结束输入 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void
  /** 处理分类切换 */
  handleCategoryChange: (val: string) => void
  /** 处理商业状态切换 */
  handleStatusChange: (val: FinalProductStatus | '__ALL__') => void
  /** 处理库存等级筛选切换 */
  handleStockLevelChange: (val: StockLevelFilter) => void
  /** 处理每页条数切换 */
  handlePageSizeChange: (val: string) => void
  /** 重置所有筛选条件 */
  handleReset: () => void
  /** 跳转到创建页面 */
  handleCreate: () => void
  /** 跳转到详情页面 */
  handleView: (id: string) => void
  /** 跳转到编辑页面 */
  handleEdit: (id: string) => void
  /** 设置当前页码 */
  setPage: React.Dispatch<React.SetStateAction<number>>
}

export const useFinalProductList = (): {
  state: FinalProductListState
  handlers: FinalProductListHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const STATUS_LABELS: Record<FinalProductStatus, string> = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    DISCONTINUED: 'Discontinued'
  }

  const STOCK_LEVEL_LABELS: Record<StockLevel, string> = {
    NORMAL: 'Normal',
    LOW_STOCK: 'Low Stock',
    OUT_OF_STOCK: 'Out of Stock'
  }

  const STOCK_FILTER_LABELS: Record<StockLevelFilter, string> = {
    ALL: 'All Levels',
    NORMAL: 'Normal',
    LOW_STOCK: 'Low Stock',
    OUT_OF_STOCK: 'Out of Stock'
  }

  // Stable params reference
  const urlParams = FinalProductList.getParams(searchParams)
  const stableUrlParams = useMemo(() => urlParams, [urlParams.category, urlParams.status, urlParams.stockLevel])

  // ===== State =====
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState<string>(stableUrlParams.category || '__ALL__')
  const [status, setStatus] = useState<FinalProductStatus | '__ALL__'>(
    (stableUrlParams.status as FinalProductStatus) || '__ALL__'
  )
  const [stockLevel, setStockLevel] = useState<StockLevelFilter>(
    (stableUrlParams.stockLevel as StockLevelFilter) || 'ALL'
  )
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)

  const [list, setList] = useState<FinalProductItem[]>([])
  const [total, setTotal] = useState(0)
  const [kpis, setKpis] = useState<GetFinalProductKPIsOutput | null>(null)
  const [categoryOptions, setCategoryOptions] = useState<string[]>([])

  const [isLoadingList, setIsLoadingList] = useState(false)
  const [isLoadingKpis, setIsLoadingKpis] = useState(true)

  const isComposingRef = useRef(false)

  // ===== Logic Calculations =====
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const startRecord = total === 0 ? 0 : (page - 1) * pageSize + 1
  const endRecord = Math.min(page * pageSize, total)

  // ===== Handlers =====
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value)
    if (!isComposingRef.current) {
      setPage(1)
    }
  }

  const handleCompositionStart = () => {
    isComposingRef.current = true
  }

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false
    setPage(1)
  }

  const handleCategoryChange = (val: string) => {
    setCategory(val)
    setPage(1)
  }

  const handleStatusChange = (val: FinalProductStatus | '__ALL__') => {
    setStatus(val)
    setPage(1)
  }

  const handleStockLevelChange = (val: StockLevelFilter) => {
    setStockLevel(val)
    setPage(1)
  }

  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val))
    setPage(1)
  }

  const handleReset = () => {
    setKeyword('')
    setCategory('__ALL__')
    setStatus('__ALL__')
    setStockLevel('ALL')
    setPage(1)
    FinalProductList.navigateTo(router)
  }

  const handleCreate = () => FinalProductCreate.navigateTo(router)
  const handleView = (id: string) => FinalProductDetail.navigateToWithId(router, { id })
  const handleEdit = (id: string) => FinalProductEdit.navigateToWithProductId(router, { productId: id })

  // ===== Effects =====
  const fetchKpisAndCategories = useCallback(async () => {
    try {
      setIsLoadingKpis(true)
      const [kpiData, catData] = await Promise.all([
        getFinalProductKPIs(),
        getFinalProductCategoryOptions()
      ])
      setKpis(kpiData)
      setCategoryOptions(catData.categories)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch dashboard data')
    } finally {
      setIsLoadingKpis(false)
    }
  }, [])

  const fetchList = useCallback(async () => {
    if (isComposingRef.current) return

    try {
      setIsLoadingList(true)
      const input: GetFinalProductListInput = {
        keyword: keyword || undefined,
        category: category === '__ALL__' ? undefined : category,
        status: status === '__ALL__' ? undefined : status,
        stockLevel,
        page,
        pageSize
      }
      const data = await getFinalProductList(input)
      setList(data.list)
      setTotal(data.total)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch products')
    } finally {
      setIsLoadingList(false)
    }
  }, [keyword, category, status, stockLevel, page, pageSize])

  useEffect(() => {
    fetchKpisAndCategories()
  }, [fetchKpisAndCategories])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return {
    state: {
      keyword,
      category,
      status,
      stockLevel,
      page,
      pageSize,
      list,
      total,
      kpis,
      categoryOptions,
      isLoadingList,
      isLoadingKpis,
      totalPages,
      startRecord,
      endRecord,
      STATUS_LABELS,
      STOCK_LEVEL_LABELS,
      STOCK_FILTER_LABELS
    },
    handlers: {
      handleKeywordChange,
      handleCompositionStart,
      handleCompositionEnd,
      handleCategoryChange,
      handleStatusChange,
      handleStockLevelChange,
      handlePageSizeChange,
      handleReset,
      handleCreate,
      handleView,
      handleEdit,
      setPage
    }
  }
}
