'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProfitLossReport, ExpenseList, RevenueList, PayrollReports } from '@/backend/route-params';
import type { ClassificationType, GroupByPeriod, ExpenseCategory, RevenueSourceType, ExpenseSourceType, ProfitLossSummary, ChartDataPoint, TransactionItem, GetProfitLossTransactionsOutput } from '@/backend/actions/ProfitLossReport';
import { getProfitLossSummary, getProfitLossChartData, getProfitLossTransactions } from '@/backend/actions/ProfitLossReport';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

// ===== 枚举映射 =====
const CLASSIFICATION_LABELS: Record<ClassificationType, string> = {
  REVENUE: 'Revenue',
  EXPENSE: 'Expense',
  PAYROLL: 'Payroll'
};
const GROUP_BY_LABELS: Record<GroupByPeriod, string> = {
  DAY: 'Daily',
  WEEK: 'Weekly',
  MONTH: 'Monthly'
};
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const REVENUE_SOURCE_LABELS: Record<RevenueSourceType, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue'
};
const EXPENSE_SOURCE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment'
};
export default function ProfitLossReportPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = ProfitLossReport.getParams(searchParams);

  // ===== Defaults =====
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

  // ===== State: Global Date Filter =====
  const [dateInputStart, setDateInputStart] = useState<string>(actualStartDate);
  const [dateInputEnd, setDateInputEnd] = useState<string>(actualEndDate);

  // ===== State: Chart Settings =====
  const [groupBy, setGroupBy] = useState<GroupByPeriod>('MONTH');

  // ===== State: Transaction Filters =====
  const [filterClassification, setFilterClassification] = useState<ClassificationType | 'ALL'>('ALL');
  const [filterCategory, setFilterCategory] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [filterSourceType, setFilterSourceType] = useState<string>('ALL'); // Merged source types

  const [tempKeyword, setTempKeyword] = useState<string>('');
  const [keyword, setKeyword] = useState<string>('');
  const isComposingRef = useRef(false);
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  // ===== State: Data =====
  const [summary, setSummary] = useState<ProfitLossSummary | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [transactionsData, setTransactionsData] = useState<GetProfitLossTransactionsOutput | null>(null);

  // ===== State: Loading =====
  const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(true);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(true);
  const [isTransactionsLoading, setIsTransactionsLoading] = useState<boolean>(true);

  // ===== Handlers =====
  const handleApplyDateRange = useCallback(() => {
    if (!dateInputStart || !dateInputEnd) {
      toast.error('Please select both start and end dates.');
      return;
    }
    if (new Date(dateInputStart) > new Date(dateInputEnd)) {
      toast.error('Start date cannot be after end date.');
      return;
    }
    ProfitLossReport.navigateToWithDateRange(router, {
      startDate: dateInputStart,
      endDate: dateInputEnd
    });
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
      RevenueList.navigateToWithSourceType(router, {
        sourceType: item.sourceType
      });
    } else if (item.classification === 'EXPENSE') {
      if (item.category) {
        ExpenseList.navigateToWithCategory(router, {
          category: item.category
        });
      } else {
        ExpenseList.navigateToWithSourceType(router, {
          sourceType: item.sourceType
        });
      }
    } else if (item.classification === 'PAYROLL') {
      const d = new Date(item.date);
      PayrollReports.navigateToWithPeriodYearAndPeriodMonth(router, {
        periodYear: d.getFullYear().toString(),
        periodMonth: (d.getMonth() + 1).toString()
      });
    }
  };

  // ===== Effects =====
  useEffect(() => {
    setDateInputStart(actualStartDate);
    setDateInputEnd(actualEndDate);
  }, [actualStartDate, actualEndDate]);
  useEffect(() => {
    let active = true;
    const fetchSummaryData = async () => {
      setIsSummaryLoading(true);
      try {
        const data = await getProfitLossSummary({
          startDate: actualStartDate,
          endDate: actualEndDate
        });
        if (active) setSummary(data);
      } catch (error: any) {
        if (active) toast.error(error.message);
      } finally {
        if (active) setIsSummaryLoading(false);
      }
    };
    fetchSummaryData();
    return () => {
      active = false;
    };
  }, [actualStartDate, actualEndDate]);
  useEffect(() => {
    let active = true;
    const fetchChart = async () => {
      setIsChartLoading(true);
      try {
        const data = await getProfitLossChartData({
          startDate: actualStartDate,
          endDate: actualEndDate,
          groupBy
        });
        if (active) setChartData(data);
      } catch (error: any) {
        if (active) toast.error(error.message);
      } finally {
        if (active) setIsChartLoading(false);
      }
    };
    fetchChart();
    return () => {
      active = false;
    };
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
    return () => {
      active = false;
    };
  }, [actualStartDate, actualEndDate, filterClassification, filterCategory, filterSourceType, keyword, page, pageSize]);

  // ===== Render =====
  return <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r351b51bbd3fd8062-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
      {/* Global Header Area */}
      <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-rd1fd3732b994b01d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r14378de5cb5a7f5a-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-r2cdc3710593311b0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Report Period</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-rcf823e6492eeec44-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r3ff37e625365a637-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <Input type="date" value={dateInputStart} onChange={e => setDateInputStart(e.target.value)} data-api-unique-id='profitlossreportview-skeleton-with-logic-r3ca4a7b702269518-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
            <Input type="date" value={dateInputEnd} onChange={e => setDateInputEnd(e.target.value)} data-api-unique-id='profitlossreportview-skeleton-with-logic-rab3f36c1a5290bdd-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
            <Button onClick={handleApplyDateRange} data-api-unique-id='profitlossreportview-skeleton-with-logic-r85be07e51a18bfe4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Executive Summary Metrics */}
      <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r00c56c36b7d89f14-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
        <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-r96e146b84232f75f-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-rc88051ab0b4ea3ee-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-r4b2d912c9758e8f2-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Total Revenue</CardTitle></CardHeader>
          <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r18e0182e1eeb99ba-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            {isSummaryLoading ? <Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r733b1dc900dcac1f-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /> : <div data-api-unique-id='profitlossreportview-skeleton-with-logic-rc46902d045ccb200-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{summary?.totalRevenue?.toFixed(2) ?? '0.00'}</div>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-r4ecd2b7281edffb4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r3e56567d6df9bd22-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-r1d6ab1a0fb3e9e85-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Total Expenses</CardTitle></CardHeader>
          <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r4d2713ec90a44fb4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            {isSummaryLoading ? <Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r6749b5e5e4099bd4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /> : <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r6fe69a5fa48d9578-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{summary?.totalExpense?.toFixed(2) ?? '0.00'}</div>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-r368aa98cf30e194f-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-rd94beaaaa8360cd2-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-r3e5cdeab2dbc4a47-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Total Payroll</CardTitle></CardHeader>
          <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-rd6e499e097e8cd32-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            {isSummaryLoading ? <Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rf676055d696ceab5-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /> : <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r2c67b3a0f0238a0c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{summary?.totalPayroll?.toFixed(2) ?? '0.00'}</div>}
          </CardContent>
        </Card>
        <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-rae7cecdb320a7ff0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r69405b00dc9f60df-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-rc9a2065ded3572f0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Net Profit</CardTitle></CardHeader>
          <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r4e40f6d0c0e6cfc3-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            {isSummaryLoading ? <Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r530f92f347bac336-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /> : <div data-api-unique-id='profitlossreportview-skeleton-with-logic-rb5013798490a3d94-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{summary?.netProfit?.toFixed(2) ?? '0.00'}</div>}
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics Area (Rendered as Data Table for structural safety) */}
      <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-r234064b8b46a02c4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r406a1190fb982521-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-r0dfc3d3579078c35-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Trend Analytics</CardTitle>
          <div data-api-unique-id='profitlossreportview-skeleton-with-logic-rb696619701450252-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <Select value={groupBy} onValueChange={val => setGroupBy(val as GroupByPeriod)} data-api-unique-id='profitlossreportview-skeleton-with-logic-r00f85e3646c19737-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='profitlossreportview-skeleton-with-logic-r835af87bc3429fe9-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectValue placeholder="Group By" data-api-unique-id='profitlossreportview-skeleton-with-logic-r4496d2fe90475234-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r6cd9203c4ebf743e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectItem value="DAY" data-api-unique-id='profitlossreportview-skeleton-with-logic-r0077bd6791c86f45-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{GROUP_BY_LABELS.DAY}</SelectItem>
                <SelectItem value="WEEK" data-api-unique-id='profitlossreportview-skeleton-with-logic-r46801d7a3eafaf82-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{GROUP_BY_LABELS.WEEK}</SelectItem>
                <SelectItem value="MONTH" data-api-unique-id='profitlossreportview-skeleton-with-logic-r030c06ffa50a2dc7-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{GROUP_BY_LABELS.MONTH}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r4ba386e411f0231c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <Table data-api-unique-id='profitlossreportview-skeleton-with-logic-rf8e523a2ba377b4c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r85bb8914e7a2faf8-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-r831e21cf6454d850-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r5f2417e103d1a38e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Period</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r199fdf9a36233de0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Revenue</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r155fc34b8b9065b9-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Expense</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-rf0825ad43d810558-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Payroll</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-re4d7fb85a4005662-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Net Profit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='profitlossreportview-skeleton-with-logic-r8c3c4de746b13dca-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              {isChartLoading ? <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-rcb92dd4fb117c3f0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r792f7debfd4c2f05-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rc71238ea406f708b-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r48135b6eb931d599-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r2285251b6e74db32-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rb061d1641a4ae975-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r4b736f6d6e885418-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rd65ef4b856e74134-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rd023550be0e881eb-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r887337e9a9491b3b-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r7d942eae84800cb4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                </TableRow> : chartData.length === 0 ? <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-r633317e71c2c05fa-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r44c97b7475dc8aad-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>No data available</TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r7227c6bb83e661e2-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r8d616cd4814c699d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r69e5cebcfb486bd3-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rfbb522d43e4d9d3f-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                </TableRow> : chartData.map((point, index) => <TableRow key={point.period} data-api-unique-id='profitlossreportview-skeleton-with-logic-r93419430e280e803-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r6b8a0f03a2c26f25-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`chartData-${index}-period`} data-api-map-var-name='point'>{point.period}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r247b5016210486b5-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{point.revenue.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rfa177a8aaf4ad1cd-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{point.expense.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rfba2e067fc538372-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{point.payroll.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r7fdad40c27454a03-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{point.netProfit.toFixed(2)}</TableCell>
                  </TableRow>)}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Financial Breakdown Matrix */}
      <Card data-api-unique-id='profitlossreportview-skeleton-with-logic-r4deb349ba293b3d3-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-r4216fa58f2cb1089-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='profitlossreportview-skeleton-with-logic-rb83858a1e7fd3c5c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Detailed Breakdown</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r0ec43bd8320e2b4c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
          {/* Matrix Toolbar */}
          <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r2c209e38e1470913-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <Input placeholder="Search reference or description..." value={tempKeyword} onChange={e => handleKeywordChange(e.target.value)} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='profitlossreportview-skeleton-with-logic-rc1cbda24b047a20c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
            
            <Select value={filterClassification} onValueChange={val => {
            setFilterClassification(val as ClassificationType | 'ALL');
            setPage(1);
          }} data-api-unique-id='profitlossreportview-skeleton-with-logic-r7b5c5c0f4dfbd3cc-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='profitlossreportview-skeleton-with-logic-ra70181b6e654bf4e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectValue placeholder="All Classifications" data-api-unique-id='profitlossreportview-skeleton-with-logic-r51c47b8f3a9e3bd3-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='profitlossreportview-skeleton-with-logic-raffa9f9665be2ad9-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='profitlossreportview-skeleton-with-logic-rf4f9f7ace81f4909-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>All Classifications</SelectItem>
                <SelectItem value="REVENUE" data-api-unique-id='profitlossreportview-skeleton-with-logic-r00a2a7262e7a874d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{CLASSIFICATION_LABELS.REVENUE}</SelectItem>
                <SelectItem value="EXPENSE" data-api-unique-id='profitlossreportview-skeleton-with-logic-rf6c48780a6e25651-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{CLASSIFICATION_LABELS.EXPENSE}</SelectItem>
                <SelectItem value="PAYROLL" data-api-unique-id='profitlossreportview-skeleton-with-logic-r3b6281b9c79afa41-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{CLASSIFICATION_LABELS.PAYROLL}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={val => {
            setFilterCategory(val as ExpenseCategory | 'ALL');
            setPage(1);
          }} data-api-unique-id='profitlossreportview-skeleton-with-logic-rbf1a16cde06bfcea-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='profitlossreportview-skeleton-with-logic-raeba9f2b94acce4d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectValue placeholder="All Categories" data-api-unique-id='profitlossreportview-skeleton-with-logic-rff63ef72c2d65eaf-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r37e95c5f6305561a-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='profitlossreportview-skeleton-with-logic-r61a482d19f808732-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>All Categories</SelectItem>
                <SelectItem value="RAW_MATERIAL" data-api-unique-id='profitlossreportview-skeleton-with-logic-rdf3bd3a0174e73a3-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.RAW_MATERIAL}</SelectItem>
                <SelectItem value="PAYROLL" data-api-unique-id='profitlossreportview-skeleton-with-logic-r53a01f31b72f6660-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.PAYROLL}</SelectItem>
                <SelectItem value="EXTERNAL" data-api-unique-id='profitlossreportview-skeleton-with-logic-r665f45b90525ee87-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.EXTERNAL}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterSourceType} onValueChange={val => {
            setFilterSourceType(val);
            setPage(1);
          }} data-api-unique-id='profitlossreportview-skeleton-with-logic-rd8043423b07c294d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='profitlossreportview-skeleton-with-logic-re051d6a399de7c4d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectValue placeholder="All Sources" data-api-unique-id='profitlossreportview-skeleton-with-logic-r238c400aeb3ddec8-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='profitlossreportview-skeleton-with-logic-r81309c4e7c269420-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='profitlossreportview-skeleton-with-logic-r26102172d25f6133-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>All Sources</SelectItem>
                {Object.entries(REVENUE_SOURCE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='profitlossreportview-skeleton-with-logic-rb7e9fc48d4ef22c8-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
                {Object.entries(EXPENSE_SOURCE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='profitlossreportview-skeleton-with-logic-r11b9f40640e53ccf-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Data Table */}
          <Table data-api-unique-id='profitlossreportview-skeleton-with-logic-r00e4246fa57969fa-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='profitlossreportview-skeleton-with-logic-rca94e6c44a4179a2-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-re7a4262fb0d3d3ea-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r00818d47982423c9-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Date</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-refa2148f626b140e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Classification</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-rc179e2713ce76267-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Category</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-ra0a28b023b977dec-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Source</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-rbfe091909ece60ac-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Reference</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-rfb8dd242aed51edc-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Description</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-re26cd992becae392-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Inflow</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r78f36a41419a315b-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Outflow</TableHead>
                <TableHead data-api-unique-id='profitlossreportview-skeleton-with-logic-r903568d14524d318-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='profitlossreportview-skeleton-with-logic-r2add93b1eb775c7d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              {isTransactionsLoading ? <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-r756a1ae9ba025f17-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r794b37a540958908-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r350cbd9b44e6603e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rf1c0547adbf1a2a4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r4386dfd1fef000f7-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r3b2c57323d168986-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rf44bef9b2158c647-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r0b8bddf07a2533d9-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r153c719c94c558aa-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rb184bb1cc9d95241-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r9adcb513eaadb03b-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r6a4626312d5f129b-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r413d1dc1a34b6721-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r01054bb26f3d820c-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rbacca58383f510f4-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r8608b89912a49646-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-rc602828a9cf5d63d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rfc9d6728e0ab188a-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'><Skeleton data-api-unique-id='profitlossreportview-skeleton-with-logic-r2a89f6ccb8f68551-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic' /></TableCell>
                </TableRow> : transactionsData?.list.length === 0 ? <TableRow data-api-unique-id='profitlossreportview-skeleton-with-logic-r3322fd9a4aca8996-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rb295ddb220ec3818-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>No transactions found</TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rda31a262f948d5a1-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rb9463ec43e7789dd-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r927314abab78882a-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rfec794a97d4eb4c0-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r3f04dfb6ab2b4e98-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rf26490e0a6eb1a94-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-re4500ec5353ce968-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r130573933bb48304-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'></TableCell>
                </TableRow> : transactionsData?.list.map(item => <TableRow key={item.id} data-api-unique-id='profitlossreportview-skeleton-with-logic-rf1a2454ffe19dcdf-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-re05845b48b6c72b8-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{new Date(item.date).toLocaleDateString()}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rdcc48752d6df10dd-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{CLASSIFICATION_LABELS[item.classification]}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rc8f01b8482ca47c8-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{item.category ? EXPENSE_CATEGORY_LABELS[item.category] : '-'}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rf25847bf27e54063-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                      {item.classification === 'REVENUE' ? REVENUE_SOURCE_LABELS[item.sourceType as RevenueSourceType] : EXPENSE_SOURCE_LABELS[item.sourceType as ExpenseSourceType]}
                    </TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r914eddfd0eafd720-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{item.referenceCode}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-ra89b203e706c9394-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{item.description}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-ree937e0ff5508235-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{item.inflow > 0 ? item.inflow.toFixed(2) : '-'}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-r2a8a54b412a49d20-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>{item.outflow > 0 ? item.outflow.toFixed(2) : '-'}</TableCell>
                    <TableCell data-api-unique-id='profitlossreportview-skeleton-with-logic-rbd5a2524ccd61301-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                      <Button variant="outline" size="sm" onClick={() => navigateToRelatedPage(item)} data-api-unique-id='profitlossreportview-skeleton-with-logic-r173ab374edbaff56-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>)}
            </TableBody>
          </Table>

          {/* Table Footer / Summary */}
          {!isTransactionsLoading && transactionsData && <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r830042af70d0f78d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r4178f10d55158a93-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Total Inflow: {transactionsData.summary.totalInflow.toFixed(2)}</div>
              <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r4a034d8ae86f6894-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Total Outflow: {transactionsData.summary.totalOutflow.toFixed(2)}</div>
              <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r878da8e4cc7c6fd7-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>Calculated Net: {transactionsData.summary.netProfit.toFixed(2)}</div>
            </div>}

          {/* Pagination */}
          <div data-api-unique-id='profitlossreportview-skeleton-with-logic-r4a3430c8d519f6ec-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
            <Button variant="outline" disabled={page <= 1 || isTransactionsLoading} onClick={() => setPage(p => p - 1)} data-api-unique-id='profitlossreportview-skeleton-with-logic-r06303e2ec0520dcf-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='profitlossreportview-skeleton-with-logic-rafeb8269cc91de9d-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'> Page {page} </span>
            <Button variant="outline" disabled={!transactionsData || page * pageSize >= transactionsData.total || isTransactionsLoading} onClick={() => setPage(p => p + 1)} data-api-unique-id='profitlossreportview-skeleton-with-logic-ra36c1a05aa2d911e-s3036497797' data-api-unique-page-name='src/backend/components/ProfitLossReportView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>;
}