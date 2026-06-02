'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Download, List, BarChart3, ExternalLink, Calendar, Filter, FileText, ArrowRight } from 'lucide-react';
import type { ExpenseCategory, ExpenseSourceType, Granularity } from '@/backend/actions/ExpenseAnalytics';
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

/**
 * TrendIndicator: Visualizes percentage changes with semantic coloring.
 * In expenses, positive change (increase) is usually flagged as destructive (red).
 */
const TrendIndicator = ({
  value
}: {
  value: number;
}) => {
  if (value === 0) return <span className="text-muted-foreground text-xs" data-api-unique-id='expenseanalyticsview-r635e123fa05bba53-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>—</span>;
  const isPositive = value > 0;
  return <div className={`flex items-center gap-1 font-medium ${isPositive ? 'text-destructive' : 'text-emerald-600'}`} data-api-unique-id='expenseanalyticsview-r5bf1d9909b2175e6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
      {isPositive ? <TrendingUp className="w-3.5 h-3.5" data-api-unique-id='expenseanalyticsview-rc128755ff7d8b24f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' /> : <TrendingDown className="w-3.5 h-3.5" data-api-unique-id='expenseanalyticsview-r41899732b4263bab-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />}
      <span className="text-xs tabular-nums" data-api-unique-id='expenseanalyticsview-r72f9821a44249dba-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{Math.abs(value)}%</span>
    </div>;
};
export const ExpenseAnalyticsView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    data,
    startDateInput,
    endDateInput,
    granularity,
    hasData
  } = state;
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

  // --- Loading State ---
  if (loading && !data) {
    return <div className="flex flex-col items-center justify-center min-h-[80vh] bg-background" data-api-unique-id='expenseanalyticsview-r9df185e6578b7fd9-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
        <div className="flex flex-col items-center gap-6" data-api-unique-id='expenseanalyticsview-rf60c1bcba50edcf4-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
          <div className="relative" data-api-unique-id='expenseanalyticsview-r80c0ee87b11684b6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <BarChart3 className="w-16 h-16 text-primary/20 animate-pulse" data-api-unique-id='expenseanalyticsview-r14f8d1bcf74eb7b1-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
            <div className="absolute inset-0 flex items-center justify-center" data-api-unique-id='expenseanalyticsview-r0f26880714341feb-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id='expenseanalyticsview-rcfbfcdf7a5461b62-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
            </div>
          </div>
          <div className="text-center space-y-2" data-api-unique-id='expenseanalyticsview-r04310b2af1769f1a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <h2 className="text-xl font-display font-bold text-foreground" data-api-unique-id='expenseanalyticsview-rb72e5e9a5992796a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Analyzing Financial Matrices</h2>
            <p className="text-sm text-muted-foreground font-body" data-api-unique-id='expenseanalyticsview-r6cb71e34ebda15f1-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Aggregating expenditure data across all operational sectors...</p>
          </div>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='expenseanalyticsview-r132a48a1209fd1c2-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
      
      {/* 1. Analytics Controls & Navigation */}
      <section data-controller-name="Analytics Dashboard Header" className="w-full bg-white border-b border-border shadow-xs" data-api-unique-id='expenseanalyticsview-rb951c2eb9a7e5307-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='expenseanalyticsview-r8dc8e38f46cfc695-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8" data-api-unique-id='expenseanalyticsview-ra201c7dccf3e4b6a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="space-y-2" data-api-unique-id='expenseanalyticsview-rfa51a753103d7c9f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <div className="flex items-center gap-3" data-api-unique-id='expenseanalyticsview-r76a1975fa82f56ae-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <div className="p-2.5 bg-primary rounded-lg" data-api-unique-id='expenseanalyticsview-re4935927fb7e0dee-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <BarChart3 className="w-6 h-6 text-primary-foreground" data-api-unique-id='expenseanalyticsview-r25be8e8b6f6683b9-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                </div>
                <h1 className="text-3xl font-display font-bold tracking-tight text-slate-900" data-api-unique-id='expenseanalyticsview-rc9b8ba30ea9e25ee-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Expense Analytics</h1>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-2 max-w-xl" data-api-unique-id='expenseanalyticsview-rad3d5d365eea3354-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                Comprehensive visualization of manufacturing and operational costs. Review trends, category distributions, and granular transaction data.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='expenseanalyticsview-r95e92bae3fb29e00-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <Button variant="secondary" className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border" onClick={handleExport} data-api-unique-id='expenseanalyticsview-rb279fd0d274e8398-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <Download className="w-4 h-4 mr-2" data-api-unique-id='expenseanalyticsview-r86854f2ddef0e839-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                Export CSV
              </Button>
              <Button variant="secondary" className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border" onClick={goToExpenseList} data-api-unique-id='expenseanalyticsview-rc19e6a951e0838d0-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <List className="w-4 h-4 mr-2" data-api-unique-id='expenseanalyticsview-rac5e3ab0eb1081b4-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                Transaction List
              </Button>
              <Button variant="default" className="h-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" onClick={goToProfitLoss} data-api-unique-id='expenseanalyticsview-rbf939ef1090e00b7-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <FileText className="w-4 h-4 mr-2" data-api-unique-id='expenseanalyticsview-r17d7974c6e7f40f0-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                Profit & Loss
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 p-4 bg-slate-50 rounded-xl border border-slate-200/60" data-api-unique-id='expenseanalyticsview-r78acfd2efa91e67b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="flex items-center bg-white rounded-md p-1 shadow-sm border border-border" data-api-unique-id='expenseanalyticsview-r7baf28860d0b8e91-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <Button variant="ghost" size="sm" className="h-8 px-4 text-xs font-semibold hover:bg-slate-100" onClick={() => applyPreset('THIS_MONTH')} data-api-unique-id='expenseanalyticsview-rd71c0d0e2ad8fcdd-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>This Month</Button>
              <Separator orientation="vertical" className="h-4 mx-1" data-api-unique-id='expenseanalyticsview-r54470c947cfdaa53-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
              <Button variant="ghost" size="sm" className="h-8 px-4 text-xs font-semibold hover:bg-slate-100" onClick={() => applyPreset('LAST_QUARTER')} data-api-unique-id='expenseanalyticsview-r8053eeff16bcfa35-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Last Quarter</Button>
              <Separator orientation="vertical" className="h-4 mx-1" data-api-unique-id='expenseanalyticsview-ra2366f4c5049ff40-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
              <Button variant="ghost" size="sm" className="h-8 px-4 text-xs font-semibold hover:bg-slate-100" onClick={() => applyPreset('YTD')} data-api-unique-id='expenseanalyticsview-r75e93ed304f4bc93-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Year to Date</Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-grow" data-api-unique-id='expenseanalyticsview-r00e0a6a964561894-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <div className="flex items-center gap-2" data-api-unique-id='expenseanalyticsview-r4d48bd1f87db2414-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <Input type="date" value={startDateInput} onChange={handleStartDateChange} className="h-10 w-[160px] bg-white border-input px-4 text-sm focus:ring-2 focus:ring-primary/20" data-api-unique-id='expenseanalyticsview-r97916bb6f6f62fbc-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider" data-api-unique-id='expenseanalyticsview-ra973225246491075-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>to</span>
                <Input type="date" value={endDateInput} onChange={handleEndDateChange} className="h-10 w-[160px] bg-white border-input px-4 text-sm focus:ring-2 focus:ring-primary/20" data-api-unique-id='expenseanalyticsview-r96635930c880d805-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
              </div>
              <Button variant="default" className="h-10 bg-primary text-primary-foreground px-6 hover:bg-primary/95 transition-all" onClick={applyCustomDateFilter} data-api-unique-id='expenseanalyticsview-r6ffc679e252da3ab-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                Apply Range
              </Button>
            </div>
          </div>
        </div>
      </section>

      {!hasData && !loading ? <section data-controller-name="Empty State" className="w-full py-24" data-api-unique-id='expenseanalyticsview-r926911bf5c86d57a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
          <div className="container mx-auto px-8 flex flex-col items-center text-center" data-api-unique-id='expenseanalyticsview-rd745219ee7d5cf50-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6 border border-slate-200" data-api-unique-id='expenseanalyticsview-r114f09aa0ce1bc70-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <Filter className="w-10 h-10 text-slate-400" data-api-unique-id='expenseanalyticsview-rbf56f2b4ed9010fa-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-800" data-api-unique-id='expenseanalyticsview-rf63651a006b810b6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>No Analytics Found</h3>
            <p className="text-muted-foreground max-w-md mt-3 font-body" data-api-unique-id='expenseanalyticsview-r4adef5e69ffd31ca-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              There are no recorded expenses for the selected date range. Please try adjusting your filters or expanding the time window.
            </p>
          </div>
        </section> : data && <>
          {/* 2. KPI Summary Grid */}
          <section data-controller-name="Core Financial KPIs" className="w-full" data-api-unique-id='expenseanalyticsview-reccc03ac4b27351a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="container mx-auto px-8 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='expenseanalyticsview-rc16732165a4b0e5a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              
              {/* Total Expenses */}
              <Card className="relative overflow-hidden border-none shadow-sm ring-1 ring-slate-200" data-api-unique-id='expenseanalyticsview-rca15b00a92ce14b6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" data-api-unique-id='expenseanalyticsview-rbc226d8ee6cb06b3-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                <CardHeader className="pb-3 px-6 pt-6" data-api-unique-id='expenseanalyticsview-r83df98a70309d478-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <CardTitle className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500" data-api-unique-id='expenseanalyticsview-rc7e9406754a5d286-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Total Expenditure</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6" data-api-unique-id='expenseanalyticsview-ra1bffb77a79db104-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="text-3xl font-display font-bold tabular-nums text-slate-900 tracking-tight" data-api-unique-id='expenseanalyticsview-rdb054dd3abf0cc49-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    ${data.kpis.total.totalAmount.toLocaleString(undefined, {
                  minimumFractionDigits: 2
                })}
                  </div>
                  <div className="mt-3 flex items-center gap-2" data-api-unique-id='expenseanalyticsview-re162b27a00019525-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <TrendIndicator value={data.kpis.total.popChangePercentage} data-api-unique-id='expenseanalyticsview-rc0819315129e185e-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                    <span className="text-[11px] text-muted-foreground font-medium uppercase" data-api-unique-id='expenseanalyticsview-rd63549cb617db76b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>vs Previous Period</span>
                  </div>
                </CardContent>
              </Card>

              {/* Raw Material Card */}
              <Card className="border-none shadow-sm ring-1 ring-slate-200" data-api-unique-id='expenseanalyticsview-rfb047895869a6b44-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="pb-3 px-6 pt-6 flex flex-row items-center justify-between space-y-0" data-api-unique-id='expenseanalyticsview-rce37e87c4252721b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <CardTitle className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500" data-api-unique-id='expenseanalyticsview-r526e0a99e76a462d-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{CATEGORY_LABELS.RAW_MATERIAL}</CardTitle>
                  <div className="w-2 h-2 rounded-full bg-primary" data-api-unique-id='expenseanalyticsview-r7c0c95de183a8453-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-4" data-api-unique-id='expenseanalyticsview-rea39e09da43f2b74-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="text-2xl font-display font-bold tabular-nums text-slate-900" data-api-unique-id='expenseanalyticsview-r32e721d5645dc178-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    ${data.kpis.rawMaterial.totalAmount.toLocaleString()}
                  </div>
                  <div className="space-y-1.5" data-api-unique-id='expenseanalyticsview-rb5b078b780925505-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <div className="flex items-center justify-between text-xs font-semibold" data-api-unique-id='expenseanalyticsview-r52d79eb0ad5c369b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <span className="text-primary" data-api-unique-id='expenseanalyticsview-r4bd31bd2dec92476-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{data.kpis.rawMaterial.percentageOfTotal}% Share</span>
                      <TrendIndicator value={data.kpis.rawMaterial.popChangePercentage} data-api-unique-id='expenseanalyticsview-rf781b5c1ee24a21c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                    </div>
                    <Progress value={data.kpis.rawMaterial.percentageOfTotal} className="h-1.5 bg-slate-100" data-api-unique-id='expenseanalyticsview-r6db399f1430df1df-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                  </div>
                </CardContent>
              </Card>

              {/* Payroll Card */}
              <Card className="border-none shadow-sm ring-1 ring-slate-200" data-api-unique-id='expenseanalyticsview-r9d7a5dfbeb8af6a3-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="pb-3 px-6 pt-6 flex flex-row items-center justify-between space-y-0" data-api-unique-id='expenseanalyticsview-rda01430daedf44cb-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <CardTitle className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500" data-api-unique-id='expenseanalyticsview-rcf66bc28c65d1d0c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{CATEGORY_LABELS.PAYROLL}</CardTitle>
                  <div className="w-2 h-2 rounded-full bg-indigo-500" data-api-unique-id='expenseanalyticsview-r268d3706870a1b83-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-4" data-api-unique-id='expenseanalyticsview-re39aa48349cea7ce-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="text-2xl font-display font-bold tabular-nums text-slate-900" data-api-unique-id='expenseanalyticsview-r81983722c088c1d5-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    ${data.kpis.payroll.totalAmount.toLocaleString()}
                  </div>
                  <div className="space-y-1.5" data-api-unique-id='expenseanalyticsview-rd4eb87407eeb8b8d-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <div className="flex items-center justify-between text-xs font-semibold" data-api-unique-id='expenseanalyticsview-rd678387bfa1b4e66-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <span className="text-indigo-600" data-api-unique-id='expenseanalyticsview-r72a73d2a6d0563ae-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{data.kpis.payroll.percentageOfTotal}% Share</span>
                      <TrendIndicator value={data.kpis.payroll.popChangePercentage} data-api-unique-id='expenseanalyticsview-r134bde9e0860ff3e-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                    </div>
                    <Progress value={data.kpis.payroll.percentageOfTotal} className="h-1.5 bg-slate-100" data-api-unique-id='expenseanalyticsview-rca74d28dce45e9c5-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                  </div>
                </CardContent>
              </Card>

              {/* External Card */}
              <Card className="border-none shadow-sm ring-1 ring-slate-200" data-api-unique-id='expenseanalyticsview-r992de6192dac1583-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="pb-3 px-6 pt-6 flex flex-row items-center justify-between space-y-0" data-api-unique-id='expenseanalyticsview-rbc3f9c80d89a3d0f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <CardTitle className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500" data-api-unique-id='expenseanalyticsview-r903a984529270717-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{CATEGORY_LABELS.EXTERNAL}</CardTitle>
                  <div className="w-2 h-2 rounded-full bg-sky-400" data-api-unique-id='expenseanalyticsview-rcdf18a3fdb67f578-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-4" data-api-unique-id='expenseanalyticsview-rf93c51e830987887-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="text-2xl font-display font-bold tabular-nums text-slate-900" data-api-unique-id='expenseanalyticsview-rf7f06921a3e3dfbe-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    ${data.kpis.external.totalAmount.toLocaleString()}
                  </div>
                  <div className="space-y-1.5" data-api-unique-id='expenseanalyticsview-r060096d34054acd8-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <div className="flex items-center justify-between text-xs font-semibold" data-api-unique-id='expenseanalyticsview-r552c029535a4bd16-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <span className="text-sky-600" data-api-unique-id='expenseanalyticsview-r06ee825b07680781-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{data.kpis.external.percentageOfTotal}% Share</span>
                      <TrendIndicator value={data.kpis.external.popChangePercentage} data-api-unique-id='expenseanalyticsview-r545303a1b68f9075-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                    </div>
                    <Progress value={data.kpis.external.percentageOfTotal} className="h-1.5 bg-slate-100" data-api-unique-id='expenseanalyticsview-r58970a65113014be-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                  </div>
                </CardContent>
              </Card>

            </div>
          </section>

          {/* 3. Trends & Distribution Analysis */}
          <section data-controller-name="Deep Analysis Insights" className="w-full" data-api-unique-id='expenseanalyticsview-r5f6c22d5dc070073-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="container mx-auto px-8 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6" data-api-unique-id='expenseanalyticsview-r6839678191e50131-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              
              {/* Trend Matrix */}
              <Card className="lg:col-span-8 border-none shadow-sm ring-1 ring-slate-200 flex flex-col" data-api-unique-id='expenseanalyticsview-ra6c4bc036590baf6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="flex flex-row items-center justify-between px-6 py-5 border-b border-slate-100 bg-white sticky top-0 z-10" data-api-unique-id='expenseanalyticsview-rb7f032e07108f80f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="space-y-1" data-api-unique-id='expenseanalyticsview-rce4d7143ff4fb73c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <CardTitle className="text-lg font-display font-bold" data-api-unique-id='expenseanalyticsview-rd3ce46215d94d14c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Temporal Distribution</CardTitle>
                    <p className="text-xs text-muted-foreground font-medium" data-api-unique-id='expenseanalyticsview-r11633b43efd3b1de-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Breakdown of costs by configured granularity</p>
                  </div>
                  <Select value={granularity} onValueChange={handleGranularityChange} data-api-unique-id='expenseanalyticsview-r7b2363a898db2065-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <SelectTrigger className="w-[140px] h-9 bg-slate-50 border-slate-200 text-xs font-semibold" data-api-unique-id='expenseanalyticsview-r6efe325a185b7fac-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <SelectValue placeholder="Granularity" data-api-unique-id='expenseanalyticsview-r8f67210bb77fdafe-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='expenseanalyticsview-r63cfe3a97a65d529-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <SelectItem value="DAILY" className="text-xs" data-api-unique-id='expenseanalyticsview-r18c75b41059ecaaa-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{GRANULARITY_LABELS.DAILY}</SelectItem>
                      <SelectItem value="WEEKLY" className="text-xs" data-api-unique-id='expenseanalyticsview-re45c1ab1c83e098b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{GRANULARITY_LABELS.WEEKLY}</SelectItem>
                      <SelectItem value="MONTHLY" className="text-xs" data-api-unique-id='expenseanalyticsview-r3962b6b8dfd9a45c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>{GRANULARITY_LABELS.MONTHLY}</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='expenseanalyticsview-r6b844fa3757d5f98-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="overflow-x-auto" data-api-unique-id='expenseanalyticsview-rb73fb4de58ee0ac7-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <Table data-api-unique-id='expenseanalyticsview-r3ff9ba0469e90434-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <TableHeader className="bg-slate-50/80" data-api-unique-id='expenseanalyticsview-r1b51dc81e1f4da41-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        <TableRow className="border-none hover:bg-transparent" data-api-unique-id='expenseanalyticsview-r98a0e28ab26c5be4-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                          <TableHead className="w-[180px] font-bold text-slate-600 text-[11px] uppercase tracking-wider px-6" data-api-unique-id='expenseanalyticsview-r7f1b75c22c1e7e47-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Period Identifier</TableHead>
                          <TableHead className="text-right font-bold text-slate-600 text-[11px] uppercase tracking-wider" data-api-unique-id='expenseanalyticsview-r5c677aa0b7aa15c3-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Raw Material</TableHead>
                          <TableHead className="text-right font-bold text-slate-600 text-[11px] uppercase tracking-wider" data-api-unique-id='expenseanalyticsview-ree631b426e18d39f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Payroll</TableHead>
                          <TableHead className="text-right font-bold text-slate-600 text-[11px] uppercase tracking-wider pr-6" data-api-unique-id='expenseanalyticsview-rfd0068a071802633-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>External</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='expenseanalyticsview-r9102e885ae8fc96d-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        {data.trendData.map((point, index) => <TableRow key={point.period} className="border-slate-100 hover:bg-slate-50/50 transition-colors" data-api-unique-id='expenseanalyticsview-r7dff7487d003d4f5-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <TableCell className="font-bold tabular-nums px-6 text-sm text-slate-700" data-api-unique-id='expenseanalyticsview-ra8aa16bc7c659060-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' data-api-bind-info={`data.trendData-${index}-period`} data-api-map-var-name='point'>{point.period}</TableCell>
                            <TableCell className="text-right tabular-nums text-sm font-medium text-primary" data-api-unique-id='expenseanalyticsview-r0b81d0ec7b84c6f9-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>${point.rawMaterial.toLocaleString()}</TableCell>
                            <TableCell className="text-right tabular-nums text-sm font-medium text-indigo-600" data-api-unique-id='expenseanalyticsview-r066be4eee81dfd87-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>${point.payroll.toLocaleString()}</TableCell>
                            <TableCell className="text-right tabular-nums text-sm font-medium text-sky-600 pr-6" data-api-unique-id='expenseanalyticsview-r40485002d92afbe2-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>${point.external.toLocaleString()}</TableCell>
                          </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Composition Analysis */}
              <Card className="lg:col-span-4 border-none shadow-sm ring-1 ring-slate-200 flex flex-col" data-api-unique-id='expenseanalyticsview-r337f4d06c4a58db5-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="px-6 py-5 border-b border-slate-100" data-api-unique-id='expenseanalyticsview-rda7bd88c5ca02c57-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <CardTitle className="text-lg font-display font-bold" data-api-unique-id='expenseanalyticsview-re789c9910020bd02-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Portfolio Share</CardTitle>
                  <p className="text-xs text-muted-foreground font-medium" data-api-unique-id='expenseanalyticsview-r8ce4f97cd7331b90-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Relative expense weight analysis</p>
                </CardHeader>
                <CardContent className="px-6 py-8 flex-grow flex flex-col justify-between space-y-8" data-api-unique-id='expenseanalyticsview-re13a17c7fdb52609-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="space-y-8" data-api-unique-id='expenseanalyticsview-ra8710cda06d6cb58-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    {[{
                  label: CATEGORY_LABELS.RAW_MATERIAL,
                  kpi: data.kpis.rawMaterial,
                  color: "bg-primary",
                  textColor: "text-primary"
                }, {
                  label: CATEGORY_LABELS.PAYROLL,
                  kpi: data.kpis.payroll,
                  color: "bg-indigo-500",
                  textColor: "text-indigo-600"
                }, {
                  label: CATEGORY_LABELS.EXTERNAL,
                  kpi: data.kpis.external,
                  color: "bg-sky-400",
                  textColor: "text-sky-600"
                }].map((cat, index) => <div key={index} className="space-y-3 group" data-api-unique-id='expenseanalyticsview-r657d8389c2934013-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                        <div className="flex justify-between items-end" data-api-unique-id='expenseanalyticsview-re843a81a664fd4b2-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                          <div className="space-y-1" data-api-unique-id='expenseanalyticsview-r127c259ea0493792-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <p className="text-sm font-bold text-slate-800" data-api-unique-id='expenseanalyticsview-r8ae91f7475a9f49e-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='cat'>{cat.label}</p>
                            <p className="text-xs font-semibold tabular-nums text-muted-foreground" data-api-unique-id='expenseanalyticsview-rf1223b6bc26f6a66-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>${cat.kpi.totalAmount.toLocaleString()}</p>
                          </div>
                          <div className="text-right" data-api-unique-id='expenseanalyticsview-r44496992b4be7f51-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <p className={`text-xl font-display font-black tracking-tight ${cat.textColor}`} data-api-unique-id='expenseanalyticsview-r23619d030d39afee-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-kpi.percentageOfTotal`} data-api-map-var-name='cat'>{cat.kpi.percentageOfTotal}%</p>
                          </div>
                        </div>
                        <Progress value={cat.kpi.percentageOfTotal} className="h-2.5 bg-slate-100 overflow-hidden" data-api-unique-id='expenseanalyticsview-r2eca70c6f6c6be81-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                          <div className={`h-full ${cat.color} rounded-full transition-all`} style={{
                      width: `${cat.kpi.percentageOfTotal}%`
                    }} data-api-unique-id='expenseanalyticsview-r958842d852bd1c52-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' />
                        </Progress>
                      </div>)}
                  </div>
                  
                  <div className="pt-6" data-api-unique-id='expenseanalyticsview-ra7abf170adeea78f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 relative overflow-hidden group" data-api-unique-id='expenseanalyticsview-r77f91808a90544e8-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-110 transition-transform" data-api-unique-id='expenseanalyticsview-rbf71ac3d43e1d639-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        <BarChart3 className="w-8 h-8 text-primary" data-api-unique-id='expenseanalyticsview-rf2678c10992ee5ea-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' />
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed italic font-medium" data-api-unique-id='expenseanalyticsview-r326ade67d08cd3ea-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        Composition metrics are derived from a total operational expenditure volume of 
                        <span className="text-slate-900 not-italic font-bold mx-1" data-api-unique-id='expenseanalyticsview-rb98091fe08a7870e-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>${data.kpis.total.totalAmount.toLocaleString()}</span> 
                        for the current window.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </section>

          {/* 4. Detailed Transaction Segment Matrix */}
          <section data-controller-name="Detailed Financial Breakdown" className="w-full" data-api-unique-id='expenseanalyticsview-rfadf975f0715e5cb-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
            <div className="container mx-auto px-8 pb-16" data-api-unique-id='expenseanalyticsview-r9415776c341a5b89-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
              <Card className="border-none shadow-sm ring-1 ring-slate-200 overflow-hidden" data-api-unique-id='expenseanalyticsview-rbff7d4d2717b6541-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                <CardHeader className="px-6 py-6 bg-slate-50/50 border-b border-slate-200/60" data-api-unique-id='expenseanalyticsview-r26e41a1d799dc895-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-api-unique-id='expenseanalyticsview-r6b554b17666e5330-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <div className="space-y-1" data-api-unique-id='expenseanalyticsview-r933fae242bbe0533-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <CardTitle className="text-xl font-display font-bold text-slate-900" data-api-unique-id='expenseanalyticsview-ra82396083e1b6d82-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Segment Breakdown</CardTitle>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide" data-api-unique-id='expenseanalyticsview-r264d1fbce0f9aea2-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Granular transaction analytics by source and category</p>
                    </div>
                    <Badge variant="outline" className="bg-white border-slate-200 text-slate-700 font-bold px-4 py-1.5 shadow-xs" data-api-unique-id='expenseanalyticsview-refc2ed545d73fa1d-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      {data.categoryDistribution.length} Active Segments
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='expenseanalyticsview-r1449fedeb7cab1b3-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                  <Table data-api-unique-id='expenseanalyticsview-rf9349c7ed1f9121e-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                    <TableHeader className="bg-slate-50/30" data-api-unique-id='expenseanalyticsview-r31e341c4399b660d-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      <TableRow className="border-b border-slate-200/60 hover:bg-transparent" data-api-unique-id='expenseanalyticsview-rccb11e93e47dcffd-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        <TableHead className="px-6 font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-rcbef520dd4c528c7-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Category</TableHead>
                        <TableHead className="font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-r262d7de904bd613c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Source Type</TableHead>
                        <TableHead className="text-center font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-rb34d9f9f0aa02133-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Transactions</TableHead>
                        <TableHead className="text-right font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-rf004adb680c71c75-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Total Amount</TableHead>
                        <TableHead className="text-center font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-r57318b069c934c27-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>% Allocation</TableHead>
                        <TableHead className="text-center font-bold text-[11px] text-slate-500 uppercase tracking-widest h-12" data-api-unique-id='expenseanalyticsview-r723651a2be498169-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>PoP Trend</TableHead>
                        <TableHead className="text-right pr-6 h-12" data-api-unique-id='expenseanalyticsview-rce55508cd74dd9e6-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='expenseanalyticsview-rd3a4c2d6f7ad616c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                      {data.categoryDistribution.map((item, index) => <TableRow key={index} className="group border-b border-slate-100 hover:bg-slate-50/50 transition-colors" data-api-unique-id='expenseanalyticsview-r9d7b4c1e70eafc77-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                          <TableCell className="px-6 py-4" data-api-unique-id='expenseanalyticsview-r44f641d56cf52f0a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <Badge className="font-bold bg-slate-200/50 hover:bg-slate-200/80 text-slate-700 px-3 py-1 rounded-md text-[10px] tracking-wide border-none shadow-none" data-api-unique-id='expenseanalyticsview-rc547e10c054e3b2f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                              {CATEGORY_LABELS[item.category]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='expenseanalyticsview-r392552b66db14813-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <span className="text-sm font-semibold text-slate-600" data-api-unique-id='expenseanalyticsview-r30dd5186bd520844-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>{SOURCE_TYPE_LABELS[item.sourceType]}</span>
                          </TableCell>
                          <TableCell className="text-center py-4" data-api-unique-id='expenseanalyticsview-r4feac5ff798f4bba-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <span className="text-sm font-bold tabular-nums text-slate-500" data-api-unique-id='expenseanalyticsview-r3624d126dc552846-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-transactionCount`} data-api-map-var-name='item'>{item.transactionCount}</span>
                          </TableCell>
                          <TableCell className="text-right py-4" data-api-unique-id='expenseanalyticsview-r3be8917c03bee5e9-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <span className="text-sm font-bold tabular-nums text-slate-900" data-api-unique-id='expenseanalyticsview-r59b24c87135d0915-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>${item.totalAmount.toLocaleString()}</span>
                          </TableCell>
                          <TableCell className="text-center py-4" data-api-unique-id='expenseanalyticsview-rfc3e2c0473b09216-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200" data-api-unique-id='expenseanalyticsview-r00113a19f9e20ff3-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' data-api-bind-info={`data.categoryDistribution-${index}-percentageOfTotal`} data-api-map-var-name='item'>
                              {item.percentageOfTotal}%
                            </span>
                          </TableCell>
                          <TableCell className="text-center py-4" data-api-unique-id='expenseanalyticsview-rccab020fdec3df15-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <div className="flex justify-center" data-api-unique-id='expenseanalyticsview-radb5880487be40d4-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                              {item.popTrendDirection === 'UP' ? <div className="p-1 rounded bg-destructive/10 text-destructive" data-api-unique-id='expenseanalyticsview-r44fabc0891db7f6f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'><TrendingUp className="w-4 h-4" data-api-unique-id='expenseanalyticsview-r07a289531746e3cc-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' /></div> : item.popTrendDirection === 'DOWN' ? <div className="p-1 rounded bg-emerald-100 text-emerald-600" data-api-unique-id='expenseanalyticsview-rab4aa0418f3aa2e0-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'><TrendingDown className="w-4 h-4" data-api-unique-id='expenseanalyticsview-r1ec8c790ac298cad-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' /></div> : <span className="text-slate-300 font-bold" data-api-unique-id='expenseanalyticsview-r0e87aeab5b02d434-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>—</span>}
                            </div>
                          </TableCell>
                          <TableCell className="text-right pr-6 py-4" data-api-unique-id='expenseanalyticsview-r4109435064334e0b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 hover:bg-primary hover:text-primary-foreground rounded-full transition-all" onClick={() => drillDownToCategory(item.category)} data-api-unique-id='expenseanalyticsview-rb5fc63d38a1a725b-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1'>
                              <ArrowRight className="w-4 h-4" data-api-unique-id='expenseanalyticsview-r2df69e475d7cf037-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                      
                      {/* Industrial Aggregate Footer */}
                      <TableRow className="bg-slate-900 text-white font-bold border-none" data-api-unique-id='expenseanalyticsview-r77264bb2255d9a2a-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                        <TableCell colSpan={2} className="px-6 py-5 text-[11px] uppercase tracking-[0.2em] opacity-80" data-api-unique-id='expenseanalyticsview-r251451d2419293f0-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>Aggregate Summary Portfolio</TableCell>
                        <TableCell className="text-center py-5 tabular-nums text-lg" data-api-unique-id='expenseanalyticsview-r219ffdcaa2e57b8f-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                          {data.categoryDistribution.reduce((acc, curr) => acc + curr.transactionCount, 0)}
                        </TableCell>
                        <TableCell className="text-right py-5 tabular-nums text-xl text-primary-foreground" data-api-unique-id='expenseanalyticsview-rc961213d89d9392c-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                          ${data.kpis.total.totalAmount.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                        <TableCell className="text-center py-5 text-sm" data-api-unique-id='expenseanalyticsview-r0c95c34ccbc28495-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>100.00%</TableCell>
                        <TableCell colSpan={2} className="pr-6 py-5" data-api-unique-id='expenseanalyticsview-r3965eda7ec7c8006-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'>
                          <div className="flex justify-end opacity-20" data-api-unique-id='expenseanalyticsview-r09152ba54c356ee8-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView'><BarChart3 className="w-6 h-6" data-api-unique-id='expenseanalyticsview-r4dce10dfd99aaba5-s3275787249' data-api-unique-page-name='src/backend/components/ExpenseAnalyticsView' /></div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </section>
        </>}
    </div>;
};