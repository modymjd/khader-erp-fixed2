'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  ProductionOrderList,
  ProductionOrderCreate,
  ProductionOrderDetail,
  ProductionOrderEdit
} from '@/backend/route-params'
import type {
  ProductionStatus,
  ProductionOrderListItem,
  ProductionOrderSummary,
  FinalProductOption
} from '@/backend/actions/ProductionOrderList'
import {
  getFinalProductOptions,
  getProductionOrderSummary,
  getProductionOrderList
} from '@/backend/actions/ProductionOrderList'
import { toast } from 'sonner'

type FilterState = {
  searchKeyword: string
  status: ProductionStatus | ''
  productId: string
  startDate: string
  endDate: string
}

export interface ProductionOrderListState {
  /** 搜索框输入内容 */
  searchInput: string
  /** 过滤器状态 */
  filter: FilterState
  /** 分页状态 */
  pagination: { page: number; pageSize: number }
  /** 列表加载状态 */
  loading: boolean
  /** 统计数据加载状态 */
  summaryLoading: boolean
  /** 可选产品列表 */
  products: FinalProductOption[]
  /** 生产订单列表数据 */
  list: ProductionOrderListItem[]
  /** 总条数 */
  total: number
  /** 统计摘要数据 */
  summary: ProductionOrderSummary
}

export interface ProductionOrderListHandlers {
  /** 处理搜索框输入变化 */
  setSearchInput: (value: string) => void
  /** 触发搜索查询 */
  triggerSearch: () => void
  /** 处理过滤器字段变化 */
  handleFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  /** 重置所有过滤器 */
  resetFilters: () => void
  /** 处理页码变化 */
  handlePageChange: (page: number) => void
  /** 处理单页条数变化 */
  handlePageSizeChange: (pageSize: number) => void
  /** 导出数据 */
  handleExport: () => void
  /** 跳转至创建页面 */
  navigateToCreate: () => void
  /** 跳转至详情页面 */
  navigateToDetail: (id: string) => void
  /** 跳转至编辑页面 */
  navigateToEdit: (id: string) => void
}

export const useProductionOrderList = (): {
  state: ProductionOrderListState
  handlers: ProductionOrderListHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // 1. 初始化入参
  const initialParams = useMemo(() => ProductionOrderList.getParams(searchParams), [searchParams])

  // ===== State =====
  const [filter, setFilter] = useState<FilterState>({
    searchKeyword: '',
    status: (initialParams.status as ProductionStatus) || '',
    productId: initialParams.productId || '',
    startDate: initialParams.startDate || '',
    endDate: initialParams.endDate || ''
  })
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20 })
  const [searchInput, setSearchInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [summaryLoading, setSummaryLoading] = useState(true)
  const [products, setProducts] = useState<FinalProductOption[]>([])
  const [list, setList] = useState<ProductionOrderListItem[]>([])
  const [total, setTotal] = useState(0)
  const [summary, setSummary] = useState<ProductionOrderSummary>({
    planned_count: 0,
    planned_volume: 0,
    inProgress_count: 0,
    inProgress_volume: 0,
    completed_count: 0,
    completed_volume: 0,
    cancelled_count: 0,
    cancelled_volume: 0
  })

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilter(prev => ({ ...prev, [key]: value }))
    setPagination(p => ({ ...p, page: 1 }))
  }, [])

  const triggerSearch = useCallback(() => {
    handleFilterChange('searchKeyword', searchInput)
  }, [handleFilterChange, searchInput])

  const resetFilters = useCallback(() => {
    setSearchInput('')
    setFilter({
      searchKeyword: '',
      status: '',
      productId: '',
      startDate: '',
      endDate: ''
    })
    setPagination({ page: 1, pageSize: 20 })
  }, [])

  const handlePageChange = useCallback((page: number) => {
    setPagination(prev => ({ ...prev, page }))
  }, [])

  const handlePageSizeChange = useCallback((pageSize: number) => {
    setPagination({ page: 1, pageSize })
  }, [])

  const handleExport = useCallback(() => {
    toast.info('Export started')
  }, [])

  const navigateToCreate = useCallback(() => {
    ProductionOrderCreate.navigateTo(router)
  }, [router])

  const navigateToDetail = useCallback((id: string) => {
    ProductionOrderDetail.navigateToWithProductionorderId(router, { 
      productionorderId: id 
    })
  }, [router])

  const navigateToEdit = useCallback((id: string) => {
    ProductionOrderEdit.navigateToWithProductionOrderId(router, { 
      productionOrderId: id 
    })
  }, [router])

  // ===== Effects =====
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const data = await getFinalProductOptions()
        setProducts(data.products)
      } catch (e: any) {
        toast.error(e.message)
      }
    }
    fetchOptions()
  }, [])

  const { searchKeyword, status, productId, startDate, endDate } = filter
  const { page, pageSize } = pagination

  useEffect(() => {
    const fetchSummary = async () => {
      setSummaryLoading(true)
      try {
        const data = await getProductionOrderSummary({
          status: status || undefined,
          productId: productId || undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined
        })
        setSummary(data.summary)
      } catch (e: any) {
        toast.error(e.message)
      } finally {
        setSummaryLoading(false)
      }
    }
    fetchSummary()
  }, [status, productId, startDate, endDate])

  useEffect(() => {
    const fetchList = async () => {
      setLoading(true)
      try {
        const data = await getProductionOrderList({
          searchKeyword: searchKeyword || undefined,
          status: status || undefined,
          productId: productId || undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined,
          page,
          pageSize
        })
        setList(data.list)
        setTotal(data.total)
      } catch (e: any) {
        toast.error(e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchList()
  }, [searchKeyword, status, productId, startDate, endDate, page, pageSize])

  return {
    state: {
      searchInput,
      filter,
      pagination,
      loading,
      summaryLoading,
      products,
      list,
      total,
      summary
    },
    handlers: {
      setSearchInput,
      triggerSearch,
      handleFilterChange,
      resetFilters,
      handlePageChange,
      handlePageSizeChange,
      handleExport,
      navigateToCreate,
      navigateToDetail,
      navigateToEdit
    }
  }
}
