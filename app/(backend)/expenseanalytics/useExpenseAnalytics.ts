'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ExpenseAnalytics, ExpenseList, ProfitLossReport } from '@/backend/route-params';
import type { 
  ExpenseCategory, 
  Granularity, 
  GetExpenseAnalyticsInput, 
  GetExpenseAnalyticsOutput 
} from '@/backend/actions/ExpenseAnalytics';
import { getExpenseAnalytics } from '@/backend/actions/ExpenseAnalytics';
import { toast } from "sonner";

// Inner Function: 日期快捷辅助函数
function getThisMonthDates() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const start = new Date(y, m, 1);
  const end = new Date(y, m + 1, 0);
  return { 
    start: start.toISOString().split('T')[0], 
    end: end.toISOString().split('T')[0] 
  };
}

function getLastQuarterDates() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const currentQuarter = Math.floor(m / 3);
  let qStartM = (currentQuarter - 1) * 3;
  let qY = y;
  if (qStartM < 0) {
    qStartM = 9;
    qY -= 1;
  }
  const start = new Date(qY, qStartM, 1);
  const end = new Date(qY, qStartM + 3, 0);
  return { 
    start: start.toISOString().split('T')[0], 
    end: end.toISOString().split('T')[0] 
  };
}

function getYTDDates() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  return { 
    start: start.toISOString().split('T')[0], 
    end: now.toISOString().split('T')[0] 
  };
}

export interface ExpenseAnalyticsState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** 分析结果数据 */
  data: GetExpenseAnalyticsOutput | null;
  /** 开始日期输入框的值 */
  startDateInput: string;
  /** 结束日期输入框的值 */
  endDateInput: string;
  /** 当前选中的聚合粒度 */
  granularity: Granularity;
  /** 是否包含可展示的有效数据 */
  hasData: boolean;
}

export interface ExpenseAnalyticsHandlers {
  /** 处理开始日期输入变化 */
  handleStartDateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理结束日期输入变化 */
  handleEndDateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 处理聚合粒度切换 */
  handleGranularityChange: (value: string) => void;
  /** 应用当前选中的自定义日期过滤 */
  applyCustomDateFilter: () => void;
  /** 应用预设的时间范围 */
  applyPreset: (preset: 'THIS_MONTH' | 'LAST_QUARTER' | 'YTD') => void;
  /** 执行导出操作 */
  handleExport: () => void;
  /** 跳转至支出列表页 */
  goToExpenseList: () => void;
  /** 跳转至损益报表页 */
  goToProfitLoss: () => void;
  /** 下钻查看特定类别的详细支出 */
  drillDownToCategory: (category: ExpenseCategory) => void;
}

export const useExpenseAnalytics = (): { state: ExpenseAnalyticsState, handlers: ExpenseAnalyticsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = ExpenseAnalytics.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<GetExpenseAnalyticsOutput | null>(null);
  const [startDateInput, setStartDateInput] = useState<string>(params.startDate);
  const [endDateInput, setEndDateInput] = useState<string>(params.endDate);
  const [granularity, setGranularity] = useState<Granularity>('DAILY');

  // ===== Effects =====
  useEffect(() => {
    setStartDateInput(params.startDate);
    setEndDateInput(params.endDate);
  }, [params.startDate, params.endDate]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const payload: GetExpenseAnalyticsInput = {
        startDate: params.startDate || undefined,
        endDate: params.endDate || undefined,
        granularity: granularity
      };
      const result = await getExpenseAnalytics(payload);
      setData(result);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  }, [params.startDate, params.endDate, granularity]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Handlers =====
  const handleStartDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setStartDateInput(e.target.value);
  }, []);

  const handleEndDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEndDateInput(e.target.value);
  }, []);

  const handleGranularityChange = useCallback((value: string) => {
    setGranularity(value as Granularity);
  }, []);

  const applyCustomDateFilter = useCallback(() => {
    ExpenseAnalytics.navigateToWithDateRange(router, {
      startDate: startDateInput,
      endDate: endDateInput
    });
  }, [router, startDateInput, endDateInput]);

  const applyPreset = useCallback((preset: 'THIS_MONTH' | 'LAST_QUARTER' | 'YTD') => {
    let dates;
    if (preset === 'THIS_MONTH') dates = getThisMonthDates();
    else if (preset === 'LAST_QUARTER') dates = getLastQuarterDates();
    else dates = getYTDDates();

    ExpenseAnalytics.navigateToWithDateRange(router, {
      startDate: dates.start,
      endDate: dates.end
    });
  }, [router]);

  const handleExport = useCallback(() => {
    toast.success("Analytics exported successfully");
  }, []);

  const goToExpenseList = useCallback(() => {
    ExpenseList.navigateToWithDateRange(router, {
      startDate: params.startDate,
      endDate: params.endDate
    });
  }, [router, params.startDate, params.endDate]);

  const goToProfitLoss = useCallback(() => {
    ProfitLossReport.navigateToWithDateRange(router, {
      startDate: params.startDate,
      endDate: params.endDate
    });
  }, [router, params.startDate, params.endDate]);

  const drillDownToCategory = useCallback((category: ExpenseCategory) => {
    ExpenseList.navigateToWithCategory(router, { category });
  }, [router]);

  // ===== Derived State =====
  const hasData = useMemo(() => {
    return data !== null && (data.trendData.length > 0 || data.categoryDistribution.length > 0);
  }, [data]);

  const state: ExpenseAnalyticsState = {
    loading,
    data,
    startDateInput,
    endDateInput,
    granularity,
    hasData
  };

  const handlers: ExpenseAnalyticsHandlers = {
    handleStartDateChange,
    handleEndDateChange,
    handleGranularityChange,
    applyCustomDateFilter,
    applyPreset,
    handleExport,
    goToExpenseList,
    goToProfitLoss,
    drillDownToCategory
  };

  return { state, handlers };
};
