'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DamagedInventoryList, DamagedInventoryCreate } from '@/backend/route-params';
import { getDamagedInventoryList, getEmployeeOptions } from '@/backend/actions/DamagedInventoryList';
import type { 
  DamagedInventoryItem, 
  DamagedInventoryKPIs, 
  EmployeeOption, 
  InventoryItemType 
} from '@/backend/actions/DamagedInventoryList';
import { toast } from "sonner";

// ===== Types =====
type FilterFields = {
  keyword: string;
  itemType: string;
  responsibleEmployeeId: string;
  startDate: string;
  endDate: string;
};

// Export States
export interface DamagedInventoryListState {
  /** 筛选表单数据 */
  filterForm: FilterFields;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 加载状态 */
  loading: boolean;
  /** 列表数据 */
  data: DamagedInventoryItem[];
  /** 总条数 */
  total: number;
  /** KPI 统计数据 */
  kpis: DamagedInventoryKPIs;
  /** 员工选项列表 */
  employeeOptions: EmployeeOption[];
  /** 当前正在查看的详情记录 */
  viewingRecord: DamagedInventoryItem | null;
  /** 类型标签映射 */
  ITEM_TYPE_LABELS: Record<InventoryItemType, string>;
}

// Export Handlers
export interface DamagedInventoryListHandlers {
  /** 处理筛选输入变更 */
  handleFilterChange: <K extends keyof FilterFields>(key: K, value: FilterFields[K]) => void;
  /** 应用当前筛选条件 */
  applyFilters: () => void;
  /** 清空筛选条件 */
  clearFilters: () => void;
  /** 跳转至记录报损页面 */
  handleRecordDamage: () => void;
  /** 设置当前查看的记录（打开弹窗） */
  setViewingRecord: (record: DamagedInventoryItem | null) => void;
  /** 设置页码 */
  setPage: (page: number | ((prev: number) => number)) => void;
  /** 设置每页条数 */
  setPageSize: (size: number) => void;
}

export function useDamagedInventoryList(): {
  state: DamagedInventoryListState
  handlers: DamagedInventoryListHandlers
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => DamagedInventoryList.getParams(searchParams), [searchParams]);

  const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
    RAW_MATERIAL: 'Raw Material',
    FINAL_PRODUCT: 'Final Product',
  };

  // ===== State =====
  const [filterForm, setFilterForm] = useState<FilterFields>({
    keyword: '',
    itemType: initialParams.itemType || 'ALL',
    responsibleEmployeeId: initialParams.responsibleEmployeeId || 'ALL',
    startDate: initialParams.startDate || '',
    endDate: initialParams.endDate || '',
  });

  const [activeFilters, setActiveFilters] = useState<FilterFields>(filterForm);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DamagedInventoryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [kpis, setKpis] = useState<DamagedInventoryKPIs>({
    totalCostImpact: 0,
    totalQuantityLost: 0,
    incidentCount: 0
  });

  const [employeeOptions, setEmployeeOptions] = useState<EmployeeOption[]>([]);
  const [viewingRecord, setViewingRecord] = useState<DamagedInventoryItem | null>(null);

  // ===== API Calls =====
  const fetchEmployees = useCallback(async () => {
    try {
      const res = await getEmployeeOptions();
      setEmployeeOptions(res.list);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load employees");
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        keyword: activeFilters.keyword || undefined,
        itemType: activeFilters.itemType !== 'ALL' ? activeFilters.itemType : undefined,
        responsibleEmployeeId: activeFilters.responsibleEmployeeId !== 'ALL' ? activeFilters.responsibleEmployeeId : undefined,
        startDate: activeFilters.startDate || undefined,
        endDate: activeFilters.endDate || undefined,
        page,
        pageSize
      };
      
      const res = await getDamagedInventoryList(payload);
      setData(res.list);
      setTotal(res.total);
      setKpis(res.kpis);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [activeFilters, page, pageSize]);

  // ===== Effects =====
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterFields>(key: K, value: FilterFields[K]) => {
    setFilterForm(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setActiveFilters(filterForm);
    setPage(1);
  };

  const clearFilters = () => {
    const reset = {
      keyword: '',
      itemType: 'ALL',
      responsibleEmployeeId: 'ALL',
      startDate: '',
      endDate: ''
    };
    setFilterForm(reset);
    setActiveFilters(reset);
    setPage(1);
  };

  const handleRecordDamage = () => {
    DamagedInventoryCreate.navigateTo(router);
  };

  const state: DamagedInventoryListState = {
    filterForm,
    page,
    pageSize,
    loading,
    data,
    total,
    kpis,
    employeeOptions,
    viewingRecord,
    ITEM_TYPE_LABELS
  };

  const handlers: DamagedInventoryListHandlers = {
    handleFilterChange,
    applyFilters,
    clearFilters,
    handleRecordDamage,
    setViewingRecord,
    setPage,
    setPageSize
  };

  return { state, handlers };
}
