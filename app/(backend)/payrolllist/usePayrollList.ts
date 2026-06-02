'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollList, PayrollGenerate, PayrollDetail } from '@/backend/route-params';
import type { 
  PayrollPaymentStatus, 
  PayrollListItem, 
  GetPayrollListInput 
} from '@/backend/actions/PayrollList';
import { 
  getPayrollList, 
  getDepartmentOptions 
} from '@/backend/actions/PayrollList';

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 11 }, (_, i) => (CURRENT_YEAR - 5 + i).toString());
const MONTHS = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

interface FilterFormState {
  periodYear: string
  periodMonth: string
  paymentStatus: PayrollPaymentStatus | 'ALL'
  department: string
  employeeKeyword: string
  employeeId: string
}

export interface PayrollListState {
  /** 筛选表单当前值 */
  filterForm: FilterFormState;
  /** 可选部门列表 */
  departmentOptions: string[];
  /** 薪资记录列表数据 */
  list: PayrollListItem[];
  /** 数据总条数 */
  total: number;
  /** 列表加载状态 */
  loading: boolean;
  /** 选项数据加载状态 */
  optionsLoading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 可选年份列表 */
  YEARS: string[];
  /** 可选月份列表 */
  MONTHS: string[];
}

export interface PayrollListHandlers {
  /** 表单字段变更回调 */
  handleFormFieldChange: <K extends keyof FilterFormState>(field: K, value: FilterFormState[K]) => void;
  /** 应用筛选条件 */
  handleApplyFilter: () => void;
  /** 重置筛选条件 */
  handleResetFilter: () => void;
  /** 跳转生成薪资页面 */
  handleGeneratePayroll: () => void;
  /** 查看详情 */
  handleViewDetails: (payrollId: string) => void;
  /** 切换页码 */
  handlePageChange: (page: number) => void;
  /** 切换每页条数 */
  handlePageSizeChange: (size: number) => void;
}

export const usePayrollList = (): { state: PayrollListState, handlers: PayrollListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = PayrollList.getParams(searchParams);

  // ===== State =====
  const initialFilters = useMemo<FilterFormState>(() => ({
    periodYear: urlParams.periodYear || '',
    periodMonth: urlParams.periodMonth || '',
    paymentStatus: (urlParams.paymentStatus as PayrollPaymentStatus) || 'ALL',
    department: urlParams.department || '',
    employeeKeyword: '',
    employeeId: urlParams.employeeId || '',
  }), [urlParams]);

  const [filterForm, setFilterForm] = useState<FilterFormState>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterFormState>(initialFilters);
  
  const [departmentOptions, setDepartmentOptions] = useState<string[]>([]);
  const [list, setList] = useState<PayrollListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [optionsLoading, setOptionsLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // ===== Effects =====
  useEffect(() => {
    const fetchOptions = async () => {
      setOptionsLoading(true);
      try {
        const result = await getDepartmentOptions();
        setDepartmentOptions(result.departments);
      } catch (error) {
        // Error handled by global interceptor
      } finally {
        setOptionsLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetPayrollListInput = {
        page,
        pageSize,
        periodYear: appliedFilters.periodYear && appliedFilters.periodYear !== ' ' ? Number(appliedFilters.periodYear) : undefined,
        periodMonth: appliedFilters.periodMonth && appliedFilters.periodMonth !== ' ' ? Number(appliedFilters.periodMonth) : undefined,
        paymentStatus: appliedFilters.paymentStatus === 'ALL' ? undefined : appliedFilters.paymentStatus,
        department: appliedFilters.department === ' ' ? undefined : appliedFilters.department || undefined,
        employeeKeyword: appliedFilters.employeeKeyword || undefined,
        employeeId: appliedFilters.employeeId || undefined,
      };
      const result = await getPayrollList(payload);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // Error handled by global interceptor
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, appliedFilters]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FilterFormState>(field: K, value: FilterFormState[K]) => {
    setFilterForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilter = () => {
    setPage(1);
    setAppliedFilters(filterForm);
  };

  const handleResetFilter = () => {
    const emptyFilters: FilterFormState = {
      periodYear: '',
      periodMonth: '',
      paymentStatus: 'ALL',
      department: '',
      employeeKeyword: '',
      employeeId: '',
    };
    setFilterForm(emptyFilters);
    setAppliedFilters(emptyFilters);
    setPage(1);
  };

  const handleGeneratePayroll = () => {
    if (appliedFilters.periodYear && appliedFilters.periodYear !== ' ' && appliedFilters.periodMonth && appliedFilters.periodMonth !== ' ') {
      PayrollGenerate.navigateToWithPeriodYearAndPeriodMonth(router, {
        periodYear: appliedFilters.periodYear,
        periodMonth: appliedFilters.periodMonth,
      });
    } else {
      PayrollGenerate.navigateTo(router);
    }
  };

  const handleViewDetails = (payrollId: string) => {
    PayrollDetail.navigateToWithPayrollId(router, { payrollId });
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setPage(1);
  };

  const state: PayrollListState = {
    filterForm,
    departmentOptions,
    list,
    total,
    loading,
    optionsLoading,
    page,
    pageSize,
    YEARS,
    MONTHS,
  };

  const handlers: PayrollListHandlers = {
    handleFormFieldChange,
    handleApplyFilter,
    handleResetFilter,
    handleGeneratePayroll,
    handleViewDetails,
    handlePageChange,
    handlePageSizeChange,
  };

  return { state, handlers };
};
