'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MySalary } from '@/frontend/route-params';
import type { SalaryBreakdownData, SalaryHistoryItem, AvailableYearData, PayrollPaymentStatus } from '@/frontend/actions/MySalary';
import { getSalaryBreakdown, getSalaryHistory, getAvailablePeriods } from '@/frontend/actions/MySalary';
import { toast } from "sonner";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid'
};

// ===== 接口定义 =====
interface FilterFormFields {
  year: string;
  month: string;
}
export default function MySalaryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    periodYear,
    periodMonth
  } = MySalary.getParams(searchParams);

  // ===== State =====
  const [availablePeriods, setAvailablePeriods] = useState<AvailableYearData[]>([]);
  const [isLoadingPeriods, setIsLoadingPeriods] = useState<boolean>(true);
  const [breakdown, setBreakdown] = useState<SalaryBreakdownData | null>(null);
  const [isLoadingBreakdown, setIsLoadingBreakdown] = useState<boolean>(true);
  const [historyList, setHistoryList] = useState<SalaryHistoryItem[]>([]);
  const [historyTotal, setHistoryTotal] = useState<number>(0);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(true);
  const [historyPage, setHistoryPage] = useState<number>(1);
  const historyPageSize = 20;
  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    year: periodYear,
    month: periodMonth
  });

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof FilterFormFields,>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => {
      const next = {
        ...prev,
        [field]: value
      };
      if (field === 'year' && prev.year !== value) {
        next.month = '';
      }
      return next;
    });
  }, []);
  const handleFilterApply = useCallback(() => {
    if (filterForm.year && filterForm.month) {
      MySalary.navigateToWithPeriod(router, {
        periodYear: filterForm.year,
        periodMonth: filterForm.month
      });
    } else {
      MySalary.navigateToDefault(router);
    }
  }, [filterForm.year, filterForm.month, router]);
  const handlePreviousPage = useCallback(() => {
    setHistoryPage(prev => Math.max(1, prev - 1));
  }, []);
  const handleNextPage = useCallback(() => {
    setHistoryPage(prev => prev + 1);
  }, []);

  // ===== Memos =====
  const availableMonthsForSelectedYear = useMemo(() => {
    if (!filterForm.year) return [];
    const yearData = availablePeriods.find(y => y.year.toString() === filterForm.year);
    return yearData ? yearData.months : [];
  }, [filterForm.year, availablePeriods]);
  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(historyTotal / historyPageSize));
  }, [historyTotal, historyPageSize]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    const fetchPeriods = async () => {
      try {
        setIsLoadingPeriods(true);
        const result = await getAvailablePeriods({});
        if (mounted) {
          setAvailablePeriods(result.available_years);
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load available periods');
      } finally {
        if (mounted) setIsLoadingPeriods(false);
      }
    };
    fetchPeriods();
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    let mounted = true;
    const fetchBreakdown = async () => {
      try {
        setIsLoadingBreakdown(true);
        const pYear = periodYear ? parseInt(periodYear, 10) : undefined;
        const pMonth = periodMonth ? parseInt(periodMonth, 10) : undefined;
        const result = await getSalaryBreakdown({
          period_year: pYear && !isNaN(pYear) ? pYear : undefined,
          period_month: pMonth && !isNaN(pMonth) ? pMonth : undefined
        });
        if (mounted) {
          setBreakdown(result.breakdown);
          if (!periodYear && !periodMonth && result.breakdown) {
            setFilterForm({
              year: result.breakdown.payroll_period_year.toString(),
              month: result.breakdown.payroll_period_month.toString()
            });
          } else if (periodYear && periodMonth) {
            setFilterForm({
              year: periodYear,
              month: periodMonth
            });
          }
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load salary breakdown');
      } finally {
        if (mounted) setIsLoadingBreakdown(false);
      }
    };
    fetchBreakdown();
    return () => {
      mounted = false;
    };
  }, [periodYear, periodMonth]);
  useEffect(() => {
    let mounted = true;
    const fetchHistory = async () => {
      try {
        setIsLoadingHistory(true);
        const result = await getSalaryHistory({
          page: historyPage,
          page_size: historyPageSize
        });
        if (mounted) {
          setHistoryList(result.list);
          setHistoryTotal(result.total);
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load history records');
      } finally {
        if (mounted) setIsLoadingHistory(false);
      }
    };
    fetchHistory();
    return () => {
      mounted = false;
    };
  }, [historyPage]);

  // ===== Render =====
  return <main data-api-unique-id='mysalaryview-skeleton-with-logic-reaa2b5c068a4c5a8-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
      <header data-api-unique-id='mysalaryview-skeleton-with-logic-r4fe6ac508fa62927-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
        <h1 data-api-unique-id='mysalaryview-skeleton-with-logic-r2b020775c30789b4-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Financial Telemetry & Compensation</h1>
        <p data-api-unique-id='mysalaryview-skeleton-with-logic-re9c3e0498ed8dc60-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Personal payroll breakdown and historical disbursement records.</p>
      </header>

      <section data-api-unique-id='mysalaryview-skeleton-with-logic-rf45992b026395fae-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
        <div data-api-unique-id='mysalaryview-skeleton-with-logic-rbc94431c9d6f0ad7-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
          <Select value={filterForm.year} onValueChange={val => handleFilterChange('year', val)} disabled={isLoadingPeriods} data-api-unique-id='mysalaryview-skeleton-with-logic-rb4bd5f9b1912d631-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='mysalaryview-skeleton-with-logic-r9d61db0cb5b6ff77-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <SelectValue placeholder="Select Year" data-api-unique-id='mysalaryview-skeleton-with-logic-ree8a188b11e181b1-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='mysalaryview-skeleton-with-logic-r14517b9dc626c61f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              {availablePeriods.map((y, index) => <SelectItem key={y.year} value={y.year.toString()} data-api-unique-id='mysalaryview-skeleton-with-logic-r310eccc77a32fd0f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availablePeriods-${index}-year`} data-api-map-var-name='y'>
                  {y.year}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterForm.month} onValueChange={val => handleFilterChange('month', val)} disabled={isLoadingPeriods || !filterForm.year} data-api-unique-id='mysalaryview-skeleton-with-logic-ra0e0ca461f8d81be-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='mysalaryview-skeleton-with-logic-rdadd1a6a1b4b99f7-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <SelectValue placeholder="Select Month" data-api-unique-id='mysalaryview-skeleton-with-logic-rda6a168b55dc5952-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='mysalaryview-skeleton-with-logic-r56b59edf81e75699-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              {availableMonthsForSelectedYear.map((m, index) => <SelectItem key={m} value={m.toString()} data-api-unique-id='mysalaryview-skeleton-with-logic-r22edbb81d9d14ac4-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availableMonthsForSelectedYear-${index}-$item`} data-api-map-var-name='m'>
                  {m}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Button onClick={handleFilterApply} disabled={isLoadingPeriods || !filterForm.year || !filterForm.month} data-api-unique-id='mysalaryview-skeleton-with-logic-r6d3b01b7198bda0b-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            Retrieve Data
          </Button>
        </div>
      </section>

      <section data-api-unique-id='mysalaryview-skeleton-with-logic-rda4c20a81af48386-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
        {isLoadingBreakdown ? <div data-api-unique-id='mysalaryview-skeleton-with-logic-r025ddf78d5a370d6-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <Skeleton data-api-unique-id='mysalaryview-skeleton-with-logic-r88cee06063212233-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='mysalaryview-skeleton-with-logic-r4b981ca459cae39c-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='mysalaryview-skeleton-with-logic-r049e5d8490a1c325-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' />
          </div> : !breakdown ? <div data-api-unique-id='mysalaryview-skeleton-with-logic-rd3fbc176ac689150-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <p data-api-unique-id='mysalaryview-skeleton-with-logic-re8efb1df406a0fea-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>No breakdown data found for the selected period.</p>
          </div> : <div data-api-unique-id='mysalaryview-skeleton-with-logic-r5bed0becf592caf1-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <Card data-api-unique-id='mysalaryview-skeleton-with-logic-r38658351dcc17833-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='mysalaryview-skeleton-with-logic-r3a5696bded551839-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='mysalaryview-skeleton-with-logic-r749abe75f3e9098d-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Selected Period ({breakdown.payroll_period_year} - {breakdown.payroll_period_month})</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='mysalaryview-skeleton-with-logic-r1b307314e7c12b9f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <p data-api-unique-id='mysalaryview-skeleton-with-logic-ra7ea8b4a39e72662-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Final Salary: {breakdown.payroll_final_salary}</p>
                <div data-api-unique-id='mysalaryview-skeleton-with-logic-r3cfd8f4c9b3f3d77-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                  <span data-api-unique-id='mysalaryview-skeleton-with-logic-rab254889e5eddd4a-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Status: {STATUS_LABELS[breakdown.payroll_payment_status]}</span>
                  <span data-api-unique-id='mysalaryview-skeleton-with-logic-rd0bc83c3c050f4a4-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Date: {breakdown.payroll_payment_date ? breakdown.payroll_payment_date.substring(0, 10) : 'N/A'}</span>
                </div>
              </CardContent>
            </Card>

            <Card data-api-unique-id='mysalaryview-skeleton-with-logic-r2700e0e82ec19a3b-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='mysalaryview-skeleton-with-logic-r7ec0633eac4d3bb9-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='mysalaryview-skeleton-with-logic-r1c0b72f64bbeb86f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Gross Additions</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='mysalaryview-skeleton-with-logic-rf6b35a0e95ffa48e-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <p data-api-unique-id='mysalaryview-skeleton-with-logic-rc06399d65d9d84ae-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Base Salary: {breakdown.payroll_base_salary}</p>
                <p data-api-unique-id='mysalaryview-skeleton-with-logic-red31bbbbb6774834-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Allowances: {breakdown.payroll_allowances}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='mysalaryview-skeleton-with-logic-r51ab4403c15fc199-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='mysalaryview-skeleton-with-logic-r79680c26acd24191-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='mysalaryview-skeleton-with-logic-re06d8dd200b35955-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Penalty Deductions</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='mysalaryview-skeleton-with-logic-r5d75786c0baf3a69-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <p data-api-unique-id='mysalaryview-skeleton-with-logic-ra0491828c373a5d8-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Absence Deductions: {breakdown.payroll_absence_deductions}</p>
                <p data-api-unique-id='mysalaryview-skeleton-with-logic-re954317d83f0c680-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Late Deductions: {breakdown.payroll_late_deductions}</p>
              </CardContent>
            </Card>
          </div>}
      </section>

      <section data-api-unique-id='mysalaryview-skeleton-with-logic-rc930e3cb15b1268c-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
        <p data-api-unique-id='mysalaryview-skeleton-with-logic-r525136dd164df010-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
          [Base Salary] + [Allowances] - [Absence Deductions] - [Late Deductions] = [Final Salary]
        </p>
      </section>

      <section data-api-unique-id='mysalaryview-skeleton-with-logic-r47df180982e7608f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
        <h2 data-api-unique-id='mysalaryview-skeleton-with-logic-r92bc10d0c6706d88-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Disbursement History</h2>
        
        {isLoadingHistory ? <Skeleton data-api-unique-id='mysalaryview-skeleton-with-logic-ra409edf3167b8711-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' /> : historyList.length === 0 ? <p data-api-unique-id='mysalaryview-skeleton-with-logic-r60d69b103e603b7c-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>No historical records found.</p> : <Table data-api-unique-id='mysalaryview-skeleton-with-logic-rd38c1d0a10227e9b-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='mysalaryview-skeleton-with-logic-r974331fb963a461b-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              <TableRow data-api-unique-id='mysalaryview-skeleton-with-logic-r87e34e87ecd025ae-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
                <TableHead data-api-unique-id='mysalaryview-skeleton-with-logic-r81849f0db78c6fad-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Period</TableHead>
                <TableHead data-api-unique-id='mysalaryview-skeleton-with-logic-r2c2b947ad3589c39-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Final Salary Amount</TableHead>
                <TableHead data-api-unique-id='mysalaryview-skeleton-with-logic-ra1259c8fcb4e931e-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Payment Date</TableHead>
                <TableHead data-api-unique-id='mysalaryview-skeleton-with-logic-r3d8c80fb98f339b2-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Payment Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='mysalaryview-skeleton-with-logic-rb838ae50604308fb-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
              {historyList.map((item, index) => <TableRow key={item.payroll_id} data-api-unique-id='mysalaryview-skeleton-with-logic-rb3283bb942c9c60f-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='mysalaryview-skeleton-with-logic-rf1649ae04c262068-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-payroll_period_year`} data-api-map-var-name='item'>{item.payroll_period_year} / {item.payroll_period_month}</TableCell>
                  <TableCell data-api-unique-id='mysalaryview-skeleton-with-logic-re71eccaa952af996-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyList-${index}-payroll_final_salary`} data-api-map-var-name='item'>{item.payroll_final_salary}</TableCell>
                  <TableCell data-api-unique-id='mysalaryview-skeleton-with-logic-re510dd1c2b9680fd-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1'>{item.payroll_payment_date ? item.payroll_payment_date.substring(0, 10) : ''}</TableCell>
                  <TableCell data-api-unique-id='mysalaryview-skeleton-with-logic-rf8a08589bfa618a0-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[item.payroll_payment_status]}</TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}

        <div data-api-unique-id='mysalaryview-skeleton-with-logic-rad4ae38603c04ccc-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
          <Button variant="outline" disabled={historyPage <= 1 || isLoadingHistory} onClick={handlePreviousPage} data-api-unique-id='mysalaryview-skeleton-with-logic-r1ac04f8adc207ccf-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='mysalaryview-skeleton-with-logic-r46fa110d8dcdce6b-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>Page {historyPage} of {totalPages}</span>
          <Button variant="outline" disabled={historyPage >= totalPages || isLoadingHistory} onClick={handleNextPage} data-api-unique-id='mysalaryview-skeleton-with-logic-r829a40ae8d75f579-s3258997685' data-api-unique-page-name='src/frontend/components/MySalaryView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </section>
    </main>;
}