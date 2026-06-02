'use client';

import React from 'react';
import type { PayrollReportsState, PayrollReportsHandlers } from '@/backend/hooks/usePayrollReports';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { FileDown, RotateCcw, ChevronLeft, ChevronRight, LayoutList, CalendarDays, ArrowUpRight, DollarSign, Wallet, Clock, Calculator, UserCircle2, History, TrendingUp, Briefcase } from 'lucide-react';
interface Props {
  state: PayrollReportsState;
  handlers: PayrollReportsHandlers;
}
export const PayrollReportsView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/20" data-api-unique-id='payrollreportsview-r5fd03f75424eb35b-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
      {/* 1. Sticky Header & Controls */}
      <section className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md" data-controller-name="Payroll Period Controls" data-api-unique-id='payrollreportsview-r71f7905a23cf7266-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='payrollreportsview-r02a2ccaa7d60f591-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
          <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id='payrollreportsview-raa7e25e467532b9d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
            <div className="flex items-center gap-4" data-api-unique-id='payrollreportsview-r8aa246f73a2aa3aa-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20" data-api-unique-id='payrollreportsview-r188c0cf500bb2a55-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <Calculator className="h-6 w-6 text-primary" data-api-unique-id='payrollreportsview-r3804eb14a97908a4-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
              </div>
              <div className="flex flex-col" data-api-unique-id='payrollreportsview-r46983aa4901c144d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <h1 className="text-xl font-bold font-header tracking-tight" data-api-unique-id='payrollreportsview-r1f5a78893739fea3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Payroll Reports</h1>
                <p className="text-xs text-muted-foreground font-medium" data-api-unique-id='payrollreportsview-r3ba329d3480e8baa-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Enterprise Compensation Analytics & Control</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='payrollreportsview-r0f95bb94630f151e-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              {/* Filter Group - Ensuring rigid alignment and height consistency */}
              <div className="flex items-center rounded-md border border-input bg-background p-1 shadow-xs" data-api-unique-id='payrollreportsview-r8bd975e72f99cd9a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <Select value={state.activeYear.toString()} onValueChange={handlers.handleYearChange} data-api-unique-id='payrollreportsview-r9f9c7df20364e113-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <SelectTrigger className="h-8 w-[100px] border-none bg-transparent shadow-none focus:ring-0" data-api-unique-id='payrollreportsview-ra7fba971740c0deb-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <SelectValue placeholder="Year" data-api-unique-id='payrollreportsview-r3f7c8132d3296570-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm" data-api-unique-id='payrollreportsview-r19bc8c6f09ccc679-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    {state.yearOptions.map((y, index) => <SelectItem key={y} value={y.toString()} className="rounded-sm" data-api-unique-id='payrollreportsview-rba2608a62eec463d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                        {y}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
                <div className="h-4 w-px bg-border mx-1" data-api-unique-id='payrollreportsview-rcf49dcb4a06c29fc-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                <Select value={state.activeMonth.toString()} onValueChange={handlers.handleMonthChange} data-api-unique-id='payrollreportsview-r2afffc61a8fd11c6-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <SelectTrigger className="h-8 w-[120px] border-none bg-transparent shadow-none focus:ring-0 text-left" data-api-unique-id='payrollreportsview-rfb857bc2eebc31df-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <SelectValue placeholder="Month" data-api-unique-id='payrollreportsview-r346b02d415c35b9d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm" data-api-unique-id='payrollreportsview-r84c5805aa7df27e2-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    {state.monthOptions.map((m, index) => <SelectItem key={m} value={m.toString()} className="rounded-sm" data-api-unique-id='payrollreportsview-r0e2c8a7975f7f355-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                        Month {m}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="h-8 w-px bg-border mx-1 hidden sm:block" data-api-unique-id='payrollreportsview-r19305af20f695e32-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />

              <div className="flex items-center gap-2" data-api-unique-id='payrollreportsview-r6230a16442acdabd-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <Button onClick={handlers.handleResetFilters} variant="outline" size="sm" className="h-9 px-3 font-medium hover:bg-muted" data-api-unique-id='payrollreportsview-r563a65abb63e798a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <RotateCcw className="mr-2 h-4 w-4" data-api-unique-id='payrollreportsview-ra46e42ddbd7a814c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                  Reset
                </Button>
                <Button onClick={handlers.handleExportDummy} variant="default" size="sm" className="h-9 px-3 font-medium bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='payrollreportsview-r3447378d6b2c67c1-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <FileDown className="mr-2 h-4 w-4" data-api-unique-id='payrollreportsview-rd88af76129c58da3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                  Export
                </Button>
                <div className="flex items-center gap-1 ml-2" data-api-unique-id='payrollreportsview-r9ddcd22ddc5688b7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <Button onClick={handlers.handleNavigateToGlobalList} variant="secondary" size="sm" className="h-9 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80" data-api-unique-id='payrollreportsview-r6515da45472bb687-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <LayoutList className="mr-2 h-4 w-4" data-api-unique-id='payrollreportsview-r7e7095721b531b2a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    Global
                  </Button>
                  <Button onClick={handlers.handleNavigateToPeriodList} variant="secondary" size="sm" className="h-9 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80" data-api-unique-id='payrollreportsview-r30a11efc2bee8643-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <CalendarDays className="mr-2 h-4 w-4" data-api-unique-id='payrollreportsview-r6f326b21c7f5b278-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    Period
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Section - Industrial Grid */}
      <section className="w-full bg-background" data-controller-name="Payroll Performance KPIs" data-api-unique-id='payrollreportsview-rf6579dc4528f0e6a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrollreportsview-rc30d0e5a4fc90604-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" data-api-unique-id='payrollreportsview-r63b4edfb72278e53-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
            {[{
            label: 'Total Net Payroll',
            value: state.dashboardData?.kpis?.total_net_payroll,
            icon: DollarSign,
            color: 'text-primary'
          }, {
            label: 'Total Paid Amount',
            value: state.dashboardData?.kpis?.total_paid_amount,
            icon: Wallet,
            color: 'text-emerald-600'
          }, {
            label: 'Pending Payments',
            value: state.dashboardData?.kpis?.pending_payments_amount,
            icon: Clock,
            color: 'text-amber-600'
          }, {
            label: 'Total Deductions',
            value: state.dashboardData?.kpis?.total_deductions,
            icon: TrendingUp,
            color: 'text-destructive'
          }].map((kpi, index) => <Card key={index} className="border-border shadow-xs hover:shadow-md transition-all duration-200" data-api-unique-id='payrollreportsview-ree164447b9bb2247-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 px-4 pt-4" data-api-unique-id='payrollreportsview-r2fa9234c76326df8-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='payrollreportsview-r6cd11267423ded52-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='kpi'>{kpi.label}</span>
                  <kpi.icon className="h-4 w-4 text-muted-foreground/40" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='kpi' data-api-unique-id='payrollreportsview-rbcb5f60f0ed8537f-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' />
                </CardHeader>
                <CardContent className="px-4 pb-4" data-api-unique-id='payrollreportsview-raeb8a7f45770329a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                  {state.isLoadingDashboard ? <Skeleton className="h-8 w-24" data-api-unique-id='payrollreportsview-rf3f066bb7483e4f7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' /> : <div className={`text-2xl font-bold font-header tracking-tight ${kpi.color}`} data-api-unique-id='payrollreportsview-r9ab4dd41d872a5b2-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                      ${kpi.value?.toLocaleString() ?? 0}
                    </div>}
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* 3. Analytics Section - Split Layout */}
      <section className="w-full border-t border-b bg-muted/20" data-controller-name="Financial Analytics Distribution" data-api-unique-id='payrollreportsview-r008fab6f42d64045-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrollreportsview-r3033ed2e04ddd3ab-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch" data-api-unique-id='payrollreportsview-reeeba8bb814b149a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
            {/* Deduction Analytics */}
            <Card className="lg:col-span-4 flex flex-col border-border bg-card" data-api-unique-id='payrollreportsview-r53e77268528b5c7b-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              <CardHeader className="px-6 pt-6 pb-2" data-api-unique-id='payrollreportsview-r8b5b00fe9fb9e6b6-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <CardTitle className="text-base font-bold font-header" data-api-unique-id='payrollreportsview-r58b47af036874fd1-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Deduction Breakdown</CardTitle>
                <CardDescription className="text-xs" data-api-unique-id='payrollreportsview-rc7bab9c2ba147c75-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Operational efficiency loss metrics</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-6 pb-6 pt-4 flex flex-col justify-center gap-6" data-api-unique-id='payrollreportsview-r85e91a0dc871d3ec-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                {state.isLoadingDashboard ? <div className="space-y-6" data-api-unique-id='payrollreportsview-r82f345172882e0d4-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <Skeleton className="h-10 w-full" data-api-unique-id='payrollreportsview-rc7effbeb18857c54-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' /><Skeleton className="h-10 w-full" data-api-unique-id='payrollreportsview-rd84e0d80d8d9894c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                  </div> : !state.dashboardData ? <div className="flex h-32 items-center justify-center text-sm text-muted-foreground italic" data-api-unique-id='payrollreportsview-ra494b1e67d71b740-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>No metrics available</div> : <>
                    <div className="space-y-3" data-api-unique-id='payrollreportsview-r30853947797f23c3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <div className="flex items-center justify-between" data-api-unique-id='payrollreportsview-rcb495efa1f03336b-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                        <span className="text-xs font-semibold text-foreground/80" data-api-unique-id='payrollreportsview-r9f6f6ed6f8f112e5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Absence Deductions</span>
                        <div className="text-right" data-api-unique-id='payrollreportsview-r2232bb1b6d6392ae-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                          <span className="text-sm font-bold" data-api-unique-id='payrollreportsview-rce97040491df8519-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>${state.dashboardData.deduction_analytics.absence_deductions}</span>
                          <span className="ml-1.5 text-[10px] text-muted-foreground" data-api-unique-id='payrollreportsview-r5c2640ab15474521-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>({state.dashboardData.deduction_analytics.absence_percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={state.dashboardData.deduction_analytics.absence_percentage} className="h-1.5 bg-muted" data-api-unique-id='payrollreportsview-r661c540b1e23ebe9-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    </div>
                    <div className="space-y-3" data-api-unique-id='payrollreportsview-ra24fcc3dfb2ce990-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <div className="flex items-center justify-between" data-api-unique-id='payrollreportsview-r704b76611f663e02-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                        <span className="text-xs font-semibold text-foreground/80" data-api-unique-id='payrollreportsview-r439d78efbf0f9f8b-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Late Deductions</span>
                        <div className="text-right" data-api-unique-id='payrollreportsview-rf16ef644aba3546c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                          <span className="text-sm font-bold" data-api-unique-id='payrollreportsview-r5592f0f431146e13-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>${state.dashboardData.deduction_analytics.late_deductions}</span>
                          <span className="ml-1.5 text-[10px] text-muted-foreground" data-api-unique-id='payrollreportsview-r7ea3d74900a90f6c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>({state.dashboardData.deduction_analytics.late_percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={state.dashboardData.deduction_analytics.late_percentage} className="h-1.5 bg-muted" data-api-unique-id='payrollreportsview-rc3b3f5d08350f261-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    </div>
                  </>}
              </CardContent>
            </Card>

            {/* Department Summary Table */}
            <Card className="lg:col-span-8 flex flex-col border-border bg-card overflow-hidden" data-api-unique-id='payrollreportsview-r19e4c14c49692253-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              <CardHeader className="px-6 pt-6 pb-4 border-b bg-muted/5" data-api-unique-id='payrollreportsview-r59d4d759217e1a1c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <div className="flex items-center justify-between" data-api-unique-id='payrollreportsview-rf9f7c810aa829fc3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <div data-api-unique-id='payrollreportsview-rf14fa28499d601c8-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <CardTitle className="text-base font-bold font-header" data-api-unique-id='payrollreportsview-re97ab07678789187-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Departmental Expenditure</CardTitle>
                    <CardDescription className="text-xs text-muted-foreground" data-api-unique-id='payrollreportsview-r7b0f7775d0a29209-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Aggregated organizational unit compensation</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-mono border-border" data-api-unique-id='payrollreportsview-red2376b6654799d6-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>MONTHLY_SUM</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0 overflow-auto max-h-[400px]" data-api-unique-id='payrollreportsview-r60511fc6aa9a142a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <Table className="border-collapse" data-api-unique-id='payrollreportsview-r4956fadab7ab10d9-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm" data-api-unique-id='payrollreportsview-rf75a11b479392bac-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <TableRow className="hover:bg-transparent border-b" data-api-unique-id='payrollreportsview-r4d74b91733e53ce3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <TableHead className="h-10 px-6 text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='payrollreportsview-recf79cf3835c3129-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Unit</TableHead>
                      <TableHead className="h-10 text-right text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='payrollreportsview-re6ca75d64b6d7814-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Base</TableHead>
                      <TableHead className="h-10 text-right text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='payrollreportsview-rc1d8f50357c24fce-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Allowances</TableHead>
                      <TableHead className="h-10 text-right text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='payrollreportsview-r1f4a9043bbe530dc-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Deductions</TableHead>
                      <TableHead className="h-10 text-right text-[11px] font-bold uppercase tracking-wider text-primary" data-api-unique-id='payrollreportsview-r09033751eabaa3eb-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Net Total</TableHead>
                      <TableHead className="h-10 px-6 w-[100px]" data-api-unique-id='payrollreportsview-r25b1903dc7d96160-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='payrollreportsview-r10e0bb83cc06a75c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    {state.isLoadingDashboard ? Array.from({
                    length: 4
                  }).map((_, index) => <TableRow key={index} data-api-unique-id='payrollreportsview-r3da63839d6cd0ca0-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'><TableCell colSpan={6} className="px-6 py-4" data-api-unique-id='payrollreportsview-r83f424cb78b86791-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'><Skeleton className="h-6 w-full" data-api-unique-id='payrollreportsview-r1ef682bddf9361c9-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' /></TableCell></TableRow>) : state.dashboardData?.department_summary.length === 0 ? <TableRow data-api-unique-id='payrollreportsview-r038fc17842c78817-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-sm italic" data-api-unique-id='payrollreportsview-r44ee829e8a63861d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>No departmental records.</TableCell></TableRow> : state.dashboardData?.department_summary.map(dept => <TableRow key={dept.department_name} className="group hover:bg-muted/30 border-b" data-api-unique-id='payrollreportsview-r76311debd8590303-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                          <TableCell className="px-6 py-3 font-semibold text-sm" data-api-unique-id='payrollreportsview-r9917a6f06c3aaa5a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>{dept.department_name}</TableCell>
                          <TableCell className="text-right text-sm font-mono" data-api-unique-id='payrollreportsview-rbe342fb24ad8f91f-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>${dept.total_base_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-sm font-mono text-emerald-600" data-api-unique-id='payrollreportsview-r51b74a3f6318bfff-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>+${dept.total_allowances.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-sm font-mono text-destructive" data-api-unique-id='payrollreportsview-rab50b9d4beada5de-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>-${dept.total_deductions.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-sm font-bold font-mono text-primary" data-api-unique-id='payrollreportsview-r58cf1f5516dcaa7a-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>${dept.final_net_salary.toLocaleString()}</TableCell>
                          <TableCell className="px-6 text-right" data-api-unique-id='payrollreportsview-r82713e818b8fccf0-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                            <Button onClick={() => handlers.handleViewStaff(dept.department_name)} variant="ghost" size="sm" className="h-7 text-[10px] px-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground" data-api-unique-id='payrollreportsview-r6585ef003fb767a2-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                              Analyze
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Actionable Table - Main List */}
      <section className="w-full" data-controller-name="Unpaid Payroll Management" data-api-unique-id='payrollreportsview-r21dd60c10e4941c1-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrollreportsview-ref97f7bf24e7ee7e-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
          <Card className="border-border shadow-md bg-card overflow-hidden" data-api-unique-id='payrollreportsview-rb0853417945cc4c3-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
            <CardHeader className="flex flex-row items-center justify-between px-6 py-5 border-b" data-api-unique-id='payrollreportsview-r2c7f6a59cc86193f-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              <div className="space-y-1" data-api-unique-id='payrollreportsview-r8ed2dbdf385479ad-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <div className="flex items-center gap-2" data-api-unique-id='payrollreportsview-r03a0d159a56b4ace-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <CardTitle className="text-lg font-bold font-header" data-api-unique-id='payrollreportsview-r2c25e66083dab417-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Pending Salary Payments</CardTitle>
                  <Badge variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 text-[10px] px-2 py-0" data-api-unique-id='payrollreportsview-r8b86d4fa070d498d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>ACTION_REQUIRED</Badge>
                </div>
                <CardDescription className="text-xs" data-api-unique-id='payrollreportsview-r4ff5be4e9ac54aa0-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  Review and verify {state.isLoadingList ? 'scanning' : state.pendingTotal} pending disbursement records
                </CardDescription>
              </div>
              <Button onClick={handlers.handleNavigateToPendingList} variant="outline" size="sm" className="h-9 px-4 text-xs font-semibold group hover:bg-secondary" data-api-unique-id='payrollreportsview-re5a14b1f536122a7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                Management View
                <ArrowUpRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" data-api-unique-id='payrollreportsview-r15409c42eb31e306-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
              </Button>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='payrollreportsview-r1b2e079e9b446762-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
              <div className="overflow-x-auto" data-api-unique-id='payrollreportsview-rc701c4769842d0ca-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <Table className="min-w-full" data-api-unique-id='payrollreportsview-r7910741afdbffc82-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <TableHeader className="bg-muted/50" data-api-unique-id='payrollreportsview-rd41de45c44ba85e2-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <TableRow className="border-b" data-api-unique-id='payrollreportsview-rf7843721a685a2b9-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <TableHead className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-r06d851793c935a70-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>ID Code</TableHead>
                      <TableHead className="py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-r88a7abaacd6a7ebf-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Employee</TableHead>
                      <TableHead className="py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-r966e90f6045eeb4e-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Department</TableHead>
                      <TableHead className="text-right py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-r775a0beb02cdd4fa-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Base Salary</TableHead>
                      <TableHead className="text-right py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-rd0537558c12c6176-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Final Net</TableHead>
                      <TableHead className="text-center py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrollreportsview-r54a84b9fdef57536-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Payment Status</TableHead>
                      <TableHead className="text-right px-6 py-3 w-[220px]" data-api-unique-id='payrollreportsview-r87a163b489197491-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='payrollreportsview-r19eb88e861b4bdb0-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    {state.isLoadingList ? Array.from({
                    length: 5
                  }).map((_, index) => <TableRow key={index} data-api-unique-id='payrollreportsview-r0829bf957ef2d386-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'><TableCell colSpan={7} className="px-6 py-5" data-api-unique-id='payrollreportsview-rc7ec2db2ed804021-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'><Skeleton className="h-6 w-full" data-api-unique-id='payrollreportsview-r1cc530f8625b4c38-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' /></TableCell></TableRow>) : state.pendingList.length === 0 ? <TableRow data-api-unique-id='payrollreportsview-r05b7a5bc73216bf5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                        <TableCell colSpan={7} className="h-64 text-center" data-api-unique-id='payrollreportsview-r1e595963c2337d08-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                          <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='payrollreportsview-r7423a4b1d91c12fd-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                            <Briefcase className="h-10 w-10 text-muted-foreground/20" data-api-unique-id='payrollreportsview-raeb28c9b1703b956-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                            <p className="text-sm font-medium text-muted-foreground" data-api-unique-id='payrollreportsview-r15cd6a08748c0560-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>Clean sweep. No pending payments for this period.</p>
                          </div>
                        </TableCell>
                      </TableRow> : state.pendingList.map((item, index) => <TableRow key={item.payroll_id} className="hover:bg-muted/20 border-b group transition-colors" data-api-unique-id='payrollreportsview-r94e0d56c68b63952-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                          <TableCell className="px-6 py-4 font-mono text-[11px] font-semibold text-muted-foreground/70 uppercase" data-api-unique-id='payrollreportsview-r8b359accfc279b41-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                            {item.employee_code}
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='payrollreportsview-r2c3c17735c7880f7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2" data-api-unique-id='payrollreportsview-rdca94d522f72901d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                              <div className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold" data-api-unique-id='payrollreportsview-r22ee1fcaddcd5f3d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                                {item.employee_name.charAt(0)}
                              </div>
                              <span className="text-sm font-bold text-foreground line-clamp-1" data-api-unique-id='payrollreportsview-rf8e39e93614faf81-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>{item.employee_name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='payrollreportsview-r087e707bf4676e24-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                            <Badge variant="outline" className="text-[10px] font-normal border-border bg-background px-2" data-api-unique-id='payrollreportsview-rda1a2ed9b6a22c38-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>{item.department}</Badge>
                          </TableCell>
                          <TableCell className="text-right py-4 font-mono text-xs" data-api-unique-id='payrollreportsview-re114137f6b212e66-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>${item.base_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-right py-4 font-mono text-sm font-bold text-primary" data-api-unique-id='payrollreportsview-r3c31ae3cd05dd9d7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>${item.final_salary.toLocaleString()}</TableCell>
                          <TableCell className="text-center py-4" data-api-unique-id='payrollreportsview-rbf42c968b07bc943-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                            <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${item.payment_status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-destructive/10 text-destructive'}`} data-api-unique-id='payrollreportsview-r73a03405ae9d48fd-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                              <span className={`h-1.5 w-1.5 rounded-full ${item.payment_status === 'PAID' ? 'bg-emerald-500' : 'bg-destructive'}`} data-api-unique-id='payrollreportsview-r86ae4f1e295901d5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' />
                              {state.paymentStatusLabels[item.payment_status]}
                            </div>
                          </TableCell>
                          <TableCell className="text-right px-6 py-4" data-api-unique-id='payrollreportsview-r5f7179aa08286db5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                            <div className="flex items-center justify-end gap-1" data-api-unique-id='payrollreportsview-rb5102937354e7356-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                              <Button onClick={() => handlers.handleViewDetail(item.payroll_id)} variant="ghost" size="sm" className="h-8 px-3 text-[11px] font-bold hover:bg-primary hover:text-primary-foreground" data-api-unique-id='payrollreportsview-rd0c30305b96aab46-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                                <UserCircle2 className="mr-1.5 h-3.5 w-3.5" data-api-unique-id='payrollreportsview-r50ba0701bee761bd-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' />
                                Details
                              </Button>
                              <Button onClick={() => handlers.handleViewHistory(item.employee_code)} variant="ghost" size="sm" className="h-8 px-3 text-[11px] font-bold hover:bg-secondary" data-api-unique-id='payrollreportsview-r033753955bd4907e-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1'>
                                <History className="mr-1.5 h-3.5 w-3.5" data-api-unique-id='payrollreportsview-r8d1fa3531b8f5933-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' data-api-in-loop='1' />
                                Archive
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Section */}
              <div className="flex items-center justify-between px-6 py-4 border-t bg-muted/5" data-api-unique-id='payrollreportsview-r5eb699021ab035e4-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='payrollreportsview-rd953f109eccce444-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  Record Range: <span className="text-foreground" data-api-unique-id='payrollreportsview-r92058f91554355b5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>{(state.page - 1) * 10 + 1} - {Math.min(state.page * 10, state.pendingTotal)}</span> of <span className="text-foreground" data-api-unique-id='payrollreportsview-r294daa3640122f1c-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>{state.pendingTotal}</span>
                </div>
                <div className="flex items-center gap-4" data-api-unique-id='payrollreportsview-r08a1c48c420e24ad-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                  <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='payrollreportsview-r76b7c9d78c38f2d5-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    Page <span className="text-foreground" data-api-unique-id='payrollreportsview-r439a03ec1ac2618d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>{state.page}</span> / {state.totalPages}
                  </div>
                  <div className="flex items-center gap-2" data-api-unique-id='payrollreportsview-r6a3f72a7c97dfae7-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                    <Button onClick={handlers.handlePrevPage} disabled={state.page <= 1} variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-background shadow-xs hover:bg-muted" data-api-unique-id='payrollreportsview-r1ea733fed22652ba-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <ChevronLeft className="h-4 w-4" data-api-unique-id='payrollreportsview-r71ee435254e72d47-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    </Button>
                    <Button onClick={handlers.handleNextPage} disabled={state.page >= state.totalPages} variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-background shadow-xs hover:bg-muted" data-api-unique-id='payrollreportsview-r4f352f1a072f7f26-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView'>
                      <ChevronRight className="h-4 w-4" data-api-unique-id='payrollreportsview-r622536a532b8e20d-s885941937' data-api-unique-page-name='src/backend/components/PayrollReportsView' />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>;
};