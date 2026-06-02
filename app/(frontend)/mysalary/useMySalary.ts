'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MySalary } from '@/frontend/route-params';
import type { 
  SalaryBreakdownData, 
  SalaryHistoryItem, 
  AvailableYearData, 
  PayrollPaymentStatus 
} from '@/frontend/actions/MySalary';
import { 
  getSalaryBreakdown, 
  getSalaryHistory, 
  getAvailablePeriods 
} from '@/frontend/actions/MySalary';
import { toast } from "sonner";

// Inner Type
interface FilterFormFields {
  year: string;
  month: string;
}

export interface MySalaryState {
  /** 可选的周期列表 */
  availablePeriods: AvailableYearData[];
  /** 周期列表加载状态 */
  isLoadingPeriods: boolean;
  /** 工资详情数据 */
  breakdown: SalaryBreakdownData | null;
  /** 工资详情加载状态 */
  isLoadingBreakdown: boolean;
  /** 历史记录列表 */
  historyList: SalaryHistoryItem[];
  /** 历史记录总数 */
  historyTotal: number;
  /** 历史记录加载状态 */
  isLoadingHistory: boolean;
  /** 当前历史记录页码 */
  historyPage: number;
  /** 筛选表单数据 */
  filterForm: FilterFormFields;
  /** 选中年份对应的月份列表 */
  availableMonthsForSelectedYear: number[];
  /** 历史记录总页数 */
  totalPages: number;
}

export interface MySalaryHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => void;
  /** 应用筛选条件 */
  handleFilterApply: () => void;
  /** 跳转上一页 */
  handlePreviousPage: () => void;
  /** 跳转下一页 */
  handleNextPage: () => void;
}

export const useMySalary = (): { state: MySalaryState, handlers: MySalaryHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { periodYear, periodMonth } = MySalary.getParams(searchParams);

  // ===== State =====
  const [availablePeriods, setAvailablePeriods] = useState<AvailableYearData[]>([]);
  const [isLoadingPeriods, setIsLoadingPeriods] = useState<boolean>(true);

  const [breakdown, setBreakdown] = useState<SalaryBreakdownData | null>(null);
  const [isLoadingBreakdown, setIsLoadingBreakdown] = useState<boolean>(true);

  const [historyList, setHistoryList] = useState<SalaryHistoryItem[]>([]);
  const [historyTotal, setHistoryTotal] = useState<number>(0);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(true);
  const [historyPage, setHistoryPage] = useState<number>(1);
  const historyPageSize = 20;

  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    year: periodYear,
    month: periodMonth
  });

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'year' && prev.year !== value) {
        next.month = ''; 
      }
      return next;
    });
  }, []);

  const handleFilterApply = useCallback(() => {
    if (filterForm.year && filterForm.month) {
      MySalary.navigateToWithPeriod(router, { 
        periodYear: filterForm.year, 
        periodMonth: filterForm.month 
      });
    } else {
      MySalary.navigateToDefault(router);
    }
  }, [filterForm.year, filterForm.month, router]);

  const handlePreviousPage = useCallback(() => {
    setHistoryPage(prev => Math.max(1, prev - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setHistoryPage(prev => prev + 1);
  }, []);

  // ===== Memos =====
  const availableMonthsForSelectedYear = useMemo(() => {
    if (!filterForm.year) return [];
    const yearData = availablePeriods.find(y => y.year.toString() === filterForm.year);
    return yearData ? yearData.months : [];
  }, [filterForm.year, availablePeriods]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(historyTotal / historyPageSize));
  }, [historyTotal, historyPageSize]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    const fetchPeriods = async () => {
      try {
        setIsLoadingPeriods(true);
        const result = await getAvailablePeriods({});
        if (mounted) {
          setAvailablePeriods(result.available_years);
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load available periods');
      } finally {
        if (mounted) setIsLoadingPeriods(false);
      }
    };
    fetchPeriods();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    const fetchBreakdown = async () => {
      try {
        setIsLoadingBreakdown(true);
        const pYear = periodYear ? parseInt(periodYear, 10) : undefined;
        const pMonth = periodMonth ? parseInt(periodMonth, 10) : undefined;
        
        const result = await getSalaryBreakdown({
          period_year: pYear && !isNaN(pYear) ? pYear : undefined,
          period_month: pMonth && !isNaN(pMonth) ? pMonth : undefined
        });
        
        if (mounted) {
          setBreakdown(result.breakdown);
          if (!periodYear && !periodMonth && result.breakdown) {
            setFilterForm({
              year: result.breakdown.payroll_period_year.toString(),
              month: result.breakdown.payroll_period_month.toString()
            });
          } else if (periodYear && periodMonth) {
             setFilterForm({ year: periodYear, month: periodMonth });
          }
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load salary breakdown');
      } finally {
        if (mounted) setIsLoadingBreakdown(false);
      }
    };
    fetchBreakdown();
    return () => { mounted = false; };
  }, [periodYear, periodMonth]);

  useEffect(() => {
    let mounted = true;
    const fetchHistory = async () => {
      try {
        setIsLoadingHistory(true);
        const result = await getSalaryHistory({
          page: historyPage,
          page_size: historyPageSize
        });
        if (mounted) {
          setHistoryList(result.list);
          setHistoryTotal(result.total);
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load history records');
      } finally {
        if (mounted) setIsLoadingHistory(false);
      }
    };
    fetchHistory();
    return () => { mounted = false; };
  }, [historyPage]);

  return {
    state: {
      availablePeriods,
      isLoadingPeriods,
      breakdown,
      isLoadingBreakdown,
      historyList,
      historyTotal,
      isLoadingHistory,
      historyPage,
      filterForm,
      availableMonthsForSelectedYear,
      totalPages
    },
    handlers: {
      handleFilterChange,
      handleFilterApply,
      handlePreviousPage,
      handleNextPage
    }
  };
};
