'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProfitLossReport, ExpenseList, RevenueList, PayrollReports } from '@/backend/route-params';
import type { 
  ClassificationType, 
  GroupByPeriod, 
  ExpenseCategory, 
  ProfitLossSummary, 
  ChartDataPoint, 
  TransactionItem,
  GetProfitLossTransactionsOutput
} from '@/backend/actions/ProfitLossReport';
import { 
  getProfitLossSummary, 
  getProfitLossChartData, 
  getProfitLossTransactions 
} from '@/backend/actions/ProfitLossReport';
import { toast } from "sonner";

export interface ProfitLossReportState {
  /** 开始日期输入值 */
  dateInputStart: string;
  /** 结束日期输入值 */
  dateInputEnd: string;
  /** 图表聚合周期 */
  groupBy: GroupByPeriod;
  /** 事务分类筛选 */
  filterClassification: ClassificationType | 'ALL';
  /** 支出类别筛选 */
  filterCategory: ExpenseCategory | 'ALL';
  /** 来源类型筛选 */
  filterSourceType: string;
  /** 搜索关键词中间态 */
  tempKeyword: string;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 报表概览数据 */
  summary: ProfitLossSummary | null;
  /** 趋势图表数据 */
  chartData: ChartDataPoint[];
  /** 交易列表数据 */
  transactionsData: GetProfitLossTransactionsOutput | null;
  /** 概览加载状态 */
  isSummaryLoading: boolean;
  /** 图表加载状态 */
  isChartLoading: boolean;
  /** 列表加载状态 */
  isTransactionsLoading: boolean;
}

export interface ProfitLossReportHandlers {
  /** 设置开始日期 */
  setDateInputStart: (val: string) => void;
  /** 设置结束日期 */
  setDateInputEnd: (val: string) => void;
  /** 应用日期范围筛选 */
  handleApplyDateRange: () => void;
  /** 处理关键词输入 */
  handleKeywordChange: (val: string) => void;
  /** 处理输入法开始 */
  handleCompositionStart: () => void;
  /** 处理输入法结束 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  /** 跳转至关联详情页 */
  navigateToRelatedPage: (item: TransactionItem) => void;
  /** 更改聚合周期 */
  setGroupBy: (val: GroupByPeriod) => void;
  /** 更改分类筛选 */
  setFilterClassification: (val: ClassificationType | 'ALL') => void;
  /** 更改类别筛选 */
  setFilterCategory: (val: ExpenseCategory | 'ALL') => void;
  /** 更改来源筛选 */
  setFilterSourceType: (val: string) => void;
  /** 上一页 */
  handlePrevPage: () => void;
  /** 下一页 */
  handleNextPage: () => void;
}

export const useProfitLossReport = (): {
  state: ProfitLossReportState;
  handlers: ProfitLossReportHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = ProfitLossReport.getParams(searchParams);

  const defaultStartDate = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().split('T')[0];
  }, []);

  const defaultEndDate = useMemo(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return d.toISOString().split('T')[0];
  }, []);

  const actualStartDate = routeParams.startDate || defaultStartDate;
  const actualEndDate = routeParams.endDate || defaultEndDate;

  const [dateInputStart, setDateInputStart] = useState<string>(actualStartDate);
  const [dateInputEnd, setDateInputEnd] = useState<string>(actualEndDate);
  const [groupBy, setGroupBy] = useState<GroupByPeriod>('MONTH');
  const [filterClassification, setFilterClassification] = useState<ClassificationType | 'ALL'>('ALL');
  const [filterCategory, setFilterCategory] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [filterSourceType, setFilterSourceType] = useState<string>('ALL');
  const [tempKeyword, setTempKeyword] = useState<string>('');
  const [keyword, setKeyword] = useState<string>('');
  const isComposingRef = useRef(false);
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  const [summary, setSummary] = useState<ProfitLossSummary | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [transactionsData, setTransactionsData] = useState<GetProfitLossTransactionsOutput | null>(null);

  const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(true);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(true);
  const [isTransactionsLoading, setIsTransactionsLoading] = useState<boolean>(true);

  const handleApplyDateRange = useCallback(() => {
    if (!dateInputStart || !dateInputEnd) {
      toast.error('Please select both start and end dates.');
      return;
    }
    if (new Date(dateInputStart) > new Date(dateInputEnd)) {
      toast.error('Start date cannot be after end date.');
      return;
    }
    ProfitLossReport.navigateToWithDateRange(router, { startDate: dateInputStart, endDate: dateInputEnd });
  }, [dateInputStart, dateInputEnd, router]);

  const handleKeywordChange = (val: string) => {
    setTempKeyword(val);
    if (!isComposingRef.current) {
      setKeyword(val);
      setPage(1);
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    setKeyword(e.currentTarget.value);
    setPage(1);
  };

  const navigateToRelatedPage = (item: TransactionItem) => {
    if (item.classification === 'REVENUE') {
      RevenueList.navigateToWithSourceType(router, { sourceType: item.sourceType });
    } else if (item.classification === 'EXPENSE') {
      if (item.category) {
        ExpenseList.navigateToWithCategory(router, { category: item.category });
      } else {
        ExpenseList.navigateToWithSourceType(router, { sourceType: item.sourceType });
      }
    } else if (item.classification === 'PAYROLL') {
      const d = new Date(item.date);
      PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, { 
        periodYear: d.getFullYear().toString(), 
        periodMonth: (d.getMonth() + 1).toString() 
      });
    }
  };

  useEffect(() => {
    setDateInputStart(actualStartDate);
    setDateInputEnd(actualEndDate);
  }, [actualStartDate, actualEndDate]);

  useEffect(() => {
    let active = true;
    const fetchSummaryData = async () => {
      setIsSummaryLoading(true);
      try {
        const data = await getProfitLossSummary({ startDate: actualStartDate, endDate: actualEndDate });
        if (active) setSummary(data);
      } catch (error: any) {
        if (active) toast.error(error.message);
      } finally {
        if (active) setIsSummaryLoading(false);
      }
    };
    fetchSummaryData();
    return () => { active = false; };
  }, [actualStartDate, actualEndDate]);

  useEffect(() => {
    let active = true;
    const fetchChart = async () => {
      setIsChartLoading(true);
      try {
        const data = await getProfitLossChartData({ startDate: actualStartDate, endDate: actualEndDate, groupBy });
        if (active) setChartData(data);
      } catch (error: any) {
        if (active) toast.error(error.message);
      } finally {
        if (active) setIsChartLoading(false);
      }
    };
    fetchChart();
    return () => { active = false; };
  }, [actualStartDate, actualEndDate, groupBy]);

  useEffect(() => {
    let active = true;
    const fetchTransactions = async () => {
      setIsTransactionsLoading(true);
      try {
        const data = await getProfitLossTransactions({
          startDate: actualStartDate,
          endDate: actualEndDate,
          classification: filterClassification === 'ALL' ? undefined : filterClassification,
          category: filterCategory === 'ALL' ? undefined : filterCategory,
          sourceType: filterSourceType === 'ALL' ? undefined : filterSourceType,
          keyword: keyword || undefined,
          page,
          pageSize
        });
        if (active) setTransactionsData(data);
      } catch (error: any) {
        if (active) toast.error(error.message);
      } finally {
        if (active) setIsTransactionsLoading(false);
      }
    };
    fetchTransactions();
    return () => { active = false; };
  }, [actualStartDate, actualEndDate, filterClassification, filterCategory, filterSourceType, keyword, page, pageSize]);

  return {
    state: {
      dateInputStart,
      dateInputEnd,
      groupBy,
      filterClassification,
      filterCategory,
      filterSourceType,
      tempKeyword,
      page,
      pageSize,
      summary,
      chartData,
      transactionsData,
      isSummaryLoading,
      isChartLoading,
      isTransactionsLoading,
    },
    handlers: {
      setDateInputStart,
      setDateInputEnd,
      handleApplyDateRange,
      handleKeywordChange,
      handleCompositionStart,
      handleCompositionEnd,
      navigateToRelatedPage,
      setGroupBy,
      setFilterClassification: (val) => { setFilterClassification(val); setPage(1); },
      setFilterCategory: (val) => { setFilterCategory(val); setPage(1); },
      setFilterSourceType: (val) => { setFilterSourceType(val); setPage(1); },
      handlePrevPage: () => setPage(p => p - 1),
      handleNextPage: () => setPage(p => p + 1),
    }
  };
};
