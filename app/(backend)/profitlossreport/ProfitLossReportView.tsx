'use client'

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Receipt, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  Search,
  Filter,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText
} from 'lucide-react';
import type { 
  ClassificationType, 
  GroupByPeriod, 
  ExpenseCategory, 
  RevenueSourceType, 
  ExpenseSourceType, 
} from '@/backend/actions/ProfitLossReport';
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
  PAYROLL: 'Payroll',
};

const GROUP_BY_LABELS: Record<GroupByPeriod, string> = {
  DAY: 'Daily',
  WEEK: 'Weekly',
  MONTH: 'Monthly',
};

const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External',
};

const REVENUE_SOURCE_LABELS: Record<RevenueSourceType, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue',
};

const EXPENSE_SOURCE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment',
};

interface Props {
  state: ProfitLossReportState;
  handlers: ProfitLossReportHandlers;
}

export const ProfitLossReportView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Global Header Area */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Reporting Controls">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">Profit & Loss Statement</h1>
              <p className="text-sm text-muted-foreground">Comprehensive financial performance monitoring and auditing center.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md border border-border">
                <div className="flex items-center px-2 py-1 gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="date" 
                    className="h-9 w-40 border-none bg-transparent focus-visible:ring-0 px-1"
                    value={state.dateInputStart} 
                    onChange={(e) => handlers.setDateInputStart(e.target.value)} 
                  />
                </div>
                <div className="text-muted-foreground px-1">至</div>
                <div className="flex items-center px-2 py-1 gap-2">
                  <Input 
                    type="date" 
                    className="h-9 w-40 border-none bg-transparent focus-visible:ring-0 px-1"
                    value={state.dateInputEnd} 
                    onChange={(e) => handlers.setDateInputEnd(e.target.value)} 
                  />
                </div>
              </div>
              <Button 
                className="h-11 px-6 font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
                onClick={handlers.handleApplyDateRange}
              >
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Executive Summary Metrics */}
      <section className="w-full" data-controller-name="Executive Summary">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard 
              title="Total Revenue" 
              value={state.summary?.totalRevenue} 
              isLoading={state.isSummaryLoading} 
              icon={<TrendingUp className="w-5 h-5 text-success" />}
              color="text-success"
            />
            <MetricCard 
              title="Total Expenses" 
              value={state.summary?.totalExpense} 
              isLoading={state.isSummaryLoading} 
              icon={<TrendingDown className="w-5 h-5 text-destructive" />}
              color="text-destructive"
            />
            <MetricCard 
              title="Total Payroll" 
              value={state.summary?.totalPayroll} 
              isLoading={state.isSummaryLoading} 
              icon={<Users className="w-5 h-5 text-warning" />}
              color="text-warning"
            />
            <MetricCard 
              title="Net Profit" 
              value={state.summary?.netProfit} 
              isLoading={state.isSummaryLoading} 
              icon={<DollarSign className="w-5 h-5 text-primary" />}
              isProminent
              color={state.summary?.netProfit && state.summary.netProfit >= 0 ? "text-primary" : "text-destructive"}
            />
          </div>
        </div>
      </section>

      {/* 3. Visual Analytics Area (Data Table Structure) */}
      <section className="w-full" data-controller-name="Trend Analysis">
        <div className="container mx-auto px-8 pb-8">
          <Card className="border-border shadow-md">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4">
              <CardTitle className="text-lg font-header font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Performance Trend Analytics
              </CardTitle>
              <div className="w-48">
                <Select 
                  value={state.groupBy} 
                  onValueChange={(val) => handlers.setGroupBy(val as GroupByPeriod)}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="Period Grouping" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="DAY" className="rounded-md">{GROUP_BY_LABELS.DAY}</SelectItem>
                    <SelectItem value="WEEK" className="rounded-md">{GROUP_BY_LABELS.WEEK}</SelectItem>
                    <SelectItem value="MONTH" className="rounded-md">{GROUP_BY_LABELS.MONTH}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="p-0 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b border-border/60">
                    <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Time Period</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Revenue</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Expenses</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Payroll</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Net Margin</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isChartLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={5} className="py-4 px-6"><Skeleton className="h-4 w-full" /></TableCell>
                      </TableRow>
                    ))
                  ) : state.chartData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="py-12 text-center text-muted-foreground italic">No historical data available for selected criteria</TableCell>
                    </TableRow>
                  ) : (
                    state.chartData.map((point) => (
                      <TableRow key={point.period} className="hover:bg-accent/50 transition-colors border-b border-border/40">
                        <TableCell className="font-medium py-4 px-6">{point.period}</TableCell>
                        <TableCell className="text-right py-4 px-6 font-mono text-success">+{point.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                        <TableCell className="text-right py-4 px-6 font-mono text-destructive">-{point.expense.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                        <TableCell className="text-right py-4 px-6 font-mono text-warning">-{point.payroll.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                        <TableCell className={`text-right py-4 px-6 font-mono font-bold ${point.netProfit >= 0 ? 'text-primary' : 'text-destructive'}`}>
                          {point.netProfit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. Financial Breakdown Matrix */}
      <section className="w-full" data-controller-name="Transaction Matrix">
        <div className="container mx-auto px-8 pb-12">
          <Card className="border-border shadow-md">
            <CardHeader className="border-b border-border/50 py-6">
              <div className="flex flex-col space-y-4">
                <CardTitle className="text-lg font-header font-semibold">Detailed Transaction Breakdown</CardTitle>
                
                {/* Matrix Toolbar */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex-1 min-w-[280px]">
                    <Input 
                      placeholder="Search by reference, code or description..." 
                      className="h-10 px-4"
                      value={state.tempKeyword}
                      onChange={(e) => handlers.handleKeywordChange(e.target.value)}
                      onCompositionStart={handlers.handleCompositionStart}
                      onCompositionEnd={handlers.handleCompositionEnd}
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <Select 
                      value={state.filterClassification} 
                      onValueChange={(val) => handlers.setFilterClassification(val as ClassificationType | 'ALL')}
                    >
                      <SelectTrigger className="h-10 w-[180px]">
                        <SelectValue placeholder="All Classifications" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem value="ALL" className="rounded-md">All Classifications</SelectItem>
                        <SelectItem value="REVENUE" className="rounded-md">{CLASSIFICATION_LABELS.REVENUE}</SelectItem>
                        <SelectItem value="EXPENSE" className="rounded-md">{CLASSIFICATION_LABELS.EXPENSE}</SelectItem>
                        <SelectItem value="PAYROLL" className="rounded-md">{CLASSIFICATION_LABELS.PAYROLL}</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select 
                      value={state.filterCategory} 
                      onValueChange={(val) => handlers.setFilterCategory(val as ExpenseCategory | 'ALL')}
                    >
                      <SelectTrigger className="h-10 w-[180px]">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem value="ALL" className="rounded-md">All Categories</SelectItem>
                        <SelectItem value="RAW_MATERIAL" className="rounded-md">{EXPENSE_CATEGORY_LABELS.RAW_MATERIAL}</SelectItem>
                        <SelectItem value="PAYROLL" className="rounded-md">{EXPENSE_CATEGORY_LABELS.PAYROLL}</SelectItem>
                        <SelectItem value="EXTERNAL" className="rounded-md">{EXPENSE_CATEGORY_LABELS.EXTERNAL}</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select 
                      value={state.filterSourceType} 
                      onValueChange={(val) => handlers.setFilterSourceType(val)}
                    >
                      <SelectTrigger className="h-10 w-[180px]">
                        <SelectValue placeholder="All Sources" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem value="ALL" className="rounded-md">All Sources</SelectItem>
                        {Object.entries(REVENUE_SOURCE_LABELS).map(([k, v]) => <SelectItem key={k} value={k} className="rounded-md">{v}</SelectItem>)}
                        {Object.entries(EXPENSE_SOURCE_LABELS).map(([k, v]) => <SelectItem key={k} value={k} className="rounded-md">{v}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow className="hover:bg-transparent border-b border-border/60">
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Date</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Type</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Category</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Source</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest">Reference</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest w-[20%]">Description</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Inflow</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-right">Outflow</TableHead>
                      <TableHead className="font-semibold text-foreground py-4 px-6 uppercase text-[10px] tracking-widest text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isTransactionsLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell colSpan={9} className="py-4 px-6"><Skeleton className="h-4 w-full" /></TableCell>
                        </TableRow>
                      ))
                    ) : state.transactionsData?.list.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="py-12 text-center text-muted-foreground">No matching transaction records found</TableCell>
                      </TableRow>
                    ) : (
                      state.transactionsData?.list.map((item) => (
                        <TableRow key={item.id} className="hover:bg-accent/50 transition-colors border-b border-border/40">
                          <TableCell className="py-4 px-6 text-sm">{new Date(item.date).toLocaleDateString()}</TableCell>
                          <TableCell className="py-4 px-6">
                            <Badge variant="outline" className={`px-2 py-0.5 rounded-sm text-[10px] uppercase font-bold border-none
                              ${item.classification === 'REVENUE' ? 'bg-success/10 text-success' : 
                                item.classification === 'EXPENSE' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}`}>
                              {CLASSIFICATION_LABELS[item.classification]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm text-muted-foreground">
                            {item.category ? EXPENSE_CATEGORY_LABELS[item.category] : '-'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm">
                            {item.classification === 'REVENUE' 
                              ? REVENUE_SOURCE_LABELS[item.sourceType as RevenueSourceType] 
                              : EXPENSE_SOURCE_LABELS[item.sourceType as ExpenseSourceType]}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-sm font-mono text-primary truncate max-w-[120px]">{item.referenceCode}</TableCell>
                          <TableCell className="py-4 px-6 text-sm line-clamp-2 min-h-[4rem] flex items-center">{item.description}</TableCell>
                          <TableCell className="py-4 px-6 text-right font-mono text-success">
                            {item.inflow > 0 ? `+${item.inflow.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '—'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-right font-mono text-destructive">
                            {item.outflow > 0 ? `-${item.outflow.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '—'}
                          </TableCell>
                          <TableCell className="py-4 px-6 text-center">
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="h-8 px-3 text-xs bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                              onClick={() => handlers.navigateToRelatedPage(item)}
                            >
                              <FileText className="w-3 h-3 mr-1" />
                              Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Matrix Footer / Summary */}
              {!state.isTransactionsLoading && state.transactionsData && (
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-t border-border bg-muted/20">
                  <SummaryItem label="Total Inflow" value={state.transactionsData.summary.totalInflow} color="text-success" />
                  <SummaryItem label="Total Outflow" value={state.transactionsData.summary.totalOutflow} color="text-destructive" />
                  <SummaryItem label="Calculated Net" value={state.transactionsData.summary.netProfit} color={state.transactionsData.summary.netProfit >= 0 ? "text-primary" : "text-destructive"} isBold />
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-between px-8 py-4 bg-card border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Showing <span className="text-foreground font-medium">{(state.page - 1) * state.pageSize + 1}</span> to <span className="text-foreground font-medium">{Math.min(state.page * state.pageSize, state.transactionsData?.total || 0)}</span> of <span className="text-foreground font-medium">{state.transactionsData?.total || 0}</span> entries
                </p>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-9 px-3"
                    disabled={state.page <= 1 || state.isTransactionsLoading} 
                    onClick={handlers.handlePrevPage}
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                  </Button>
                  <div className="flex items-center justify-center h-9 px-4 rounded-md border border-border bg-muted/50 text-sm font-medium">
                    {state.page}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-9 px-3"
                    disabled={!state.transactionsData || (state.page * state.pageSize) >= state.transactionsData.total || state.isTransactionsLoading} 
                    onClick={handlers.handleNextPage}
                  >
                    Next <ChevronRight className="w-4 h-4 ml-1" />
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

// --- Sub-components for cleaner structure ---

const MetricCard = ({ title, value, isLoading, icon, isProminent, color }: { 
  title: string, value?: number, isLoading: boolean, icon: React.ReactNode, isProminent?: boolean, color: string 
}) => (
  <Card className={`overflow-hidden border-border transition-all hover:shadow-lg ${isProminent ? 'ring-1 ring-primary/20' : ''}`}>
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground line-clamp-2 h-8">{title}</p>
          {isLoading ? (
            <Skeleton className="h-9 w-24" />
          ) : (
            <div className={`text-3xl font-display font-bold tabular-nums ${color}`}>
              {value?.toLocaleString(undefined, { minimumFractionDigits: 2 }) ?? '0.00'}
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${isProminent ? 'bg-primary/10' : 'bg-muted'}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1">
        {value !== undefined && value > 0 ? (
          <ArrowUpRight className="w-3 h-3 text-success" />
        ) : (
          <ArrowDownRight className="w-3 h-3 text-destructive" />
        )}
        <span className="text-[10px] text-muted-foreground font-medium">Relative to current selection</span>
      </div>
    </CardContent>
  </Card>
);

const SummaryItem = ({ label, value, color, isBold }: { label: string, value: number, color: string, isBold?: boolean }) => (
  <div className="px-8 py-4 flex flex-col items-center md:items-start">
    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">{label}</span>
    <span className={`text-lg font-display font-bold tabular-nums ${color} ${isBold ? 'text-xl' : ''}`}>
      {value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
    </span>
  </div>
);
