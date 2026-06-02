'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SalesReports, ProfitLossReport, CustomerDetail, FinalProductDetail } from '@/backend/route-params';
import type { 
  GetDashboardSummaryOutput,
  GetRevenueTimelineOutput,
  GetProductRevenueListOutput,
  GetCustomerRevenueListOutput
} from '@/backend/actions/SalesReports';
import { 
  getDashboardSummary, 
  getRevenueTimeline, 
  getProductRevenueList, 
  getCustomerRevenueList 
} from '@/backend/actions/SalesReports';
import { toast } from "sonner";

export interface SalesReportsState {
  /** 开始日期过滤值 */
  filterStart: string;
  /** 结束日期过滤值 */
  filterEnd: string;
  /** 是否启用期间对比 */
  enableComparison: boolean;
  /** 对比开始日期过滤值 */
  filterCompStart: string;
  /** 对比结束日期过滤值 */
  filterCompEnd: string;
  /** 概览数据 */
  summary: GetDashboardSummaryOutput | null;
  /** 时间轴数据 */
  timeline: GetRevenueTimelineOutput | null;
  /** 概览加载状态 */
  loadingSummary: boolean;
  /** 产品维度数据 */
  productsData: GetProductRevenueListOutput | null;
  /** 产品当前页码 */
  productPage: number;
  /** 产品数据加载状态 */
  loadingProducts: boolean;
  /** 客户维度数据 */
  customersData: GetCustomerRevenueListOutput | null;
  /** 客户当前页码 */
  customerPage: number;
  /** 客户数据加载状态 */
  loadingCustomers: boolean;
  /** 每页数量 */
  PAGE_SIZE: number;
  /** 实际生效的过滤参数 */
  actualParams: {
    start: string;
    end: string;
    compStart: string | undefined;
    compEnd: string | undefined;
    hasComparison: boolean;
  };
}

export interface SalesReportsHandlers {
  /** 设置开始日期 */
  setFilterStart: (val: string) => void;
  /** 设置结束日期 */
  setFilterEnd: (val: string) => void;
  /** 设置是否对比 */
  setEnableComparison: (val: boolean) => void;
  /** 设置对比开始日期 */
  setFilterCompStart: (val: string) => void;
  /** 设置对比结束日期 */
  setFilterCompEnd: (val: string) => void;
  /** 应用过滤条件 */
  handleApplyFilters: () => void;
  /** 产品分页切换 */
  handleProductPageChange: (newPage: number) => void;
  /** 客户分页切换 */
  handleCustomerPageChange: (newPage: number) => void;
  /** 跳转至利润表 */
  navigateToProfitLoss: () => void;
  /** 跳转至产品详情 */
  navigateToProductDetail: (id: string) => void;
  /** 跳转至客户详情 */
  navigateToCustomerDetail: (customerId: string) => void;
}

export const useSalesReports = (): { state: SalesReportsState, handlers: SalesReportsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = SalesReports.getParams(searchParams);
  const PAGE_SIZE = 10;

  // ===== 计算实际生效的过滤条件 =====
  const actualParams = useMemo(() => {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const defaultStart = firstDay.toISOString().split('T')[0];
    const defaultEnd = today.toISOString().split('T')[0];

    return {
      start: urlParams.startDate || defaultStart,
      end: urlParams.endDate || defaultEnd,
      compStart: urlParams.comparisonStartDate || undefined,
      compEnd: urlParams.comparisonEndDate || undefined,
      hasComparison: !!(urlParams.comparisonStartDate && urlParams.comparisonEndDate)
    };
  }, [urlParams.startDate, urlParams.endDate, urlParams.comparisonStartDate, urlParams.comparisonEndDate]);

  // ===== 状态管理 =====
  const [filterStart, setFilterStart] = useState(actualParams.start);
  const [filterEnd, setFilterEnd] = useState(actualParams.end);
  const [enableComparison, setEnableComparison] = useState(actualParams.hasComparison);
  const [filterCompStart, setFilterCompStart] = useState(actualParams.compStart || '');
  const [filterCompEnd, setFilterCompEnd] = useState(actualParams.compEnd || '');

  const [summary, setSummary] = useState<GetDashboardSummaryOutput | null>(null);
  const [timeline, setTimeline] = useState<GetRevenueTimelineOutput | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);

  const [productsData, setProductsData] = useState<GetProductRevenueListOutput | null>(null);
  const [productPage, setProductPage] = useState(1);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [customersData, setCustomersData] = useState<GetCustomerRevenueListOutput | null>(null);
  const [customerPage, setCustomerPage] = useState(1);
  const [loadingCustomers, setLoadingCustomers] = useState(true);

  // 监听 URL 变化同步到表单
  useEffect(() => {
    setFilterStart(actualParams.start);
    setFilterEnd(actualParams.end);
    setEnableComparison(actualParams.hasComparison);
    setFilterCompStart(actualParams.compStart || '');
    setFilterCompEnd(actualParams.compEnd || '');
  }, [actualParams]);

  // ===== 数据获取逻辑 =====
  const fetchSummaryAndTimeline = useCallback(async () => {
    try {
      setLoadingSummary(true);
      const summaryRes = await getDashboardSummary({
        start_date: actualParams.start,
        end_date: actualParams.end,
        comparison_start_date: actualParams.compStart,
        comparison_end_date: actualParams.compEnd
      });
      setSummary(summaryRes);

      const timelineRes = await getRevenueTimeline({
        start_date: actualParams.start,
        end_date: actualParams.end,
        comparison_start_date: actualParams.compStart,
        comparison_end_date: actualParams.compEnd
      });
      setTimeline(timelineRes);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingSummary(false);
    }
  }, [actualParams.start, actualParams.end, actualParams.compStart, actualParams.compEnd]);

  const fetchProducts = useCallback(async (page: number) => {
    try {
      setLoadingProducts(true);
      const res = await getProductRevenueList({
        start_date: actualParams.start,
        end_date: actualParams.end,
        page,
        page_size: PAGE_SIZE
      });
      setProductsData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProducts(false);
    }
  }, [actualParams.start, actualParams.end]);

  const fetchCustomers = useCallback(async (page: number) => {
    try {
      setLoadingCustomers(true);
      const res = await getCustomerRevenueList({
        start_date: actualParams.start,
        end_date: actualParams.end,
        page,
        page_size: PAGE_SIZE
      });
      setCustomersData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingCustomers(false);
    }
  }, [actualParams.start, actualParams.end]);

  useEffect(() => {
    fetchSummaryAndTimeline();
  }, [fetchSummaryAndTimeline]);

  useEffect(() => {
    setProductPage(1);
    fetchProducts(1);
  }, [fetchProducts]);

  useEffect(() => {
    setCustomerPage(1);
    fetchCustomers(1);
  }, [fetchCustomers]);

  // ===== Handlers =====
  const handleApplyFilters = () => {
    if (enableComparison && (!filterCompStart || !filterCompEnd)) {
      toast.error("Please provide comparison dates");
      return;
    }

    if (enableComparison) {
      SalesReports.navigateToWithComparisonRange(router, {
        startDate: filterStart,
        endDate: filterEnd,
        comparisonStartDate: filterCompStart,
        comparisonEndDate: filterCompEnd
      });
    } else {
      SalesReports.navigateToWithDateRange(router, {
        startDate: filterStart,
        endDate: filterEnd
      });
    }
  };

  const handleProductPageChange = (newPage: number) => {
    setProductPage(newPage);
    fetchProducts(newPage);
  };

  const handleCustomerPageChange = (newPage: number) => {
    setCustomerPage(newPage);
    fetchCustomers(newPage);
  };

  const navigateToProfitLoss = () => {
    ProfitLossReport.navigateToWithDateRange(router, { 
      startDate: actualParams.start, 
      endDate: actualParams.end 
    });
  };

  const navigateToProductDetail = (id: string) => {
    FinalProductDetail.navigateToWithId(router, { id });
  };

  const navigateToCustomerDetail = (customerId: string) => {
    CustomerDetail.navigateToWithCustomerId(router, { customerId });
  };

  return {
    state: {
      filterStart,
      filterEnd,
      enableComparison,
      filterCompStart,
      filterCompEnd,
      summary,
      timeline,
      loadingSummary,
      productsData,
      productPage,
      loadingProducts,
      customersData,
      customerPage,
      loadingCustomers,
      PAGE_SIZE,
      actualParams
    },
    handlers: {
      setFilterStart,
      setFilterEnd,
      setEnableComparison,
      setFilterCompStart,
      setFilterCompEnd,
      handleApplyFilters,
      handleProductPageChange,
      handleCustomerPageChange,
      navigateToProfitLoss,
      navigateToProductDetail,
      navigateToCustomerDetail
    }
  };
};
