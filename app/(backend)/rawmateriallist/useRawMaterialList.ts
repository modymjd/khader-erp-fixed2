'use client'

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import {
  RawMaterialList,
  RawMaterialCreate,
  RawMaterialDetail,
  RawMaterialEdit,
  MaterialPurchaseCreate
} from '@/backend/route-params';
import {
  getRawMaterialList,
  getRawMaterialFilterOptions,
  exportRawMaterialList
} from '@/backend/actions/RawMaterialList';
import type {
  GetRawMaterialListInput,
  RawMaterialItem,
  RawMaterialKpiInsights,
  SupplierBasicInfo,
  StockStatus
} from '@/backend/actions/RawMaterialList';

// ===== 类型与常量定义 =====
export type ColumnKey = 'code' | 'type' | 'supplier' | 'price' | 'stock' | 'threshold' | 'value' | 'status' | 'actions';

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  LOW_STOCK: 'Low Stock',
  NORMAL: 'Normal',
};

export const COLUMN_LABELS: Record<ColumnKey, string> = {
  code: 'Material Details',
  type: 'Type',
  supplier: 'Supplier',
  price: 'Unit Price',
  stock: 'Current Stock',
  threshold: 'Low Stock Threshold',
  value: 'Total Value',
  status: 'Stock Status',
  actions: 'Actions',
};

export interface RawMaterialListState {
  /** 筛选参数 */
  filters: GetRawMaterialListInput;
  /** 列表数据 */
  listData: RawMaterialItem[];
  /** KPI 统计数据 */
  kpiData: RawMaterialKpiInsights | null;
  /** 总条数 */
  totalCount: number;
  /** 加载状态 */
  isLoading: boolean;
  /** 筛选配置选项（类型、供应商） */
  filterOptions: {
    material_types: string[];
    suppliers: SupplierBasicInfo[];
  };
  /** 搜索框输入值 */
  searchInput: string;
  /** 列显示状态 */
  visibleColumns: Record<ColumnKey, boolean>;
  /** 库存状态标签映射 */
  STOCK_STATUS_LABELS: Record<StockStatus, string>;
  /** 列名映射 */
  COLUMN_LABELS: Record<ColumnKey, string>;
}

export interface RawMaterialListHandlers {
  /** 处理筛选条件变更 */
  handleFilterChange: <K extends keyof GetRawMaterialListInput>(field: K, value: GetRawMaterialListInput[K]) => void;
  /** 处理搜索框内容变更 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理搜索框回车事件 */
  handleSearchKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** 处理搜索框失焦事件 */
  handleSearchBlur: () => void;
  /** 清除所有筛选条件 */
  clearFilters: () => void;
  /** 导出 CSV */
  handleExport: () => Promise<void>;
  /** 切换列显示/隐藏 */
  toggleColumn: (key: ColumnKey) => void;
  /** 跳转至记录采购页面 */
  navigateToPurchaseRecord: () => void;
  /** 跳转至新增原材料页面 */
  navigateToCreate: () => void;
  /** 跳转至详情页面 */
  navigateToDetail: (id: string) => void;
  /** 跳转至编辑页面 */
  navigateToEdit: (id: string) => void;
  /** 跳转至特定原材料的采购页面 */
  navigateToPurchaseMaterial: (id: string) => void;
  /** 设置输入法合成状态开始 */
  handleCompositionStart: () => void;
  /** 设置输入法合成状态结束 */
  handleCompositionEnd: () => void;
}

export const useRawMaterialList = (): { state: RawMaterialListState, handlers: RawMaterialListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initParams = useMemo(() => RawMaterialList.getParams(searchParams), [searchParams]);

  const [filters, setFilters] = useState<GetRawMaterialListInput>({
    search_keyword: '',
    filter_materialType: initParams.materialType || undefined,
    filter_supplierId: initParams.supplierId || undefined,
    filter_stockStatus: (initParams.stockStatus as StockStatus) || undefined,
    page: 1,
    page_size: 20,
  });

  const [listData, setListData] = useState<RawMaterialItem[]>([]);
  const [kpiData, setKpiData] = useState<RawMaterialKpiInsights | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [filterOptions, setFilterOptions] = useState<{
    material_types: string[];
    suppliers: SupplierBasicInfo[];
  }>({
    material_types: [],
    suppliers: [],
  });

  const [searchInput, setSearchInput] = useState(filters.search_keyword || '');
  const isComposingRef = useRef(false);

  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKey, boolean>>({
    code: true,
    type: true,
    supplier: true,
    price: true,
    stock: true,
    threshold: true,
    value: true,
    status: true,
    actions: true,
  });

  useEffect(() => {
    let isMounted = true;
    getRawMaterialFilterOptions()
      .then(data => {
        if (isMounted) setFilterOptions(data);
      })
      .catch(err => {
        if (isMounted) toast.error(err instanceof Error ? err.message : "Failed to load options");
      });
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    getRawMaterialList(filters)
      .then(data => {
        if (isMounted) {
          setListData(data.items);
          setKpiData(data.kpi_insights);
          setTotalCount(data.total_count);
          setIsLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          toast.error(err instanceof Error ? err.message : "Failed to load data");
          setIsLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, [filters]);

  const handleFilterChange = <K extends keyof GetRawMaterialListInput>(field: K, value: GetRawMaterialListInput[K]) => {
    setFilters(prev => ({ ...prev, [field]: value, page: 1 }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isComposingRef.current) {
      handleFilterChange('search_keyword', searchInput);
    }
  };

  const handleSearchBlur = () => {
    if (searchInput !== filters.search_keyword) {
      handleFilterChange('search_keyword', searchInput);
    }
  };

  const clearFilters = () => {
    setSearchInput('');
    setFilters({
      search_keyword: '',
      filter_materialType: undefined,
      filter_supplierId: undefined,
      filter_stockStatus: undefined,
      page: 1,
      page_size: 20,
    });
  };

  const handleExport = async () => {
    try {
      const data = await exportRawMaterialList({
        search_keyword: filters.search_keyword,
        filter_materialType: filters.filter_materialType,
        filter_supplierId: filters.filter_supplierId,
        filter_stockStatus: filters.filter_stockStatus,
      });

      const headers = ['Code', 'Name', 'Type', 'Supplier', 'Unit Price', 'Quantity', 'Unit', 'Total Value', 'Threshold', 'Status'];
      const csvContent = [
        headers.join(','),
        ...data.items.map(item => [
          item.rawmaterial_materialCode,
          `"${item.rawmaterial_name.replace(/"/g, '""')}"`,
          item.rawmaterial_materialType,
          `"${item.supplier?.supplier_name || '-'}"`,
          item.rawmaterial_unitPrice.toFixed(2),
          item.rawmaterial_quantity.toFixed(3),
          item.rawmaterial_measurementUnit,
          item.rawmaterial_totalValue.toFixed(2),
          item.rawmaterial_lowStockThreshold.toFixed(3),
          STOCK_STATUS_LABELS[item.rawmaterial_stockStatus]
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `raw_materials_export.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Export successful");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Export failed");
    }
  };

  const toggleColumn = (key: ColumnKey) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const state: RawMaterialListState = {
    filters,
    listData,
    kpiData,
    totalCount,
    isLoading,
    filterOptions,
    searchInput,
    visibleColumns,
    STOCK_STATUS_LABELS,
    COLUMN_LABELS
  };

  const handlers: RawMaterialListHandlers = {
    handleFilterChange,
    handleSearchChange,
    handleSearchKeyDown,
    handleSearchBlur,
    clearFilters,
    handleExport,
    toggleColumn,
    navigateToPurchaseRecord: () => MaterialPurchaseCreate.navigateTo(router),
    navigateToCreate: () => RawMaterialCreate.navigateTo(router),
    navigateToDetail: (id: string) => RawMaterialDetail.navigateToWithId(router, { id }),
    navigateToEdit: (id: string) => RawMaterialEdit.navigateToWithId(router, { id }),
    navigateToPurchaseMaterial: (rawMaterialId: string) => MaterialPurchaseCreate.navigateToWithRawMaterialId(router, { rawMaterialId }),
    handleCompositionStart: () => { isComposingRef.current = true; },
    handleCompositionEnd: () => { isComposingRef.current = false; },
  };

  return { state, handlers };
};
