'use client'
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  SupplierList,
  SupplierCreate,
  SupplierDetail,
  SupplierEdit,
  MaterialPurchaseCreate
} from '@/backend/route-params';
import type {
  SupplierStatus,
  SupplierBalanceFilter,
  SupplierPerformanceMetrics,
  SupplierListItem,
  SupplierAnalyticsData,
  GetSupplierListInput
} from '@/backend/actions/SupplierList';
import {
  getSupplierList,
  getSupplierAnalytics,
  getSupplierMaterialTypeOptions
} from '@/backend/actions/SupplierList';
import { toast } from "sonner";

// Inner Types
interface FilterState {
  keyword: string;
  status: SupplierStatus | 'ALL';
  balanceFilter: SupplierBalanceFilter;
  materialTypes: string[];
}

interface SortState {
  sortBy: 'supplierCode' | 'name' | 'outstandingBalance' | 'createdAt';
  sortOrder: 'asc' | 'desc';
}

const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

const BALANCE_FILTER_LABELS: Record<SupplierBalanceFilter, string> = {
  ALL: 'All Balances',
  HAS_BALANCE: 'Has Balance',
  CLEARED: 'Cleared',
};

export interface SupplierListState {
  /** 统计数据 */
  analytics: SupplierAnalyticsData | null;
  /** 物料类型选项 */
  materialTypeOptions: string[];
  /** 筛选条件 */
  filters: FilterState;
  /** 排序配置 */
  sort: SortState;
  /** 当前页码 */
  page: number;
  /** 每页行数 */
  pageSize: number;
  /** 供应商列表数据 */
  list: SupplierListItem[];
  /** 总条数 */
  total: number;
  /** 列表加载状态 */
  isLoading: boolean;
  /** 统计加载状态 */
  isAnalyticsLoading: boolean;
  /** 紧凑视图开关 */
  compactView: boolean;
  /** 列显示/隐藏配置 */
  columnVisibility: Record<string, boolean>;
  /** 搜索框本地状态（处理输入法） */
  localSearch: string;
  /** 状态标签映射 */
  statusLabels: Record<SupplierStatus, string>;
  /** 余额筛选标签映射 */
  balanceFilterLabels: Record<SupplierBalanceFilter, string>;
}

export interface SupplierListHandlers {
  /** 处理筛选条件变更 */
  handleFilterChange: <K extends keyof FilterState>(field: K, value: FilterState[K]) => void;
  /** 处理搜索输入 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理输入法开始 */
  handleCompositionStart: () => void;
  /** 处理输入法结束 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  /** 处理排序变更 */
  handleSortChange: (field: SortState['sortBy']) => void;
  /** 清空筛选条件 */
  handleClearFilters: () => void;
  /** 处理列可见性变更 */
  handleColumnVisibilityChange: (col: string, checked: boolean) => void;
  /** 设置当前页码 */
  setPage: (page: number) => void;
  /** 设置页大小 */
  setPageSize: (size: number) => void;
  /** 切换紧凑视图 */
  setCompactView: (compact: boolean) => void;
  /** 导出数据 */
  handleExport: () => void;
  /** 跳转到创建页面 */
  navigateToAdd: () => void;
  /** 跳转到详情页面 */
  navigateToDetail: (supplierId: string) => void;
  /** 跳转到编辑页面 */
  navigateToEdit: (id: string) => void;
  /** 跳转到创建采购单 */
  navigateToPurchase: (supplierId: string) => void;
}

export const useSupplierList = (): { state: SupplierListState, handlers: SupplierListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const routeParams = useMemo(() => SupplierList.getParams(searchParams), [searchParams]);

  const initialStatus = useMemo(() => {
    if (routeParams.status === 'ACTIVE' || routeParams.status === 'INACTIVE') {
      return routeParams.status as SupplierStatus;
    }
    return 'ACTIVE';
  }, [routeParams.status]);

  const [analytics, setAnalytics] = useState<SupplierAnalyticsData | null>(null);
  const [materialTypeOptions, setMaterialTypeOptions] = useState<string[]>([]);
  
  const [filters, setFilters] = useState<FilterState>({
    keyword: '',
    status: initialStatus,
    balanceFilter: 'ALL',
    materialTypes: [],
  });

  const [sort, setSort] = useState<SortState>({
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  
  const [list, setList] = useState<SupplierListItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAnalyticsLoading, setIsAnalyticsLoading] = useState<boolean>(true);

  const [compactView, setCompactView] = useState<boolean>(false);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({
    code: true,
    profile: true,
    materials: true,
    terms: true,
    performance: true,
    balance: true,
    status: true,
  });

  const [localSearch, setLocalSearch] = useState<string>('');
  const isComposingRef = useRef(false);

  const stableMaterialTypes = useMemo(() => JSON.stringify(filters.materialTypes), [filters.materialTypes]);

  const handleFilterChange = useCallback(<K extends keyof FilterState>(field: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setPage(1);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearch(value);
    if (!isComposingRef.current) {
      handleFilterChange('keyword', value);
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    handleFilterChange('keyword', e.currentTarget.value);
  };

  const handleSortChange = (field: SortState['sortBy']) => {
    setSort(prev => {
      if (prev.sortBy === field) {
        return { ...prev, sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc' };
      }
      return { sortBy: field, sortOrder: 'asc' };
    });
    setPage(1);
  };

  const handleClearFilters = () => {
    setLocalSearch('');
    setFilters({
      keyword: '',
      status: 'ALL',
      balanceFilter: 'ALL',
      materialTypes: [],
    });
    setPage(1);
  };

  const handleColumnVisibilityChange = (col: string, checked: boolean) => {
    setColumnVisibility(prev => ({ ...prev, [col]: checked }));
  };

  const fetchAnalyticsAndOptions = useCallback(async () => {
    try {
      setIsAnalyticsLoading(true);
      const [analyticsData, optionsData] = await Promise.all([
        getSupplierAnalytics(),
        getSupplierMaterialTypeOptions()
      ]);
      setAnalytics(analyticsData);
      setMaterialTypeOptions(optionsData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load summary data');
    } finally {
      setIsAnalyticsLoading(false);
    }
  }, []);

  const fetchList = useCallback(async () => {
    try {
      setIsLoading(true);
      const parsedMaterialTypes = JSON.parse(stableMaterialTypes);
      const payload: GetSupplierListInput = {
        page,
        page_size: pageSize,
        sort_by: sort.sortBy,
        sort_order: sort.sortOrder,
      };

      if (filters.keyword) payload.supplier_keyword = filters.keyword;
      if (filters.status !== 'ALL') payload.supplier_status = filters.status;
      if (filters.balanceFilter !== 'ALL') payload.supplier_balance_filter = filters.balanceFilter;
      if (parsedMaterialTypes.length > 0) payload.supplier_material_types = parsedMaterialTypes;

      const result = await getSupplierList(payload);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load supplier list');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, sort.sortBy, sort.sortOrder, filters.keyword, filters.status, filters.balanceFilter, stableMaterialTypes]);

  useEffect(() => {
    fetchAnalyticsAndOptions();
  }, [fetchAnalyticsAndOptions]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const state: SupplierListState = {
    analytics,
    materialTypeOptions,
    filters,
    sort,
    page,
    pageSize,
    list,
    total,
    isLoading,
    isAnalyticsLoading,
    compactView,
    columnVisibility,
    localSearch,
    statusLabels: STATUS_LABELS,
    balanceFilterLabels: BALANCE_FILTER_LABELS
  };

  const handlers: SupplierListHandlers = {
    handleFilterChange,
    handleSearchChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleSortChange,
    handleClearFilters,
    handleColumnVisibilityChange,
    setPage: (p) => setPage(p),
    setPageSize: (s) => {
      setPageSize(s);
      setPage(1);
    },
    setCompactView: (c) => setCompactView(c),
    handleExport: () => toast("Export functionality not implemented yet"),
    navigateToAdd: () => SupplierCreate.navigateTo(router),
    navigateToDetail: (supplierId: string) => SupplierDetail.navigateToWithSupplierId(router, { supplierId }),
    navigateToEdit: (id: string) => SupplierEdit.navigateToWithId(router, { id }),
    navigateToPurchase: (supplierId: string) => MaterialPurchaseCreate.navigateToWithSupplierId(router, { supplierId })
  };

  return { state, handlers };
};
