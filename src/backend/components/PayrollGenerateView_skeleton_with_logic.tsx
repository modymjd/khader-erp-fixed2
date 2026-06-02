'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollGenerate, PayrollList } from '@/backend/route-params';
import type { PayrollScopeType, DepartmentOption, EmployeeOption, PreviewPayrollOutput, PayrollPreviewItem } from '@/backend/actions/PayrollGenerate';
import { getGenerateOptions, previewPayroll, generatePayroll } from '@/backend/actions/PayrollGenerate';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

// ===== Enums Mapping =====
const SCOPE_TYPE_LABELS: Record<PayrollScopeType, string> = {
  ALL: 'All Employees',
  DEPARTMENT: 'By Department',
  CUSTOM: 'Custom Selection'
};
export default function PayrollGeneratePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = PayrollGenerate.getParams(searchParams);

  // ===== State =====
  const [optionsLoading, setOptionsLoading] = useState<boolean>(true);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [periodYear, setPeriodYear] = useState<number>(new Date().getFullYear());
  const [periodMonth, setPeriodMonth] = useState<number>(new Date().getMonth() + 1 || 12);
  const [scopeType, setScopeType] = useState<PayrollScopeType>('ALL');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [previewLoading, setPreviewLoading] = useState<boolean>(false);
  const [previewData, setPreviewData] = useState<PreviewPayrollOutput | null>(null);
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [generating, setGenerating] = useState<boolean>(false);

  // ===== Select Options Data =====
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];
  }, []);
  const monthOptions = useMemo(() => {
    return Array.from({
      length: 12
    }, (_, i) => i + 1);
  }, []);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    setOptionsLoading(true);
    getGenerateOptions().then(data => {
      if (mounted) {
        setDepartments(data.departments);
        setEmployees(data.employees);
      }
    }).catch(err => {
      if (mounted) {
        toast.error(err.message || 'Failed to load options');
      }
    }).finally(() => {
      if (mounted) {
        setOptionsLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (params.periodYear) {
      const year = parseInt(params.periodYear, 10);
      if (!isNaN(year)) setPeriodYear(year);
    }
    if (params.periodMonth) {
      const month = parseInt(params.periodMonth, 10);
      if (!isNaN(month)) setPeriodMonth(month);
    }
    if (params.department) {
      setScopeType('DEPARTMENT');
      setSelectedDepartment(params.department);
    }
  }, [params]);

  // ===== Handlers =====
  const handleReset = useCallback(() => {
    setPreviewData(null);
    setScopeType('ALL');
    setSelectedDepartment('');
    setSelectedEmployees([]);
    setSearchKeyword('');
    const date = new Date();
    setPeriodYear(date.getFullYear());
    setPeriodMonth(date.getMonth() + 1 || 12);
    toast.info('Form has been reset');
  }, []);
  const handlePreview = async () => {
    if (scopeType === 'DEPARTMENT' && !selectedDepartment) {
      toast.error('Please select a department');
      return;
    }
    if (scopeType === 'CUSTOM' && selectedEmployees.length === 0) {
      toast.error('Please select at least one employee');
      return;
    }
    setPreviewLoading(true);
    try {
      const data = await previewPayroll({
        period_year: periodYear,
        period_month: periodMonth,
        scope_type: scopeType,
        department: scopeType === 'DEPARTMENT' ? selectedDepartment : undefined,
        employee_ids: scopeType === 'CUSTOM' ? selectedEmployees : undefined
      });
      setPreviewData(data);
      toast.success('Preview calculation completed');
    } catch (err: any) {
      toast.error(err.message || 'Failed to calculate preview');
    } finally {
      setPreviewLoading(false);
    }
  };
  const handleGenerate = async () => {
    if (!previewData) {
      toast.error('Please run the calculation preview first');
      return;
    }
    setGenerating(true);
    try {
      const data = await generatePayroll({
        period_year: periodYear,
        period_month: periodMonth,
        scope_type: scopeType,
        department: scopeType === 'DEPARTMENT' ? selectedDepartment : undefined,
        employee_ids: scopeType === 'CUSTOM' ? selectedEmployees : undefined
      });
      toast.success(`Successfully generated ${data.generated_count} payroll records`);
      PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, {
        periodYear: String(periodYear),
        periodMonth: String(periodMonth)
      });
    } catch (err: any) {
      toast.error(err.message || 'Failed to generate payroll');
      setGenerating(false);
    }
  };
  const handleEmployeeToggle = (employeeId: string, checked: boolean) => {
    setSelectedEmployees(prev => {
      if (checked) {
        return [...prev, employeeId];
      }
      return prev.filter(id => id !== employeeId);
    });
  };
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value);
  };
  const handleExportCSV = () => {
    toast.info('Export to CSV is not implemented yet');
  };

  // ===== Computed Data =====
  const filteredPreviewList = useMemo(() => {
    if (!previewData?.preview_list) return [];
    const lowerKey = searchKeyword.toLowerCase();
    if (!lowerKey) return previewData.preview_list;
    return previewData.preview_list.filter(item => item.employee_name.toLowerCase().includes(lowerKey) || item.employee_code.toLowerCase().includes(lowerKey));
  }, [previewData, searchKeyword]);

  // ===== Render =====
  return <main data-api-unique-id='payrollgenerateview-skeleton-with-logic-rae752ec52feecd92-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
      <header data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4869baf64147176f-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
        <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2615e99da868bc67-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
          <h2 data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2d9d2bd8a17c39e6-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Payroll Generation Control</h2>
          <nav data-api-unique-id='payrollgenerateview-skeleton-with-logic-rc9a48f78fa412568-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            <span data-api-unique-id='payrollgenerateview-skeleton-with-logic-r9d3ecf75432271a7-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>HR & Payroll</span> / <span data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8ce88c6167e4d9a5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Generate Payroll</span>
          </nav>
        </div>
        <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r9442f2533a96f079-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleReset} disabled={generating} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r201e2421384310cc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            Cancel / Reset
          </Button>
          <Button onClick={handleGenerate} disabled={generating || !previewData} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4d2b2bae0d259c98-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            {generating ? 'Generating...' : 'Generate Payroll Records'}
          </Button>
        </div>
      </header>

      <section data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5c5a8ce04b08847c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
        <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rabaa2f274f035f11-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
          <Card data-api-unique-id='payrollgenerateview-skeleton-with-logic-r445bfbb36ad05bde-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrollgenerateview-skeleton-with-logic-rc63a26c9633090ef-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrollgenerateview-skeleton-with-logic-r95b88498247da06b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Generation Parameters</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-rdf100acb0697bd94-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
              <fieldset disabled={optionsLoading || generating} data-api-unique-id='payrollgenerateview-skeleton-with-logic-rc697a5f70e123fc1-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r224a30869eb6fb18-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <Label data-api-unique-id='payrollgenerateview-skeleton-with-logic-r175833d838810114-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Period Year</Label>
                  <Select value={String(periodYear)} onValueChange={val => setPeriodYear(Number(val))} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r15b8e4c5971a6aee-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='payrollgenerateview-skeleton-with-logic-r3811bd35d45cd183-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Year" data-api-unique-id='payrollgenerateview-skeleton-with-logic-rd8e55557c8424562-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8c62d5b6e8b492d3-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      {yearOptions.map((year, index) => <SelectItem key={year} value={String(year)} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2f8ed12e41d78ba6-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`yearOptions-${index}-$item`} data-api-map-var-name='year'>
                          {year}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-raf699a66ec5700df-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <Label data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8d0c23006785277b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Period Month</Label>
                  <Select value={String(periodMonth)} onValueChange={val => setPeriodMonth(Number(val))} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r183b1a156c6a1e1b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2440a447dd92e284-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Month" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4a5a62c9be9ac91c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5e5ede3d29a86716-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      {monthOptions.map((month, index) => <SelectItem key={month} value={String(month)} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r0fcdbe21ba96a54e-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`monthOptions-${index}-$item`} data-api-map-var-name='month'>
                          {month}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-re3107c566b57cccc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <Label data-api-unique-id='payrollgenerateview-skeleton-with-logic-rc7fed3d03292b674-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Scope Definition</Label>
                  <RadioGroup value={scopeType} onValueChange={val => setScopeType(val as PayrollScopeType)} data-api-unique-id='payrollgenerateview-skeleton-with-logic-re19302a117319f8d-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r06db6d9088760a23-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <RadioGroupItem value="ALL" id="scope-all" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r77264402bbfcb61c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                      <Label htmlFor="scope-all" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8d7cb2d66ec7ec14-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>{SCOPE_TYPE_LABELS.ALL}</Label>
                    </div>
                    <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rd3d6296ec4516a14-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <RadioGroupItem value="DEPARTMENT" id="scope-dept" data-api-unique-id='payrollgenerateview-skeleton-with-logic-rbc8bc95e5f62a5e8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                      <Label htmlFor="scope-dept" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r16240cc0b4dd9051-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>{SCOPE_TYPE_LABELS.DEPARTMENT}</Label>
                    </div>
                    <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rf4ab08af688cf449-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <RadioGroupItem value="CUSTOM" id="scope-custom" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r27b4a991be618c47-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                      <Label htmlFor="scope-custom" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r781caffd1d602e01-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>{SCOPE_TYPE_LABELS.CUSTOM}</Label>
                    </div>
                  </RadioGroup>
                </div>

                {scopeType === 'DEPARTMENT' && <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r54de18b4776b0a1c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8c3ed9350681286a-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Department</Label>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r0114c015ee8971b5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='payrollgenerateview-skeleton-with-logic-ree69d114d95aeed8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                        <SelectValue placeholder="Select a Department" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r43463b55f09dc8f6-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-read9ad2d057bf8bc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                        {departments.length === 0 && <SelectItem value="empty" disabled data-api-unique-id='payrollgenerateview-skeleton-with-logic-r622884ef1c5a9a37-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                            No departments found
                          </SelectItem>}
                        {departments.map((dept, index) => <SelectItem key={dept.department_name} value={dept.department_name} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5ad51cd88543564b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`departments-${index}-department_name`} data-api-map-var-name='dept'>
                            {dept.department_name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>}

                {scopeType === 'CUSTOM' && <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r34abec82bfe9ea00-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrollgenerateview-skeleton-with-logic-r657f9e38b009c0b7-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Select Employees</Label>
                    {employees.length === 0 ? <p data-api-unique-id='payrollgenerateview-skeleton-with-logic-ra1ee3a5eda415794-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>No active employees found.</p> : <ul data-api-unique-id='payrollgenerateview-skeleton-with-logic-rdadd16381e45a6a0-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                        {employees.map((emp, index) => <li key={emp.employee_id} data-api-unique-id='payrollgenerateview-skeleton-with-logic-rcc9dabc6ad56c19e-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1'>
                            <Checkbox id={`emp-${emp.employee_id}`} checked={selectedEmployees.includes(emp.employee_id)} onCheckedChange={checked => handleEmployeeToggle(emp.employee_id, checked === true)} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7455d85aa7ef48ff-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' />
                            <Label htmlFor={`emp-${emp.employee_id}`} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r65b8f8b01fe8ea58-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`employees-${index}-employee_code`} data-api-map-var-name='emp'>
                              {emp.employee_code} - {emp.employee_name} ({emp.department})
                            </Label>
                          </li>)}
                      </ul>}
                  </div>}

                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7fa346abd683dc37-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <Button onClick={handlePreview} disabled={previewLoading || optionsLoading || generating} data-api-unique-id='payrollgenerateview-skeleton-with-logic-rbd356465ad277c61-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    {previewLoading ? 'Calculating...' : 'Run Calculation Preview'}
                  </Button>
                </div>
              </fieldset>
            </CardContent>
          </Card>
        </div>

        <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r8a0b4aeae4b2a476-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
          <Card data-api-unique-id='payrollgenerateview-skeleton-with-logic-rcf7e7123a74c3f7e-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrollgenerateview-skeleton-with-logic-ra2252d78616d43f0-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2bec1a83ce19e474-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Active Calculation Formulas</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-rf83851dfff3c678e-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
              <ul data-api-unique-id='payrollgenerateview-skeleton-with-logic-r6cdacac08d3546c8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-r444aafbf22761ba3-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-r3608b6ff5ba30979-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Late Deduction:</strong> Late Hours × (Base Salary ÷ (30 × Working Hours))
                </li>
                <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7cfb9473c9e3a440-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-rcef1d4d7bccbdf4f-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Absence Deduction:</strong> Absence Days × (Base Salary ÷ 30)
                </li>
                <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-re5bf6e75c3727f69-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-r6bf3b0e4557a55ac-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Net Salary Equation:</strong> Base + Allowances - Absence Deductions - Late Deductions
                </li>
              </ul>
              <p data-api-unique-id='payrollgenerateview-skeleton-with-logic-rcb02187499d773ad-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Generated records will default to UNPAID status.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section data-api-unique-id='payrollgenerateview-skeleton-with-logic-r3961e1f5189e5115-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
        <Card data-api-unique-id='payrollgenerateview-skeleton-with-logic-rb35b2cbd0d7ed504-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2e39ca633699a800-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2238ae33888acfb3-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Calculation Preview</CardTitle>
            <CardDescription data-api-unique-id='payrollgenerateview-skeleton-with-logic-r62728da6a7d450c3-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
              {previewData ? <>
                  <Badge variant="secondary" data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5d135f556ce767ea-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Records: {previewData.preview_list.length}</Badge>
                  <Badge variant="outline" data-api-unique-id='payrollgenerateview-skeleton-with-logic-re554e16399ace282-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Validated</Badge>
                </> : <span data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4f434348362727b5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>No preview data. Run calculation to see results.</span>}
            </CardDescription>
          </CardHeader>
          <CardContent data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5f4eeb16028f4767-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
            {previewData && <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r1a0c84972aa2201b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rdd4e3c2aa0f81939-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <Input placeholder="Search Employee Code or Name" value={searchKeyword} onChange={handleSearchChange} disabled={generating} data-api-unique-id='payrollgenerateview-skeleton-with-logic-rfae4741ac3419a2f-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' />
                  <Button variant="outline" onClick={handleExportCSV} disabled={generating} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r903cc067f3d6b46f-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    Export to CSV
                  </Button>
                </div>

                <Table data-api-unique-id='payrollgenerateview-skeleton-with-logic-r081d60f834b6250d-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='payrollgenerateview-skeleton-with-logic-r1a94b8dc7dd42982-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='payrollgenerateview-skeleton-with-logic-re2c941ad2aae361c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4f1d888b1619a3b1-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Employee Info</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-rc557fa9fa488d1b6-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Department</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-r5ad5c6791c6fb944-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Base Salary</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-r22971c0bc0f2db03-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Allowances</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-rb1df232ddd602a2b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Absence (Days/Ded.)</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-rb22486bc3091d922-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Late (Hrs/Ded.)</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-r93f8c37f787407b4-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Deductions</TableHead>
                      <TableHead data-api-unique-id='payrollgenerateview-skeleton-with-logic-r0b94b5483c636aa5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Final Net Salary</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='payrollgenerateview-skeleton-with-logic-r20f4dffe611d6550-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    {filteredPreviewList.length === 0 ? <TableRow data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7da59676b6daac5d-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                        <TableCell colSpan={8} data-api-unique-id='payrollgenerateview-skeleton-with-logic-r3cf96ee46481c81c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                          No employees matched the search criteria.
                        </TableCell>
                      </TableRow> : filteredPreviewList.map((item, index) => <TableRow key={item.employee_id} data-api-unique-id='payrollgenerateview-skeleton-with-logic-rf4cca048c0dda725-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r347edb3e461b70e6-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1'>
                            <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rdbadfad5a74bb52c-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-employee_code`} data-api-map-var-name='item'>{item.employee_code}</div>
                            <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-re32067f4026864cc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-employee_name`} data-api-map-var-name='item'>{item.employee_name}</div>
                          </TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r85a155cbf2503df5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-department`} data-api-map-var-name='item'>{item.department}</TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-raa13627398d0a567-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-base_salary`} data-api-map-var-name='item'>{item.base_salary}</TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-re26dd04d02c3347a-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-allowances`} data-api-map-var-name='item'>{item.allowances}</TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r85c520eda9dcbf06-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-absence_days`} data-api-map-var-name='item'>
                            {item.absence_days} / {item.absence_deductions}
                          </TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r9cfe979b3127726b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-late_hours`} data-api-map-var-name='item'>
                            {item.late_hours} / {item.late_deductions}
                          </TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r732e100895b0b4f8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-total_deductions`} data-api-map-var-name='item'>{item.total_deductions}</TableCell>
                          <TableCell data-api-unique-id='payrollgenerateview-skeleton-with-logic-r0baa28273cc421b3-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-final_salary`} data-api-map-var-name='item'>{item.final_salary}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>

                <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r0d650ad0a853bf45-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                  <ul data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7400e7fb0372e4c8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                    <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-r7375a1ed3481f555-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-ra842dfb897b767e8-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Base Salary:</strong> {previewData.total_base_salary}
                    </li>
                    <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-ra8c9703335e2a3bc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-rbc2afb22bf65f5c9-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Allowances:</strong> {previewData.total_allowances}
                    </li>
                    <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2e755c5a6d68dbc5-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-r94e32c5cb3ed068b-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Deductions:</strong> {previewData.total_deductions}
                    </li>
                    <li data-api-unique-id='payrollgenerateview-skeleton-with-logic-r3b50be8a7f6d95ba-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                      <strong data-api-unique-id='payrollgenerateview-skeleton-with-logic-ra29dc23b394d5edf-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Total Expected Payout:</strong> {previewData.total_expected_payout}
                    </li>
                  </ul>
                </div>
              </div>}
            
            {!previewData && !previewLoading && <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-r2b145d9d06e7d491-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                <p data-api-unique-id='payrollgenerateview-skeleton-with-logic-rddfde683a405f6cc-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Please configure the parameters above and run the preview calculation to see the payroll matrix.</p>
              </div>}

            {previewLoading && <div data-api-unique-id='payrollgenerateview-skeleton-with-logic-rf18b2db344616fc9-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>
                <p data-api-unique-id='payrollgenerateview-skeleton-with-logic-r4e99b078b59b5225-s3757538364' data-api-unique-page-name='src/backend/components/PayrollGenerateView_skeleton_with_logic'>Loading and calculating payroll data...</p>
              </div>}
          </CardContent>
        </Card>
      </section>
    </main>;
}