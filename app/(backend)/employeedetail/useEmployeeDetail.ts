'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EmployeeDetail, EmployeeEdit, AttendanceRecords, PayrollDetail } from '@/backend/route-params';
import {
  getEmployeeDetail,
  getEmployeeMonthlyKpi,
  getEmployeeRecentAttendance,
  getEmployeePayrollHistory,
  updateEmployeeStatus
} from '@/backend/actions/EmployeeDetail';
import type {
  EmployeeStatus,
  AttendanceStatus,
  AttendanceMethod,
  PayrollPaymentStatus,
  EmployeeProfile,
  EmployeeMonthlyKpiOutput,
  AttendanceRecordItem,
  PayrollHistoryItem
} from '@/backend/actions/EmployeeDetail';
import { toast } from "sonner";

// ===== Enumeration Mappings =====
const EMPLOYEE_STATUS_LABELS: Record<EmployeeStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  TERMINATED: 'Terminated',
  ON_LEAVE: 'On Leave',
};

const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave',
};

const ATTENDANCE_METHOD_LABELS: Record<AttendanceMethod, string> = {
  MANUAL: 'Manual',
  QR: 'QR Scan',
  SELF_SERVICE: 'Self Service',
};

const PAYROLL_STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid',
};

export interface EmployeeDetailState {
  /** 员工详情数据 */
  detail: EmployeeProfile | null;
  /** 每月 KPI 数据 */
  kpi: EmployeeMonthlyKpiOutput | null;
  /** 出勤记录列表数据 */
  attendanceData: { list: AttendanceRecordItem[], total: number } | null;
  /** 薪酬历史列表数据 */
  payrollData: { list: PayrollHistoryItem[], total: number } | null;
  /** 详情加载状态 */
  loadingDetail: boolean;
  /** KPI 加载状态 */
  loadingKpi: boolean;
  /** 出勤加载状态 */
  loadingAttendance: boolean;
  /** 薪酬加载状态 */
  loadingPayroll: boolean;
  /** 出勤当前页码 */
  attendancePage: number;
  /** 薪酬当前页码 */
  payrollPage: number;
  /** 每页条数 */
  pageSize: number;
  /** 是否显示敏感数据 */
  showSensitive: boolean;
  /** 状态切换弹窗开关 */
  statusDialogOpen: boolean;
  /** 目标更新状态 */
  targetStatus: EmployeeStatus | null;
  /** 状态更新中 */
  updatingStatus: boolean;
  /** 员工是否为非活跃或已解雇 */
  isInactiveOrTerminated: boolean;
  /** 状态字典映射 */
  labels: {
    employeeStatus: Record<EmployeeStatus, string>;
    attendanceStatus: Record<AttendanceStatus, string>;
    attendanceMethod: Record<AttendanceMethod, string>;
    payrollStatus: Record<PayrollPaymentStatus, string>;
  };
}

export interface EmployeeDetailHandlers {
  /** 页面初始化/刷新详情 */
  loadDetail: () => Promise<void>;
  /** 跳转至编辑页面 */
  handleEditProfile: () => void;
  /** 下载二维码 */
  handleDownloadQr: () => void;
  /** 打开状态修改弹窗 */
  handleOpenStatusDialog: (status: EmployeeStatus) => void;
  /** 确认更新员工状态 */
  handleConfirmStatusUpdate: () => Promise<void>;
  /** 切换敏感数据展示 */
  handleToggleSensitiveData: () => void;
  /** 查看完整出勤记录 */
  handleViewFullAttendance: () => void;
  /** 查看薪酬详情 */
  handleViewPayrollDetail: (payrollId: string) => void;
  /** 格式化金额 */
  formatCurrency: (amount: number | undefined | null) => string;
  /** 提取日期字符串 */
  extractDate: (isoString: string | null | undefined) => string;
  /** 提取时间字符串 */
  extractTime: (isoString: string | null | undefined) => string;
  /** 设置出勤页码 */
  setAttendancePage: React.Dispatch<React.SetStateAction<number>>;
  /** 设置薪酬页码 */
  setPayrollPage: React.Dispatch<React.SetStateAction<number>>;
  /** 设置状态弹窗开关 */
  setStatusDialogOpen: (open: boolean) => void;
}

export const useEmployeeDetail = (): { state: EmployeeDetailState, handlers: EmployeeDetailHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { employeeId } = EmployeeDetail.getParams(searchParams);

  // ===== State =====
  const [detail, setDetail] = useState<EmployeeProfile | null>(null);
  const [kpi, setKpi] = useState<EmployeeMonthlyKpiOutput | null>(null);
  const [attendanceData, setAttendanceData] = useState<{ list: AttendanceRecordItem[], total: number } | null>(null);
  const [payrollData, setPayrollData] = useState<{ list: PayrollHistoryItem[], total: number } | null>(null);

  const [loadingDetail, setLoadingDetail] = useState(true);
  const [loadingKpi, setLoadingKpi] = useState(true);
  const [loadingAttendance, setLoadingAttendance] = useState(true);
  const [loadingPayroll, setLoadingPayroll] = useState(true);

  const [attendancePage, setAttendancePage] = useState(1);
  const [payrollPage, setPayrollPage] = useState(1);
  const pageSize = 10;

  const [showSensitive, setShowSensitive] = useState(false);

  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [targetStatus, setTargetStatus] = useState<EmployeeStatus | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // ===== Data Fetching Methods =====
  const loadDetail = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingDetail(true);
      const data = await getEmployeeDetail({ employeeId });
      setDetail(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load employee details");
    } finally {
      setLoadingDetail(false);
    }
  }, [employeeId]);

  const loadKpi = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingKpi(true);
      const data = await getEmployeeMonthlyKpi({ employeeId });
      setKpi(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load monthly KPI");
    } finally {
      setLoadingKpi(false);
    }
  }, [employeeId]);

  const loadAttendance = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingAttendance(true);
      const data = await getEmployeeRecentAttendance({ employeeId, page: attendancePage, pageSize });
      setAttendanceData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load attendance records");
    } finally {
      setLoadingAttendance(false);
    }
  }, [employeeId, attendancePage]);

  const loadPayroll = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingPayroll(true);
      const data = await getEmployeePayrollHistory({ employeeId, page: payrollPage, pageSize });
      setPayrollData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load payroll history");
    } finally {
      setLoadingPayroll(false);
    }
  }, [employeeId, payrollPage]);

  // ===== Effects =====
  useEffect(() => {
    loadDetail();
    loadKpi();
  }, [loadDetail, loadKpi]);

  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);

  useEffect(() => {
    loadPayroll();
  }, [loadPayroll]);

  // ===== Handlers =====
  const handleEditProfile = useCallback(() => {
    if (employeeId) {
      EmployeeEdit.navigateToWithEmployeeId(router, { employeeId });
    }
  }, [employeeId, router]);

  const handleDownloadQr = useCallback(() => {
    toast.success("QR Code download initiated");
  }, []);

  const handleOpenStatusDialog = useCallback((status: EmployeeStatus) => {
    setTargetStatus(status);
    setStatusDialogOpen(true);
  }, []);

  const handleConfirmStatusUpdate = useCallback(async () => {
    if (!employeeId || !targetStatus) return;
    try {
      setUpdatingStatus(true);
      await updateEmployeeStatus({ employeeId, status: targetStatus });
      toast.success("Status updated successfully");
      setStatusDialogOpen(false);
      loadDetail();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  }, [employeeId, targetStatus, loadDetail]);

  const handleToggleSensitiveData = useCallback(() => {
    setShowSensitive(prev => !prev);
  }, []);

  const handleViewFullAttendance = useCallback(() => {
    if (employeeId) {
      AttendanceRecords.navigateToWithEmployeeId(router, { employeeId });
    }
  }, [employeeId, router]);

  const handleViewPayrollDetail = useCallback((payrollId: string) => {
    PayrollDetail.navigateToWithPayrollId(router, { payrollId });
  }, [router]);

  const formatCurrency = useCallback((amount: number | undefined | null) => {
    if (amount === undefined || amount === null) return '-';
    return showSensitive ? amount.toFixed(2) : '***';
  }, [showSensitive]);

  const extractDate = useCallback((isoString: string | null | undefined) => {
    if (!isoString) return '-';
    return isoString.substring(0, 10);
  }, []);

  const extractTime = useCallback((isoString: string | null | undefined) => {
    if (!isoString) return '-';
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return '-';
    return date.toISOString().substring(11, 16);
  }, []);

  const isInactiveOrTerminated = useMemo(() => {
    return detail?.employee_status === 'INACTIVE' || detail?.employee_status === 'TERMINATED';
  }, [detail]);

  const state: EmployeeDetailState = {
    detail,
    kpi,
    attendanceData,
    payrollData,
    loadingDetail,
    loadingKpi,
    loadingAttendance,
    loadingPayroll,
    attendancePage,
    payrollPage,
    pageSize,
    showSensitive,
    statusDialogOpen,
    targetStatus,
    updatingStatus,
    isInactiveOrTerminated,
    labels: {
      employeeStatus: EMPLOYEE_STATUS_LABELS,
      attendanceStatus: ATTENDANCE_STATUS_LABELS,
      attendanceMethod: ATTENDANCE_METHOD_LABELS,
      payrollStatus: PAYROLL_STATUS_LABELS,
    }
  };

  const handlers: EmployeeDetailHandlers = {
    loadDetail,
    handleEditProfile,
    handleDownloadQr,
    handleOpenStatusDialog,
    handleConfirmStatusUpdate,
    handleToggleSensitiveData,
    handleViewFullAttendance,
    handleViewPayrollDetail,
    formatCurrency,
    extractDate,
    extractTime,
    setAttendancePage,
    setPayrollPage,
    setStatusDialogOpen
  };

  return { state, handlers };
};
