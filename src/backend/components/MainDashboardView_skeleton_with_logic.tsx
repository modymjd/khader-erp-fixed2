'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

// Imports from actions
import { getDashboardKPIs, getSalesVsExpensesChart, getRecentPaymentActivity, getInventoryAlerts, getOrderWorkflowSummary, getFloorOperationsSnapshot } from '@/backend/actions/MainDashboard';
import type { DashboardKPIs, ChartDataPoint, PaymentActivityItem, InventoryAlertItem, OrderWorkflowItem, AttendanceSnapshot, ProductionSnapshotItem, SystemRole, TransactionDirection, AlertSeverity, DashboardItemType, DashboardOrderStatus, DashboardProductionStatus } from '@/backend/actions/MainDashboard';

// Imports from route-params
import { MainDashboard, CustomerList, OrderList, RawMaterialList, MaterialPurchaseList, FinalProductList, InventoryMovementLog, SupplierList, EmployeeList, AttendanceDashboard, AttendanceRecords, PayrollList, ProductionOrderList, DamagedInventoryList, ReturnList, ExpenseList, RevenueList, SalesReports, InventoryReports, PayrollReports, ProfitLossReport, Notifications, GeneralSettings, UserManagement, AccessRequests, SecuritySettings, AuditLogs, BackupRestore } from '@/backend/route-params';

// shadcn UI generic components (simulated imports based on function props rule)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// ===== Enum Mappings (en-US) =====
const SYSTEM_ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
const TRANSACTION_DIRECTION_LABELS: Record<TransactionDirection, string> = {
  INBOUND: 'Inbound',
  OUTBOUND: 'Outbound'
};
const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock'
};
const ITEM_TYPE_LABELS: Record<DashboardItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};
const ORDER_STATUS_LABELS: Record<DashboardOrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};
const PRODUCTION_STATUS_LABELS: Record<DashboardProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
export default function MainDashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== Resolving URL Params =====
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

  // ===== Local Form State =====
  const [localStartDate, setLocalStartDate] = useState(resolvedDates.startDate);
  const [localEndDate, setLocalEndDate] = useState(resolvedDates.endDate);

  // ===== Data States =====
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

  // ===== Fetch Handlers =====
  const loadDateDependentData = useCallback(async (start: string, end: string) => {
    setKpisLoading(true);
    setChartLoading(true);
    try {
      const kpiRes = await getDashboardKPIs({
        startDate: start,
        endDate: end
      });
      setKpis(kpiRes.kpis);
      const chartRes = await getSalesVsExpensesChart({
        startDate: start,
        endDate: end
      });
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

  // ===== Effects =====
  useEffect(() => {
    loadDateDependentData(resolvedDates.startDate, resolvedDates.endDate);
  }, [loadDateDependentData, resolvedDates]);
  useEffect(() => {
    loadStaticData();
  }, [loadStaticData]);

  // ===== Event Handlers =====
  const handleApplyDates = () => {
    MainDashboard.navigateToWithDateRange(router, {
      startDate: localStartDate,
      endDate: localEndDate
    });
  };

  // ===== Render Helpers =====
  const renderGrowth = (value: number) => {
    if (value > 0) return <span data-api-unique-id='maindashboardview-skeleton-with-logic-r70ed0425f390e51e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>+{value}%</span>;
    if (value < 0) return <span data-api-unique-id='maindashboardview-skeleton-with-logic-r7798bbaaf36cb834-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>{value}%</span>;
    return <span data-api-unique-id='maindashboardview-skeleton-with-logic-re19660c3646bebcc-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>0%</span>;
  };
  return <main data-api-unique-id='maindashboardview-skeleton-with-logic-r71a2dc1c16dec6ae-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
      <header data-api-unique-id='maindashboardview-skeleton-with-logic-r68a322012a5598cf-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='maindashboardview-skeleton-with-logic-r041ad0b0adec872c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <Input type="date" value={localStartDate} onChange={e => setLocalStartDate(e.target.value)} data-api-unique-id='maindashboardview-skeleton-with-logic-r2c2a874312200d03-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' />
          <Input type="date" value={localEndDate} onChange={e => setLocalEndDate(e.target.value)} data-api-unique-id='maindashboardview-skeleton-with-logic-r75e865036283d51b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' />
          <Button onClick={handleApplyDates} data-api-unique-id='maindashboardview-skeleton-with-logic-rff490c1ac4c4f199-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Apply Period</Button>
        </div>
      </header>

      {/* KPI Matrix */}
      <section data-api-unique-id='maindashboardview-skeleton-with-logic-rbe49fde10e20d93e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
        <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-r598208889d0fcbde-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Financial KPIs</h2>
        {kpisLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r6049d6e2f83e2c78-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading KPIs...</p> : !kpis ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-red3b1dd72cb16206-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No KPI data available.</p> : <div data-api-unique-id='maindashboardview-skeleton-with-logic-r4dd224f1c3966a20-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
            <Card data-api-unique-id='maindashboardview-skeleton-with-logic-r011bfdd01d615e2a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='maindashboardview-skeleton-with-logic-r7483daacd4a22393-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'><CardTitle data-api-unique-id='maindashboardview-skeleton-with-logic-refbc61831600467b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Total Sales</CardTitle></CardHeader>
              <CardContent data-api-unique-id='maindashboardview-skeleton-with-logic-rdaad480b75b664ef-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-ref3425e1e2d539bd-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>{kpis.totalSales}</h3>
                <p data-api-unique-id='maindashboardview-skeleton-with-logic-rac119733b297b19f-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Growth: {renderGrowth(kpis.totalSalesGrowth)}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='maindashboardview-skeleton-with-logic-r117571f54096e835-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='maindashboardview-skeleton-with-logic-r5d8e82576c420445-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'><CardTitle data-api-unique-id='maindashboardview-skeleton-with-logic-rccd89e9411d34be1-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Total Expenses</CardTitle></CardHeader>
              <CardContent data-api-unique-id='maindashboardview-skeleton-with-logic-r364d24017886092b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r1ce8993a9d45cf23-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>{kpis.totalExpenses}</h3>
                <p data-api-unique-id='maindashboardview-skeleton-with-logic-racee95182a129d4e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Growth: {renderGrowth(kpis.totalExpensesGrowth)}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='maindashboardview-skeleton-with-logic-red5b8f7959daafe2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='maindashboardview-skeleton-with-logic-r1f8f16d5c64803d9-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'><CardTitle data-api-unique-id='maindashboardview-skeleton-with-logic-rcf20748a19b80658-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Total Salaries</CardTitle></CardHeader>
              <CardContent data-api-unique-id='maindashboardview-skeleton-with-logic-r4fb2342910d5e6d2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r18bf9519d1bc66b1-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>{kpis.totalSalaries}</h3>
                <p data-api-unique-id='maindashboardview-skeleton-with-logic-r1ed2de787a22885c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Growth: {renderGrowth(kpis.totalSalariesGrowth)}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='maindashboardview-skeleton-with-logic-r04cbd8218b7651e7-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='maindashboardview-skeleton-with-logic-r5ac6732d30edffd7-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'><CardTitle data-api-unique-id='maindashboardview-skeleton-with-logic-r100c50c70fee9530-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Net Profit</CardTitle></CardHeader>
              <CardContent data-api-unique-id='maindashboardview-skeleton-with-logic-r1a191ec04b8c42b8-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r1e69521bddd16801-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>{kpis.netProfit}</h3>
                <p data-api-unique-id='maindashboardview-skeleton-with-logic-r13462680e9ccfee2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Growth: {renderGrowth(kpis.netProfitGrowth)}</p>
              </CardContent>
            </Card>
          </div>}
      </section>

      {/* Analytics & Financial Activity */}
      <section data-api-unique-id='maindashboardview-skeleton-with-logic-rcb33e632eb629d47-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='maindashboardview-skeleton-with-logic-rd4280bcecd8f76d4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-rf81131e0d1c4d2eb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Sales vs Expenses</h2>
          {chartLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r46fe5e0cae1d032c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading chart data...</p> : chartData.length === 0 ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r5210e46990f5928d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No data for selected period.</p> : <table data-api-unique-id='maindashboardview-skeleton-with-logic-r6b36e87191632a20-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <thead data-api-unique-id='maindashboardview-skeleton-with-logic-ra386f5ca7e3c9adb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                <tr data-api-unique-id='maindashboardview-skeleton-with-logic-r5a6f1efeab8fbbb7-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                  <th data-api-unique-id='maindashboardview-skeleton-with-logic-r77dd87e4ed7553e1-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Date</th>
                  <th data-api-unique-id='maindashboardview-skeleton-with-logic-r0bff33f4efae68de-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Sales</th>
                  <th data-api-unique-id='maindashboardview-skeleton-with-logic-rf3b8b5d2b4faad31-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Expenses</th>
                </tr>
              </thead>
              <tbody data-api-unique-id='maindashboardview-skeleton-with-logic-r11740c4d98853550-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                {chartData.map((dp, index) => <tr key={dp.date} data-api-unique-id='maindashboardview-skeleton-with-logic-rd99f8570dbda3180-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <td data-api-unique-id='maindashboardview-skeleton-with-logic-r999cd32fc540096d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`chartData-${index}-date`} data-api-map-var-name='dp'>{dp.date}</td>
                    <td data-api-unique-id='maindashboardview-skeleton-with-logic-rcb6f0433b5e399d2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`chartData-${index}-sales`} data-api-map-var-name='dp'>{dp.sales}</td>
                    <td data-api-unique-id='maindashboardview-skeleton-with-logic-r54a68d16394ee544-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`chartData-${index}-expenses`} data-api-map-var-name='dp'>{dp.expenses}</td>
                  </tr>)}
              </tbody>
            </table>}
        </div>

        <div data-api-unique-id='maindashboardview-skeleton-with-logic-r3ad8ef7985b5a086-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-rc383fb799eb99823-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Recent Payment Activity</h2>
          {paymentLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r5cece2a30d91728c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading payments...</p> : paymentFeed.length === 0 ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r2b14c42d56a84c92-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No recent payments.</p> : <ul data-api-unique-id='maindashboardview-skeleton-with-logic-r44f20df993c1066b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              {paymentFeed.map((payment, index) => <li key={payment.activity_id} data-api-unique-id='maindashboardview-skeleton-with-logic-rcb83a50d70d0b6a7-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                  <Badge variant={payment.direction === 'INBOUND' ? 'default' : 'destructive'} data-api-unique-id='maindashboardview-skeleton-with-logic-r4f3a08620f43684a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    {TRANSACTION_DIRECTION_LABELS[payment.direction]}
                  </Badge>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-rc0e7dab8ee83b42b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`paymentFeed-${index}-entity_name`} data-api-map-var-name='payment'>{payment.entity_name}</span>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-rc2c9b48e4a77f49e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>{new Date(payment.timestamp).toLocaleString()}</span>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-r929dd049b589cd86-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`paymentFeed-${index}-amount`} data-api-map-var-name='payment'>{payment.amount}</span>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-r53581ef32f35ac9e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`paymentFeed-${index}-method`} data-api-map-var-name='payment'>{payment.method}</span>
                </li>)}
            </ul>}
        </div>
      </section>

      {/* Factory Operations Overview */}
      <section data-api-unique-id='maindashboardview-skeleton-with-logic-r3eb615b6315580d8-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='maindashboardview-skeleton-with-logic-raddbeb16d5a528b6-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-ref8167ff842c35d6-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Order Workflow</h2>
          {workflowLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-rf35a35797dde4039-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading workflows...</p> : orderWorkflow.length === 0 ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r6375b1314d6c447e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No active orders.</p> : <ul data-api-unique-id='maindashboardview-skeleton-with-logic-r52a0f38b6b3d0d15-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              {orderWorkflow.map((ow, index) => <li key={ow.status} data-api-unique-id='maindashboardview-skeleton-with-logic-r7e17c049b9293c01-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-r629eba0d64237ba5-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[ow.status]}: </span>
                  <strong data-api-unique-id='maindashboardview-skeleton-with-logic-r41251fefc0e9873d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderWorkflow-${index}-count`} data-api-map-var-name='ow'>{ow.count}</strong>
                  <Button variant="outline" onClick={() => OrderList.navigateToWithFilters(router, {
              orderStatus: ow.status,
              paymentStatus: '',
              customerId: '',
              startDate: '',
              endDate: ''
            })} data-api-unique-id='maindashboardview-skeleton-with-logic-r3d8fa835b9add805-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    View
                  </Button>
                </li>)}
            </ul>}
        </div>

        <div data-api-unique-id='maindashboardview-skeleton-with-logic-r907b293fd60830fd-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-r564ca11545d6aba3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Inventory Alerts</h2>
          {alertsLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-rfef54f2c616c0d9a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading alerts...</p> : inventoryAlerts.length === 0 ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r686103d33747e951-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Stock levels are healthy.</p> : <ul data-api-unique-id='maindashboardview-skeleton-with-logic-r65082b40f17c9c15-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              {inventoryAlerts.map((alert, index) => <li key={alert.item_id} data-api-unique-id='maindashboardview-skeleton-with-logic-r345af0e1f7e9d9b0-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                  <Badge variant={alert.severity === 'OUT_OF_STOCK' ? 'destructive' : 'secondary'} data-api-unique-id='maindashboardview-skeleton-with-logic-r84d643f2e6ad1ae1-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    {ALERT_SEVERITY_LABELS[alert.severity]}
                  </Badge>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-rd5301232ddad31aa-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`inventoryAlerts-${index}-item_name`} data-api-map-var-name='alert'>[{ITEM_TYPE_LABELS[alert.item_type]}] {alert.item_name} ({alert.item_code})</span>
                  <span data-api-unique-id='maindashboardview-skeleton-with-logic-r756096b21b9e5e24-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`inventoryAlerts-${index}-current_quantity`} data-api-map-var-name='alert'>Qty: {alert.current_quantity} / Min: {alert.threshold}</span>
                  <Button onClick={() => alert.item_type === 'RAW_MATERIAL' ? MaterialPurchaseList.navigateTo(router) : ProductionOrderList.navigateToWithProductId(router, {
              productId: alert.item_id
            })} data-api-unique-id='maindashboardview-skeleton-with-logic-r2c424d0255b453c4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    Replenish
                  </Button>
                </li>)}
            </ul>}
        </div>

        <div data-api-unique-id='maindashboardview-skeleton-with-logic-r8ca2f8d5b43de1f3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='maindashboardview-skeleton-with-logic-r0d68dc089ba78749-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Floor Operations</h2>
          <Tabs defaultValue="ATTENDANCE" data-api-unique-id='maindashboardview-skeleton-with-logic-r24c6c97e485e0349-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
            <TabsList data-api-unique-id='maindashboardview-skeleton-with-logic-rc4d5c9e41a57675b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              <TabsTrigger value="ATTENDANCE" data-api-unique-id='maindashboardview-skeleton-with-logic-rf4b6792fb52bedb3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Attendance</TabsTrigger>
              <TabsTrigger value="PRODUCTION" data-api-unique-id='maindashboardview-skeleton-with-logic-r88d6824cd34acab0-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Production</TabsTrigger>
            </TabsList>
            <TabsContent value="ATTENDANCE" data-api-unique-id='maindashboardview-skeleton-with-logic-re832b79ce23b8057-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              {floorLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-rdf04dd435d3d2027-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading attendance...</p> : !attendance ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-rf7830fed0a3bb283-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No attendance data.</p> : <ul data-api-unique-id='maindashboardview-skeleton-with-logic-rdaad578e0e0b41ad-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                  <li data-api-unique-id='maindashboardview-skeleton-with-logic-r2b4c05e7de84c3ff-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Present: {attendance.present}</li>
                  <li data-api-unique-id='maindashboardview-skeleton-with-logic-r5abedb2b53d4dc9b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Absent: {attendance.absent}</li>
                  <li data-api-unique-id='maindashboardview-skeleton-with-logic-ra3cd7ad29a6f4a53-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Late: {attendance.late}</li>
                  <li data-api-unique-id='maindashboardview-skeleton-with-logic-r84d6223316a9b705-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>On Leave: {attendance.onLeave}</li>
                </ul>}
            </TabsContent>
            <TabsContent value="PRODUCTION" data-api-unique-id='maindashboardview-skeleton-with-logic-ra5b8abd5554a16aa-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
              {floorLoading ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-r607234b351176c06-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Loading production...</p> : production.length === 0 ? <p data-api-unique-id='maindashboardview-skeleton-with-logic-ra6189f69f10e76a6-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>No active production runs.</p> : <ul data-api-unique-id='maindashboardview-skeleton-with-logic-rda4fcb0338c81022-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
                  {production.map((prod, index) => <li key={prod.production_id} data-api-unique-id='maindashboardview-skeleton-with-logic-r454584aedc034fec-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='maindashboardview-skeleton-with-logic-rb288171d9a278123-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`production-${index}-product_name`} data-api-map-var-name='prod'>{prod.product_name}</span>
                      <span data-api-unique-id='maindashboardview-skeleton-with-logic-r010daa95d384a0b2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`production-${index}-planned_qty`} data-api-map-var-name='prod'>Planned: {prod.planned_qty}</span>
                      <span data-api-unique-id='maindashboardview-skeleton-with-logic-r9d5466d7b6a5a0bd-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`production-${index}-produced_qty`} data-api-map-var-name='prod'>Produced: {prod.produced_qty}</span>
                      <Badge data-api-unique-id='maindashboardview-skeleton-with-logic-r8072d3024fcea696-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic' data-api-in-loop='1'>{PRODUCTION_STATUS_LABELS[prod.status]}</Badge>
                    </li>)}
                </ul>}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* System Navigation Directory (Satisfying strict comprehensive routing requirement) */}
      <details data-api-unique-id='maindashboardview-skeleton-with-logic-r2b390e6577f4399c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
        <summary data-api-unique-id='maindashboardview-skeleton-with-logic-rc082c4ccb9b0eb15-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>System Navigation Directory</summary>
        <nav data-api-unique-id='maindashboardview-skeleton-with-logic-r63672272e8e25992-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>
          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r30c5647897156cd8-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>CRM & Sales</h3>
          <Button onClick={() => CustomerList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r17f75bc70e0b740e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Customers</Button>
          <Button onClick={() => CustomerList.navigateToWithFilters(router, {
          category: 'VIP',
          paymentStatus: 'UNPAID',
          debtLevel: 'HIGH'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r3d66225496ae0a3e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Filtered Customers</Button>
          <Button onClick={() => OrderList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r2769084f31d141e3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Orders</Button>
          <Button onClick={() => ReturnList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r806a857d5087f2b6-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Returns</Button>
          <Button onClick={() => ReturnList.navigateToWithType(router, {
          type: 'CUSTOMER_RETURN'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r186eb94be8badae2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Customer Returns</Button>
          <Button onClick={() => ReturnList.navigateToWithStatus(router, {
          status: 'DRAFT'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r3de81b399daac287-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Draft Returns</Button>
          <Button onClick={() => ReturnList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r382ed9f19194d68b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Returns by Date</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r3f50bd470db3cf99-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Inventory & Supply Chain</h3>
          <Button onClick={() => SupplierList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r17b3d2edf3dd2b82-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Suppliers</Button>
          <Button onClick={() => SupplierList.navigateToWithStatus(router, {
          status: 'ACTIVE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rc433d76a65e809ac-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Active Suppliers</Button>
          <Button onClick={() => RawMaterialList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r075f2a53ca11c4db-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Raw Materials</Button>
          <Button onClick={() => RawMaterialList.navigateToWithFilters(router, {
          materialType: 'METAL',
          supplierId: 'id',
          stockStatus: 'LOW_STOCK'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rbdc9c73e5ab66b64-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Filtered Materials</Button>
          <Button onClick={() => MaterialPurchaseList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r7a37263a68b59b12-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Purchases</Button>
          <Button onClick={() => MaterialPurchaseList.navigateToWithSupplierId(router, {
          supplierId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r7f3df7efef6e4e92-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Purchases by Supplier</Button>
          <Button onClick={() => MaterialPurchaseList.navigateToWithPaymentStatus(router, {
          paymentStatus: 'UNPAID'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r144305cfc1b94007-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Unpaid Purchases</Button>
          <Button onClick={() => MaterialPurchaseList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-re7a3d670b9bb6524-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Purchases by Date</Button>
          <Button onClick={() => FinalProductList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-re198a5bd4c2b6557-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Products</Button>
          <Button onClick={() => FinalProductList.navigateToWithCategory(router, {
          category: 'ELECTRONICS'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r5a529a7325c05f88-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Products by Category</Button>
          <Button onClick={() => FinalProductList.navigateToWithStatus(router, {
          status: 'ACTIVE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r49e883a24f2806c1-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Active Products</Button>
          <Button onClick={() => FinalProductList.navigateToWithStockLevel(router, {
          stockLevel: 'LOW'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r4c45899fefb03404-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Low Stock Products</Button>
          <Button onClick={() => InventoryMovementLog.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-rdf03eab1d8ba4c82-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Movements</Button>
          <Button onClick={() => InventoryMovementLog.navigateToWithItemType(router, {
          itemType: 'RAW_MATERIAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rcb3358863142e0a9-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Raw Material Movements</Button>
          <Button onClick={() => InventoryMovementLog.navigateToWithMovementType(router, {
          movementType: 'PURCHASE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r421f96b6358ea4a4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Purchase Movements</Button>
          <Button onClick={() => InventoryMovementLog.navigateToWithRawMaterialId(router, {
          rawMaterialId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r6b12d175e325cd9d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Movements by Material</Button>
          <Button onClick={() => InventoryMovementLog.navigateToWithFinalProductId(router, {
          finalProductId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rcefae3bc34fdf00e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Movements by Product</Button>
          <Button onClick={() => InventoryMovementLog.navigateToWithUserId(router, {
          userId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rfb21ed0131dfe7a2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Movements by User</Button>
          <Button onClick={() => DamagedInventoryList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r5a3b9c9b8b85889e-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Damages</Button>
          <Button onClick={() => DamagedInventoryList.navigateToWithItemType(router, {
          itemType: 'RAW_MATERIAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rce805e317c4e0213-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Material Damages</Button>
          <Button onClick={() => DamagedInventoryList.navigateToWithResponsibleEmployeeId(router, {
          responsibleEmployeeId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-ra256d97fdad0a341-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Damages by Employee</Button>
          <Button onClick={() => DamagedInventoryList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rfea6cf82712decad-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Damages by Date</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r969e07c7d3bb3f69-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Production</h3>
          <Button onClick={() => ProductionOrderList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r04ab17beb4cbf6c3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Production Orders</Button>
          <Button onClick={() => ProductionOrderList.navigateToWithStatus(router, {
          status: 'IN_PROGRESS'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-radf3e5c476ff31cb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Active Production</Button>
          <Button onClick={() => ProductionOrderList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r7ee726de3edd5cc3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Production by Date</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r767312dc141ee666-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>HR & Payroll</h3>
          <Button onClick={() => EmployeeList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-rdb7a086dcd455c32-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Employees</Button>
          <Button onClick={() => EmployeeList.navigateToWithFilters(router, {
          department: 'IT',
          position: 'DEV',
          shiftId: 'id',
          status: 'ACTIVE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rb2a4ac7a3e6a4743-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Filtered Employees</Button>
          <Button onClick={() => AttendanceDashboard.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r6871a201fbec6a25-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Attendance Dash</Button>
          <Button onClick={() => AttendanceRecords.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r3cea14f957afc5ed-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Attendance Records</Button>
          <Button onClick={() => AttendanceRecords.navigateToWithEmployeeId(router, {
          employeeId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r54f522e37fa2d1bb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Records by Employee</Button>
          <Button onClick={() => AttendanceRecords.navigateToWithStatus(router, {
          status: 'PRESENT'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rc4ff264310aab633-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Present Records</Button>
          <Button onClick={() => AttendanceRecords.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r8dd45a3b787def3a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Records by Date</Button>
          <Button onClick={() => PayrollList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r0c103a05a76af4e4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll</Button>
          <Button onClick={() => PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, {
          periodYear: '2023',
          periodMonth: '10'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r0582978658351d58-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll by Period</Button>
          <Button onClick={() => PayrollList.navigateToWithEmployeeId(router, {
          employeeId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r1474d8700e903e4b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll by Employee</Button>
          <Button onClick={() => PayrollList.navigateToWithPaymentStatus(router, {
          paymentStatus: 'UNPAID'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r47dc30333ef3a25c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Unpaid Payroll</Button>
          <Button onClick={() => PayrollList.navigateToWithDepartment(router, {
          department: 'HR'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r40fd7705d42e966a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll by Dept</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r9a305cff038fc21d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Finance & Accounting</h3>
          <Button onClick={() => ExpenseList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-rfa6a5d1c9d91ae95-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Expenses</Button>
          <Button onClick={() => ExpenseList.navigateToWithCategory(router, {
          category: 'EXTERNAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rbc4ee5a8bdd798d2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>External Expenses</Button>
          <Button onClick={() => ExpenseList.navigateToWithSourceType(router, {
          sourceType: 'MANUAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rfd30d8822aa13fcb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Manual Expenses</Button>
          <Button onClick={() => ExpenseList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r11169f16dceaa4de-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Expenses by Date</Button>
          <Button onClick={() => RevenueList.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r3c85f303c99fca57-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Revenue</Button>
          <Button onClick={() => RevenueList.navigateToWithSourceType(router, {
          sourceType: 'MANUAL_REVENUE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r279d6c9efc41defe-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Manual Revenue</Button>
          <Button onClick={() => RevenueList.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r07135bc6e524a7fa-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Revenue by Date</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-r18942d6dea2a0955-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Reports</h3>
          <Button onClick={() => SalesReports.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r3211ea1ede1b0f7c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Sales Reports</Button>
          <Button onClick={() => SalesReports.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rf605418913c364de-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Sales Reports by Date</Button>
          <Button onClick={() => SalesReports.navigateToWithComparisonRange(router, {
          startDate: '2023-01-01',
          endDate: '2023-01-31',
          comparisonStartDate: '2022-01-01',
          comparisonEndDate: '2022-01-31'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-refc63ac81eccb65b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Sales Comparison</Button>
          <Button onClick={() => InventoryReports.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r36f7e050005e16c6-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Inventory Reports</Button>
          <Button onClick={() => InventoryReports.navigateToWithItemType(router, {
          itemType: 'RAW_MATERIAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-red16b51518fbdfae-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Material Reports</Button>
          <Button onClick={() => InventoryReports.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rf445b5ea76a34498-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Inventory by Date</Button>
          <Button onClick={() => PayrollReports.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r2371faf03f178a22-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll Reports</Button>
          <Button onClick={() => PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, {
          periodYear: '2023',
          periodMonth: '10'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rcaeb50bb6d37abd7-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Payroll Reports by Period</Button>
          <Button onClick={() => ProfitLossReport.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r41f133888c1024ad-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>P&L Report</Button>
          <Button onClick={() => ProfitLossReport.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r2c2f2e08f07b39a3-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>P&L by Date</Button>

          <h3 data-api-unique-id='maindashboardview-skeleton-with-logic-re23f702ebce2c1a4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>System & Admin</h3>
          <Button onClick={() => Notifications.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r63ecfe5b24822316-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Notifications</Button>
          <Button onClick={() => Notifications.navigateToWithType(router, {
          type: 'GENERAL'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rd5b583f3f9085d3a-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>General Notifications</Button>
          <Button onClick={() => Notifications.navigateToWithReadStatus(router, {
          readStatus: 'UNREAD'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r2193be5ed1d53145-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Unread Notifications</Button>
          <Button onClick={() => GeneralSettings.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r0e06a12b482e4fdf-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>General Settings</Button>
          <Button onClick={() => UserManagement.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r6c301c8c15ed3cd2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Users</Button>
          <Button onClick={() => UserManagement.navigateToWithRole(router, {
          role: 'ADMIN'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rd3fd033c8ad00b0b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Admin Users</Button>
          <Button onClick={() => UserManagement.navigateToWithStatus(router, {
          status: 'ACTIVE'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-rba95555d84a5e6f8-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Active Users</Button>
          <Button onClick={() => AccessRequests.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-rcac8349230c49a9b-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Access Requests</Button>
          <Button onClick={() => AccessRequests.navigateToWithRequestType(router, {
          requestType: 'PASSWORD_RESET'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r37718151a10f589d-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Reset Requests</Button>
          <Button onClick={() => AccessRequests.navigateToWithStatus(router, {
          status: 'PENDING'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r6c430bbf94aa4aa5-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Pending Requests</Button>
          <Button onClick={() => SecuritySettings.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r7defde1059e864e2-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Security Settings</Button>
          <Button onClick={() => AuditLogs.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r13a50873a9d0a863-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Audit Logs</Button>
          <Button onClick={() => AuditLogs.navigateToWithUserId(router, {
          userId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r919097ca9798cb50-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Logs by User</Button>
          <Button onClick={() => AuditLogs.navigateToWithActionType(router, {
          actionType: 'LOGIN'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r866fc7dd91ef0057-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Login Logs</Button>
          <Button onClick={() => AuditLogs.navigateToWithEntityType(router, {
          entityType: 'salesorder'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r1d21c17f2759d2e4-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Order Logs</Button>
          <Button onClick={() => AuditLogs.navigateToWithDateRange(router, {
          startDate: resolvedDates.startDate,
          endDate: resolvedDates.endDate
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r2086fed63799bdfb-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Logs by Date</Button>
          <Button onClick={() => BackupRestore.navigateTo(router)} data-api-unique-id='maindashboardview-skeleton-with-logic-r7012091890bffe2c-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>Backups</Button>
          <Button onClick={() => BackupRestore.navigateToWithSnapshotId(router, {
          snapshotId: 'id'
        })} data-api-unique-id='maindashboardview-skeleton-with-logic-r469439b050121ee0-s2738958549' data-api-unique-page-name='src/backend/components/MainDashboardView_skeleton_with_logic'>View Backup Snapshot</Button>
        </nav>
      </details>
    </main>;
}