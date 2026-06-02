'use client';

import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Search, Filter, Calendar, ChevronLeft, ChevronRight, FileText, ArrowUpRight, ArrowDownRight, PieChart, Activity } from 'lucide-react';
import type { ClassificationType, GroupByPeriod, ExpenseCategory, RevenueSourceType, ExpenseSourceType } from '@/backend/actions/ProfitLossReport';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import type { ProfitLossReportState, ProfitLossReportHandlers } from '@/backend/hooks/useProfitLossReport';

// ===== Labels & Constants =====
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
interface Props {
  state: ProfitLossReportState;
  handlers: ProfitLossReportHandlers;
}
export const ProfitLossReportView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='profitlossreportview-rf436053655a26fb8-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
      {/* SECTION: Reporting Controls */}
      <section className="w-full bg-card border-b border-border shadow-sm" data-controller-name="Reporting Controls" data-api-unique-id='profitlossreportview-r96c7b98c2a9bf838-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='profitlossreportview-r3adae48b84453a96-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id='profitlossreportview-r112903dcfac07991-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            <div className="space-y-1" data-api-unique-id='profitlossreportview-r07c56ca36731b59a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <h1 className="text-2xl font-display font-bold tracking-tight text-foreground flex items-center gap-2" data-api-unique-id='profitlossreportview-r202d8a15f7ab9958-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <Activity className="w-6 h-6 text-primary" data-api-unique-id='profitlossreportview-r477417bb67225bea-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                Profit & Loss Statement
              </h1>
              <p className="text-sm text-muted-foreground" data-api-unique-id='profitlossreportview-rfa2766de66068d94-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Detailed financial auditing and performance tracking center.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='profitlossreportview-r2a0683008b1078ce-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <div className="flex items-center gap-3 bg-muted/40 p-1.5 rounded-lg border border-border" data-api-unique-id='profitlossreportview-rf9e5575bed994621-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <div className="flex items-center px-2 gap-2" data-api-unique-id='profitlossreportview-r1dd75d5daeab6c11-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <Calendar className="w-4 h-4 text-muted-foreground" data-api-unique-id='profitlossreportview-r9db09989d9c0855e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  <Input type="date" className="h-9 w-[150px] border-none bg-transparent focus-visible:ring-0 text-sm px-2" value={state.dateInputStart} onChange={e => handlers.setDateInputStart(e.target.value)} data-api-unique-id='profitlossreportview-r5cb21fa1748bfc88-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                </div>
                <div className="h-4 w-[1px] bg-border" data-api-unique-id='profitlossreportview-r046ba13184e9a3e3-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                <div className="flex items-center px-2 gap-2" data-api-unique-id='profitlossreportview-ref4246111228a1eb-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <Input type="date" className="h-9 w-[150px] border-none bg-transparent focus-visible:ring-0 text-sm px-2" value={state.dateInputEnd} onChange={e => handlers.setDateInputEnd(e.target.value)} data-api-unique-id='profitlossreportview-r1e7b6dba252a649b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                </div>
              </div>
              <Button className="h-11 px-6 font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm" onClick={handlers.handleApplyDateRange} data-api-unique-id='profitlossreportview-r8e07a0d766174f9f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Executive Summary */}
      <section className="w-full" data-controller-name="Executive Summary" data-api-unique-id='profitlossreportview-rd4b657f5a53d3331-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='profitlossreportview-rc4f0255a4a152bde-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='profitlossreportview-r1ec299f9f74ddc52-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            <MetricCard title="Total Revenue" value={state.summary?.totalRevenue} isLoading={state.isSummaryLoading} icon={<TrendingUp className="w-5 h-5" data-api-unique-id='profitlossreportview-r20144cfb75cbbfe1-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />} type="success" data-api-unique-id='profitlossreportview-r578c19938dec3fe4-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
            <MetricCard title="Total Expenses" value={state.summary?.totalExpense} isLoading={state.isSummaryLoading} icon={<TrendingDown className="w-5 h-5" data-api-unique-id='profitlossreportview-r21ea2fd3906429a4-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />} type="danger" data-api-unique-id='profitlossreportview-r5080527d11b9fdea-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
            <MetricCard title="Total Payroll" value={state.summary?.totalPayroll} isLoading={state.isSummaryLoading} icon={<Users className="w-5 h-5" data-api-unique-id='profitlossreportview-r8833302abf80b79c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />} type="warning" data-api-unique-id='profitlossreportview-r1c2747e2fdb5f7d2-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
            <MetricCard title="Net Profit" value={state.summary?.netProfit} isLoading={state.isSummaryLoading} icon={<DollarSign className="w-5 h-5" data-api-unique-id='profitlossreportview-rf4cc32ca6d3c4869-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />} type={state.summary?.netProfit && state.summary.netProfit >= 0 ? "primary" : "danger"} isProminent data-api-unique-id='profitlossreportview-rcf6c5bec234ee227-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
          </div>
        </div>
      </section>

      {/* SECTION: Trend Analysis */}
      <section className="w-full" data-controller-name="Trend Analysis" data-api-unique-id='profitlossreportview-rc9b1e28a4a5d948b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='profitlossreportview-r1f4027f3df1b2c6d-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='profitlossreportview-r0e83298842d81658-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 py-4 px-6 bg-muted/5" data-api-unique-id='profitlossreportview-ra20df11b9311cbbf-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <CardTitle className="text-base font-header font-bold flex items-center gap-2" data-api-unique-id='profitlossreportview-r8369483240597f42-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <PieChart className="w-5 h-5 text-primary" data-api-unique-id='profitlossreportview-r1b9f081c3738daac-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                Performance Trend Analytics
              </CardTitle>
              <div className="w-[180px]" data-api-unique-id='profitlossreportview-re3cd199f9a3db296-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <Select value={state.groupBy} onValueChange={val => handlers.setGroupBy(val as GroupByPeriod)} data-api-unique-id='profitlossreportview-r9e5f38fe7a43806a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <SelectTrigger className="h-9 rounded-md border-border bg-card" data-api-unique-id='profitlossreportview-r4130d95691a8318b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <SelectValue placeholder="Grouping" data-api-unique-id='profitlossreportview-rc85bfdb8c920800e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='profitlossreportview-r6c99716bb9e6a923-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <SelectItem value="DAY" className="rounded-md cursor-pointer" data-api-unique-id='profitlossreportview-re2b981dcaaed230a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{GROUP_BY_LABELS.DAY}</SelectItem>
                    <SelectItem value="WEEK" className="rounded-md cursor-pointer" data-api-unique-id='profitlossreportview-r158a6bbdab867e74-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{GROUP_BY_LABELS.WEEK}</SelectItem>
                    <SelectItem value="MONTH" className="rounded-md cursor-pointer" data-api-unique-id='profitlossreportview-r999684eb66c97a4c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{GROUP_BY_LABELS.MONTH}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='profitlossreportview-r7fd0ff73c6fe437b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <div className="overflow-x-auto" data-api-unique-id='profitlossreportview-r5450d379b2299417-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <Table data-api-unique-id='profitlossreportview-rf6e986c807635f80-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <TableHeader className="bg-muted/30" data-api-unique-id='profitlossreportview-r8b07b301b2b0e1e7-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <TableRow className="hover:bg-transparent border-b border-border/80" data-api-unique-id='profitlossreportview-r255c8b2226e95b8a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <TableHead className="h-12 font-bold text-[11px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-r70a57099a2fe29d4-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Time Period</TableHead>
                      <TableHead className="h-12 font-bold text-[11px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-rfc4ef1dc305a5645-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Revenue</TableHead>
                      <TableHead className="h-12 font-bold text-[11px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-r7eb89cfc0f464bed-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Expenses</TableHead>
                      <TableHead className="h-12 font-bold text-[11px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-rcaaa0bfaa4d2de86-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Payroll</TableHead>
                      <TableHead className="h-12 font-bold text-[11px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-rc3023ac0c0638974-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Net Margin</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='profitlossreportview-ra81fe918d8cd1499-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    {state.isChartLoading ? Array.from({
                    length: 3
                  }).map((_, index) => <TableRow key={index} data-api-unique-id='profitlossreportview-r83108326ddbce4f2-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>
                          <TableCell colSpan={5} className="py-5 px-6" data-api-unique-id='profitlossreportview-rea02171d6b42ebe6-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'><Skeleton className="h-5 w-full" data-api-unique-id='profitlossreportview-ra999bdc30fe2260e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1' /></TableCell>
                        </TableRow>) : state.chartData.length === 0 ? <TableRow data-api-unique-id='profitlossreportview-r33516ce8934d68f5-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                        <TableCell colSpan={5} className="py-16 text-center text-muted-foreground font-medium italic" data-api-unique-id='profitlossreportview-rd5cbc575129da7ce-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>No historical data available for selected criteria</TableCell>
                      </TableRow> : state.chartData.map((point, index) => <TableRow key={point.period} className="hover:bg-accent/30 transition-colors border-b border-border/40" data-api-unique-id='profitlossreportview-r51914ad6dba0d7f8-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>
                          <TableCell className="font-semibold py-4 px-6 text-sm" data-api-unique-id='profitlossreportview-ra6d649afae8b74ba-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>{point.period}</TableCell>
                          <TableCell className="text-right py-4 px-6 font-mono text-sm text-[#10b981] font-medium" data-api-unique-id='profitlossreportview-r1826dbf86ea07a22-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>+{point.revenue.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}</TableCell>
                          <TableCell className="text-right py-4 px-6 font-mono text-sm text-destructive font-medium" data-api-unique-id='profitlossreportview-r762de9e9c7aa3713-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>-{point.expense.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}</TableCell>
                          <TableCell className="text-right py-4 px-6 font-mono text-sm text-[#f59e0b] font-medium" data-api-unique-id='profitlossreportview-r1f86caf876671662-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>-{point.payroll.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}</TableCell>
                          <TableCell className={`text-right py-4 px-6 font-mono text-sm font-bold ${point.netProfit >= 0 ? 'text-primary' : 'text-destructive'}`} data-api-unique-id='profitlossreportview-rd3cfdcb5cf243e6f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>
                            {point.netProfit.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION: Transaction Matrix */}
      <section className="w-full" data-controller-name="Transaction Matrix" data-api-unique-id='profitlossreportview-r48cd8c0717935690-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='profitlossreportview-rb9d52ee903932706-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='profitlossreportview-rd32b54022f5d4c69-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            <CardHeader className="border-b border-border/60 py-6 px-6 bg-muted/5 space-y-5" data-api-unique-id='profitlossreportview-r359cb1fc049b8408-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <CardTitle className="text-base font-header font-bold" data-api-unique-id='profitlossreportview-r867d4572703dcf56-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Detailed Transaction Breakdown</CardTitle>
              
              <div className="flex flex-wrap items-center gap-4" data-api-unique-id='profitlossreportview-r70a7aa75015de00e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <div className="flex-1 min-w-[240px] relative" data-api-unique-id='profitlossreportview-rdd8f66fe489647db-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <Input placeholder="Search by reference or description..." className="h-10 px-4 pr-10 border-border bg-card focus-visible:ring-primary/20" value={state.tempKeyword} onChange={e => handlers.handleKeywordChange(e.target.value)} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id='profitlossreportview-r9adf8723f53e14e6-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" data-api-unique-id='profitlossreportview-rdff19b828b09e83e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                </div>
                
                <div className="flex flex-wrap items-center gap-3" data-api-unique-id='profitlossreportview-r7a0553cf388a63a6-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <Select value={state.filterClassification} onValueChange={val => handlers.setFilterClassification(val as ClassificationType | 'ALL')} data-api-unique-id='profitlossreportview-r9d9e53a53ee2818f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <SelectTrigger className="h-10 w-[160px] border-border bg-card" data-api-unique-id='profitlossreportview-rc81f37d19521be4e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectValue placeholder="All Types" data-api-unique-id='profitlossreportview-re4c500afe7606a9a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='profitlossreportview-r58df7567fa16c7cd-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectItem value="ALL" data-api-unique-id='profitlossreportview-rf8209fdea29eaa11-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>All Classifications</SelectItem>
                      <SelectItem value="REVENUE" data-api-unique-id='profitlossreportview-r8bacbe60c0278e8c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{CLASSIFICATION_LABELS.REVENUE}</SelectItem>
                      <SelectItem value="EXPENSE" data-api-unique-id='profitlossreportview-rd5573f33a9f9ddb3-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{CLASSIFICATION_LABELS.EXPENSE}</SelectItem>
                      <SelectItem value="PAYROLL" data-api-unique-id='profitlossreportview-r32d4d789380ca6d9-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{CLASSIFICATION_LABELS.PAYROLL}</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={state.filterCategory} onValueChange={val => handlers.setFilterCategory(val as ExpenseCategory | 'ALL')} data-api-unique-id='profitlossreportview-r3b463413595a5865-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <SelectTrigger className="h-10 w-[160px] border-border bg-card" data-api-unique-id='profitlossreportview-rf74e93cd3ed80a9b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectValue placeholder="All Categories" data-api-unique-id='profitlossreportview-r9e6b39d326274820-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='profitlossreportview-r74a64d928db98d83-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectItem value="ALL" data-api-unique-id='profitlossreportview-re265945a9d10c5dd-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>All Categories</SelectItem>
                      <SelectItem value="RAW_MATERIAL" data-api-unique-id='profitlossreportview-r2935a8307620b34b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{EXPENSE_CATEGORY_LABELS.RAW_MATERIAL}</SelectItem>
                      <SelectItem value="PAYROLL" data-api-unique-id='profitlossreportview-ra16cf4b2676f7339-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{EXPENSE_CATEGORY_LABELS.PAYROLL}</SelectItem>
                      <SelectItem value="EXTERNAL" data-api-unique-id='profitlossreportview-r5e92556f6378650e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{EXPENSE_CATEGORY_LABELS.EXTERNAL}</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={state.filterSourceType} onValueChange={val => handlers.setFilterSourceType(val)} data-api-unique-id='profitlossreportview-r3bee6897ed7aa2d2-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <SelectTrigger className="h-10 w-[160px] border-border bg-card" data-api-unique-id='profitlossreportview-r4b2d11872ebf7231-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectValue placeholder="All Sources" data-api-unique-id='profitlossreportview-r8431ddba8df1af6c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='profitlossreportview-r248f32909a104241-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <SelectItem value="ALL" data-api-unique-id='profitlossreportview-re1ad0fb018be8b0c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>All Sources</SelectItem>
                      {Object.entries(REVENUE_SOURCE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='profitlossreportview-r1f293874582ce17b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>{v}</SelectItem>)}
                      {Object.entries(EXPENSE_SOURCE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='profitlossreportview-r1fea770478918e7a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>{v}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0" data-api-unique-id='profitlossreportview-rf8ad13b549cf1df1-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              <div className="overflow-x-auto" data-api-unique-id='profitlossreportview-r53a4e6aafc59321f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <Table data-api-unique-id='profitlossreportview-r8534de5e6f7f5107-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <TableHeader className="bg-muted/30" data-api-unique-id='profitlossreportview-r21cfe6084ae41982-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <TableRow className="hover:bg-transparent border-b border-border/80" data-api-unique-id='profitlossreportview-r65ff1a8bad07deff-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-r709b8399811a8168-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Date</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-r7e747779898055bb-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Type</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-r2b55a0be61013c66-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Category</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-r5d12f583f44c51fa-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Source</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6" data-api-unique-id='profitlossreportview-ra2188d68c85ad93b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Reference</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6 w-[22%]" data-api-unique-id='profitlossreportview-r9f9a7a473f4d6f94-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Description</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-r7912a2c7b739049f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Inflow</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6 text-right" data-api-unique-id='profitlossreportview-r41058331daf1be06-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Outflow</TableHead>
                      <TableHead className="h-11 font-bold text-[10px] text-muted-foreground uppercase tracking-widest px-6 text-center" data-api-unique-id='profitlossreportview-r4154f67ba0a4e3cb-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='profitlossreportview-rc97d2c48313efb82-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    {state.isTransactionsLoading ? Array.from({
                    length: 6
                  }).map((_, index) => <TableRow key={index} data-api-unique-id='profitlossreportview-r7438227ce1ff5d6a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'>
                          <TableCell colSpan={9} className="py-5 px-6" data-api-unique-id='profitlossreportview-re0c539cee7e68fe3-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1'><Skeleton className="h-5 w-full" data-api-unique-id='profitlossreportview-r9f6dec7aab6dd78a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' data-api-in-loop='1' /></TableCell>
                        </TableRow>) : state.transactionsData?.list.length === 0 ? <TableRow data-api-unique-id='profitlossreportview-r163cd752e328ab56-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                        <TableCell colSpan={9} className="py-20 text-center text-muted-foreground font-medium" data-api-unique-id='profitlossreportview-r47504531be8f4700-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>No transaction records found matching the filters</TableCell>
                      </TableRow> : state.transactionsData?.list.map(item => <TableRow key={item.id} className="hover:bg-accent/30 transition-colors border-b border-border/40 group" data-api-unique-id='profitlossreportview-r18ad217b1bf13e98-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                          <TableCell className="py-4 px-6 text-sm text-muted-foreground font-medium whitespace-nowrap" data-api-unique-id='profitlossreportview-r8471d24b227df7c7-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {new Date(item.date).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="py-4 px-6" data-api-unique-id='profitlossreportview-ra20cebb0785f9aad-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            <Badge variant="outline" className={`h-6 rounded px-2 text-[10px] uppercase font-bold border-none
                              ${item.classification === 'REVENUE' ? 'bg-[#10b981]/15 text-[#059669]' : item.classification === 'EXPENSE' ? 'bg-destructive/10 text-destructive' : 'bg-[#f59e0b]/15 text-[#d97706]'}`} data-api-unique-id='profitlossreportview-r087cfab201160292-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                              {CLASSIFICATION_LABELS[item.classification]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm text-muted-foreground font-medium" data-api-unique-id='profitlossreportview-rb5879d410ad231fc-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {item.category ? EXPENSE_CATEGORY_LABELS[item.category] : '—'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm text-muted-foreground font-medium" data-api-unique-id='profitlossreportview-r8f34d14713acb1aa-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {item.classification === 'REVENUE' ? REVENUE_SOURCE_LABELS[item.sourceType as RevenueSourceType] : EXPENSE_SOURCE_LABELS[item.sourceType as ExpenseSourceType]}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm font-mono text-primary font-semibold truncate max-w-[140px]" data-api-unique-id='profitlossreportview-raaea30069500000c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {item.referenceCode}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm" data-api-unique-id='profitlossreportview-r3ca4d2920d8f652b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            <span className="line-clamp-2 leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors" data-api-unique-id='profitlossreportview-rad821e973f67cd48-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                              {item.description}
                            </span>
                          </TableCell>
                          <TableCell className="py-4 px-6 text-right font-mono text-sm text-[#10b981] font-bold" data-api-unique-id='profitlossreportview-ra1a2057b8d1f19f4-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {item.inflow > 0 ? `+${item.inflow.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}` : '—'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-right font-mono text-sm text-destructive font-bold" data-api-unique-id='profitlossreportview-r47e9298d423fd1c8-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            {item.outflow > 0 ? `-${item.outflow.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}` : '—'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-center" data-api-unique-id='profitlossreportview-r22b4b5ece9ea2700-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                            <Button variant="ghost" size="sm" className="h-8 px-3 text-xs hover:bg-accent hover:text-accent-foreground border border-transparent hover:border-border" onClick={() => handlers.navigateToRelatedPage(item)} data-api-unique-id='profitlossreportview-rcc766d1e9c3d3792-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                              <FileText className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='profitlossreportview-rc907ba0684752c1a-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                              View
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </div>

              {/* Summary Stats Footer */}
              {!state.isTransactionsLoading && state.transactionsData && <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-t border-border bg-muted/10" data-api-unique-id='profitlossreportview-r6b8c80938d9bed51-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <SummaryStat label="Net Inflow" value={state.transactionsData.summary.totalInflow} color="text-[#10b981]" data-api-unique-id='profitlossreportview-r14a28969ff49d6f6-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  <SummaryStat label="Net Outflow" value={state.transactionsData.summary.totalOutflow} color="text-destructive" data-api-unique-id='profitlossreportview-rea6d51cc8db5472f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  <SummaryStat label="Transaction Result" value={state.transactionsData.summary.netProfit} color={state.transactionsData.summary.netProfit >= 0 ? "text-primary" : "text-destructive"} isLarge data-api-unique-id='profitlossreportview-r652562ab64c23907-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                </div>}

              {/* Pagination Controls */}
              <div className="flex items-center justify-between px-8 py-5 bg-card border-t border-border" data-api-unique-id='profitlossreportview-r19a4edd802cf3bb1-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                <p className="text-xs text-muted-foreground font-medium" data-api-unique-id='profitlossreportview-re546badbd87a7cbb-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  Showing <span className="text-foreground font-bold" data-api-unique-id='profitlossreportview-r15b15a0d212a50cd-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{(state.page - 1) * state.pageSize + 1}</span> to <span className="text-foreground font-bold" data-api-unique-id='profitlossreportview-rea252a678821e654-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{Math.min(state.page * state.pageSize, state.transactionsData?.total || 0)}</span> of <span className="text-foreground font-bold" data-api-unique-id='profitlossreportview-rfbce7da0bde11935-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{state.transactionsData?.total || 0}</span> entries
                </p>
                <div className="flex items-center gap-2" data-api-unique-id='profitlossreportview-r4a8eb35063e8402f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                  <Button variant="outline" size="sm" className="h-9 px-4 border-border hover:bg-muted text-xs font-semibold" disabled={state.page <= 1 || state.isTransactionsLoading} onClick={handlers.handlePrevPage} data-api-unique-id='profitlossreportview-r4110dbc1f54a82ea-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    <ChevronLeft className="w-4 h-4 mr-1.5" data-api-unique-id='profitlossreportview-r68c89fbd4ba731b4-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' /> Previous
                  </Button>
                  <div className="flex items-center justify-center min-w-[36px] h-9 px-2 rounded-md border border-border bg-muted/20 text-xs font-bold" data-api-unique-id='profitlossreportview-r5d868685d8bebdf7-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    {state.page}
                  </div>
                  <Button variant="outline" size="sm" className="h-9 px-4 border-border hover:bg-muted text-xs font-semibold" disabled={!state.transactionsData || state.page * state.pageSize >= state.transactionsData.total || state.isTransactionsLoading} onClick={handlers.handleNextPage} data-api-unique-id='profitlossreportview-ra5363038834e480f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                    Next <ChevronRight className="w-4 h-4 ml-1.5" data-api-unique-id='profitlossreportview-rb388e61ca7d42473-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>;
};

// --- Sub-components for specialized UI blocks ---

const MetricCard = ({
  title,
  value,
  isLoading,
  icon,
  isProminent,
  type
}: {
  title: string;
  value?: number;
  isLoading: boolean;
  icon: React.ReactNode;
  isProminent?: boolean;
  type: 'success' | 'danger' | 'warning' | 'primary';
}) => {
  const colorMap = {
    success: "text-[#10b981] bg-[#10b981]/10",
    danger: "text-destructive bg-destructive/10",
    warning: "text-[#f59e0b] bg-[#f59e0b]/10",
    primary: "text-primary bg-primary/10"
  };
  const textMap = {
    success: "text-[#10b981]",
    danger: "text-destructive",
    warning: "text-[#f59e0b]",
    primary: "text-primary"
  };
  return <Card className={`relative overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-xl group ${isProminent ? 'ring-2 ring-primary/15' : ''}`} data-api-unique-id='profitlossreportview-r5cc1ebc63ca051fa-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
      <CardContent className="p-6" data-api-unique-id='profitlossreportview-r12022d124c0ac407-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
        <div className="flex items-start justify-between mb-4" data-api-unique-id='profitlossreportview-rc80add60c02ef310-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          <div className="space-y-1" data-api-unique-id='profitlossreportview-raff691dec3525b5c-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground line-clamp-2 h-8 leading-tight" data-api-unique-id='profitlossreportview-rc3fbfcdb0b730d3b-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
              {title}
            </p>
            {isLoading ? <Skeleton className="h-10 w-32 mt-2" data-api-unique-id='profitlossreportview-rb4058734d34de5aa-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' /> : <div className={`text-2xl font-display font-black tabular-nums tracking-tight ${textMap[type]}`} data-api-unique-id='profitlossreportview-rc3d54e2a70592ed3-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
                {value?.toLocaleString(undefined, {
              minimumFractionDigits: 2
            }) ?? '0.00'}
              </div>}
          </div>
          <div className={`p-3 rounded-xl transition-transform group-hover:scale-110 duration-500 ${colorMap[type]}`} data-api-unique-id='profitlossreportview-r3ae7e1b663e7b41e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            {icon}
          </div>
        </div>
        <div className="flex items-center gap-1.5" data-api-unique-id='profitlossreportview-rdebb815eac21edad-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
          {value !== undefined && value >= 0 ? <ArrowUpRight className="w-3.5 h-3.5 text-[#10b981]" data-api-unique-id='profitlossreportview-rfbf2f9b397534a7e-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' /> : <ArrowDownRight className="w-3.5 h-3.5 text-destructive" data-api-unique-id='profitlossreportview-re90758400283b846-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />}
          <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter" data-api-unique-id='profitlossreportview-ra07ea895ac7f0637-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
            Vs Selected Range
          </span>
        </div>
      </CardContent>
      {isProminent && <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary" data-api-unique-id='profitlossreportview-r505420128a2a8d6f-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView' />}
    </Card>;
};
const SummaryStat = ({
  label,
  value,
  color,
  isLarge
}: {
  label: string;
  value: number;
  color: string;
  isLarge?: boolean;
}) => <div className="px-8 py-6 flex flex-col items-center md:items-start transition-colors hover:bg-muted/30" data-api-unique-id='profitlossreportview-r0ce97e28b9219833-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-2" data-api-unique-id='profitlossreportview-r60af13d583b919b3-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>{label}</span>
    <span className={`font-display font-black tabular-nums tracking-tight ${color} ${isLarge ? 'text-2xl' : 'text-xl'}`} data-api-unique-id='profitlossreportview-r10e92996715680f0-s1901331307' data-api-unique-page-name='src/backend/components/ProfitLossReportView'>
      {value >= 0 ? '' : ''}
      {value.toLocaleString(undefined, {
      minimumFractionDigits: 2
    })}
    </span>
  </div>;