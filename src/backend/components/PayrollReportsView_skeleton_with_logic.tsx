'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollReports, PayrollList, PayrollDetail } from '@/backend/route-params';
import type { PayrollPaymentStatus, GetPayrollDashboardOutput, PendingPayrollItem } from '@/backend/actions/PayrollReports';
import { getPayrollDashboardData, getPendingPayrollList } from '@/backend/actions/PayrollReports';
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

// ===== Enums Mapping =====
const PAYMENT_STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid'
};

// ===== Constants =====
const PAGE_SIZE = 10;
const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({
  length: 10
}, (_, i) => (CURRENT_YEAR - 5 + i).toString());
const MONTH_OPTIONS = Array.from({
  length: 12
}, (_, i) => (i + 1).toString());
export default function PayrollReportsPage() {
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
    return () => {
      isMounted = false;
    };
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
    return () => {
      isMounted = false;
    };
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
  const totalPages = Math.ceil(pendingTotal / PAGE_SIZE) || 1;

  // ===== Render =====
  return <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r9b89762e91635ede-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
      {/* Filters Section */}
      <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r578b691de56cfddc-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r9937ded4effea230-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-r6dc45613311d41db-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Global Filters & Controls</CardTitle>
          <CardDescription data-api-unique-id='payrollreportsview-skeleton-with-logic-r3b55e2d35ed539c0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Select period to generate reports</CardDescription>
        </CardHeader>
        <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-rd150857b46c6c123-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r262ccdb64fc6696c-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            <label data-api-unique-id='payrollreportsview-skeleton-with-logic-rf97be92a3fc59b95-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Year</label>
            <Select value={activeYear.toString()} onValueChange={handleYearChange} data-api-unique-id='payrollreportsview-skeleton-with-logic-r52a9a9d768d3defd-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='payrollreportsview-skeleton-with-logic-r689e6332f7b87796-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <SelectValue placeholder="Select Year" data-api-unique-id='payrollreportsview-skeleton-with-logic-r6739cd87863a2137-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='payrollreportsview-skeleton-with-logic-r7e87d55cf1b6cfab-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                {YEAR_OPTIONS.map((y, index) => <SelectItem key={y} value={y} data-api-unique-id='payrollreportsview-skeleton-with-logic-rc88104170c48f876-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`YEAR_OPTIONS-${index}-$item`} data-api-map-var-name='y'>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='payrollreportsview-skeleton-with-logic-rc72b19d7c897bac7-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            <label data-api-unique-id='payrollreportsview-skeleton-with-logic-r425de6efa6c499df-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Month</label>
            <Select value={activeMonth.toString()} onValueChange={handleMonthChange} data-api-unique-id='payrollreportsview-skeleton-with-logic-ra1ef979818230afb-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='payrollreportsview-skeleton-with-logic-r147819dbbb3d321a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <SelectValue placeholder="Select Month" data-api-unique-id='payrollreportsview-skeleton-with-logic-r2e86ade09cc40ab0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='payrollreportsview-skeleton-with-logic-r66913b20620a0bb4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                {MONTH_OPTIONS.map((m, index) => <SelectItem key={m} value={m} data-api-unique-id='payrollreportsview-skeleton-with-logic-rcfdb57532cc8640e-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`MONTH_OPTIONS-${index}-$item`} data-api-map-var-name='m'>Month {m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='payrollreportsview-skeleton-with-logic-rccb0097e3d067787-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            <Button onClick={handleResetFilters} variant="secondary" data-api-unique-id='payrollreportsview-skeleton-with-logic-r320c238847764f2a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Reset Filters</Button>
            <Button onClick={handleExportDummy} data-api-unique-id='payrollreportsview-skeleton-with-logic-r0ea2080b96361c9a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Export Report</Button>
            <Button onClick={() => PayrollList.navigateTo(router)} variant="outline" data-api-unique-id='payrollreportsview-skeleton-with-logic-rf6c145b44ddde07a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
              Global List
            </Button>
            <Button onClick={() => PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, {
            periodYear: activeYear.toString(),
            periodMonth: activeMonth.toString()
          })} variant="outline" data-api-unique-id='payrollreportsview-skeleton-with-logic-rc3da2a0054cc8a8b-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
              Period List
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* KPI Summary Section */}
      <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r8001bfccccfeaac6-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r2f73cc0da8c195d0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-ra97b0aaa0e68570f-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'><CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-ra522c8260c010df0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Total Net Payroll</CardTitle></CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-rc21c70df36460f2f-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-rb2c0397b2aa07d92-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r33984056bcd4ae65-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>{dashboardData?.kpis?.total_net_payroll ?? 0}</p>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-rf7fcb5872e595dc0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r7bb2a8570cfa69a6-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'><CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-r89b637f08ae8085f-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Total Paid Amount</CardTitle></CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-ra7d6a22026c17f82-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-r5f530463ee91a8b3-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : <p data-api-unique-id='payrollreportsview-skeleton-with-logic-rab9c85cc2679f5d0-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>{dashboardData?.kpis?.total_paid_amount ?? 0}</p>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r145ba149647fdf46-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-rc71d0d1398961a86-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'><CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-r14f0690f876bc5be-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Pending Payments</CardTitle></CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-r6928eeb5e93572f7-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-r7b8a2cd548dc29fa-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r6048b1258a44c20b-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>{dashboardData?.kpis?.pending_payments_amount ?? 0}</p>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r4750808f3759c1e7-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r66400f9cfb1ff7aa-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'><CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-rf6935ac8ae4b12d1-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Total Deductions</CardTitle></CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-rc07b83a0989b3ec2-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-rc280cdfe16ae7784-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r59771267fd0b0dc9-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>{dashboardData?.kpis?.total_deductions ?? 0}</p>}
          </CardContent>
        </Card>
      </div>

      {/* Analytics Section */}
      <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r86339f6adadbe4db-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r9f6663c843d09455-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r86780b10eee05fb8-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-rf3813ad256079cb9-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Deduction Breakdown</CardTitle>
            <CardDescription data-api-unique-id='payrollreportsview-skeleton-with-logic-r8e404bebf313984a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Absence vs. Late</CardDescription>
          </CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-r7525a88580442519-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-rf2b742ede921c3d3-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : !dashboardData ? <p data-api-unique-id='payrollreportsview-skeleton-with-logic-ref671f275675de1a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>No data available</p> : <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r479a1a18a858896b-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r3450cba512f2bf6f-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  Absence Deductions: {dashboardData.deduction_analytics.absence_deductions} 
                  ({dashboardData.deduction_analytics.absence_percentage}%)
                </p>
                <progress value={dashboardData.deduction_analytics.absence_percentage} max="100" data-api-unique-id='payrollreportsview-skeleton-with-logic-r9c19580570286893-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' />
                <p data-api-unique-id='payrollreportsview-skeleton-with-logic-rf1e96273ddf15551-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  Late Deductions: {dashboardData.deduction_analytics.late_deductions} 
                  ({dashboardData.deduction_analytics.late_percentage}%)
                </p>
                <progress value={dashboardData.deduction_analytics.late_percentage} max="100" data-api-unique-id='payrollreportsview-skeleton-with-logic-r05c0b76beef453b4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' />
              </div>}
          </CardContent>
        </Card>

        <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-r29cbbe0a27c74835-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r92dfe4989edba160-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-rc25a1982b8b871cb-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Departmental Expenditure</CardTitle>
            <CardDescription data-api-unique-id='payrollreportsview-skeleton-with-logic-re054c3639e342948-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Salary summary by department</CardDescription>
          </CardHeader>
          <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-rfe319d2796926c47-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            {isLoadingDashboard ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-rb235596e8fb03f6e-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : !dashboardData || dashboardData.department_summary.length === 0 ? <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r461639b19257b0d4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>No department data</p> : <Table data-api-unique-id='payrollreportsview-skeleton-with-logic-r1607cae9bb0f0fbd-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r8a4624cd59fdf4cb-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='payrollreportsview-skeleton-with-logic-r51a72d259846c459-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r81af34e5618bde79-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Department</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r7ee6f12989134db5-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Base Salary</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-re251d4802766bf64-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Allowances</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r1c50fb9dab171ff6-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Deductions</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r3e4fcfbc313d753a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Net Salary</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-ra1e672741475bd75-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='payrollreportsview-skeleton-with-logic-r725fece20c54262f-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  {dashboardData.department_summary.map((dept, index) => <TableRow key={dept.department_name} data-api-unique-id='payrollreportsview-skeleton-with-logic-rd87dc4b13309c512-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-rf269f063205188d3-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`dashboardData.department_summary-${index}-department_name`} data-api-map-var-name='dept'>{dept.department_name}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r18e90e99fc4e6ceb-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`dashboardData.department_summary-${index}-total_base_salary`} data-api-map-var-name='dept'>{dept.total_base_salary}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-rb38eaef730642403-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`dashboardData.department_summary-${index}-total_allowances`} data-api-map-var-name='dept'>{dept.total_allowances}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-ra5a6dbe5d3c64277-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`dashboardData.department_summary-${index}-total_deductions`} data-api-map-var-name='dept'>{dept.total_deductions}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r95d957c4fbd10a65-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`dashboardData.department_summary-${index}-final_net_salary`} data-api-map-var-name='dept'>{dept.final_net_salary}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r5b31577c6f989f3b-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button onClick={() => PayrollList.navigateToWithDepartment(router, {
                    department: dept.department_name
                  })} variant="ghost" size="sm" data-api-unique-id='payrollreportsview-skeleton-with-logic-rf93869e4d3fe9264-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          View Staff
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </CardContent>
        </Card>
      </div>

      {/* Actionable Data Section */}
      <Card data-api-unique-id='payrollreportsview-skeleton-with-logic-ra2f54e6eec77978c-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-r51116ebc26667733-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='payrollreportsview-skeleton-with-logic-r678e5d0560dae612-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Pending Salary Payments (UNPAID)</CardTitle>
          <CardDescription data-api-unique-id='payrollreportsview-skeleton-with-logic-r87d7699ba50af5b2-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Total Records: {isLoadingList ? '...' : pendingTotal}</CardDescription>
          <Button onClick={() => PayrollList.navigateToWithPaymentStatus(router, {
          paymentStatus: 'UNPAID'
        })} variant="outline" data-api-unique-id='payrollreportsview-skeleton-with-logic-r18268ae8d9571d95-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
            View All Pending
          </Button>
        </CardHeader>
        <CardContent data-api-unique-id='payrollreportsview-skeleton-with-logic-rf686158d5d296d8c-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
          {isLoadingList ? <Skeleton data-api-unique-id='payrollreportsview-skeleton-with-logic-rc5574c6cfe980fba-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' /> : pendingList.length === 0 ? <p data-api-unique-id='payrollreportsview-skeleton-with-logic-r79c7c9bb0ca38655-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>No pending payments for this period.</p> : <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r6038fc843d290880-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
              <Table data-api-unique-id='payrollreportsview-skeleton-with-logic-rc7f22dcc70a175e1-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='payrollreportsview-skeleton-with-logic-rdb8f0a2fb3839464-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='payrollreportsview-skeleton-with-logic-rb4bc45d6eafe9144-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r71a6af1cfac40d6b-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Code</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r72fbc2aef0bb3cf4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Name</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-rc11969c653522ce7-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Department</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r279dcb3f5fbec3ef-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Base Salary</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r8e687b3cb625afaf-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Net Salary</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-r4f689661b99e12ee-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Status</TableHead>
                    <TableHead data-api-unique-id='payrollreportsview-skeleton-with-logic-raeadbcd47b41b8de-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='payrollreportsview-skeleton-with-logic-r60eed82ccec00835-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  {pendingList.map((item, index) => <TableRow key={item.payroll_id} data-api-unique-id='payrollreportsview-skeleton-with-logic-ra673c778e1efa321-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r32ac13afbadabda5-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`pendingList-${index}-employee_code`} data-api-map-var-name='item'>{item.employee_code}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r7bf1fe7a2352577d-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`pendingList-${index}-employee_name`} data-api-map-var-name='item'>{item.employee_name}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r9e77da9b2458b634-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`pendingList-${index}-department`} data-api-map-var-name='item'>{item.department}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r2cee271403fe8ab4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`pendingList-${index}-base_salary`} data-api-map-var-name='item'>{item.base_salary}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r08112229874be72a-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`pendingList-${index}-final_salary`} data-api-map-var-name='item'>{item.final_salary}</TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r0a33f00ef156c8d1-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge variant={item.payment_status === 'PAID' ? 'default' : 'destructive'} data-api-unique-id='payrollreportsview-skeleton-with-logic-re762f2ee89ea07af-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          {PAYMENT_STATUS_LABELS[item.payment_status]}
                        </Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='payrollreportsview-skeleton-with-logic-r3c55b0aff11f1100-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button onClick={() => PayrollDetail.navigateToWithPayrollId(router, {
                    payrollId: item.payroll_id
                  })} variant="ghost" size="sm" data-api-unique-id='payrollreportsview-skeleton-with-logic-r1ee2a669c700e4ec-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          View Detail
                        </Button>
                        <Button onClick={() => PayrollList.navigateToWithEmployeeId(router, {
                    employeeId: item.employee_code
                  })} variant="ghost" size="sm" data-api-unique-id='payrollreportsview-skeleton-with-logic-rd7e0432872b44875-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          History
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
              
              {/* Pagination Controls */}
              <div data-api-unique-id='payrollreportsview-skeleton-with-logic-r9e9c11d57400e652-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                <Button onClick={() => setPage(p => p - 1)} disabled={page <= 1} variant="outline" data-api-unique-id='payrollreportsview-skeleton-with-logic-rc5c358356f36dff5-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  Previous
                </Button>
                <span data-api-unique-id='payrollreportsview-skeleton-with-logic-r6319da6811122a4e-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>Page {page} of {totalPages}</span>
                <Button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages} variant="outline" data-api-unique-id='payrollreportsview-skeleton-with-logic-rc7e8ef5b0d3927e4-s704378203' data-api-unique-page-name='src/backend/components/PayrollReportsView_skeleton_with_logic'>
                  Next
                </Button>
              </div>
            </div>}
        </CardContent>
      </Card>
    </div>;
}