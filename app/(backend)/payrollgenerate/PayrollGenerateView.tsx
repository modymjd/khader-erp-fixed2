'use client'

import React from 'react'
import { 
  Calculator, 
  ChevronRight, 
  FileDown, 
  History, 
  Info, 
  RotateCcw, 
  Save, 
  Search, 
  Users 
} from 'lucide-react'
import type { PayrollScopeType } from '@/backend/actions/PayrollGenerate'
import type { PayrollGenerateState, PayrollGenerateHandlers } from '@/backend/hooks/usePayrollGenerate'

import { 
  Button 
} from '@/components/ui/button'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { 
  RadioGroup, 
  RadioGroupItem 
} from '@/components/ui/radio-group'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from '@/components/ui/card'
import { 
  Input 
} from '@/components/ui/input'
import { 
  Checkbox 
} from '@/components/ui/checkbox'
import {
  Label
} from '@/components/ui/label'
import {
  Badge
} from '@/components/ui/badge'
import { 
  Separator 
} from '@/components/ui/separator'
import { 
  ScrollArea 
} from '@/components/ui/scroll-area'

interface Props {
  state: PayrollGenerateState
  handlers: PayrollGenerateHandlers
}

const SCOPE_TYPE_LABELS: Record<PayrollScopeType, string> = {
  ALL: 'All Employees',
  DEPARTMENT: 'By Department',
  CUSTOM: 'Custom Selection'
}

export const PayrollGenerateView = ({ state, handlers }: Props) => {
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
  } = state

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
  } = handlers

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Area */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                <span className="cursor-default">HR & Payroll</span>
                <ChevronRight className="w-3 h-3 mx-1" />
                <span className="text-primary font-medium cursor-default">Generate Payroll</span>
              </nav>
              <h1 className="text-2xl font-header font-bold tracking-tight">Payroll Generation Control</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                size="sm"
                onClick={handleReset} 
                disabled={generating}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 px-4 font-semibold"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Cancel / Reset
              </Button>
              <Button 
                size="sm"
                onClick={handleGenerate} 
                disabled={generating || !previewData}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-6 font-semibold shadow-sm"
              >
                {generating ? <History className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                {generating ? 'Generating...' : 'Generate Payroll Records'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Parameter & Context Section */}
      <section className="w-full" data-controller-name="Payroll Configuration">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Left: Configuration Pane */}
            <div className="col-span-12 lg:col-span-7 flex">
              <Card className="w-full border-border bg-card shadow-xs flex flex-col">
                <CardHeader className="pb-4 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header">Generation Parameters</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 flex-grow">
                  <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6" disabled={optionsLoading || generating}>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase text-muted-foreground">Period Year</Label>
                      <Select
                        value={String(periodYear)}
                        onValueChange={(val) => setPeriodYear(Number(val))}
                      >
                        <SelectTrigger className="h-10 bg-muted/30 border-input focus:ring-ring focus:ring-1">
                          <SelectValue placeholder="Select Year" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          {yearOptions.map((year) => (
                            <SelectItem key={year} value={String(year)} className="rounded-none">
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase text-muted-foreground">Period Month</Label>
                      <Select
                        value={String(periodMonth)}
                        onValueChange={(val) => setPeriodMonth(Number(val))}
                      >
                        <SelectTrigger className="h-10 bg-muted/30 border-input focus:ring-ring focus:ring-1">
                          <SelectValue placeholder="Select Month" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          {monthOptions.map((month) => (
                            <SelectItem key={month} value={String(month)} className="rounded-none">
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="col-span-full space-y-4">
                      <Label className="text-xs font-semibold uppercase text-muted-foreground">Scope Definition</Label>
                      <RadioGroup
                        value={scopeType}
                        onValueChange={(val) => setScopeType(val as PayrollScopeType)}
                        className="flex flex-wrap gap-6 mt-1"
                      >
                        <div className="flex items-center space-x-2 bg-muted/20 px-4 py-2 border border-border rounded-md cursor-pointer hover:bg-muted/40 transition-colors">
                          <RadioGroupItem value="ALL" id="scope-all" className="border-primary text-primary" />
                          <Label htmlFor="scope-all" className="text-sm font-medium cursor-pointer">{SCOPE_TYPE_LABELS.ALL}</Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-muted/20 px-4 py-2 border border-border rounded-md cursor-pointer hover:bg-muted/40 transition-colors">
                          <RadioGroupItem value="DEPARTMENT" id="scope-dept" className="border-primary text-primary" />
                          <Label htmlFor="scope-dept" className="text-sm font-medium cursor-pointer">{SCOPE_TYPE_LABELS.DEPARTMENT}</Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-muted/20 px-4 py-2 border border-border rounded-md cursor-pointer hover:bg-muted/40 transition-colors">
                          <RadioGroupItem value="CUSTOM" id="scope-custom" className="border-primary text-primary" />
                          <Label htmlFor="scope-custom" className="text-sm font-medium cursor-pointer">{SCOPE_TYPE_LABELS.CUSTOM}</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {scopeType === 'DEPARTMENT' && (
                      <div className="col-span-full space-y-2 pt-2">
                        <Label className="text-xs font-semibold uppercase text-muted-foreground">Target Department</Label>
                        <Select
                          value={selectedDepartment}
                          onValueChange={setSelectedDepartment}
                        >
                          <SelectTrigger className="h-10 bg-muted/30 border-input">
                            <SelectValue placeholder="Select a Department" />
                          </SelectTrigger>
                          <SelectContent className="rounded-none">
                            {departments.length === 0 ? (
                              <SelectItem value="empty" disabled className="rounded-none">No departments found</SelectItem>
                            ) : (
                              departments.map((dept) => (
                                <SelectItem key={dept.department_name} value={dept.department_name} className="rounded-none">
                                  {dept.department_name}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {scopeType === 'CUSTOM' && (
                      <div className="col-span-full space-y-2 pt-2">
                        <Label className="text-xs font-semibold uppercase text-muted-foreground flex items-center justify-between">
                          <span>Select Employees</span>
                          <span className="text-[10px] text-primary">{selectedEmployees.length} selected</span>
                        </Label>
                        <ScrollArea className="h-40 w-full border border-input bg-muted/10 rounded-md p-2">
                          {employees.length === 0 ? (
                            <div className="flex items-center justify-center h-full text-muted-foreground text-sm italic">
                              No active employees found.
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {employees.map((emp) => (
                                <div key={emp.employee_id} className="flex items-center space-x-2 p-1.5 hover:bg-muted/20 rounded-sm transition-colors border border-transparent hover:border-border">
                                  <Checkbox
                                    id={`emp-${emp.employee_id}`}
                                    checked={selectedEmployees.includes(emp.employee_id)}
                                    onCheckedChange={(checked) => 
                                      handleEmployeeToggle(emp.employee_id, checked === true)
                                    }
                                    className="border-primary data-[state=checked]:bg-primary"
                                  />
                                  <Label htmlFor={`emp-${emp.employee_id}`} className="text-xs font-medium cursor-pointer leading-tight">
                                    <span className="block text-primary font-mono">{emp.employee_code}</span>
                                    <span className="text-foreground">{emp.employee_name}</span>
                                  </Label>
                                </div>
                              ))}
                            </div>
                          )}
                        </ScrollArea>
                      </div>
                    )}
                  </fieldset>

                  <div className="mt-8 pt-4 border-t border-border/50">
                    <Button
                      onClick={handlePreview}
                      disabled={previewLoading || optionsLoading || generating}
                      className="w-full md:w-auto h-10 px-8 font-bold bg-primary text-primary-foreground"
                    >
                      {previewLoading ? <History className="w-4 h-4 mr-2 animate-spin" /> : <Calculator className="w-4 h-4 mr-2" />}
                      {previewLoading ? 'Calculating...' : 'Run Calculation Preview'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: System Rules Reference Pane */}
            <div className="col-span-12 lg:col-span-5 flex">
              <Card className="w-full border-border bg-card shadow-xs flex flex-col overflow-hidden">
                <CardHeader className="pb-4 border-b border-border/50 bg-muted/20">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-info" />
                    <CardTitle className="text-lg font-header">System Rules & Logic</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 flex-grow space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xs font-bold uppercase text-warning tracking-tighter">Late Deduction Formula</h4>
                      <p className="text-sm font-mono bg-background/50 p-3 border border-border rounded text-foreground/90 leading-relaxed">
                        Late Hours × (Base Salary ÷ (30 × Working Hours))
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xs font-bold uppercase text-warning tracking-tighter">Absence Deduction Formula</h4>
                      <p className="text-sm font-mono bg-background/50 p-3 border border-border rounded text-foreground/90 leading-relaxed">
                        Absence Days × (Base Salary ÷ 30)
                      </p>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h4 className="text-xs font-bold uppercase text-success tracking-tighter">Net Salary Equation</h4>
                      <p className="text-sm font-mono bg-background/50 p-3 border border-border rounded text-foreground/90 leading-relaxed">
                        Base + Allowances - Absence Deductions - Late Deductions
                      </p>
                    </div>
                  </div>

                  <Separator className="bg-border" />
                  
                  <div className="p-4 bg-info/10 border border-info/20 rounded-lg">
                    <div className="flex gap-3">
                      <div className="mt-0.5"><Info className="w-4 h-4 text-info" /></div>
                      <div>
                        <p className="text-xs font-bold text-info uppercase mb-1">Status Rule Note</p>
                        <p className="text-sm text-foreground/80 leading-snug">
                          All generated payroll records will default to <span className="text-destructive font-bold">UNPAID</span> status until finalized by financial audit.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Preview Matrix Section */}
      <section className="w-full bg-background/50" data-controller-name="Preview Matrix">
        <div className="container mx-auto px-8 pb-12">
          <Card className="border-border bg-card shadow-md overflow-hidden">
            <CardHeader className="pb-4 border-b border-border">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-xl font-header">Calculation Preview</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    {previewData ? (
                      <>
                        <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-mono">
                          Records: {previewData.preview_list.length}
                        </Badge>
                        <Badge variant="outline" className="text-success border-success/30 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                          Validated
                        </Badge>
                      </>
                    ) : (
                      <span className="text-muted-foreground italic">No preview data. Configure parameters to calculate results.</span>
                    )}
                  </CardDescription>
                </div>
                
                {previewData && (
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative group">
                      <Input
                        placeholder="Search employee..."
                        value={searchKeyword}
                        onChange={handleSearchChange}
                        disabled={generating}
                        className="h-9 w-[240px] pl-4 bg-muted/30 border-input focus:ring-ring"
                      />
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleExportCSV} 
                      disabled={generating}
                      className="h-9 font-semibold text-xs uppercase"
                    >
                      <FileDown className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {previewData ? (
                <div className="flex flex-col">
                  <div className="overflow-x-auto">
                    <Table className="border-collapse border-b border-border">
                      <TableHeader className="bg-muted/40 sticky top-0 z-10">
                        <TableRow className="border-border hover:bg-transparent">
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap px-6">Employee Info</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap">Department</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap text-right">Base Salary</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap text-right">Allowances</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap text-right">Absence (D/Ded)</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap text-right">Late (H/Ded)</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-muted-foreground whitespace-nowrap text-right">Total Ded.</TableHead>
                          <TableHead className="h-10 text-xs font-bold uppercase text-primary whitespace-nowrap text-right px-6">Net Salary</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredPreviewList.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={8} className="h-32 text-center text-muted-foreground bg-muted/5">
                              No employees matched the search criteria.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredPreviewList.map((item, idx) => (
                            <TableRow key={item.employee_id} className={`border-border hover:bg-muted/30 transition-colors ${idx % 2 === 0 ? 'bg-card' : 'bg-muted/10'}`}>
                              <TableCell className="px-6 py-3">
                                <div className="font-mono text-[10px] text-primary font-bold uppercase tracking-tight">{item.employee_code}</div>
                                <div className="font-semibold text-sm leading-tight mt-0.5">{item.employee_name}</div>
                              </TableCell>
                              <TableCell className="py-3">
                                <Badge variant="secondary" className="bg-secondary/50 text-secondary-foreground text-[10px] uppercase font-medium">
                                  {item.department}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-3 text-right font-mono text-sm">{item.base_salary.toLocaleString()}</TableCell>
                              <TableCell className="py-3 text-right font-mono text-sm text-success">{item.allowances.toLocaleString()}</TableCell>
                              <TableCell className="py-3 text-right text-xs">
                                <span className="font-bold text-foreground/70">{item.absence_days}d</span>
                                <span className="mx-1.5 text-muted-foreground">/</span>
                                <span className="font-mono text-destructive">{item.absence_deductions.toLocaleString()}</span>
                              </TableCell>
                              <TableCell className="py-3 text-right text-xs">
                                <span className="font-bold text-foreground/70">{item.late_hours}h</span>
                                <span className="mx-1.5 text-muted-foreground">/</span>
                                <span className="font-mono text-destructive">{item.late_deductions.toLocaleString()}</span>
                              </TableCell>
                              <TableCell className="py-3 text-right font-mono text-sm text-destructive font-bold">{item.total_deductions.toLocaleString()}</TableCell>
                              <TableCell className="py-3 text-right px-6">
                                <span className="font-mono text-base font-bold text-primary">{item.final_salary.toLocaleString()}</span>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Table Footer Aggregates */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-0 divide-x divide-border border-t border-border bg-muted/20">
                    <div className="p-5">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Base Salary</p>
                      <p className="text-xl font-header font-bold font-mono">{previewData.total_base_salary.toLocaleString()}</p>
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Allowances</p>
                      <p className="text-xl font-header font-bold text-success font-mono">{previewData.total_allowances.toLocaleString()}</p>
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Deductions</p>
                      <p className="text-xl font-header font-bold text-destructive font-mono">{previewData.total_deductions.toLocaleString()}</p>
                    </div>
                    <div className="p-5 bg-primary/10">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Total Expected Payout</p>
                      <p className="text-2xl font-header font-black text-primary font-mono">{previewData.total_expected_payout.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  {previewLoading ? (
                    <div className="space-y-2">
                      <p className="text-lg font-semibold animate-pulse">Processing Calculation Matrix...</p>
                      <p className="text-sm text-muted-foreground">Aggregating attendance data and financial variables</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-w-sm">
                      <p className="text-lg font-header font-semibold">No Preview Active</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Please configure the payroll parameters and run the calculation preview to see the final financial matrix before generating records.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default PayrollGenerateView
