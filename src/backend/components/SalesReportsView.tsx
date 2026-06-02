'use client';

import React from 'react';
import { TrendingUp, TrendingDown, FileText, Download, Filter, Package, Users, ChevronLeft, ChevronRight, BarChart3, Activity, ArrowUpRight, Target, Wallet } from 'lucide-react';
import type { SalesReportsState, SalesReportsHandlers } from '@/backend/hooks/useSalesReports';
import type { RevenueSourceType, OrderPaymentStatus } from '@/backend/actions/SalesReports';

// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

// ===== Enum Mappings =====
const REVENUE_SOURCE_LABELS: Record<RevenueSourceType, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue'
};
const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
interface Props {
  state: SalesReportsState;
  handlers: SalesReportsHandlers;
}

/**
 * SalesReportsView - Industrial Data Management Interface
 * Built for high-density sales analysis and ERP-level rigor.
 */
export const SalesReportsView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary selection:text-primary-foreground" data-api-unique-id='salesreportsview-r1292fbc97b532e84-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
      
      {/* 1. Header Section - Strategic Control */}
      <section className="border-b bg-card" data-controller-name="Report Management Header" data-api-unique-id='salesreportsview-rf1880c249efafd1b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='salesreportsview-rd96b886354d60fab-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='salesreportsview-rce0e553235a27594-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
            <div className="space-y-1" data-api-unique-id='salesreportsview-r1dea3b2b01f5835d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <h1 className="text-2xl font-bold tracking-tight font-display text-foreground sm:text-3xl" data-api-unique-id='salesreportsview-r73872e094062d981-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                Sales Performance Reports
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='salesreportsview-r2f9268cf286e42b4-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                Enterprise-grade revenue analytics, conversion tracking, and customer solvency monitoring.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0" data-api-unique-id='salesreportsview-r8a2e1c72161f7f56-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <Button variant="secondary" onClick={handlers.navigateToProfitLoss} className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 font-medium" data-api-unique-id='salesreportsview-reff82e26b6db8a54-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <FileText className="mr-2 h-4 w-4" data-api-unique-id='salesreportsview-rc9e37c40db9578d2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                Profit & Loss
              </Button>
              <DropdownMenu data-api-unique-id='salesreportsview-r72cd8ebf2db6bfe6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <DropdownMenuTrigger asChild data-api-unique-id='salesreportsview-raedfe94e83354d1e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <Button variant="outline" className="h-10 border-border font-medium" disabled data-api-unique-id='salesreportsview-r1e14e642334cc0d1-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Download className="mr-2 h-4 w-4" data-api-unique-id='salesreportsview-r7a43fd7bd756ba15-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    Export
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48" data-api-unique-id='salesreportsview-r16720fb532da9290-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <DropdownMenuItem className="cursor-pointer" data-api-unique-id='salesreportsview-r5c3f4218c348464b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Export PDF (ISO 19005)</DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" data-api-unique-id='salesreportsview-ra16a58daf1a23cbf-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Data Export (CSV)</DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" data-api-unique-id='salesreportsview-ra61c6f5c54b2eb82-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Excel Workbook (.xlsx)</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Parameters & Filters - Precision Selection */}
      <section className="bg-muted/30 border-b" data-controller-name="Data Temporal Filters" data-api-unique-id='salesreportsview-r97fa281158c233d6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='salesreportsview-r858537151c08507e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
          <Card className="border-border shadow-sm overflow-hidden bg-card" data-api-unique-id='salesreportsview-r29423b99179e8c2d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
            <CardContent className="p-4" data-api-unique-id='salesreportsview-r84fb17311cab71e7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <div className="flex flex-wrap items-end gap-4 lg:gap-6" data-api-unique-id='salesreportsview-r0d50977ea9bcc8ef-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="grid grid-cols-2 gap-4 shrink-0" data-api-unique-id='salesreportsview-rfab0a2d4c7b10b59-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <div className="flex flex-col gap-1.5 min-w-[160px]" data-api-unique-id='salesreportsview-rfb4caf9823beccda-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1" data-api-unique-id='salesreportsview-r42397bd7000835f5-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Start Date</Label>
                    <Input type="date" value={state.filterStart} onChange={e => handlers.setFilterStart(e.target.value)} className="bg-background border-input h-10 px-3 focus-visible:ring-primary" data-api-unique-id='salesreportsview-re940c5e5d0bb3f5e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-[160px]" data-api-unique-id='salesreportsview-r38ad877ae8438060-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1" data-api-unique-id='salesreportsview-r97e23213cf5964cf-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>End Date</Label>
                    <Input type="date" value={state.filterEnd} onChange={e => handlers.setFilterEnd(e.target.value)} className="bg-background border-input h-10 px-3 focus-visible:ring-primary" data-api-unique-id='salesreportsview-r5dd66af91ae2b3b9-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  </div>
                </div>

                <Separator orientation="vertical" className="h-10 hidden sm:block" data-api-unique-id='salesreportsview-r8ca3ff659ed8ab9e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />

                <div className="flex items-center h-10 gap-3 px-2 border border-dashed border-border rounded-md bg-muted/50" data-api-unique-id='salesreportsview-rca3af21604238eae-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <Switch id="comparison-toggle" checked={state.enableComparison} onCheckedChange={val => handlers.setEnableComparison(val)} data-api-unique-id='salesreportsview-r254b84743ee3223d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  <Label htmlFor="comparison-toggle" className="text-sm font-semibold cursor-pointer whitespace-nowrap" data-api-unique-id='salesreportsview-rba48fb255e324bcc-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Compare Baseline</Label>
                </div>

                {state.enableComparison && <div className="grid grid-cols-2 gap-4 shrink-0 animate-in fade-in slide-in-from-left-2 duration-200" data-api-unique-id='salesreportsview-rcccc2f105a9daca7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <div className="flex flex-col gap-1.5 min-w-[160px]" data-api-unique-id='salesreportsview-r69b7f42028d036c3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1" data-api-unique-id='salesreportsview-r03f403f7caeb0466-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Baseline Start</Label>
                      <Input type="date" value={state.filterCompStart} onChange={e => handlers.setFilterCompStart(e.target.value)} className="bg-background border-input h-10 px-3 border-accent" data-api-unique-id='salesreportsview-re8fe8c88238e07e6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </div>
                    <div className="flex flex-col gap-1.5 min-w-[160px]" data-api-unique-id='salesreportsview-r37dd85b84741063a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1" data-api-unique-id='salesreportsview-r151c5f1b8ab6a6bd-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Baseline End</Label>
                      <Input type="date" value={state.filterCompEnd} onChange={e => handlers.setFilterCompEnd(e.target.value)} className="bg-background border-input h-10 px-3 border-accent" data-api-unique-id='salesreportsview-r06f6d1ccfb99b251-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </div>
                  </div>}

                <Button onClick={handlers.handleApplyFilters} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 ml-auto font-bold uppercase tracking-tight" data-api-unique-id='salesreportsview-re2d2d79c959e2fa9-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <Filter className="mr-2 h-4 w-4" data-api-unique-id='salesreportsview-rc419b8e1cc5f7301-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  Compute Metrics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. KPI Dashboard - Analytical Totals */}
      <section className="bg-background" data-controller-name="Analytical Dashboard" data-api-unique-id='salesreportsview-r25d7f5c8d2fd5fbb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='salesreportsview-rc33ab55b60d0eded-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-api-unique-id='salesreportsview-r84ed6a04cdebf3eb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
            {/* KPI 1: Revenue */}
            <Card className="border-border bg-card h-full flex flex-col justify-between" data-api-unique-id='salesreportsview-radc87888dcd335cc-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="pb-2 space-y-0" data-api-unique-id='salesreportsview-rc77d1d3b2f362f71-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex justify-between items-start" data-api-unique-id='salesreportsview-r16fea1a7abe0af0a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <CardTitle className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='salesreportsview-r6b1ed84d05111073-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Aggregate Revenue</CardTitle>
                  <Wallet className="h-4 w-4 text-primary" data-api-unique-id='salesreportsview-r92b9533411765c3d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                </div>
              </CardHeader>
              <CardContent className="pb-6" data-api-unique-id='salesreportsview-rc416189270008078-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingSummary ? <Skeleton className="h-10 w-4/5 mt-2" data-api-unique-id='salesreportsview-rd487e07ddb8e75f7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /> : <div className="space-y-2" data-api-unique-id='salesreportsview-r2ca29d2f88772a1d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <div className="text-3xl font-bold font-display tracking-tight" data-api-unique-id='salesreportsview-re6a6ed35c5e1485f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      ${state.summary?.total_revenue.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                    </div>
                    {state.summary?.total_revenue_growth !== null && state.summary?.total_revenue_growth !== undefined && <div className={`flex items-center text-sm font-semibold ${state.summary.total_revenue_growth >= 0 ? 'text-primary' : 'text-destructive'}`} data-api-unique-id='salesreportsview-r09e473199a0e0e73-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        {state.summary.total_revenue_growth >= 0 ? <TrendingUp className="h-4 w-4 mr-1" data-api-unique-id='salesreportsview-ra71a0067b52b91af-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /> : <TrendingDown className="h-4 w-4 mr-1" data-api-unique-id='salesreportsview-r531277f05a889926-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />}
                        {Math.abs(state.summary.total_revenue_growth)}% Variance
                      </div>}
                  </div>}
              </CardContent>
            </Card>

            {/* KPI 2: Source Composition */}
            <Card className="border-border bg-card h-full" data-api-unique-id='salesreportsview-ref697b917f39a3c2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="pb-2 space-y-0" data-api-unique-id='salesreportsview-r5fd90487378538c7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex justify-between items-start" data-api-unique-id='salesreportsview-r5700d6e2bfdc3b8d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <CardTitle className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='salesreportsview-r8e4642ae54985956-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Source Composition</CardTitle>
                  <Activity className="h-4 w-4 text-primary" data-api-unique-id='salesreportsview-rd2a8a01ff2f88d3f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                </div>
              </CardHeader>
              <CardContent className="space-y-3" data-api-unique-id='salesreportsview-ra1788ef343e66b2a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingSummary ? <div className="space-y-3" data-api-unique-id='salesreportsview-r36858017aa8b046d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><Skeleton className="h-4 w-full" data-api-unique-id='salesreportsview-re612c3f6cd042204-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /><Skeleton className="h-4 w-full" data-api-unique-id='salesreportsview-rc29973df04d75d8b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /></div> : <>
                    <div className="flex items-center justify-between border-b border-border/50 pb-2" data-api-unique-id='salesreportsview-r29320afff1a93324-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <span className="text-xs text-muted-foreground" data-api-unique-id='salesreportsview-r59b86084fd22873e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Order PMT</span>
                      <span className="text-sm font-bold" data-api-unique-id='salesreportsview-ra700c4caaccefb2d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>${state.summary?.revenue_composition.order_payments.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1" data-api-unique-id='salesreportsview-r68f0f4c226da0f41-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <span className="text-xs text-muted-foreground" data-api-unique-id='salesreportsview-r0d2a5d15e64873c9-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Manual</span>
                      <span className="text-sm font-bold" data-api-unique-id='salesreportsview-rd2674e35fd338ba1-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>${state.summary?.revenue_composition.manual_revenue.toFixed(2)}</span>
                    </div>
                  </>}
              </CardContent>
            </Card>

            {/* KPI 3: Order Conversion */}
            <Card className="border-border bg-card h-full" data-api-unique-id='salesreportsview-rf816986a9cd16698-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="pb-2 space-y-0" data-api-unique-id='salesreportsview-r41e503b65e6e053d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex justify-between items-start" data-api-unique-id='salesreportsview-r4b6bca8d08e0c3e8-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <CardTitle className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='salesreportsview-r621cda75a34f6774-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Conversion Matrix</CardTitle>
                  <Target className="h-4 w-4 text-primary" data-api-unique-id='salesreportsview-ra38499552f3e16b0-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                </div>
              </CardHeader>
              <CardContent data-api-unique-id='salesreportsview-r43849ff31c263d3d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingSummary ? <Skeleton className="h-12 w-full" data-api-unique-id='salesreportsview-r87ed7693e1c0b8ac-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /> : <div className="grid grid-cols-2 gap-4" data-api-unique-id='salesreportsview-r10754b94c793f683-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <div className="flex flex-col" data-api-unique-id='salesreportsview-r6220424f79c2b347-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <span className="text-2xl font-bold font-display text-primary" data-api-unique-id='salesreportsview-r7bfa5be9df13dcf8-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>{state.summary?.order_conversion.converted_orders}</span>
                      <span className="text-[10px] uppercase font-bold text-muted-foreground" data-api-unique-id='salesreportsview-r5dce6be98311054e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Converted</span>
                    </div>
                    <div className="flex flex-col border-l border-border pl-4" data-api-unique-id='salesreportsview-r941306229c2ad8e3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <span className="text-2xl font-bold font-display text-muted-foreground" data-api-unique-id='salesreportsview-r3c3704f2c15a5d78-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>{state.summary?.order_conversion.lost_orders}</span>
                      <span className="text-[10px] uppercase font-bold text-muted-foreground" data-api-unique-id='salesreportsview-r54c67c5a7eaa6f1e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Lost/Void</span>
                    </div>
                  </div>}
              </CardContent>
            </Card>

            {/* KPI 4: Financial Health */}
            <Card className="border-border bg-card h-full" data-api-unique-id='salesreportsview-r41dc2ca7e1386185-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="pb-2 space-y-0" data-api-unique-id='salesreportsview-r9a3fba8f6cd5f749-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex justify-between items-start" data-api-unique-id='salesreportsview-rc115f4102bc34b4c-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <CardTitle className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='salesreportsview-rd96edd73596c1fd7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Accounts Receivable</CardTitle>
                  <ArrowUpRight className="h-4 w-4 text-primary" data-api-unique-id='salesreportsview-r16efaabe6b8aec04-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                </div>
              </CardHeader>
              <CardContent data-api-unique-id='salesreportsview-r8a10fd17244e75ee-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingSummary ? <Skeleton className="h-10 w-full" data-api-unique-id='salesreportsview-r177a6b71014a28db-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /> : <div className="space-y-3" data-api-unique-id='salesreportsview-rd5d287eebac44251-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden flex" data-api-unique-id='salesreportsview-r422142de732a03b0-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <div className="h-full bg-primary" style={{
                    width: `${(state.summary?.payment_distribution.fully_paid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%`
                  }} data-api-unique-id='salesreportsview-re77cae4c2323a5fb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                      <div className="h-full bg-accent" style={{
                    width: `${(state.summary?.payment_distribution.partially_paid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%`
                  }} data-api-unique-id='salesreportsview-rdd5ac2ba1b07867b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                      <div className="h-full bg-destructive" style={{
                    width: `${(state.summary?.payment_distribution.unpaid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%`
                  }} data-api-unique-id='salesreportsview-re1cd1087fad5bffa-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono font-bold" data-api-unique-id='salesreportsview-r4339256f0e08365f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <span className="text-primary" data-api-unique-id='salesreportsview-r3a1e3f0bb66183ea-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Collected: ${state.summary?.payment_distribution.fully_paid_amount.toFixed(0)}</span>
                      <span className="text-destructive" data-api-unique-id='salesreportsview-r36744face4fbb08e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Pending: ${state.summary?.payment_distribution.unpaid_amount.toFixed(0)}</span>
                    </div>
                  </div>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Temporal Analysis - Daily Trajectory */}
      <section className="bg-background" data-controller-name="Revenue Trajectory" data-api-unique-id='salesreportsview-rc4526096023d9424-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='salesreportsview-r5a653a2b1d490803-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
          <Card className="border-border bg-card shadow-sm" data-api-unique-id='salesreportsview-ra2ff1626c03f2b9b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4" data-api-unique-id='salesreportsview-r483ba8f80f32a847-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <div className="space-y-1" data-api-unique-id='salesreportsview-rebcde8f03c6df366-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <CardTitle className="text-lg font-bold font-display flex items-center gap-2" data-api-unique-id='salesreportsview-r60e8fad8940041f2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <BarChart3 className="h-5 w-5 text-primary" data-api-unique-id='salesreportsview-rad6261153a1e9039-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  Chronological Revenue Flux
                </CardTitle>
                <CardDescription className="text-xs" data-api-unique-id='salesreportsview-rc1d063e7cdf2b689-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Daily settlement performance comparison across selected windows.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-6" data-api-unique-id='salesreportsview-r4e1e2d7af74f6a8f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              {state.loadingSummary ? <div className="h-64 flex flex-col items-center justify-center border border-dashed rounded-lg bg-muted/20" data-api-unique-id='salesreportsview-rf4dec59f65ea10ab-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2" data-api-unique-id='salesreportsview-r632bac12ddb3f721-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'></div>
                  <span className="text-muted-foreground text-sm font-medium" data-api-unique-id='salesreportsview-r1a86311d1fa9c0b3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Reconstructing Chronology...</span>
                </div> : state.timeline ? <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-api-unique-id='salesreportsview-rda8ada9902a7e0d3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  {/* Active Period */}
                  <div className="space-y-4" data-api-unique-id='salesreportsview-rfc97c12c9822e441-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <div className="flex items-center justify-between" data-api-unique-id='salesreportsview-r27ad517486e693df-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <Badge className="bg-primary text-primary-foreground hover:bg-primary font-bold px-3 py-1" data-api-unique-id='salesreportsview-r8ce8dae963902c34-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Active Window</Badge>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase" data-api-unique-id='salesreportsview-r415830fa4ca95d3a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Snapshot Data</span>
                    </div>
                    <div className="max-h-[360px] overflow-y-auto rounded-md border border-border bg-card" data-api-unique-id='salesreportsview-rd1586544add6eb6a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <Table data-api-unique-id='salesreportsview-r19402a97fa34af2d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm" data-api-unique-id='salesreportsview-re89ab1c2dc10c1cc-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                          <TableRow className="hover:bg-transparent border-border" data-api-unique-id='salesreportsview-r71749f800343d040-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                            <TableHead className="text-[10px] font-bold uppercase py-3" data-api-unique-id='salesreportsview-r334f166d5a70faba-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Settlement Date</TableHead>
                            <TableHead className="text-[10px] font-bold uppercase py-3 text-right" data-api-unique-id='salesreportsview-rb2e5baabdd331be3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Net Revenue</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='salesreportsview-r9120ca2b7a4b8a00-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                          {state.timeline.current_period.length > 0 ? state.timeline.current_period.map((point, index) => <TableRow key={point.date} className="border-border hover:bg-muted/30 transition-colors" data-api-unique-id='salesreportsview-r1f97584886eecba6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                <TableCell className="py-2.5 text-sm font-medium" data-api-unique-id='salesreportsview-ra53a5330bbf4e8d2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{point.date}</TableCell>
                                <TableCell className="py-2.5 text-sm text-right font-mono font-bold" data-api-unique-id='salesreportsview-r51794515df8ef7d2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>${point.revenue.toFixed(2)}</TableCell>
                              </TableRow>) : <TableRow data-api-unique-id='salesreportsview-rf9e2155498c9acc6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><TableCell colSpan={2} className="h-32 text-center text-muted-foreground italic text-xs" data-api-unique-id='salesreportsview-rc69dbf58f4fd44ca-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Zero revenue data in window.</TableCell></TableRow>}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Baseline Period */}
                  {state.actualParams.hasComparison && <div className="space-y-4" data-api-unique-id='salesreportsview-rd49967db36a30672-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <div className="flex items-center justify-between" data-api-unique-id='salesreportsview-r4b5d6fa6d7d098e8-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        <Badge variant="outline" className="border-border text-muted-foreground font-bold px-3 py-1 bg-muted/50" data-api-unique-id='salesreportsview-r2cbb9557cb206121-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Baseline Window</Badge>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase" data-api-unique-id='salesreportsview-r8bdbcbd1d1090721-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Historical Sync</span>
                      </div>
                      <div className="max-h-[360px] overflow-y-auto rounded-md border border-border bg-card" data-api-unique-id='salesreportsview-rd47d36d0313320dd-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        <Table data-api-unique-id='salesreportsview-r0c77892a5720ac64-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                          <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm" data-api-unique-id='salesreportsview-r95b4400b9184b276-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                            <TableRow className="hover:bg-transparent border-border" data-api-unique-id='salesreportsview-r980c058710471d50-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                              <TableHead className="text-[10px] font-bold uppercase py-3" data-api-unique-id='salesreportsview-rf7911e59a8f52089-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Reference Date</TableHead>
                              <TableHead className="text-[10px] font-bold uppercase py-3 text-right" data-api-unique-id='salesreportsview-ra0b32088d0ca8bfc-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Reference Rev.</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody data-api-unique-id='salesreportsview-r2235bee24c19f8ae-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                            {state.timeline.comparison_period.length > 0 ? state.timeline.comparison_period.map((point, index) => <TableRow key={point.date} className="border-border hover:bg-muted/30 transition-colors" data-api-unique-id='salesreportsview-rc9c0e76bbd94c89e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                  <TableCell className="py-2.5 text-sm font-medium text-muted-foreground" data-api-unique-id='salesreportsview-rec40210a26c1dd0f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{point.date}</TableCell>
                                  <TableCell className="py-2.5 text-sm text-right font-mono text-muted-foreground" data-api-unique-id='salesreportsview-r740c15a9d2a4be4b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>${point.revenue.toFixed(2)}</TableCell>
                                </TableRow>) : <TableRow data-api-unique-id='salesreportsview-rcf515d1ddb2131e6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><TableCell colSpan={2} className="h-32 text-center text-muted-foreground italic text-xs" data-api-unique-id='salesreportsview-r9d31d7d1752b1998-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>No baseline records found.</TableCell></TableRow>}
                          </TableBody>
                        </Table>
                      </div>
                    </div>}
                </div> : <div className="h-32 flex items-center justify-center border border-dashed rounded-lg" data-api-unique-id='salesreportsview-re1a0fc483500be53-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <span className="text-muted-foreground text-sm" data-api-unique-id='salesreportsview-rf3f622ffc39b7d62-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Execute filters to initialize trajectory analysis.</span>
                </div>}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Matrix Segmentation - Operational Details */}
      <section className="bg-background pb-12" data-controller-name="Segmentation Matrix" data-api-unique-id='salesreportsview-r7589de1d16905179-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='salesreportsview-r5bf3e470591a1a27-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch" data-api-unique-id='salesreportsview-r73f5b3b2265fd803-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
            
            {/* SKU Performance */}
            <Card className="border-border bg-card shadow-sm flex flex-col h-full border-t-2 border-t-primary" data-api-unique-id='salesreportsview-r1e714c7b49933675-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-border/50" data-api-unique-id='salesreportsview-r94a84d7a2c3f4811-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex items-center gap-3" data-api-unique-id='salesreportsview-rccec439329d059b0-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <div className="p-2 bg-primary text-primary-foreground rounded-md" data-api-unique-id='salesreportsview-r565e8335dd383611-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Package className="h-5 w-5" data-api-unique-id='salesreportsview-r93beca415a0bdbab-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  </div>
                  <div data-api-unique-id='salesreportsview-re4aa8963cff05edd-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <CardTitle className="text-lg font-bold font-display" data-api-unique-id='salesreportsview-r6248b63b649c4b18-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>SKU Revenue Rank</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='salesreportsview-r206c023b04302d04-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Product-level contribution analysis.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-hidden" data-api-unique-id='salesreportsview-r704063028adf196e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingProducts ? <div className="p-8 space-y-4" data-api-unique-id='salesreportsview-r6ae729c9e059eebd-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><Skeleton className="h-8 w-full" data-api-unique-id='salesreportsview-rfa8b8d28bc7cecd7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /><Skeleton className="h-48 w-full" data-api-unique-id='salesreportsview-r8fcc757ebd833308-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /></div> : <div className="relative overflow-x-auto" data-api-unique-id='salesreportsview-rd23c2f60c101c900-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Table data-api-unique-id='salesreportsview-re38a9e99691a4d27-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <TableHeader className="bg-muted/30" data-api-unique-id='salesreportsview-r3333e630e76151e0-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        <TableRow className="border-border hover:bg-transparent" data-api-unique-id='salesreportsview-r7401c9f692c78c33-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                          <TableHead className="text-[10px] font-bold uppercase py-4 pl-6" data-api-unique-id='salesreportsview-r73552ab6ede58428-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Identifier</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4" data-api-unique-id='salesreportsview-r0f4f15a24d2ca99f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Nomenclature</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 text-right" data-api-unique-id='salesreportsview-r2fcc133065193342-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Units</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 text-right pr-6" data-api-unique-id='salesreportsview-rb7266971f6d73233-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Net Revenue</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='salesreportsview-r35a2702725aeb392-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        {state.productsData?.list.length ? state.productsData.list.map((product, index) => <TableRow key={product.product_id} className="border-border group hover:bg-muted/20" data-api-unique-id='salesreportsview-r6ef1f34ded128a0e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                            <TableCell className="py-3.5 pl-6 text-xs font-mono text-muted-foreground" data-api-unique-id='salesreportsview-r27324b4d821a80c4-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{product.product_code}</TableCell>
                            <TableCell className="py-3.5" data-api-unique-id='salesreportsview-r73b164a5a355294d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                              <button onClick={() => handlers.navigateToProductDetail(product.product_id)} className="text-sm font-bold text-foreground hover:text-primary transition-colors line-clamp-2 text-left" data-api-unique-id='salesreportsview-r44e836ea09db8257-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                {product.product_name}
                              </button>
                            </TableCell>
                            <TableCell className="py-3.5 text-right font-medium" data-api-unique-id='salesreportsview-rab0a4b1b9870ffb2-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{product.total_qty_sold}</TableCell>
                            <TableCell className="py-3.5 text-right font-bold text-primary pr-6" data-api-unique-id='salesreportsview-rf043505fa6a2d684-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>${product.total_net_revenue.toFixed(2)}</TableCell>
                          </TableRow>) : <TableRow data-api-unique-id='salesreportsview-r180ee2c43bfcacf4-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><TableCell colSpan={4} className="h-40 text-center text-muted-foreground" data-api-unique-id='salesreportsview-rbfc2d221559625b5-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>No SKU movement recorded.</TableCell></TableRow>}
                      </TableBody>
                    </Table>
                  </div>}
              </CardContent>
              {state.productsData && state.productsData.total > state.PAGE_SIZE && <div className="p-4 border-t border-border flex items-center justify-between bg-muted/20" data-api-unique-id='salesreportsview-r39f356f81a26d884-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='salesreportsview-rf937294cca1b66c1-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Page {state.productPage} of {Math.ceil(state.productsData.total / state.PAGE_SIZE)}</span>
                  <div className="flex gap-1.5" data-api-unique-id='salesreportsview-r368800e4c267c28f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.productPage === 1} onClick={() => handlers.handleProductPageChange(state.productPage - 1)} data-api-unique-id='salesreportsview-re018b5a5b6ea31ef-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <ChevronLeft className="h-4 w-4" data-api-unique-id='salesreportsview-rcddc7887885b97b9-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.productPage * state.PAGE_SIZE >= state.productsData.total} onClick={() => handlers.handleProductPageChange(state.productPage + 1)} data-api-unique-id='salesreportsview-r7518ba8aa9c7f4c3-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <ChevronRight className="h-4 w-4" data-api-unique-id='salesreportsview-r245274c099f8c18d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </Button>
                  </div>
                </div>}
            </Card>

            {/* Customer Performance */}
            <Card className="border-border bg-card shadow-sm flex flex-col h-full border-t-2 border-t-accent" data-api-unique-id='salesreportsview-raf45268b2c25557f-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-border/50" data-api-unique-id='salesreportsview-re0b319090c86a5aa-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                <div className="flex items-center gap-3" data-api-unique-id='salesreportsview-r025092f359f18140-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <div className="p-2 bg-accent text-accent-foreground rounded-md" data-api-unique-id='salesreportsview-r4d24e553cad0f491-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Users className="h-5 w-5" data-api-unique-id='salesreportsview-r9f191d415eb73bdb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                  </div>
                  <div data-api-unique-id='salesreportsview-r8cbfb4a54eed3848-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <CardTitle className="text-lg font-bold font-display" data-api-unique-id='salesreportsview-r1acccb55168a10fb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Entity Yield Matrix</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='salesreportsview-r1a1261a06e601f53-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Client-side liquidity and transaction volume.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-hidden" data-api-unique-id='salesreportsview-rc5aef95cefa2c719-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                {state.loadingCustomers ? <div className="p-8 space-y-4" data-api-unique-id='salesreportsview-r4ab6885dbeb99f9b-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><Skeleton className="h-8 w-full" data-api-unique-id='salesreportsview-r2568b5b4edc16cbe-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /><Skeleton className="h-48 w-full" data-api-unique-id='salesreportsview-rb844b272a4b903e6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' /></div> : <div className="relative overflow-x-auto" data-api-unique-id='salesreportsview-r22b2a3cea4a5f8a0-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Table data-api-unique-id='salesreportsview-r7ef85dce9b4a7338-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <TableHeader className="bg-muted/30" data-api-unique-id='salesreportsview-r5b4a45315e039f2d-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        <TableRow className="border-border hover:bg-transparent" data-api-unique-id='salesreportsview-rc056647f11c522d4-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                          <TableHead className="text-[10px] font-bold uppercase py-4 pl-6" data-api-unique-id='salesreportsview-r18591de9cde1d29e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Client Entity</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 text-right" data-api-unique-id='salesreportsview-rdb66b8745512cc49-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Transactions</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 text-right" data-api-unique-id='salesreportsview-r042e307b4645860e-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Settled</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 text-right pr-6" data-api-unique-id='salesreportsview-r1bc0ad84bc495337-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>AR Balance</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='salesreportsview-re2097ab5fc5c29bd-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                        {state.customersData?.list.length ? state.customersData.list.map((customer, index) => <TableRow key={customer.customer_id} className="border-border hover:bg-muted/20 group" data-api-unique-id='salesreportsview-rc24d11e6ce9789fb-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                            <TableCell className="py-3.5 pl-6" data-api-unique-id='salesreportsview-r2d9dfb930d266589-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                              <div className="flex flex-col" data-api-unique-id='salesreportsview-re463b2c1360dadce-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                <button onClick={() => handlers.navigateToCustomerDetail(customer.customer_id)} className="text-sm font-bold text-foreground hover:text-primary transition-colors text-left line-clamp-1" data-api-unique-id='salesreportsview-rd65ef03342e7c146-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                  {customer.customer_name}
                                </button>
                                <span className="text-[9px] text-muted-foreground uppercase font-mono tracking-tighter" data-api-unique-id='salesreportsview-r453ccafca08904c6-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{customer.customer_code}</span>
                              </div>
                            </TableCell>
                            <TableCell className="py-3.5 text-right font-medium" data-api-unique-id='salesreportsview-re963542721412052-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>{customer.total_orders}</TableCell>
                            <TableCell className="py-3.5 text-right font-bold text-primary" data-api-unique-id='salesreportsview-r2f1fa6bf95bd0920-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>${customer.paid_revenue.toFixed(2)}</TableCell>
                            <TableCell className="py-3.5 text-right pr-6" data-api-unique-id='salesreportsview-rfb975982ed306625-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                              <span className={`text-sm font-bold font-mono ${customer.outstanding_balance > 0 ? 'text-destructive' : 'text-muted-foreground'}`} data-api-unique-id='salesreportsview-rc716a9227fd37040-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' data-api-in-loop='1'>
                                ${customer.outstanding_balance.toFixed(2)}
                              </span>
                            </TableCell>
                          </TableRow>) : <TableRow data-api-unique-id='salesreportsview-rab7d809e53d7dfa7-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'><TableCell colSpan={4} className="h-40 text-center text-muted-foreground italic" data-api-unique-id='salesreportsview-r7e82cd8a3fde5086-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>No entity-specific data available.</TableCell></TableRow>}
                      </TableBody>
                    </Table>
                  </div>}
              </CardContent>
              {state.customersData && state.customersData.total > state.PAGE_SIZE && <div className="p-4 border-t border-border flex items-center justify-between bg-muted/20" data-api-unique-id='salesreportsview-r12a6e917c3579f68-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='salesreportsview-r76636248ce218e41-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>Page {state.customerPage} of {Math.ceil(state.customersData.total / state.PAGE_SIZE)}</span>
                  <div className="flex gap-1.5" data-api-unique-id='salesreportsview-rc08c6c89f7f830aa-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.customerPage === 1} onClick={() => handlers.handleCustomerPageChange(state.customerPage - 1)} data-api-unique-id='salesreportsview-rcd92331804cc132a-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <ChevronLeft className="h-4 w-4" data-api-unique-id='salesreportsview-r5837a22d9d8c81b9-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.customerPage * state.PAGE_SIZE >= state.customersData.total} onClick={() => handlers.handleCustomerPageChange(state.customerPage + 1)} data-api-unique-id='salesreportsview-r11c801463c36a5de-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView'>
                      <ChevronRight className="h-4 w-4" data-api-unique-id='salesreportsview-rc379ed4230050961-s2903141430' data-api-unique-page-name='src/backend/components/SalesReportsView' />
                    </Button>
                  </div>
                </div>}
            </Card>

          </div>
        </div>
      </section>
    </div>;
};
export default SalesReportsView;