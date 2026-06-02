'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollList, PayrollGenerate, PayrollDetail } from '@/backend/route-params';
import type { PayrollPaymentStatus, PayrollListItem, GetPayrollListInput } from '@/backend/actions/PayrollList';
import { getPayrollList, getDepartmentOptions } from '@/backend/actions/PayrollList';
import { toast } from 'sonner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

// ===== Enums & Constants =====
const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  PAID: 'Paid',
  UNPAID: 'Unpaid'
};
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({
  length: 11
}, (_, i) => (CURRENT_YEAR - 5 + i).toString());
const MONTHS = Array.from({
  length: 12
}, (_, i) => (i + 1).toString());

// ===== Types =====
interface FilterFormState {
  periodYear: string;
  periodMonth: string;
  paymentStatus: PayrollPaymentStatus | 'ALL';
  department: string;
  employeeKeyword: string;
  employeeId: string;
}
export default function PayrollListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = PayrollList.getParams(searchParams);

  // ===== State =====
  const initialFilters = useMemo<FilterFormState>(() => ({
    periodYear: urlParams.periodYear || '',
    periodMonth: urlParams.periodMonth || '',
    paymentStatus: urlParams.paymentStatus as PayrollPaymentStatus || 'ALL',
    department: urlParams.department || '',
    employeeKeyword: '',
    employeeId: urlParams.employeeId || ''
  }), [urlParams]);
  const [filterForm, setFilterForm] = useState<FilterFormState>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterFormState>(initialFilters);
  const [departmentOptions, setDepartmentOptions] = useState<string[]>([]);
  const [list, setList] = useState<PayrollListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // ===== Effects =====
  useEffect(() => {
    const fetchOptions = async () => {
      setOptionsLoading(true);
      try {
        const result = await getDepartmentOptions();
        setDepartmentOptions(result.departments);
      } catch (error) {
        // Error is handled by global interceptor, toast is shown
      } finally {
        setOptionsLoading(false);
      }
    };
    fetchOptions();
  }, []);
  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetPayrollListInput = {
        page,
        pageSize,
        periodYear: appliedFilters.periodYear ? Number(appliedFilters.periodYear) : undefined,
        periodMonth: appliedFilters.periodMonth ? Number(appliedFilters.periodMonth) : undefined,
        paymentStatus: appliedFilters.paymentStatus === 'ALL' ? undefined : appliedFilters.paymentStatus,
        department: appliedFilters.department || undefined,
        employeeKeyword: appliedFilters.employeeKeyword || undefined,
        employeeId: appliedFilters.employeeId || undefined
      };
      const result = await getPayrollList(payload);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // Error handled by global interceptor
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, appliedFilters]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FilterFormState,>(field: K, value: FilterFormState[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyFilter = () => {
    setPage(1);
    setAppliedFilters(filterForm);
  };
  const handleResetFilter = () => {
    const emptyFilters: FilterFormState = {
      periodYear: '',
      periodMonth: '',
      paymentStatus: 'ALL',
      department: '',
      employeeKeyword: '',
      employeeId: ''
    };
    setFilterForm(emptyFilters);
    setAppliedFilters(emptyFilters);
    setPage(1);
  };
  const handleGeneratePayroll = () => {
    if (appliedFilters.periodYear && appliedFilters.periodMonth) {
      PayrollGenerate.navigateToWithPeriodYearAndPeriodMonth(router, {
        periodYear: appliedFilters.periodYear,
        periodMonth: appliedFilters.periodMonth
      });
    } else {
      PayrollGenerate.navigateTo(router);
    }
  };
  const handleViewDetails = (payrollId: string) => {
    PayrollDetail.navigateToWithPayrollId(router, {
      payrollId
    });
  };

  // ===== Render =====
  return <div data-api-unique-id='payrolllistview-skeleton-with-logic-re4cea11ccc4cdfb0-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
      <div data-api-unique-id='payrolllistview-skeleton-with-logic-r8ef8f3f92f10f37e-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
        <h2 data-api-unique-id='payrolllistview-skeleton-with-logic-r797cc80e45624d62-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Payroll Management</h2>
        <Button onClick={handleGeneratePayroll} data-api-unique-id='payrolllistview-skeleton-with-logic-r858fa5e40535d894-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          Generate Payroll
        </Button>
      </div>

      <fieldset data-api-unique-id='payrolllistview-skeleton-with-logic-rab0a3feb672ca99a-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
        <legend data-api-unique-id='payrolllistview-skeleton-with-logic-rfa4a2f7138d78546-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Filters</legend>
        <div data-api-unique-id='payrolllistview-skeleton-with-logic-ra69a00fb56b05b63-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          <Select value={filterForm.periodYear} onValueChange={val => handleFormFieldChange('periodYear', val)} data-api-unique-id='payrolllistview-skeleton-with-logic-r6c1ff68bc1897a72-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='payrolllistview-skeleton-with-logic-r329ca0dd41c40077-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectValue placeholder="Year" data-api-unique-id='payrolllistview-skeleton-with-logic-r6dfaad531e939788-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='payrolllistview-skeleton-with-logic-r4113a8ba33edcfaf-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectItem value=" " data-api-unique-id='payrolllistview-skeleton-with-logic-r1430f333a7b0a664-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>All Years</SelectItem>
              {YEARS.map((y, index) => <SelectItem key={y} value={y} data-api-unique-id='payrolllistview-skeleton-with-logic-r411d95d5172d7d4f-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`YEARS-${index}-$item`} data-api-map-var-name='y'>{y}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterForm.periodMonth} onValueChange={val => handleFormFieldChange('periodMonth', val)} data-api-unique-id='payrolllistview-skeleton-with-logic-rb75fe68fa7e94cc6-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='payrolllistview-skeleton-with-logic-r4e9e3bd096352f6e-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectValue placeholder="Month" data-api-unique-id='payrolllistview-skeleton-with-logic-re650b7095d478360-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='payrolllistview-skeleton-with-logic-rb07c7e32f5f45230-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectItem value=" " data-api-unique-id='payrolllistview-skeleton-with-logic-r46d65e6d84a29371-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>All Months</SelectItem>
              {MONTHS.map((m, index) => <SelectItem key={m} value={m} data-api-unique-id='payrolllistview-skeleton-with-logic-r6fdd9499120b7151-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`MONTHS-${index}-$item`} data-api-map-var-name='m'>{m}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterForm.department} onValueChange={val => handleFormFieldChange('department', val)} disabled={optionsLoading} data-api-unique-id='payrolllistview-skeleton-with-logic-rf8461172f1863b3a-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='payrolllistview-skeleton-with-logic-r7f1142d64f636ecc-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectValue placeholder="Department" data-api-unique-id='payrolllistview-skeleton-with-logic-rac1941ac68ad333b-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='payrolllistview-skeleton-with-logic-rc220bec49c78e7ab-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectItem value=" " data-api-unique-id='payrolllistview-skeleton-with-logic-rb1dd91bdbd928250-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>All Departments</SelectItem>
              {departmentOptions.map((dept, index) => <SelectItem key={dept} value={dept} data-api-unique-id='payrolllistview-skeleton-with-logic-rb6d39da6e3aaac49-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`departmentOptions-${index}-$item`} data-api-map-var-name='dept'>{dept}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterForm.paymentStatus} onValueChange={val => handleFormFieldChange('paymentStatus', val as PayrollPaymentStatus | 'ALL')} data-api-unique-id='payrolllistview-skeleton-with-logic-r492039131c227b66-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='payrolllistview-skeleton-with-logic-raa15283542bb964f-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectValue placeholder="Status" data-api-unique-id='payrolllistview-skeleton-with-logic-reb2fe86da57d46cb-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='payrolllistview-skeleton-with-logic-r07bb87618ef1efc6-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='payrolllistview-skeleton-with-logic-r0ef15d744f78d780-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>All Status</SelectItem>
              <SelectItem value="PAID" data-api-unique-id='payrolllistview-skeleton-with-logic-rab7c4307dc2a23a4-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>{STATUS_LABELS.PAID}</SelectItem>
              <SelectItem value="UNPAID" data-api-unique-id='payrolllistview-skeleton-with-logic-rc11e602df496d620-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>{STATUS_LABELS.UNPAID}</SelectItem>
            </SelectContent>
          </Select>

          <Input placeholder="Employee ID or Name" value={filterForm.employeeKeyword} onChange={e => handleFormFieldChange('employeeKeyword', e.target.value)} data-api-unique-id='payrolllistview-skeleton-with-logic-rd25700909b9dc566-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />

          <Button type="button" onClick={handleResetFilter} variant="outline" data-api-unique-id='payrolllistview-skeleton-with-logic-rde605ae55e66c0d8-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            Reset
          </Button>
          <Button type="button" onClick={handleApplyFilter} data-api-unique-id='payrolllistview-skeleton-with-logic-r57fd5b78615eb40d-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            Search
          </Button>
        </div>
      </fieldset>

      <div data-api-unique-id='payrolllistview-skeleton-with-logic-ra1c490378dbd1892-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
        <Table data-api-unique-id='payrolllistview-skeleton-with-logic-rdd75f5d4fd0d4989-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='payrolllistview-skeleton-with-logic-r472bc2f0a67d0d25-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='payrolllistview-skeleton-with-logic-rf2034d8b074e3097-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r0b132ca1c1e0bddf-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Employee</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-rf30a11a33ea1727b-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Period</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-rd1dda1addafb91d4-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Base Salary</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r9dec715aa26f1054-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Allowances</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-re48477a1b7272efc-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Absence Days</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r106e320161d1c441-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Late Hours</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r8b177a042ebaa07c-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Total Deductions</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-rdac3daf57c504e75-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Final Salary</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r24546882d55b4cc9-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='payrolllistview-skeleton-with-logic-r02990da6cc3f2864-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='payrolllistview-skeleton-with-logic-r4212f8fbdf63a05b-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            {loading && <TableRow data-api-unique-id='payrolllistview-skeleton-with-logic-r2c8887c2c131eefe-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
                <TableCell colSpan={10} data-api-unique-id='payrolllistview-skeleton-with-logic-rd11b31c7a8f33e4a-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Loading payroll records...</TableCell>
              </TableRow>}
            
            {!loading && list.length === 0 && <TableRow data-api-unique-id='payrolllistview-skeleton-with-logic-r999bc06102db3605-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
                <TableCell colSpan={10} data-api-unique-id='payrolllistview-skeleton-with-logic-r93d7c7fd52a09228-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>No payroll records found.</TableCell>
              </TableRow>}

            {!loading && list.map((record, index) => <TableRow key={record.payroll_id} data-api-unique-id='payrolllistview-skeleton-with-logic-r84404e8ed19af7aa-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-rd5ec83bf6542cabd-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                  <div data-api-unique-id='payrolllistview-skeleton-with-logic-r2e3b7258661ce4d7-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-employee_code`} data-api-map-var-name='record'>{record.employee_code}</div>
                  <div data-api-unique-id='payrolllistview-skeleton-with-logic-r5a9158b7f2d70f69-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-employee_name`} data-api-map-var-name='record'>{record.employee_name}</div>
                  <div data-api-unique-id='payrolllistview-skeleton-with-logic-r5f24c69376989faf-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-department`} data-api-map-var-name='record'>{record.department}</div>
                </TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-rae366af020568384-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-period_year`} data-api-map-var-name='record'>{record.period_year}-{String(record.period_month).padStart(2, '0')}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-r745b62ea4402f977-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>{record.base_salary.toFixed(2)}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-r93eb45e52b9b7936-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>{record.allowances.toFixed(2)}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-rb6b2b0b73b17fcbe-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-absence_days`} data-api-map-var-name='record'>{record.absence_days}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-r962271735ec26d4a-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-late_hours`} data-api-map-var-name='record'>{record.late_hours}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-r0b67283582562f0c-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>{record.total_deductions.toFixed(2)}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-rfaf54241e2d4d62e-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>{record.final_salary.toFixed(2)}</TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-rf1728f481073da7e-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                  <Badge variant={record.payment_status === 'PAID' ? 'default' : 'secondary'} data-api-unique-id='payrolllistview-skeleton-with-logic-r8b7b0da9110848cb-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                    {STATUS_LABELS[record.payment_status]}
                  </Badge>
                </TableCell>
                <TableCell data-api-unique-id='payrolllistview-skeleton-with-logic-r4f80f9920614a335-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                  <Button variant="outline" size="sm" onClick={() => handleViewDetails(record.payroll_id)} data-api-unique-id='payrolllistview-skeleton-with-logic-r01111b80bc12f454-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' data-api-in-loop='1'>
                    View
                  </Button>
                </TableCell>
              </TableRow>)}
          </TableBody>
        </Table>
      </div>

      <div data-api-unique-id='payrolllistview-skeleton-with-logic-r3f0c59b3369cf728-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
        <span data-api-unique-id='payrolllistview-skeleton-with-logic-r60f71573549212aa-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Total: {total} records</span>
        <Select value={pageSize.toString()} onValueChange={val => {
        setPageSize(Number(val));
        setPage(1);
      }} data-api-unique-id='payrolllistview-skeleton-with-logic-rf6f47fdeda4bbcbe-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='payrolllistview-skeleton-with-logic-rd59a4d93bea638f9-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectValue data-api-unique-id='payrolllistview-skeleton-with-logic-r2623b7a0b7ce65a0-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='payrolllistview-skeleton-with-logic-r850d6a32cb376fa1-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
            <SelectItem value="10" data-api-unique-id='payrolllistview-skeleton-with-logic-r8e71bb7cc68d00bb-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>10 / page</SelectItem>
            <SelectItem value="20" data-api-unique-id='payrolllistview-skeleton-with-logic-r3d4595dd2b67868d-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>20 / page</SelectItem>
            <SelectItem value="50" data-api-unique-id='payrolllistview-skeleton-with-logic-r30c8bb230a41a80d-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>50 / page</SelectItem>
          </SelectContent>
        </Select>
        
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))} data-api-unique-id='payrolllistview-skeleton-with-logic-r8e5fb1fd11e47bf0-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          Previous
        </Button>
        <span data-api-unique-id='payrolllistview-skeleton-with-logic-r382336a9d2c678a4-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>Page {page}</span>
        <Button variant="outline" disabled={page * pageSize >= total} onClick={() => setPage(p => p + 1)} data-api-unique-id='payrolllistview-skeleton-with-logic-raabefedd14a71223-s4167456978' data-api-unique-page-name='src/backend/components/PayrollListView_skeleton_with_logic'>
          Next
        </Button>
      </div>
    </div>;
}