'use client';

import React from 'react';
import { Calculator, ChevronRight, FileDown, History, Info, RotateCcw, Save, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import type { PayrollScopeType } from '@/backend/actions/PayrollGenerate';
import type { PayrollGenerateState, PayrollGenerateHandlers } from '@/backend/hooks/usePayrollGenerate';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
interface Props {
  state: PayrollGenerateState;
  handlers: PayrollGenerateHandlers;
}
const SCOPE_TYPE_LABELS: Record<PayrollScopeType, string> = {
  ALL: 'All Employees',
  DEPARTMENT: 'By Department',
  CUSTOM: 'Custom Selection'
};
export const PayrollGenerateView = ({
  state,
  handlers
}: Props) => {
  const {
    optionsLoading,
    departments,
    employees,
    periodYear,
    periodMonth,
    scopeType,
    selectedDepartment,
    selectedEmployees,
    previewLoading,
    previewData,
    searchKeyword,
    generating,
    yearOptions,
    monthOptions,
    filteredPreviewList
  } = state;
  const {
    setPeriodYear,
    setPeriodMonth,
    setScopeType,
    setSelectedDepartment,
    handleReset,
    handlePreview,
    handleGenerate,
    handleEmployeeToggle,
    handleSearchChange,
    handleExportCSV
  } = handlers;
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='payrollgenerateview-r8a462dc539aaaa3e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
      {/* SECTION: PAGE HEADER */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Payroll Dashboard Header" data-api-unique-id='payrollgenerateview-r9911077466097c37-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='payrollgenerateview-r46a8c2ab24d88361-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='payrollgenerateview-r0f3765bd1d45415f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
            <div className="space-y-1" data-api-unique-id='payrollgenerateview-r95f53ffe75697c2d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              <nav className="flex items-center text-[10px] text-muted-foreground uppercase tracking-[0.1em] font-bold" data-api-unique-id='payrollgenerateview-ra94920ca95e3d5d8-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <span data-api-unique-id='payrollgenerateview-r6ace07accf9f9299-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Human Resources</span>
                <ChevronRight className="w-3 h-3 mx-2 opacity-50" data-api-unique-id='payrollgenerateview-reed85b6f51906c41-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                <span className="text-primary" data-api-unique-id='payrollgenerateview-rc26e82603ff08ae5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Payroll Generation</span>
              </nav>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='payrollgenerateview-rc7c5bfed6f8237db-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                Generation Control Center
              </h1>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='payrollgenerateview-r8c020e9c2eea8688-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              <Button variant="outline" size="sm" onClick={handleReset} disabled={generating} className="h-10 px-4 border-border hover:bg-muted font-semibold transition-all" data-api-unique-id='payrollgenerateview-rf15f18562c939e52-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <RotateCcw className="w-4 h-4 mr-2" data-api-unique-id='payrollgenerateview-r1d37d67ebde3c3e1-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                Reset Parameters
              </Button>
              <Button size="sm" onClick={handleGenerate} disabled={generating || !previewData} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-bold shadow-sm transition-all" data-api-unique-id='payrollgenerateview-r2159e3d4ebe19846-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                {generating ? <History className="w-4 h-4 mr-2 animate-spin" data-api-unique-id='payrollgenerateview-rd5af667650bd15c0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' /> : <Save className="w-4 h-4 mr-2" data-api-unique-id='payrollgenerateview-rde6dd05f77c0bda8-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />}
                {generating ? 'Processing...' : 'Commit Records'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CONFIGURATION PANELS */}
      <section className="w-full" data-controller-name="Payroll Parameters Configuration" data-api-unique-id='payrollgenerateview-r4ecbb4e193ca5276-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrollgenerateview-r5f06ee141417e1d0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
          <div className="grid grid-cols-12 gap-6 items-stretch" data-api-unique-id='payrollgenerateview-ra0f89a2d9ff0e0ca-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
            {/* Left: Configuration Form */}
            <Card className="col-span-12 lg:col-span-8 border-border shadow-xs flex flex-col" data-api-unique-id='payrollgenerateview-r8a702ce038f8f764-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              <CardHeader className="pb-6 border-b border-border/60" data-api-unique-id='payrollgenerateview-re892151e901928dc-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <div className="flex items-center gap-3" data-api-unique-id='payrollgenerateview-rc415f23f3f90701e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <div className="p-2 bg-primary/5 rounded-md" data-api-unique-id='payrollgenerateview-r0c78b6c67a88a8d5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Calculator className="w-5 h-5 text-primary" data-api-unique-id='payrollgenerateview-r8b8215c293eb8591-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                  </div>
                  <div data-api-unique-id='payrollgenerateview-rb06d3326e338c4ad-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <CardTitle className="text-lg font-header font-bold" data-api-unique-id='payrollgenerateview-r0ded0fff68c77624-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Generation Parameters</CardTitle>
                    <CardDescription className="text-xs line-clamp-1" data-api-unique-id='payrollgenerateview-r50ad9983d1187b2f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Define the fiscal period and employee scope for calculation</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8 flex-grow" data-api-unique-id='payrollgenerateview-r1c72f9c53a7f7302-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='payrollgenerateview-r9969443dcc88d3c9-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  {/* Period Selection */}
                  <div className="space-y-2.5" data-api-unique-id='payrollgenerateview-rca90f5bb04aec8e6-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollgenerateview-rfa8efb83dcfdb995-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Fiscal Year</Label>
                    <Select value={String(periodYear)} onValueChange={val => setPeriodYear(Number(val))} data-api-unique-id='payrollgenerateview-r444692dbe321c177-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <SelectTrigger className="h-11 bg-muted/20 border-border focus:ring-1 focus:ring-ring px-3" data-api-unique-id='payrollgenerateview-r5a392b6904ba6523-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <SelectValue placeholder="Year" data-api-unique-id='payrollgenerateview-rf45232700ce5de57-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='payrollgenerateview-r0f893ff55a6793ce-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        {yearOptions.map((year, index) => <SelectItem key={year} value={String(year)} className="rounded-none" data-api-unique-id='payrollgenerateview-r7d2aca5401063622-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`yearOptions-${index}-$item`} data-api-map-var-name='year'>
                            {year}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='payrollgenerateview-ra46c0517de00faff-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollgenerateview-rbb76580a20c7a616-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Fiscal Month</Label>
                    <Select value={String(periodMonth)} onValueChange={val => setPeriodMonth(Number(val))} data-api-unique-id='payrollgenerateview-r99e02e8d4ad3a9c8-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <SelectTrigger className="h-11 bg-muted/20 border-border focus:ring-1 focus:ring-ring px-3" data-api-unique-id='payrollgenerateview-r3f3c1f087c3bcf16-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <SelectValue placeholder="Month" data-api-unique-id='payrollgenerateview-rf2e704f1cd301122-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='payrollgenerateview-r0997b92cfba0bece-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        {monthOptions.map((month, index) => <SelectItem key={month} value={String(month)} className="rounded-none" data-api-unique-id='payrollgenerateview-r76a1ea23c44bea40-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`monthOptions-${index}-$item`} data-api-map-var-name='month'>
                            {month}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Scope Selection */}
                  <div className="col-span-full space-y-4" data-api-unique-id='payrollgenerateview-r303758e289c66c3b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollgenerateview-r8f7cb493756f9d7d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Target Scope Definition</Label>
                    <RadioGroup value={scopeType} onValueChange={val => setScopeType(val as PayrollScopeType)} className="grid grid-cols-1 sm:grid-cols-3 gap-3" data-api-unique-id='payrollgenerateview-r341c1b70112e9e39-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      {Object.entries(SCOPE_TYPE_LABELS).map(([value, label], index) => <div key={value} className={`flex items-center space-x-3 px-4 py-3 border rounded-md transition-all cursor-pointer ${scopeType === value ? 'bg-accent/30 border-primary shadow-sm' : 'bg-card border-border hover:bg-muted/50'}`} data-api-unique-id='payrollgenerateview-r5be627c917e58b98-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                          <RadioGroupItem value={value} id={`scope-${value}`} className="border-primary text-primary" data-api-unique-id='payrollgenerateview-ra004a396bb318077-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' />
                          <Label htmlFor={`scope-${value}`} className="text-sm font-semibold cursor-pointer select-none" data-api-unique-id='payrollgenerateview-r94c31bf3012c7f2c-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                            {label}
                          </Label>
                        </div>)}
                    </RadioGroup>
                  </div>

                  {/* Conditional Scopes */}
                  {scopeType === 'DEPARTMENT' && <div className="col-span-full space-y-2.5 pt-2 animate-in fade-in slide-in-from-top-1" data-api-unique-id='payrollgenerateview-r00dafff1ae6ecdff-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollgenerateview-r39d1b126ca9d9f2b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Target Department</Label>
                      <Select value={selectedDepartment} onValueChange={setSelectedDepartment} data-api-unique-id='payrollgenerateview-r8e7b79cd459f2ad5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <SelectTrigger className="h-11 bg-muted/20 border-border px-3" data-api-unique-id='payrollgenerateview-r948439ecc8de9a95-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                          <SelectValue placeholder="Select Department" data-api-unique-id='payrollgenerateview-rafe915f3f7a36681-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border" data-api-unique-id='payrollgenerateview-r8b385356a74e6faa-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                          {departments.length === 0 ? <SelectItem value="empty" disabled className="rounded-none" data-api-unique-id='payrollgenerateview-r2d7eab500a4c3d4f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>No Departments Available</SelectItem> : departments.map((dept, index) => <SelectItem key={dept.department_name} value={dept.department_name} className="rounded-none" data-api-unique-id='payrollgenerateview-r230dba6282599bc4-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`departments-${index}-department_name`} data-api-map-var-name='dept'>
                                {dept.department_name}
                              </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>}

                  {scopeType === 'CUSTOM' && <div className="col-span-full space-y-2.5 pt-2 animate-in fade-in slide-in-from-top-1" data-api-unique-id='payrollgenerateview-r3f6f9191f55c5ea0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <div className="flex items-center justify-between" data-api-unique-id='payrollgenerateview-r534a162b2c61a06c-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollgenerateview-r7a19a20ef9545569-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Employee Selection</Label>
                        <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary px-1.5 h-5" data-api-unique-id='payrollgenerateview-r121565bd19b52c1b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                          {selectedEmployees.length} SELECTED
                        </Badge>
                      </div>
                      <ScrollArea className="h-[180px] w-full border border-border bg-muted/5 rounded-md p-3" data-api-unique-id='payrollgenerateview-r0c720053fdac2336-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        {employees.length === 0 ? <div className="flex items-center justify-center h-full text-muted-foreground text-xs italic" data-api-unique-id='payrollgenerateview-rd9c7d759f731a818-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                            No active records found
                          </div> : <div className="grid grid-cols-1 md:grid-cols-2 gap-2" data-api-unique-id='payrollgenerateview-r8e5842191083f00f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                            {employees.map((emp, index) => <div key={emp.employee_id} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded transition-colors border border-transparent hover:border-border/40 group" data-api-unique-id='payrollgenerateview-rd744ee70bf40cf61-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <Checkbox id={`emp-${emp.employee_id}`} checked={selectedEmployees.includes(emp.employee_id)} onCheckedChange={checked => handleEmployeeToggle(emp.employee_id, checked === true)} className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary" data-api-unique-id='payrollgenerateview-ra1bd2db14bd3c5cf-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' />
                                <Label htmlFor={`emp-${emp.employee_id}`} className="flex flex-col gap-0.5 cursor-pointer flex-1" data-api-unique-id='payrollgenerateview-raecb8bb907eaec67-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                  <span className="text-[10px] font-mono font-bold text-primary opacity-80" data-api-unique-id='payrollgenerateview-r2bbb25584ae614e0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`employees-${index}-employee_code`} data-api-map-var-name='emp'>{emp.employee_code}</span>
                                  <span className="text-xs font-semibold group-hover:text-primary transition-colors" data-api-unique-id='payrollgenerateview-r009ba9ff20b9795d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`employees-${index}-employee_name`} data-api-map-var-name='emp'>{emp.employee_name}</span>
                                </Label>
                              </div>)}
                          </div>}
                      </ScrollArea>
                    </div>}
                </div>

                <div className="mt-10 pt-6 border-t border-border/50" data-api-unique-id='payrollgenerateview-rb8b6e2450c3a649d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <Button onClick={handlePreview} disabled={previewLoading || optionsLoading || generating} className="w-full md:w-auto h-11 px-10 font-bold bg-primary text-primary-foreground shadow-md hover:translate-y-[-1px] transition-all" data-api-unique-id='payrollgenerateview-r76c23870611c68a4-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    {previewLoading ? <History className="w-4 h-4 mr-2 animate-spin" data-api-unique-id='payrollgenerateview-rf01afe4e1f0a772c-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' /> : <Calculator className="w-4 h-4 mr-2" data-api-unique-id='payrollgenerateview-rafb5ecf7b4d8a5f3-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />}
                    {previewLoading ? 'Executing Calculation Logic...' : 'Preview Calculation Matrix'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Right: Policy Summary */}
            <Card className="col-span-12 lg:col-span-4 border-border shadow-xs flex flex-col bg-muted/5" data-api-unique-id='payrollgenerateview-r08c6f995a5b2481f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              <CardHeader className="pb-6 border-b border-border/60" data-api-unique-id='payrollgenerateview-rf2e044b97053a8c3-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <div className="flex items-center gap-3" data-api-unique-id='payrollgenerateview-rc05f8a49830901eb-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <div className="p-2 bg-blue-500/5 rounded-md" data-api-unique-id='payrollgenerateview-r31a7a5079f417010-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Info className="w-5 h-5 text-blue-600" data-api-unique-id='payrollgenerateview-ra4dda0de9cc4c7e0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                  </div>
                  <CardTitle className="text-lg font-header font-bold" data-api-unique-id='payrollgenerateview-r8b21725bce9013f3-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Calculation Rules</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-8 flex-grow space-y-8" data-api-unique-id='payrollgenerateview-r277aa49e1bef8d21-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <div className="space-y-6" data-api-unique-id='payrollgenerateview-rdc01f682564acd7f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <div className="group" data-api-unique-id='payrollgenerateview-r5de161cb1276b2ad-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <div className="flex items-center justify-between mb-2" data-api-unique-id='payrollgenerateview-r9c0f12e297fa7252-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter" data-api-unique-id='payrollgenerateview-r9e57bef11474338c-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Late Deduction</h4>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-[9px] h-4" data-api-unique-id='payrollgenerateview-r68e36c40ee2d6046-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Automated</Badge>
                    </div>
                    <div className="text-[13px] font-mono bg-card p-4 border border-border rounded-lg text-foreground shadow-sm group-hover:border-blue-200 transition-colors" data-api-unique-id='payrollgenerateview-rcdca63f9f88e324d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      Hours × (Base ÷ (30 × WH))
                    </div>
                  </div>
                  
                  <div className="group" data-api-unique-id='payrollgenerateview-rb948a8b62456d9bb-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <div className="flex items-center justify-between mb-2" data-api-unique-id='payrollgenerateview-r6f17fdbecfe395cf-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter" data-api-unique-id='payrollgenerateview-rb359bc32224eb46a-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Absence Deduction</h4>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-[9px] h-4" data-api-unique-id='payrollgenerateview-r81a245f31ce236c9-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Pro-rated</Badge>
                    </div>
                    <div className="text-[13px] font-mono bg-card p-4 border border-border rounded-lg text-foreground shadow-sm group-hover:border-blue-200 transition-colors" data-api-unique-id='payrollgenerateview-r41fd383613b596c2-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      Absence Days × (Base ÷ 30)
                    </div>
                  </div>

                  <div className="group" data-api-unique-id='payrollgenerateview-rfe60da61574d44fe-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <div className="flex items-center justify-between mb-2" data-api-unique-id='payrollgenerateview-rc025ca15a13b8156-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <h4 className="text-[10px] font-black uppercase text-primary tracking-tighter" data-api-unique-id='payrollgenerateview-r4f2b905346adf442-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Net Salary Equation</h4>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-[9px] h-4" data-api-unique-id='payrollgenerateview-r377b68a7b0ecdcc2-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Final Value</Badge>
                    </div>
                    <div className="text-[13px] font-mono bg-primary/5 p-4 border border-primary/20 rounded-lg text-primary font-bold shadow-sm" data-api-unique-id='payrollgenerateview-rec5580c65e22f99c-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      Base + Allow - Abs - Late
                    </div>
                  </div>
                </div>

                <div className="pt-4" data-api-unique-id='payrollgenerateview-rbaf726394a7209ea-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <Alert className="bg-card border-blue-100 rounded-lg" data-api-unique-id='payrollgenerateview-r0aa1c43e46a4b9af-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <AlertCircle className="w-4 h-4 text-blue-600" data-api-unique-id='payrollgenerateview-r15fcda557f55fdd5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                    <AlertTitle className="text-xs font-bold text-blue-600 uppercase mb-1" data-api-unique-id='payrollgenerateview-rf62edc865df4a77e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Status Protocol</AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed" data-api-unique-id='payrollgenerateview-r1b661542f29f30cd-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      Generated records are staged as <span className="text-destructive font-black" data-api-unique-id='payrollgenerateview-ra124c448a822409e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>UNPAID</span>. Final ledger entry requires finance approval.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: PREVIEW RESULTS TABLE */}
      <section className="w-full" data-controller-name="Preview Matrix Viewport" data-api-unique-id='payrollgenerateview-r65e9419e826dfb4d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='payrollgenerateview-rebc7e7958f76a5fb-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
          <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='payrollgenerateview-r97632ae4571b618d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
            <CardHeader className="pb-6 border-b border-border" data-api-unique-id='payrollgenerateview-rb152a205cc3e90a8-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id='payrollgenerateview-rfb41088aaa891f58-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                <div data-api-unique-id='payrollgenerateview-re866c1e814b79261-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <CardTitle className="text-xl font-header font-bold flex items-center gap-2" data-api-unique-id='payrollgenerateview-r050f1a1ac3e94946-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    Calculation Results Matrix
                    {previewData && <Badge className="bg-green-500/10 text-green-600 border-green-500/20 hover:bg-green-500/10 flex items-center gap-1 font-bold text-[10px]" data-api-unique-id='payrollgenerateview-r462bc435fb5ab90b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <CheckCircle2 className="w-3 h-3" data-api-unique-id='payrollgenerateview-r54d99465137baba2-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' /> VALIDATED
                      </Badge>}
                  </CardTitle>
                  <CardDescription className="text-sm mt-1" data-api-unique-id='payrollgenerateview-r7c8cb9f7e18d0630-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    {previewData ? <span data-api-unique-id='payrollgenerateview-re44c1d9fc0019333-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Analyzing {previewData.preview_list.length} generated payroll drafts</span> : <span className="italic" data-api-unique-id='payrollgenerateview-r7c15afbf2565c7dc-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Awaiting parameter input to generate financial preview</span>}
                  </CardDescription>
                </div>
                
                {previewData && <div className="flex flex-wrap items-center gap-3" data-api-unique-id='payrollgenerateview-rd2dce80f7b0a3ce9-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <div className="flex-1 min-w-[280px]" data-api-unique-id='payrollgenerateview-re91db2ce25907b9f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <Input placeholder="Search employee by name or code..." value={searchKeyword} onChange={handleSearchChange} disabled={generating} className="h-10 px-4 bg-muted/20 border-border focus:ring-1 focus:ring-primary/30" data-api-unique-id='payrollgenerateview-rac74b7eef3b674eb-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                    </div>
                    <Button variant="outline" size="sm" onClick={handleExportCSV} disabled={generating} className="h-10 border-border font-bold text-[11px] uppercase tracking-wider" data-api-unique-id='payrollgenerateview-r17789a36cf44b309-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <FileDown className="w-4 h-4 mr-2" data-api-unique-id='payrollgenerateview-r4c6e948e5c4509fa-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                      Export Matrix
                    </Button>
                  </div>}
              </div>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='payrollgenerateview-r950cba778890d753-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
              {previewData ? <div className="flex flex-col" data-api-unique-id='payrollgenerateview-rbba4255c83d1ea4b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <div className="overflow-x-auto" data-api-unique-id='payrollgenerateview-r4a63dd3c173da3b5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Table data-api-unique-id='payrollgenerateview-rccaa9e9ec2c95fcf-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <TableHeader className="bg-muted/30" data-api-unique-id='payrollgenerateview-rbcdf05d15601a46b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id='payrollgenerateview-r6051cf43a5a05640-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                          <TableHead className="w-[200px] h-12 text-[10px] font-black uppercase text-muted-foreground px-6" data-api-unique-id='payrollgenerateview-re7a464ea296588d4-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Identifer & Name</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground" data-api-unique-id='payrollgenerateview-r4220e0175b831ed5-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Dept</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground text-right" data-api-unique-id='payrollgenerateview-r2d0a0d5ad1b619e2-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Base</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground text-right" data-api-unique-id='payrollgenerateview-r69f0f476f48978dd-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Allowance</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground text-right" data-api-unique-id='payrollgenerateview-rafd804a4cc5fbb1f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Absence (D/Value)</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground text-right" data-api-unique-id='payrollgenerateview-r346c805ab1659d93-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Late (H/Value)</TableHead>
                          <TableHead className="h-12 text-[10px] font-black uppercase text-muted-foreground text-right px-6" data-api-unique-id='payrollgenerateview-rcaf65632a3ec8156-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Net Payout</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='payrollgenerateview-r7e1b0e01501e4936-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        {filteredPreviewList.length === 0 ? <TableRow data-api-unique-id='payrollgenerateview-r55445602887ffdf6-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                            <TableCell colSpan={7} className="h-40 text-center text-muted-foreground italic text-sm" data-api-unique-id='payrollgenerateview-r75d794a5ae9ce562-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                              No records match the current filter criteria
                            </TableCell>
                          </TableRow> : filteredPreviewList.map((item, index) => <TableRow key={item.employee_id} className={`group hover:bg-primary/[0.02] border-border transition-colors ${index % 2 === 1 ? 'bg-muted/5' : 'bg-card'}`} data-api-unique-id='payrollgenerateview-re737a811aa428bac-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                              <TableCell className="px-6 py-4" data-api-unique-id='payrollgenerateview-ra34e8269970f626f-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <div className="text-[10px] font-mono font-black text-primary mb-0.5" data-api-unique-id='payrollgenerateview-r631233ad1d1102af-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-employee_code`} data-api-map-var-name='item'>{item.employee_code}</div>
                                <div className="text-sm font-bold tracking-tight" data-api-unique-id='payrollgenerateview-r0d1c37431e0d6620-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-employee_name`} data-api-map-var-name='item'>{item.employee_name}</div>
                              </TableCell>
                              <TableCell data-api-unique-id='payrollgenerateview-r862985dd8c3aa57b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <Badge variant="secondary" className="bg-muted/60 text-muted-foreground text-[9px] uppercase font-black px-1.5 h-4" data-api-unique-id='payrollgenerateview-r9ec831a325b8d93e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-department`} data-api-map-var-name='item'>
                                  {item.department}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right font-mono text-sm" data-api-unique-id='payrollgenerateview-r73afb6f4b061b2ab-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>{item.base_salary.toLocaleString()}</TableCell>
                              <TableCell className="text-right font-mono text-sm text-green-600 font-medium" data-api-unique-id='payrollgenerateview-rb282e8d56b8f5fea-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>+{item.allowances.toLocaleString()}</TableCell>
                              <TableCell className="text-right text-xs" data-api-unique-id='payrollgenerateview-rdf61a01e5263ca18-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <div className="flex items-center justify-end gap-2 font-mono" data-api-unique-id='payrollgenerateview-r227ec0c97767c955-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                  <span className="text-muted-foreground" data-api-unique-id='payrollgenerateview-r94886c084d3cb2a8-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-absence_days`} data-api-map-var-name='item'>{item.absence_days}d</span>
                                  <span className="text-destructive font-bold" data-api-unique-id='payrollgenerateview-rdc4ccb56a19f9724-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>-{item.absence_deductions.toLocaleString()}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-right text-xs" data-api-unique-id='payrollgenerateview-r0889c4f9e9b7e018-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <div className="flex items-center justify-end gap-2 font-mono" data-api-unique-id='payrollgenerateview-rced5b4e6393caa2b-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                  <span className="text-muted-foreground" data-api-unique-id='payrollgenerateview-r9072ca409ef7fdc1-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1' data-api-bind-info={`filteredPreviewList-${index}-late_hours`} data-api-map-var-name='item'>{item.late_hours}h</span>
                                  <span className="text-destructive font-bold" data-api-unique-id='payrollgenerateview-rf99e9c61c93bb782-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>-{item.late_deductions.toLocaleString()}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-right px-6" data-api-unique-id='payrollgenerateview-rce1e81fd5c2fb7f0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                <span className="font-mono text-base font-black text-primary tracking-tighter" data-api-unique-id='payrollgenerateview-r89888a5d8b2d6b53-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' data-api-in-loop='1'>
                                  {item.final_salary.toLocaleString()}
                                </span>
                              </TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Summary Dashboard Footer */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-border border-t border-border bg-muted/10" data-api-unique-id='payrollgenerateview-r3e8751838b2b856d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <div className="p-6" data-api-unique-id='payrollgenerateview-r5280d62cbd2a87de-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2" data-api-unique-id='payrollgenerateview-r72a683feda69b196-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Aggregate Base</p>
                      <p className="text-2xl font-header font-bold font-mono text-foreground" data-api-unique-id='payrollgenerateview-r8346e42801fec5c1-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>{previewData.total_base_salary.toLocaleString()}</p>
                    </div>
                    <div className="p-6" data-api-unique-id='payrollgenerateview-rdad96408385cfe0d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-2" data-api-unique-id='payrollgenerateview-r6046246da327e909-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Total Allowances</p>
                      <p className="text-2xl font-header font-bold font-mono text-green-600" data-api-unique-id='payrollgenerateview-rd624245e584f6be1-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>{previewData.total_allowances.toLocaleString()}</p>
                    </div>
                    <div className="p-6" data-api-unique-id='payrollgenerateview-r61bbc71f55d520ca-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-[10px] font-black text-destructive uppercase tracking-widest mb-2" data-api-unique-id='payrollgenerateview-rc243a7e6dedebb5e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Total Deductions</p>
                      <p className="text-2xl font-header font-bold font-mono text-destructive" data-api-unique-id='payrollgenerateview-rca47e8dd540dd63e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>{previewData.total_deductions.toLocaleString()}</p>
                    </div>
                    <div className="p-6 bg-primary/[0.04]" data-api-unique-id='payrollgenerateview-r4e180c918a6d71cf-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2" data-api-unique-id='payrollgenerateview-r3139ccce486814f6-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Expected Net Payout</p>
                      <p className="text-3xl font-header font-black font-mono text-primary tracking-tighter" data-api-unique-id='payrollgenerateview-r947e9ba879e42f00-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        {previewData.total_expected_payout.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div> : <div className="flex flex-col items-center justify-center py-28 text-center bg-muted/5" data-api-unique-id='payrollgenerateview-re08ed215bd90f4dd-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                  <div className="w-20 h-20 bg-card rounded-full flex items-center justify-center mb-6 shadow-sm border border-border/50" data-api-unique-id='payrollgenerateview-rf49fa78d72dee00d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                    <Users className="w-10 h-10 text-muted-foreground/30" data-api-unique-id='payrollgenerateview-r2336c2987702c373-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView' />
                  </div>
                  {previewLoading ? <div className="space-y-3" data-api-unique-id='payrollgenerateview-r18457a7be1abdf9e-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-xl font-header font-bold animate-pulse text-primary" data-api-unique-id='payrollgenerateview-rf328be788317e2eb-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Compiling Payroll Matrix...</p>
                      <p className="text-xs text-muted-foreground tracking-wide" data-api-unique-id='payrollgenerateview-r695b0459ee296fde-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>Processing attendance logs, tax variables, and fixed allowances</p>
                    </div> : <div className="space-y-3 max-w-sm px-6" data-api-unique-id='payrollgenerateview-r6ab8b04fea9f16f0-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                      <p className="text-lg font-header font-bold text-foreground" data-api-unique-id='payrollgenerateview-r50d1e3b0fb73f85d-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>No Preview Data</p>
                      <p className="text-xs text-muted-foreground leading-relaxed" data-api-unique-id='payrollgenerateview-r883b545881917c56-s3440045709' data-api-unique-page-name='src/backend/components/PayrollGenerateView'>
                        Configure the fiscal period and select the target employee scope above, then run the preview to validate calculations before final commitment.
                      </p>
                    </div>}
                </div>}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>;
};
export default PayrollGenerateView;