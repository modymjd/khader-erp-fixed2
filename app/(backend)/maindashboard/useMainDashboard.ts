'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

// Imports from actions
import {
  getDashboardKPIs,
  getSalesVsExpensesChart,
  getRecentPaymentActivity,
  getInventoryAlerts,
  getOrderWorkflowSummary,
  getFloorOperationsSnapshot
} from '@/backend/actions/MainDashboard';
import type {
  DashboardKPIs,
  ChartDataPoint,
  PaymentActivityItem,
  InventoryAlertItem,
  OrderWorkflowItem,
  AttendanceSnapshot,
  ProductionSnapshotItem,
  DashboardOrderStatus
} from '@/backend/actions/MainDashboard';

// Imports from route-params
import {
  MainDashboard,
  CustomerList,
  OrderList,
  RawMaterialList,
  MaterialPurchaseList,
  FinalProductList,
  InventoryMovementLog,
  SupplierList,
  EmployeeList,
  AttendanceDashboard,
  AttendanceRecords,
  PayrollList,
  ProductionOrderList,
  DamagedInventoryList,
  ReturnList,
  ExpenseList,
  RevenueList,
  SalesReports,
  InventoryReports,
  PayrollReports,
  ProfitLossReport,
  Notifications,
  GeneralSettings,
  UserManagement,
  AccessRequests,
  SecuritySettings,
  AuditLogs,
  BackupRestore
} from '@/backend/route-params';

export interface MainDashboardState {
  /** 本地开始日期输入 */
  localStartDate: string;
  /** 本地结束日期输入 */
  localEndDate: string;
  /** 解析后的日期范围 */
  resolvedDates: { startDate: string; endDate: string };
  /** KPI 数据 */
  kpis: DashboardKPIs | null;
  /** KPI 加载状态 */
  kpisLoading: boolean;
  /** 图表数据 */
  chartData: ChartDataPoint[];
  /** 图表加载状态 */
  chartLoading: boolean;
  /** 支付活动流 */
  paymentFeed: PaymentActivityItem[];
  /** 支付加载状态 */
  paymentLoading: boolean;
  /** 库存警报列表 */
  inventoryAlerts: InventoryAlertItem[];
  /** 警报加载状态 */
  alertsLoading: boolean;
  /** 订单工作流摘要 */
  orderWorkflow: OrderWorkflowItem[];
  /** 工作流加载状态 */
  workflowLoading: boolean;
  /** 出勤快照 */
  attendance: AttendanceSnapshot | null;
  /** 生产快照列表 */
  production: ProductionSnapshotItem[];
  /** 现场运营加载状态 */
  floorLoading: boolean;
}

export interface MainDashboardHandlers {
  /** 设置本地开始日期 */
  setLocalStartDate: (val: string) => void;
  /** 设置本地结束日期 */
  setLocalEndDate: (val: string) => void;
  /** 应用日期筛选 */
  handleApplyDates: () => void;
  /** 导航至订单详情 */
  viewOrderStatus: (status: DashboardOrderStatus) => void;
  /** 处理库存补充导航 */
  handleReplenish: (alert: InventoryAlertItem) => void;
  /** 各种路由跳转处理函数集合 */
  navigation: {
    toCustomerList: (filters?: any) => void;
    toOrderList: () => void;
    toReturnList: (params?: any) => void;
    toSupplierList: (params?: any) => void;
    toRawMaterialList: (params?: any) => void;
    toMaterialPurchaseList: (params?: any) => void;
    toFinalProductList: (params?: any) => void;
    toInventoryMovementLog: (params?: any) => void;
    toDamagedInventoryList: (params?: any) => void;
    toProductionOrderList: (params?: any) => void;
    toEmployeeList: (params?: any) => void;
    toAttendanceDashboard: () => void;
    toAttendanceRecords: (params?: any) => void;
    toPayrollList: (params?: any) => void;
    toExpenseList: (params?: any) => void;
    toRevenueList: (params?: any) => void;
    toSalesReports: (params?: any) => void;
    toInventoryReports: (params?: any) => void;
    toPayrollReports: (params?: any) => void;
    toProfitLossReport: (params?: any) => void;
    toNotifications: (params?: any) => void;
    toGeneralSettings: () => void;
    toUserManagement: (params?: any) => void;
    toAccessRequests: (params?: any) => void;
    toSecuritySettings: () => void;
    toAuditLogs: (params?: any) => void;
    toBackupRestore: (params?: any) => void;
  };
}

export const useMainDashboard = (): { state: MainDashboardState; handlers: MainDashboardHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const params = MainDashboard.getParams(searchParams);
  
  const resolvedDates = useMemo(() => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
    return {
      startDate: params.startDate || firstDay,
      endDate: params.endDate || lastDay
    };
  }, [params.startDate, params.endDate]);

  const [localStartDate, setLocalStartDate] = useState(resolvedDates.startDate);
  const [localEndDate, setLocalEndDate] = useState(resolvedDates.endDate);

  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [kpisLoading, setKpisLoading] = useState(true);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [chartLoading, setChartLoading] = useState(true);
  const [paymentFeed, setPaymentFeed] = useState<PaymentActivityItem[]>([]);
  const [paymentLoading, setPaymentLoading] = useState(true);
  const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlertItem[]>([]);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [orderWorkflow, setOrderWorkflow] = useState<OrderWorkflowItem[]>([]);
  const [workflowLoading, setWorkflowLoading] = useState(true);
  const [attendance, setAttendance] = useState<AttendanceSnapshot | null>(null);
  const [production, setProduction] = useState<ProductionSnapshotItem[]>([]);
  const [floorLoading, setFloorLoading] = useState(true);

  const loadDateDependentData = useCallback(async (start: string, end: string) => {
    setKpisLoading(true);
    setChartLoading(true);
    try {
      const kpiRes = await getDashboardKPIs({ startDate: start, endDate: end });
      setKpis(kpiRes.kpis);
      const chartRes = await getSalesVsExpensesChart({ startDate: start, endDate: end });
      setChartData(chartRes.chartData);
    } catch (error) {
      toast.error('Failed to load date-dependent dashboard data');
    } finally {
      setKpisLoading(false);
      setChartLoading(false);
    }
  }, []);

  const loadStaticData = useCallback(async () => {
    setPaymentLoading(true);
    setAlertsLoading(true);
    setWorkflowLoading(true);
    setFloorLoading(true);
    try {
      const payRes = await getRecentPaymentActivity();
      setPaymentFeed(payRes.feed);
      const alertRes = await getInventoryAlerts();
      setInventoryAlerts(alertRes.alerts);
      const workRes = await getOrderWorkflowSummary();
      setOrderWorkflow(workRes.summary);
      const floorRes = await getFloorOperationsSnapshot();
      setAttendance(floorRes.attendance);
      setProduction(floorRes.production);
    } catch (error) {
      toast.error('Failed to load operational dashboard data');
    } finally {
      setPaymentLoading(false);
      setAlertsLoading(false);
      setWorkflowLoading(false);
      setFloorLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDateDependentData(resolvedDates.startDate, resolvedDates.endDate);
  }, [loadDateDependentData, resolvedDates]);

  useEffect(() => {
    loadStaticData();
  }, [loadStaticData]);

  const handleApplyDates = () => {
    MainDashboard.navigateToWithDateRange(router, { 
      startDate: localStartDate, 
      endDate: localEndDate 
    });
  };

  const viewOrderStatus = (status: DashboardOrderStatus) => {
    OrderList.navigateToWithFilters(router, { 
      orderStatus: status, 
      paymentStatus: '', 
      customerId: '', 
      startDate: '', 
      endDate: '' 
    });
  };

  const handleReplenish = (alert: InventoryAlertItem) => {
    if (alert.item_type === 'RAW_MATERIAL') {
      MaterialPurchaseList.navigateTo(router);
    } else {
      ProductionOrderList.navigateToWithProductId(router, { productId: alert.item_id });
    }
  };

  const navigation: MainDashboardHandlers['navigation'] = {
    toCustomerList: (filters) => filters ? CustomerList.navigateToWithFilters(router, filters) : CustomerList.navigateTo(router),
    toOrderList: () => OrderList.navigateTo(router),
    toReturnList: (params) => {
      if (params?.type) return ReturnList.navigateToWithType(router, params);
      if (params?.status) return ReturnList.navigateToWithStatus(router, params);
      if (params?.startDate) return ReturnList.navigateToWithDateRange(router, params);
      return ReturnList.navigateTo(router);
    },
    toSupplierList: (params) => params ? SupplierList.navigateToWithStatus(router, params) : SupplierList.navigateTo(router),
    toRawMaterialList: (params) => params ? RawMaterialList.navigateToWithFilters(router, params) : RawMaterialList.navigateTo(router),
    toMaterialPurchaseList: (params) => {
      if (params?.supplierId) return MaterialPurchaseList.navigateToWithSupplierId(router, params);
      if (params?.paymentStatus) return MaterialPurchaseList.navigateToWithPaymentStatus(router, params);
      if (params?.startDate) return MaterialPurchaseList.navigateToWithDateRange(router, params);
      return MaterialPurchaseList.navigateTo(router);
    },
    toFinalProductList: (params) => {
      if (params?.category) return FinalProductList.navigateToWithCategory(router, params);
      if (params?.status) return FinalProductList.navigateToWithStatus(router, params);
      if (params?.stockLevel) return FinalProductList.navigateToWithStockLevel(router, params);
      return FinalProductList.navigateTo(router);
    },
    toInventoryMovementLog: (params) => {
      if (params?.itemType) return InventoryMovementLog.navigateToWithItemType(router, params);
      if (params?.movementType) return InventoryMovementLog.navigateToWithMovementType(router, params);
      if (params?.rawMaterialId) return InventoryMovementLog.navigateToWithRawMaterialId(router, params);
      if (params?.finalProductId) return InventoryMovementLog.navigateToWithFinalProductId(router, params);
      if (params?.userId) return InventoryMovementLog.navigateToWithUserId(router, params);
      return InventoryMovementLog.navigateTo(router);
    },
    toDamagedInventoryList: (params) => {
      if (params?.itemType) return DamagedInventoryList.navigateToWithItemType(router, params);
      if (params?.responsibleEmployeeId) return DamagedInventoryList.navigateToWithResponsibleEmployeeId(router, params);
      if (params?.startDate) return DamagedInventoryList.navigateToWithDateRange(router, params);
      return DamagedInventoryList.navigateTo(router);
    },
    toProductionOrderList: (params) => {
      if (params?.status) return ProductionOrderList.navigateToWithStatus(router, params);
      if (params?.startDate) return ProductionOrderList.navigateToWithDateRange(router, params);
      return ProductionOrderList.navigateTo(router);
    },
    toEmployeeList: (params) => params ? EmployeeList.navigateToWithFilters(router, params) : EmployeeList.navigateTo(router),
    toAttendanceDashboard: () => AttendanceDashboard.navigateTo(router),
    toAttendanceRecords: (params) => {
      if (params?.employeeId) return AttendanceRecords.navigateToWithEmployeeId(router, params);
      if (params?.status) return AttendanceRecords.navigateToWithStatus(router, params);
      if (params?.startDate) return AttendanceRecords.navigateToWithDateRange(router, params);
      return AttendanceRecords.navigateTo(router);
    },
    toPayrollList: (params) => {
      if (params?.periodYear) return PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, params);
      if (params?.employeeId) return PayrollList.navigateToWithEmployeeId(router, params);
      if (params?.paymentStatus) return PayrollList.navigateToWithPaymentStatus(router, params);
      if (params?.department) return PayrollList.navigateToWithDepartment(router, params);
      return PayrollList.navigateTo(router);
    },
    toExpenseList: (params) => {
      if (params?.category) return ExpenseList.navigateToWithCategory(router, params);
      if (params?.sourceType) return ExpenseList.navigateToWithSourceType(router, params);
      if (params?.startDate) return ExpenseList.navigateToWithDateRange(router, params);
      return ExpenseList.navigateTo(router);
    },
    toRevenueList: (params) => {
      if (params?.sourceType) return RevenueList.navigateToWithSourceType(router, params);
      if (params?.startDate) return RevenueList.navigateToWithDateRange(router, params);
      return RevenueList.navigateTo(router);
    },
    toSalesReports: (params) => {
      if (params?.comparisonStartDate) return SalesReports.navigateToWithComparisonRange(router, params);
      if (params?.startDate) return SalesReports.navigateToWithDateRange(router, params);
      return SalesReports.navigateTo(router);
    },
    toInventoryReports: (params) => {
      if (params?.itemType) return InventoryReports.navigateToWithItemType(router, params);
      if (params?.startDate) return InventoryReports.navigateToWithDateRange(router, params);
      return InventoryReports.navigateTo(router);
    },
    toPayrollReports: (params) => params ? PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, params) : PayrollReports.navigateTo(router),
    toProfitLossReport: (params) => params ? ProfitLossReport.navigateToWithDateRange(router, params) : ProfitLossReport.navigateTo(router),
    toNotifications: (params) => {
      if (params?.type) return Notifications.navigateToWithType(router, params);
      if (params?.readStatus) return Notifications.navigateToWithReadStatus(router, params);
      return Notifications.navigateTo(router);
    },
    toGeneralSettings: () => GeneralSettings.navigateTo(router),
    toUserManagement: (params) => {
      if (params?.role) return UserManagement.navigateToWithRole(router, params);
      if (params?.status) return UserManagement.navigateToWithStatus(router, params);
      return UserManagement.navigateTo(router);
    },
    toAccessRequests: (params) => {
      if (params?.requestType) return AccessRequests.navigateToWithRequestType(router, params);
      if (params?.status) return AccessRequests.navigateToWithStatus(router, params);
      return AccessRequests.navigateTo(router);
    },
    toSecuritySettings: () => SecuritySettings.navigateTo(router),
    toAuditLogs: (params) => {
      if (params?.userId) return AuditLogs.navigateToWithUserId(router, params);
      if (params?.actionType) return AuditLogs.navigateToWithActionType(router, params);
      if (params?.entityType) return AuditLogs.navigateToWithEntityType(router, params);
      if (params?.startDate) return AuditLogs.navigateToWithDateRange(router, params);
      return AuditLogs.navigateTo(router);
    },
    toBackupRestore: (params) => params ? BackupRestore.navigateToWithSnapshotId(router, params) : BackupRestore.navigateTo(router),
  };

  return {
    state: {
      localStartDate,
      localEndDate,
      resolvedDates,
      kpis,
      kpisLoading,
      chartData,
      chartLoading,
      paymentFeed,
      paymentLoading,
      inventoryAlerts,
      alertsLoading,
      orderWorkflow,
      workflowLoading,
      attendance,
      production,
      floorLoading,
    },
    handlers: {
      setLocalStartDate,
      setLocalEndDate,
      handleApplyDates,
      viewOrderStatus,
      handleReplenish,
      navigation,
    }
  };
};
