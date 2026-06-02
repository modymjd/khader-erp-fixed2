'use client'

import React from 'react';
import type { PayrollReportsState, PayrollReportsHandlers } from '@/backend/hooks/usePayrollReports';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { 
  FileDown, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  LayoutList, 
  CalendarDays, 
  ArrowUpRight, 
  DollarSign, 
  Wallet, 
  Clock, 
  Calculator,
  UserCircle2,
  History
} from 'lucide-react';

interface Props {
  state: PayrollReportsState;
  handlers: PayrollReportsHandlers;
}

export const PayrollReportsView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body">
      {/* 1. Page Header & Global Filters */}
      <section className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10" data-controller-name="Payroll Period Controls">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-header tracking-tight text-foreground flex items-center gap-2">
                <Calculator className="w-6 h-6 text-primary" />
                Payroll Reports
              </h1>
              <p className="text-sm text-muted-foreground">Comprehensive financial analysis for employee compensation</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Group */}
              <div className="flex items-center gap-2 bg-muted/30 p-1.5 rounded-md border border-border">
                <Select value={state.activeYear.toString()} onValueChange={handlers.handleYearChange}>
                  <SelectTrigger className="w-[110px] h-9 border-none bg-transparent focus:ring-0">
                    <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent>
                    {state.yearOptions.map(y => (
                      <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="w-px h-4 bg-border" />
                <Select value={state.activeMonth.toString()} onValueChange={handlers.handleMonthChange}>
                  <SelectTrigger className="w-[130px] h-9 border-none bg-transparent focus:ring-0">
                    <SelectValue placeholder="Month" />
                  </SelectTrigger>
                  <SelectContent>
                    {state.monthOptions.map(m => (
                      <SelectItem key={m} value={m.toString()}>Month {m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Action Group */}
              <div className="flex items-center gap-2">
                <Button 
                  onClick={handlers.handleResetFilters} 
                  variant="secondary" 
                  size="sm"
                  className="h-9 font-medium"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                <Button 
                  onClick={handlers.handleExportDummy} 
                  variant="default" 
                  size="sm"
                  className="h-9 font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <FileDown className="mr-2 h-4 w-4" />
                  Export PDF/Excel
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button onClick={handlers.handleNavigateToGlobalList} variant="outline" size="sm" className="h-9">
                  <LayoutList className="mr-2 h-4 w-4" />
                  Global
                </Button>
                <Button onClick={handlers.handleNavigateToPeriodList} variant="outline" size="sm" className="h-9">
                  <CalendarDays className="mr-2 h-4 w-4" />
                  Period
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Summary Section */}
      <section className="bg-background" data-controller-name="Payroll Performance KPIs">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Net Payroll</CardDescription>
                <CardTitle className="text-2xl font-bold font-header flex items-center justify-between">
                  {state.isLoadingDashboard ? <Skeleton className="h-8 w-32" /> : (
                    <>
                      <span className="text-primary">${state.dashboardData?.kpis?.total_net_payroll?.toLocaleString() ?? 0}</span>
                      <DollarSign className="w-5 h-5 text-muted-foreground/30" />
                    </>
                  )}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Paid Amount</CardDescription>
                <CardTitle className="text-2xl font-bold font-header flex items-center justify-between text-success">
                  {state.isLoadingDashboard ? <Skeleton className="h-8 w-32" /> : (
                    <>
                      <span>${state.dashboardData?.kpis?.total_paid_amount?.toLocaleString() ?? 0}</span>
                      <Wallet className="w-5 h-5 text-muted-foreground/30" />
                    </>
                  )}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pending Payments</CardDescription>
                <CardTitle className="text-2xl font-bold font-header flex items-center justify-between text-warning">
                  {state.isLoadingDashboard ? <Skeleton className="h-8 w-32" /> : (
                    <>
                      <span>${state.dashboardData?.kpis?.pending_payments_amount?.toLocaleString() ?? 0}</span>
                      <Clock className="w-5 h-5 text-muted-foreground/30" />
                    </>
                  )}
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="pb-2 space-y-0">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Deductions</CardDescription>
                <CardTitle className="text-2xl font-bold font-header flex items-center justify-between text-destructive">
                  {state.isLoadingDashboard ? <Skeleton className="h-8 w-32" /> : (
                    <>
                      <span>${state.dashboardData?.kpis?.total_deductions?.toLocaleString() ?? 0}</span>
                      <Calculator className="w-5 h-5 text-muted-foreground/30" />
                    </>
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Analytics Section */}
      <section className="bg-muted/10 border-y border-border" data-controller-name="Financial Analytics Distribution">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Deduction Analytics */}
            <Card className="lg:col-span-4 flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg font-header">Deduction Breakdown</CardTitle>
                <CardDescription>Absence vs. Late analytics</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-center space-y-8">
                {state.isLoadingDashboard ? (
                  <div className="space-y-4"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
                ) : !state.dashboardData ? (
                  <div className="text-center py-8 text-muted-foreground">No data available</div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-medium">Absence Deductions</span>
                        <div className="text-right">
                          <span className="text-lg font-bold text-foreground">${state.dashboardData.deduction_analytics.absence_deductions}</span>
                          <span className="text-xs text-muted-foreground ml-2">({state.dashboardData.deduction_analytics.absence_percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={state.dashboardData.deduction_analytics.absence_percentage} className="h-2 bg-muted" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-medium">Late Deductions</span>
                        <div className="text-right">
                          <span className="text-lg font-bold text-foreground">${state.dashboardData.deduction_analytics.late_deductions}</span>
                          <span className="text-xs text-muted-foreground ml-2">({state.dashboardData.deduction_analytics.late_percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={state.dashboardData.deduction_analytics.late_percentage} className="h-2 bg-muted" />
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Right: Departmental Expenditure */}
            <Card className="lg:col-span-8 flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-header">Departmental Expenditure</CardTitle>
                  <CardDescription>Expenditure summary per organizational unit</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="font-bold text-foreground pl-6">Department</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Base Salary</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Allowances</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Deductions</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Net Salary</TableHead>
                      <TableHead className="font-bold text-foreground text-center pr-6">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isLoadingDashboard ? (
                      Array.from({ length: 4 }).map((_, i) => (
                        <TableRow key={i}><TableCell colSpan={6}><Skeleton className="h-8 w-full" /></TableCell></TableRow>
                      ))
                    ) : state.dashboardData?.department_summary.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No departmental records found.</TableCell></TableRow>
                    ) : (
                      state.dashboardData?.department_summary.map((dept) => (
                        <TableRow key={dept.department_name} className="hover:bg-accent/50 transition-colors">
                          <TableCell className="font-medium pl-6">{dept.department_name}</TableCell>
                          <TableCell className="text-right">${dept.total_base_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-success-foreground bg-success/5">+${dept.total_allowances.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-destructive-foreground bg-destructive/5">-${dept.total_deductions.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-bold text-primary">${dept.final_net_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-center pr-6">
                            <Button 
                              onClick={() => handlers.handleViewStaff(dept.department_name)}
                              variant="ghost" 
                              size="sm"
                              className="h-8 text-xs hover:bg-primary hover:text-primary-foreground"
                            >
                              Staff Detail
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Actionable Data Section */}
      <section className="bg-background" data-controller-name="Unpaid Payroll Management">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border">
            <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-header">Pending Salary Payments</CardTitle>
                  <Badge variant="destructive" className="rounded-full px-2">UNPAID</Badge>
                </div>
                <CardDescription>
                  Found {state.isLoadingList ? '...' : state.pendingTotal} pending records for the current period
                </CardDescription>
              </div>
              <Button 
                onClick={handlers.handleNavigateToPendingList}
                variant="outline"
                className="group"
              >
                View All Pending
                <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="font-bold text-foreground pl-6">Code</TableHead>
                      <TableHead className="font-bold text-foreground">Employee Name</TableHead>
                      <TableHead className="font-bold text-foreground">Department</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Base Salary</TableHead>
                      <TableHead className="font-bold text-foreground text-right">Net Salary</TableHead>
                      <TableHead className="font-bold text-foreground text-center">Status</TableHead>
                      <TableHead className="font-bold text-foreground text-right pr-6">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isLoadingList ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}><TableCell colSpan={7}><Skeleton className="h-10 w-full" /></TableCell></TableRow>
                      ))
                    ) : state.pendingList.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-16">
                          <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <LayoutList className="h-8 w-8 opacity-20" />
                            <p>No pending payments for this selected period.</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      state.pendingList.map((item) => (
                        <TableRow key={item.payroll_id} className="hover:bg-accent/30 transition-colors border-b">
                          <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{item.employee_code}</TableCell>
                          <TableCell className="font-semibold">{item.employee_name}</TableCell>
                          <TableCell>{item.department}</TableCell>
                          <TableCell className="text-right">${item.base_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-bold">${item.final_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-center">
                            <Badge 
                              variant={item.payment_status === 'PAID' ? 'secondary' : 'destructive'}
                              className="font-medium px-2 py-0"
                            >
                              {state.paymentStatusLabels[item.payment_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right pr-6 space-x-1">
                            <Button 
                              onClick={() => handlers.handleViewDetail(item.payroll_id)}
                              variant="ghost" 
                              size="sm"
                              className="h-8 px-2"
                            >
                              <UserCircle2 className="mr-1.5 h-3.5 w-3.5" />
                              Detail
                            </Button>
                            <Button 
                              onClick={() => handlers.handleViewHistory(item.employee_code)}
                              variant="ghost" 
                              size="sm"
                              className="h-8 px-2"
                            >
                              <History className="mr-1.5 h-3.5 w-3.5" />
                              History
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Controls */}
              <div className="flex items-center justify-between px-6 py-4 border-t bg-muted/5">
                <div className="text-sm text-muted-foreground">
                  Page <span className="font-bold text-foreground">{state.page}</span> of <span className="font-bold text-foreground">{state.totalPages}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    onClick={handlers.handlePrevPage} 
                    disabled={state.page <= 1}
                    variant="outline"
                    size="sm"
                    className="h-8 px-3"
                  >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    Previous
                  </Button>
                  <Button 
                    onClick={handlers.handleNextPage} 
                    disabled={state.page >= state.totalPages}
                    variant="outline"
                    size="sm"
                    className="h-8 px-3"
                  >
                    Next
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};
