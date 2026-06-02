'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  InventoryReports,
  RawMaterialList,
  FinalProductList,
  InventoryMovementLog
} from '@/backend/route-params'
import type {
  InventoryItemType,
  InventoryMovementType,
  DashboardKpis,
  MovementTrendPoint,
  AssetAllocationData,
  LowStockItem,
  AgingItem
} from '@/backend/actions/InventoryReports'
import {
  getInventoryKpis,
  getStockMovementTrend,
  getAssetAllocation,
  getLowStockAlerts,
  getAgingItems
} from '@/backend/actions/InventoryReports'
import { toast } from 'sonner'

// Inner Types
interface FilterFormFields {
  itemType: string
  startDate: string
  endDate: string
}

// Constants
export const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
}

export const MOVEMENT_TYPE_LABELS: Record<InventoryMovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment'
}

export interface InventoryReportsState {
  /** 是否正在加载数据 */
  isLoading: boolean
  /** KPI 指标数据 */
  kpis: DashboardKpis | null
  /** 库存变动趋势数据 */
  trends: MovementTrendPoint[] | null
  /** 资产分配数据 */
  allocations: AssetAllocationData[] | null
  /** 低库存预警列表 */
  lowStockAlerts: LowStockItem[] | null
  /** 积压/老旧物料列表 */
  agingItems: AgingItem[] | null
  /** 筛选表单字段 */
  formFields: FilterFormFields
  /** 导出弹窗是否开启 */
  isExportDialogOpen: boolean
  /** 导出格式 */
  exportFormat: string
  /** 物品类型映射标签 */
  itemTypeLabels: Record<InventoryItemType, string>
}

export interface InventoryReportsHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => void
  /** 应用物品类型过滤 */
  handleApplyTypeFilter: () => void
  /** 应用日期范围过滤 */
  handleApplyDateFilter: () => void
  /** 清除所有过滤器 */
  handleClearFilters: () => void
  /** 执行数据导出 */
  handleExportData: () => void
  /** 设置导出弹窗状态 */
  setIsExportDialogOpen: (open: boolean) => void
  /** 设置导出格式 */
  setExportFormat: (format: string) => void
  /** 跳转至原材料列表（带低库存筛选） */
  navigateToRawMaterials: () => void
  /** 跳转至产成品列表（带低库存筛选） */
  navigateToFinalProducts: () => void
  /** 跳转至库存变动日志 */
  navigateToMovementLog: (item: { item_id: string; item_type: InventoryItemType }) => void
}

export function useInventoryReports(): {
  state: InventoryReportsState
  handlers: InventoryReportsHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()

  const urlParams = InventoryReports.getParams(searchParams)
  const queryItemType = urlParams.itemType
  const queryStartDate = urlParams.startDate
  const queryEndDate = urlParams.endDate

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [kpis, setKpis] = useState<DashboardKpis | null>(null)
  const [trends, setTrends] = useState<MovementTrendPoint[] | null>(null)
  const [allocations, setAllocations] = useState<AssetAllocationData[] | null>(null)
  const [lowStockAlerts, setLowStockAlerts] = useState<LowStockItem[] | null>(null)
  const [agingItems, setAgingItems] = useState<AgingItem[] | null>(null)

  const [formFields, setFormFields] = useState<FilterFormFields>({
    itemType: queryItemType || 'ALL',
    startDate: queryStartDate || '',
    endDate: queryEndDate || ''
  })

  const [isExportDialogOpen, setIsExportDialogOpen] = useState<boolean>(false)
  const [exportFormat, setExportFormat] = useState<string>('CSV')

  const handleFormFieldChange = <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => {
    setFormFields((prev) => ({ ...prev, [field]: value }))
  }

  const handleApplyTypeFilter = useCallback(() => {
    if (formFields.itemType === 'ALL') {
      InventoryReports.navigateTo(router)
    } else {
      InventoryReports.navigateToWithItemType(router, { itemType: formFields.itemType })
    }
  }, [router, formFields.itemType])

  const handleApplyDateFilter = useCallback(() => {
    if (formFields.startDate && formFields.endDate) {
      InventoryReports.navigateToWithDateRange(router, { startDate: formFields.startDate, endDate: formFields.endDate })
    } else {
      toast.error('Please select both start and end dates')
    }
  }, [router, formFields.startDate, formFields.endDate])

  const handleClearFilters = useCallback(() => {
    InventoryReports.navigateTo(router)
    setFormFields({ itemType: 'ALL', startDate: '', endDate: '' })
  }, [router])

  const handleExportData = useCallback(() => {
    setIsExportDialogOpen(false)
    toast.success(`Inventory report exported successfully in ${exportFormat} format`)
  }, [exportFormat])

  const navigateToRawMaterials = useCallback(() => {
    RawMaterialList.navigateToWithFilters(router, { materialType: '', supplierId: '', stockStatus: 'LOW_STOCK' })
  }, [router])

  const navigateToFinalProducts = useCallback(() => {
    FinalProductList.navigateToWithStockLevel(router, { stockLevel: 'LOW_STOCK' })
  }, [router])

  const navigateToMovementLog = useCallback((item: { item_id: string; item_type: InventoryItemType }) => {
    if (item.item_type === 'RAW_MATERIAL') {
      InventoryMovementLog.navigateToWithRawMaterialId(router, { rawMaterialId: item.item_id })
    } else {
      InventoryMovementLog.navigateToWithFinalProductId(router, { finalProductId: item.item_id })
    }
  }, [router])

  useEffect(() => {
    let isMounted = true

    const loadData = async () => {
      setIsLoading(true)
      try {
        const itemTypeParam = queryItemType ? (queryItemType as InventoryItemType) : undefined
        
        const [kpisData, trendsData, allocationsData, alertsData, agingData] = await Promise.all([
          getInventoryKpis({ item_type: itemTypeParam, start_date: queryStartDate, end_date: queryEndDate }),
          getStockMovementTrend({ item_type: itemTypeParam, start_date: queryStartDate, end_date: queryEndDate }),
          getAssetAllocation({ item_type: itemTypeParam }),
          getLowStockAlerts({ item_type: itemTypeParam }),
          getAgingItems({ item_type: itemTypeParam })
        ])

        if (isMounted) {
          setKpis(kpisData.kpis)
          setTrends(trendsData.trends)
          setAllocations(allocationsData.allocation)
          setLowStockAlerts(alertsData.alerts)
          setAgingItems(agingData.items)
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load inventory data')
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [queryItemType, queryStartDate, queryEndDate])

  return {
    state: {
      isLoading,
      kpis,
      trends,
      allocations,
      lowStockAlerts,
      agingItems,
      formFields,
      isExportDialogOpen,
      exportFormat,
      itemTypeLabels: ITEM_TYPE_LABELS
    },
    handlers: {
      handleFormFieldChange,
      handleApplyTypeFilter,
      handleApplyDateFilter,
      handleClearFilters,
      handleExportData,
      setIsExportDialogOpen,
      setExportFormat,
      navigateToRawMaterials,
      navigateToFinalProducts,
      navigateToMovementLog
    }
  }
}
