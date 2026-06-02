'use client'

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  List, 
  BarChart3, 
  ExternalLink,
  Calendar,
  Filter
} from 'lucide-react';
import type { 
  ExpenseCategory, 
  ExpenseSourceType, 
  Granularity 
} from '@/backend/actions/ExpenseAnalytics';
import type { ExpenseAnalyticsState, ExpenseAnalyticsHandlers } from '@/backend/hooks/useExpenseAnalytics';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

// ===== Enum Mappings =====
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

interface Props {
  state: ExpenseAnalyticsState;
  handlers: ExpenseAnalyticsHandlers;
}

export const ExpenseAnalyticsView = ({ state, handlers }: Props) => {
  const { loading, data, startDateInput, endDateInput, granularity, hasData } = state;
  const { 
    handleStartDateChange, 
    handleEndDateChange, 
    handleGranularityChange, 
    applyCustomDateFilter, 
    applyPreset, 
    handleExport, 
    goToExpenseList, 
    goToProfitLoss, 
    drillDownToCategory 
  } = handlers;

  // --- Helper for Trend Icons ---
  const TrendIndicator = ({ value }: { value: number }) => {
    if (value === 0) return null;
    return value > 0 ? (
      <span className="flex items-center text-destructive font-medium ml-1">
        <TrendingUp className="w-3 h-3 mr-1" />
        {value}%
      </span>
    ) : (
      <span className="flex items-center text-success font-medium ml-1">
        <TrendingDown className="w-3 h-3 mr-1" />
        {Math.abs(value)}%
      </span>
    );
  };

  if (loading && !data) {
    return (
      <div className="w-full min-h-[600px] flex items-center justify-center bg-background text-muted-foreground animate-pulse">
        <div className="flex flex-col items-center gap-4">
          <BarChart3 className="w-12 h-12 text-primary/40" />
          <p className="font-display font-semibold text-lg">Synchronizing Financial Matrices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      
      {/* 1. Page Header & Global Controls */}
      <section data-controller-name="Analytics Controls" className="w-full border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-bold tracking-tight">Expense Analytics</h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Operational cost visualization for the selected period
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground" onClick={goToExpenseList}>
                <List className="w-4 h-4 mr-2" />
                Expense List
              </Button>
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={goToProfitLoss}>
                Profit & Loss
              </Button>
            </div>
          </div>

          <Separator className="my-6 opacity-50" />

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center bg-muted rounded-md p-1 border border-border">
              <Button variant="ghost" size="sm" className="h-8 px-3 text-xs" onClick={() => applyPreset('THIS_MONTH')}>This Month</Button>
              <Button variant="ghost" size="sm" className="h-8 px-3 text-xs" onClick={() => applyPreset('LAST_QUARTER')}>Last Quarter</Button>
              <Button variant="ghost" size="sm" className="h-8 px-3 text-xs" onClick={() => applyPreset('YTD')}>YTD</Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 flex-grow sm:flex-grow-0">
              <Input 
                type="date" 
                value={startDateInput} 
                onChange={handleStartDateChange} 
                className="h-9 w-auto min-w-[150px] bg-muted border-input px-3"
              />
              <span className="text-muted-foreground">to</span>
              <Input 
                type="date" 
                value={endDateInput} 
                onChange={handleEndDateChange} 
                className="h-9 w-auto min-w-[150px] bg-muted border-input px-3"
              />
              <Button size="sm" variant="default" className="h-9 bg-accent text-accent-foreground hover:bg-accent/80 px-4" onClick={applyCustomDateFilter}>
                Apply Range
              </Button>
            </div>
          </div>
        </div>
      </section>

      {!hasData && !loading ? (
        <section data-controller-name="Empty State" className="w-full py-20">
          <div className="container mx-auto px-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Filter className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-display font-semibold">No Data Found</h3>
            <p className="text-muted-foreground max-w-md mt-2">No expense records were identified for the specified parameters. Please adjust your filters or date range.</p>
          </div>
        </section>
      ) : data && (
        <>
          {/* 2. KPI Grid */}
          <section data-controller-name="Financial KPIs" className="w-full">
            <div className="container mx-auto px-8 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Total Expenses */}
              <Card className="bg-card border-border border-l-4 border-l-primary">
                <CardHeader className="pb-2 px-6 pt-6">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Expenses</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <div className="text-3xl font-display font-bold tabular-nums">
                    ${data.kpis.total.totalAmount.toLocaleString()}
                  </div>
                  <div className="mt-2 flex items-center text-sm">
                    <TrendIndicator value={data.kpis.total.popChangePercentage} />
                    <span className="text-muted-foreground ml-1">vs prev. period</span>
                  </div>
                </CardContent>
              </Card>

              {/* Raw Material */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-2 px-6 pt-6">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Raw Material</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <div className="text-3xl font-display font-bold tabular-nums">
                    ${data.kpis.rawMaterial.totalAmount.toLocaleString()}
                  </div>
                  <div className="mt-2 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-primary font-medium">{data.kpis.rawMaterial.percentageOfTotal}% of Total</span>
                      <TrendIndicator value={data.kpis.rawMaterial.popChangePercentage} />
                    </div>
                    <Progress value={data.kpis.rawMaterial.percentageOfTotal} className="h-1.5 bg-muted" />
                  </div>
                </CardContent>
              </Card>

              {/* Payroll */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-2 px-6 pt-6">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Payroll</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <div className="text-3xl font-display font-bold tabular-nums">
                    ${data.kpis.payroll.totalAmount.toLocaleString()}
                  </div>
                  <div className="mt-2 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-warning font-medium">{data.kpis.payroll.percentageOfTotal}% of Total</span>
                      <TrendIndicator value={data.kpis.payroll.popChangePercentage} />
                    </div>
                    <Progress value={data.kpis.payroll.percentageOfTotal} className="h-1.5 bg-muted" />
                  </div>
                </CardContent>
              </Card>

              {/* External */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-2 px-6 pt-6">
                  <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">External / Manual</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <div className="text-3xl font-display font-bold tabular-nums">
                    ${data.kpis.external.totalAmount.toLocaleString()}
                  </div>
                  <div className="mt-2 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-info font-medium">{data.kpis.external.percentageOfTotal}% of Total</span>
                      <TrendIndicator value={data.kpis.external.popChangePercentage} />
                    </div>
                    <Progress value={data.kpis.external.percentageOfTotal} className="h-1.5 bg-muted" />
                  </div>
                </CardContent>
              </Card>

            </div>
          </section>

          {/* 3. Data Visualization Grid */}
          <section data-controller-name="Expense Visualization" className="w-full">
            <div className="container mx-auto px-8 pb-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Trend Chart Area */}
              <Card className="lg:col-span-2 bg-card border-border flex flex-col h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 py-5 border-b border-border">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-display">Expense Trend</CardTitle>
                    <p className="text-xs text-muted-foreground">Temporal cost distribution across categories</p>
                  </div>
                  <Select value={granularity} onValueChange={handleGranularityChange}>
                    <SelectTrigger className="w-[120px] h-9 bg-muted border-input px-3">
                      <SelectValue placeholder="Granularity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DAILY">{GRANULARITY_LABELS.DAILY}</SelectItem>
                      <SelectItem value="WEEKLY">{GRANULARITY_LABELS.WEEKLY}</SelectItem>
                      <SelectItem value="MONTHLY">{GRANULARITY_LABELS.MONTHLY}</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent className="p-0 overflow-auto">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[150px] font-semibold text-foreground px-6">Period</TableHead>
                        <TableHead className="text-right text-foreground">Raw Material</TableHead>
                        <TableHead className="text-right text-foreground">Payroll</TableHead>
                        <TableHead className="text-right text-foreground">External</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.trendData.map((point) => (
                        <TableRow key={point.period} className="border-border hover:bg-muted/30">
                          <TableCell className="font-medium tabular-nums px-6">{point.period}</TableCell>
                          <TableCell className="text-right tabular-nums text-primary/90">${point.rawMaterial.toLocaleString()}</TableCell>
                          <TableCell className="text-right tabular-nums text-warning/90">${point.payroll.toLocaleString()}</TableCell>
                          <TableCell className="text-right tabular-nums text-info/90">${point.external.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Category Distribution Area */}
              <Card className="bg-card border-border flex flex-col h-full">
                <CardHeader className="px-6 py-5 border-b border-border">
                  <CardTitle className="text-lg font-display">Category Distribution</CardTitle>
                  <p className="text-xs text-muted-foreground">Portfolio share by expense type</p>
                </CardHeader>
                <CardContent className="px-6 py-6 space-y-8">
                  {[
                    { label: CATEGORY_LABELS.RAW_MATERIAL, kpi: data.kpis.rawMaterial, color: "bg-primary" },
                    { label: CATEGORY_LABELS.PAYROLL, kpi: data.kpis.payroll, color: "bg-warning" },
                    { label: CATEGORY_LABELS.EXTERNAL, kpi: data.kpis.external, color: "bg-info" }
                  ].map((cat, idx) => (
                    <div key={idx} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <div className="space-y-1">
                          <p className="text-sm font-semibold">{cat.label}</p>
                          <p className="text-xs text-muted-foreground">${cat.kpi.totalAmount.toLocaleString()}</p>
                        </div>
                        <span className="text-lg font-display font-bold">{cat.kpi.percentageOfTotal}%</span>
                      </div>
                      <Progress 
                        value={cat.kpi.percentageOfTotal} 
                        className="h-2 bg-muted" 
                      />
                    </div>
                  ))}
                  
                  <div className="pt-4 mt-auto">
                    <div className="p-4 rounded-lg bg-muted/40 border border-border/50">
                      <p className="text-xs text-muted-foreground leading-relaxed italic">
                        Percentages are calculated relative to the total operational expenditure of ${data.kpis.total.totalAmount.toLocaleString()}.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </section>

          {/* 4. Detailed Breakdown Section */}
          <section data-controller-name="Category Breakdown" className="w-full">
            <div className="container mx-auto px-8 pb-12">
              <Card className="bg-card border-border overflow-hidden">
                <CardHeader className="px-6 py-5 bg-muted/20 border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-display">Detailed Breakdown</CardTitle>
                      <p className="text-xs text-muted-foreground">Granular source-type transaction analysis</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 px-3 py-1">
                      {data.categoryDistribution.length} Segments Identified
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="px-6">Category</TableHead>
                        <TableHead>Source Type</TableHead>
                        <TableHead className="text-center">Transactions</TableHead>
                        <TableHead className="text-right">Total Amount</TableHead>
                        <TableHead className="text-center">% of Total</TableHead>
                        <TableHead className="text-center">Trend</TableHead>
                        <TableHead className="text-right pr-6">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.categoryDistribution.map((item, idx) => (
                        <TableRow key={idx} className="border-border hover:bg-muted/20">
                          <TableCell className="px-6">
                            <Badge variant="secondary" className="font-semibold bg-secondary/50 text-secondary-foreground px-2 py-0.5 border border-border/50">
                              {CATEGORY_LABELS[item.category]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground font-medium italic">
                            {SOURCE_TYPE_LABELS[item.sourceType]}
                          </TableCell>
                          <TableCell className="text-center tabular-nums">
                            {item.transactionCount}
                          </TableCell>
                          <TableCell className="text-right font-semibold tabular-nums">
                            ${item.totalAmount.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted border border-border">
                              {item.percentageOfTotal}%
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            {item.popTrendDirection === 'UP' ? (
                              <TrendingUp className="w-4 h-4 mx-auto text-destructive" />
                            ) : item.popTrendDirection === 'DOWN' ? (
                              <TrendingDown className="w-4 h-4 mx-auto text-success" />
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground"
                              onClick={() => drillDownToCategory(item.category)}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {/* Summary Footer Row */}
                      <TableRow className="bg-muted/50 font-bold hover:bg-muted/50 border-t-2 border-border">
                        <TableCell colSpan={2} className="px-6 text-foreground uppercase tracking-wider text-xs">Aggregate Summary</TableCell>
                        <TableCell className="text-center tabular-nums">
                          {data.categoryDistribution.reduce((acc, curr) => acc + curr.transactionCount, 0)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-lg">
                          ${data.kpis.total.totalAmount.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-center tabular-nums">100%</TableCell>
                        <TableCell colSpan={2}></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
