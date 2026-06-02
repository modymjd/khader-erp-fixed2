'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ExpenseAnalytics, ExpenseList, ProfitLossReport } from '@/backend/route-params';
import type { ExpenseCategory, ExpenseSourceType, Granularity, GetExpenseAnalyticsInput, GetExpenseAnalyticsOutput } from '@/backend/actions/ExpenseAnalytics';
import { getExpenseAnalytics } from '@/backend/actions/ExpenseAnalytics';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// ===== 枚举映射 =====
const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External / Manual'
};
const SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual Entry',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment'
};
const GRANULARITY_LABELS: Record<Granularity, string> = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly'
};

// ===== 日期快捷辅助函数 =====
const getThisMonthDates = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const start = new Date(y, m, 1);
  const end = new Date(y, m + 1, 0);
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0]
  };
};
const getLastQuarterDates = () => {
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
};
const getYTDDates = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  return {
    start: start.toISOString().split('T')[0],
    end: now.toISOString().split('T')[0]
  };
};
export default function ExpenseAnalyticsPage() {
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
    if (preset === 'THIS_MONTH') dates = getThisMonthDates();else if (preset === 'LAST_QUARTER') dates = getLastQuarterDates();else dates = getYTDDates();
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
    ExpenseList.navigateToWithCategory(router, {
      category
    });
  }, [router]);

  // ===== Derived State =====
  const hasData = useMemo(() => {
    return data && (data.trendData.length > 0 || data.categoryDistribution.length > 0);
  }, [data]);

  // ===== Render =====
  if (loading && !data) {
    return <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r869d09de103e3571-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
        <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r2a471aef70f60162-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Loading analytics data...</p>
      </div>;
  }
  return <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r53e067ec6cc11015-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
      {/* Global Control Bar */}
      <section data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re28fd64c419c03f1-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
        <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r6421dbabc76d0c0e-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
          <Button variant="outline" onClick={() => applyPreset('THIS_MONTH')} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r36ad9fc2599ebda7-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>This Month</Button>
          <Button variant="outline" onClick={() => applyPreset('LAST_QUARTER')} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r407d5841e85fbd92-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Last Quarter</Button>
          <Button variant="outline" onClick={() => applyPreset('YTD')} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra33c255a4f0338a2-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>YTD</Button>
        </div>
        
        <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rba4d9d1f0a790b3d-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
          <Input type="date" value={startDateInput} onChange={handleStartDateChange} placeholder="Start Date" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra11b1e7a5b304eaf-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
          <Input type="date" value={endDateInput} onChange={handleEndDateChange} placeholder="End Date" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r4795c70b0d455730-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
          <Button onClick={applyCustomDateFilter} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r8fa45b456b20bc34-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Apply</Button>
        </div>

        <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-red3c4bc4f07a0c51-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleExport} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r549b8a9b6c4786b1-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Export</Button>
          <Button variant="secondary" onClick={goToExpenseList} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r3250182aa8384d39-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>View List</Button>
          <Button variant="secondary" onClick={goToProfitLoss} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r0dfaf030223edf4d-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>View P&L</Button>
        </div>
      </section>

      {!hasData && !loading && <section data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra48a446aab706df6-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
          <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rd6964d31c422606a-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>No expense data found for the selected period.</p>
        </section>}

      {data && hasData && <>
          {/* KPI Grid */}
          <section data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rb5d2d4ee526bd382-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re4be6f21d46ffa16-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rbd13114e65093f3b-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Total Expenses</h3>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rb6df70cdf0e7d3b8-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.total.totalAmount}</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-reb433c7d8a3eb483-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.total.popChangePercentage}% vs previous</p>
            </div>
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r8e0dffba0746cc7b-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r89a0a3d1fb7f7c2a-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Raw Material</h3>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r0456930087ea0e41-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.rawMaterial.totalAmount}</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r3fc9ecd6a34bf80d-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.rawMaterial.percentageOfTotal}% of Total</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc1976f0f0a532c3b-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.rawMaterial.popChangePercentage}% vs previous</p>
            </div>
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r19a8534d6e3d9419-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r2a36aaea7cc64c07-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Payroll</h3>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r0651f4b90f314345-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.payroll.totalAmount}</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc394facdbd9cc504-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.payroll.percentageOfTotal}% of Total</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rcde112420a040c20-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.payroll.popChangePercentage}% vs previous</p>
            </div>
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rca1a002e9187d3ca-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re5f042ac45b06319-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>External / Manual</h3>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r9769a8b0742de81e-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.external.totalAmount}</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r1ce1a3a672943561-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.external.percentageOfTotal}% of Total</p>
              <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r9297c6014e25d424-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.external.popChangePercentage}% vs previous</p>
            </div>
          </section>

          {/* Data Visualization Grid */}
          <section data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r342e03f371cf02e6-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
            {/* Trend Chart Area (Represented as Data Table for Zero-CSS requirement) */}
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rad597eac0ae684c0-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <header data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r888dfd1b1daf763d-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r78ccd0270f9e02ba-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Expense Trend</h3>
                <Select value={granularity} onValueChange={handleGranularityChange} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r1d3584b86271d115-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rb41c4f6218bfb89f-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                    <SelectValue placeholder="Granularity" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r4614f73bc9a4175c-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r53b5db491406432b-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                    <SelectItem value="DAILY" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r392b80a6ab05ce8a-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{GRANULARITY_LABELS.DAILY}</SelectItem>
                    <SelectItem value="WEEKLY" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r6cb4eb73c8b28b30-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{GRANULARITY_LABELS.WEEKLY}</SelectItem>
                    <SelectItem value="MONTHLY" data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r064c5b6c17909333-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{GRANULARITY_LABELS.MONTHLY}</SelectItem>
                  </SelectContent>
                </Select>
              </header>
              <Table data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r29e09606cf40c241-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r3ca4754d6818e978-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re9d4647c38cfe40c-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra8adff14d978b758-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Period</TableHead>
                    <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rdee1c7759e06ef33-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Raw Material</TableHead>
                    <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r6ae51901f3eb12b9-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Payroll</TableHead>
                    <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r9ca1c77b39ffa3ed-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>External</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r16985422657ff29c-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  {data.trendData.map((point, index) => <TableRow key={point.period} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r419df0746c072a66-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r59443f491c8eeb68-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.trendData-${index}-period`} data-api-map-var-name='point'>{point.period}</TableCell>
                      <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r1f42a58d04c13f06-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.trendData-${index}-rawMaterial`} data-api-map-var-name='point'>{point.rawMaterial}</TableCell>
                      <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rbb6a3600be63a4ac-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.trendData-${index}-payroll`} data-api-map-var-name='point'>{point.payroll}</TableCell>
                      <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r985bd77a218497af-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.trendData-${index}-external`} data-api-map-var-name='point'>{point.external}</TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Category Chart Area (Represented as Progress List) */}
            <div data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r84b069a133d1e3f3-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <header data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r9be67d38b416ac94-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rb7048c41338ef5c2-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Category Distribution</h3>
              </header>
              <ul data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r2264c1f258c9fb09-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                <li data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r4bff9f9e8bd664e4-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rdbef6a0b0bd15fdc-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{CATEGORY_LABELS.RAW_MATERIAL}</p>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-redd8670dbb38bc71-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.rawMaterial.totalAmount} ({data.kpis.rawMaterial.percentageOfTotal}%)</p>
                  <progress value={data.kpis.rawMaterial.percentageOfTotal} max={100} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra0a08344f9d5af29-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
                </li>
                <li data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rd4534726599fe9c9-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r49b78460edcf1425-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{CATEGORY_LABELS.PAYROLL}</p>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r9f14f3d0cd89d813-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.payroll.totalAmount} ({data.kpis.payroll.percentageOfTotal}%)</p>
                  <progress value={data.kpis.payroll.percentageOfTotal} max={100} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra85781b52977555b-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
                </li>
                <li data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r7a010f2a4524c1d7-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rbcb0a58886eaa603-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{CATEGORY_LABELS.EXTERNAL}</p>
                  <p data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r058484aa0f92099f-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>{data.kpis.external.totalAmount} ({data.kpis.external.percentageOfTotal}%)</p>
                  <progress value={data.kpis.external.percentageOfTotal} max={100} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r0ee41e72c413136a-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' />
                </li>
              </ul>
            </div>
          </section>

          {/* Detailed Data Section */}
          <section data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re78fb928a7f6f9a9-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
            <header data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r7f793fddfb6fc854-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <h3 data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r67aee4a403bf3e4f-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Detailed Breakdown</h3>
            </header>
            <Table data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r658691f81d4d1f64-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r109502cd7d131e81-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                <TableRow data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rad5040a29cbc1f55-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc5e2b92fd7cad569-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Expense Category</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r1a6f6b5283544694-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Source Type</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-re45acee71d4f7219-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Transactions</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rcf1f7a7635bf5dac-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Total Amount</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r76a7b18bca86cd35-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>% of Total</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc10ad332c29b4c93-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Trend</TableHead>
                  <TableHead data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rbd5d3ce0d1b4c391-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r99dba806e5346807-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic'>
                {data.categoryDistribution.map((item, index) => <TableRow key={`${item.category}_${item.sourceType}`} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r658e3985709c712c-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-ra24346c831ba91ef-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>{CATEGORY_LABELS[item.category]}</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rf5e2f4e834914239-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>{SOURCE_TYPE_LABELS[item.sourceType]}</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r4c1e973afedd1420-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-transactionCount`} data-api-map-var-name='item'>{item.transactionCount}</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc6dd3c9b2a84b85d-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-totalAmount`} data-api-map-var-name='item'>{item.totalAmount}</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rc74ba934f685c231-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-percentageOfTotal`} data-api-map-var-name='item'>{item.percentageOfTotal}%</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r4aee8915b234e159-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-popTrendDirection`} data-api-map-var-name='item'>{item.popTrendDirection}</TableCell>
                    <TableCell data-api-unique-id='expenseanalyticsview-skeleton-with-logic-rd0bf46faa8282e28-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="outline" size="sm" onClick={() => drillDownToCategory(item.category)} data-api-unique-id='expenseanalyticsview-skeleton-with-logic-r5e1866fe8c9453cf-s3799113262' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView_skeleton_with_logic' data-api-in-loop='1'>
                        Explore
                      </Button>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>
          </section>
        </>}
    </div>;
}