'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollReports, PayrollList, PayrollDetail } from '@/backend/route-params';
import type { 
  PayrollPaymentStatus, 
  GetPayrollDashboardOutput, 
  PendingPayrollItem 
} from '@/backend/actions/PayrollReports';
import { 
  getPayrollDashboardData, 
  getPendingPayrollList 
} from '@/backend/actions/PayrollReports';
import { toast } from "sonner";

// Inner Constants
const PAGE_SIZE = 10;
const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 10 }, (_, i) => (CURRENT_YEAR - 5 + i).toString());
const MONTH_OPTIONS = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
const PAYMENT_STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid',
};

export interface PayrollReportsState {
  /** 当前选中的年份 */
  activeYear: number;
  /** 当前选中的月份 */
  activeMonth: number;
  /** 仪表盘统计数据 */
  dashboardData: GetPayrollDashboardOutput | null;
  /** 仪表盘加载状态 */
  isLoadingDashboard: boolean;
  /** 待支付列表数据 */
  pendingList: PendingPayrollItem[];
  /** 待支付总数 */
  pendingTotal: number;
  /** 列表加载状态 */
  isLoadingList: boolean;
  /** 当前页码 */
  page: number;
  /** 总页数 */
  totalPages: number;
  /** 可选年份列表 */
  yearOptions: string[];
  /** 可选月份列表 */
  monthOptions: string[];
  /** 支付状态标签映射 */
  paymentStatusLabels: Record<PayrollPaymentStatus, string>;
}

export interface PayrollReportsHandlers {
  /** 处理年份切换 */
  handleYearChange: (val: string) => void;
  /** 处理月份切换 */
  handleMonthChange: (val: string) => void;
  /** 重置所有筛选条件 */
  handleResetFilters: () => void;
  /** 导出报告 */
  handleExportDummy: () => void;
  /** 跳转至全局薪资列表 */
  handleNavigateToGlobalList: () => void;
  /** 跳转至当前周期的薪资列表 */
  handleNavigateToPeriodList: () => void;
  /** 查看部门员工薪资 */
  handleViewStaff: (departmentName: string) => void;
  /** 跳转至待支付筛选列表 */
  handleNavigateToPendingList: () => void;
  /** 查看薪资详情 */
  handleViewDetail: (payrollId: string) => void;
  /** 查看员工薪资历史 */
  handleViewHistory: (employeeCode: string) => void;
  /** 上一页 */
  handlePrevPage: () => void;
  /** 下一页 */
  handleNextPage: () => void;
}

export const usePayrollReports = (): { state: PayrollReportsState, handlers: PayrollReportsHandlers } => {
  const router = useRouter();
  const sp = useSearchParams();
  const params = PayrollReports.getParams(sp);

  // ===== State =====
  const activeYear = useMemo(() => params.periodYear ? parseInt(params.periodYear, 10) : CURRENT_YEAR, [params.periodYear]);
  const activeMonth = useMemo(() => params.periodMonth ? parseInt(params.periodMonth, 10) : new Date().getMonth() + 1, [params.periodMonth]);

  const [dashboardData, setDashboardData] = useState<GetPayrollDashboardOutput | null>(null);
  const [isLoadingDashboard, setIsLoadingDashboard] = useState<boolean>(true);

  const [pendingList, setPendingList] = useState<PendingPayrollItem[]>([]);
  const [pendingTotal, setPendingTotal] = useState<number>(0);
  const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);

  // Reset page when period filters change
  useEffect(() => {
    setPage(1);
  }, [activeYear, activeMonth]);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const fetchDashboard = async () => {
      setIsLoadingDashboard(true);
      try {
        const data = await getPayrollDashboardData({ 
          period_year: activeYear, 
          period_month: activeMonth 
        });
        if (isMounted) setDashboardData(data);
      } catch (error: any) {
        toast.error(error.message || "Failed to load dashboard metrics");
      } finally {
        if (isMounted) setIsLoadingDashboard(false);
      }
    };
    fetchDashboard();
    return () => { isMounted = false; };
  }, [activeYear, activeMonth]);

  useEffect(() => {
    let isMounted = true;
    const fetchPendingList = async () => {
      setIsLoadingList(true);
      try {
        const data = await getPendingPayrollList({ 
          period_year: activeYear, 
          period_month: activeMonth,
          page,
          page_size: PAGE_SIZE
        });
        if (isMounted) {
          setPendingList(data.list);
          setPendingTotal(data.total);
        }
      } catch (error: any) {
        toast.error(error.message || "Failed to load pending payments");
      } finally {
        if (isMounted) setIsLoadingList(false);
      }
    };
    fetchPendingList();
    return () => { isMounted = false; };
  }, [activeYear, activeMonth, page]);

  // ===== Handlers =====
  const handleYearChange = useCallback((val: string) => {
    PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, { 
      periodYear: val, 
      periodMonth: activeMonth.toString() 
    });
  }, [router, activeMonth]);

  const handleMonthChange = useCallback((val: string) => {
    PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, { 
      periodYear: activeYear.toString(), 
      periodMonth: val 
    });
  }, [router, activeYear]);

  const handleResetFilters = useCallback(() => {
    PayrollReports.navigateTo(router);
  }, [router]);

  const handleExportDummy = useCallback(() => {
    toast.success("Report export initiated.");
  }, []);

  const handleNavigateToGlobalList = useCallback(() => {
    PayrollList.navigateTo(router);
  }, [router]);

  const handleNavigateToPeriodList = useCallback(() => {
    PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, { 
      periodYear: activeYear.toString(), 
      periodMonth: activeMonth.toString() 
    });
  }, [router, activeYear, activeMonth]);

  const handleViewStaff = useCallback((departmentName: string) => {
    PayrollList.navigateToWithDepartment(router, { department: departmentName });
  }, [router]);

  const handleNavigateToPendingList = useCallback(() => {
    PayrollList.navigateToWithPaymentStatus(router, { paymentStatus: 'UNPAID' });
  }, [router]);

  const handleViewDetail = useCallback((payrollId: string) => {
    PayrollDetail.navigateToWithPayrollId(router, { payrollId });
  }, [router]);

  const handleViewHistory = useCallback((employeeCode: string) => {
    PayrollList.navigateToWithEmployeeId(router, { employeeId: employeeCode });
  }, [router]);

  const handlePrevPage = useCallback(() => {
    setPage(p => p - 1);
  }, []);

  const handleNextPage = useCallback(() => {
    setPage(p => p + 1);
  }, []);

  const totalPages = Math.ceil(pendingTotal / PAGE_SIZE) || 1;

  const state: PayrollReportsState = {
    activeYear,
    activeMonth,
    dashboardData,
    isLoadingDashboard,
    pendingList,
    pendingTotal,
    isLoadingList,
    page,
    totalPages,
    yearOptions: YEAR_OPTIONS,
    monthOptions: MONTH_OPTIONS,
    paymentStatusLabels: PAYMENT_STATUS_LABELS
  };

  const handlers: PayrollReportsHandlers = {
    handleYearChange,
    handleMonthChange,
    handleResetFilters,
    handleExportDummy,
    handleNavigateToGlobalList,
    handleNavigateToPeriodList,
    handleViewStaff,
    handleNavigateToPendingList,
    handleViewDetail,
    handleViewHistory,
    handlePrevPage,
    handleNextPage
  };

  return { state, handlers };
};
