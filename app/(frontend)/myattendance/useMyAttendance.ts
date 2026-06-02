'use client'

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { MyAttendance } from '@/frontend/route-params';

import type {
  GetMyAttendanceDashboardOutput,
  GetMyAttendanceHistoryOutput,
  AttendanceStatus,
  AttendanceMethod
} from '@/frontend/actions/MyAttendance';

import {
  getMyAttendanceDashboard,
  getMyAttendanceHistory,
  checkIn,
  checkOut
} from '@/frontend/actions/MyAttendance';

// Filter fields definition
export type FilterFormFields = {
  month: string;
  startDate: string;
  endDate: string;
};

// Export States
export interface MyAttendanceState {
  /** 仪表盘概览数据 */
  dashboardData: GetMyAttendanceDashboardOutput | null;
  /** 历史考勤数据 */
  historyData: GetMyAttendanceHistoryOutput | null;
  /** 仪表盘加载状态 */
  isDashboardLoading: boolean;
  /** 历史记录加载状态 */
  isHistoryLoading: boolean;
  /** 签到/签退操作执行状态 */
  isActionLoading: boolean;
  /** 筛选表单数据 */
  filterForm: FilterFormFields;
  /** 是否允许签到 */
  canCheckIn: boolean;
  /** 是否允许签退 */
  canCheckOut: boolean;
}

// Export Handlers
export interface MyAttendanceHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => void;
  /** 执行签到操作 */
  handleCheckIn: () => Promise<void>;
  /** 执行签退操作 */
  handleCheckOut: () => Promise<void>;
  /** 应用月份筛选 */
  applyMonthFilter: () => void;
  /** 应用日期范围筛选 */
  applyDateRangeFilter: () => void;
  /** 清除所有筛选条件 */
  clearFilters: () => void;
  /** 重新加载仪表盘数据 */
  loadDashboard: () => void;
}

export const useMyAttendance = (): { state: MyAttendanceState, handlers: MyAttendanceHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const getParams = MyAttendance.getParams;
  const params = getParams(searchParams);

  // ===== State =====
  const [dashboardData, setDashboardData] = useState<GetMyAttendanceDashboardOutput | null>(null);
  const [historyData, setHistoryData] = useState<GetMyAttendanceHistoryOutput | null>(null);
  
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  
  const [isActionLoading, setIsActionLoading] = useState(false);

  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    month: params.month || '',
    startDate: params.startDate || '',
    endDate: params.endDate || ''
  });

  const isComposingRef = useRef(false);

  // ===== Logic/Actions =====
  const loadDashboard = useCallback(async () => {
    setIsDashboardLoading(true);
    try {
      const data = await getMyAttendanceDashboard();
      setDashboardData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load dashboard');
    } finally {
      setIsDashboardLoading(false);
    }
  }, []);

  const loadHistory = useCallback(async () => {
    setIsHistoryLoading(true);
    try {
      const data = await getMyAttendanceHistory({
        month: params.month || undefined,
        startDate: params.startDate || undefined,
        endDate: params.endDate || undefined
      });
      setHistoryData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load history');
    } finally {
      setIsHistoryLoading(false);
    }
  }, [params.month, params.startDate, params.endDate]);

  const handleFormFieldChange = <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckIn = async () => {
    setIsActionLoading(true);
    try {
      await checkIn();
      toast.success('Checked in successfully.');
      loadDashboard();
      loadHistory();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Check-in failed');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setIsActionLoading(true);
    try {
      await checkOut();
      toast.success('Checked out successfully.');
      loadDashboard();
      loadHistory();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Check-out failed');
    } finally {
      setIsActionLoading(false);
    }
  };

  const applyMonthFilter = () => {
    if (filterForm.month) {
      MyAttendance.navigateToWithMonth(router, { month: filterForm.month });
    } else {
      MyAttendance.navigateToDefault(router);
    }
  };

  const applyDateRangeFilter = () => {
    if (filterForm.startDate && filterForm.endDate) {
      MyAttendance.navigateToWithDateRange(router, { 
        startDate: filterForm.startDate, 
        endDate: filterForm.endDate 
      });
    } else {
      toast.error('Please select both start and end dates.');
    }
  };

  const clearFilters = () => {
    setFilterForm({ month: '', startDate: '', endDate: '' });
    MyAttendance.navigateToDefault(router);
  };

  // ===== Effects =====
  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    setFilterForm({
      month: params.month || '',
      startDate: params.startDate || '',
      endDate: params.endDate || ''
    });
  }, [params.month, params.startDate, params.endDate]);

  // ===== Derived State =====
  const canCheckIn = dashboardData?.todayStatus.attendance_id === null;
  const canCheckOut = dashboardData?.todayStatus.attendance_id !== null && dashboardData?.todayStatus.attendance_checkOutAt === null;

  return {
    state: {
      dashboardData,
      historyData,
      isDashboardLoading,
      isHistoryLoading,
      isActionLoading,
      filterForm,
      canCheckIn,
      canCheckOut
    },
    handlers: {
      handleFormFieldChange,
      handleCheckIn,
      handleCheckOut,
      applyMonthFilter,
      applyDateRangeFilter,
      clearFilters,
      loadDashboard
    }
  };
};
