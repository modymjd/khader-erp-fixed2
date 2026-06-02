'use client';

import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Users, Briefcase, ArrowUpRight, ArrowDownLeft, Package, AlertTriangle, Activity, ClipboardList, ChevronRight, RefreshCcw, CalendarDays, LayoutDashboard, ShieldCheck, History, Settings, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { MainDashboardState, MainDashboardHandlers } from '@/backend/hooks/useMainDashboard';
import type { SystemRole, TransactionDirection, AlertSeverity, DashboardItemType, DashboardOrderStatus, DashboardProductionStatus } from '@/backend/actions/MainDashboard';

// ===== Enum Mappings (en-US) =====
const SYSTEM_ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock'
};
const ORDER_STATUS_LABELS: Record<DashboardOrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};
const PRODUCTION_STATUS_LABELS: Record<DashboardProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
interface Props {
  state: MainDashboardState;
  handlers: MainDashboardHandlers;
}
export const MainDashboardView = ({
  state,
  handlers
}: Props) => {
  /* Extracted array: _items */
  const _items = [1, 2, 3, 4];
  /* Extracted array: _items2 */
  const _items2 = [1, 2, 3, 4, 5];
  /* Extracted array: _items3 */
  const _items3 = [1, 2, 3, 4];
  /* Extracted array: _items4 */
  const _items4 = [1, 2, 3];
  /* Extracted array: _items5 */
  const _items5 = [1, 2, 3, 4];
  /* Extracted array: _items6 */
  const _items6 = [1, 2];
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='maindashboardview-rb9e9b5ac6b01cf64-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
      
      {/* 1. Global Navigation & Period Control */}
      <section className="w-full border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50" data-controller-name="Global Navigation & Period Control" data-api-unique-id='maindashboardview-r1a431c15068abaea-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4" data-api-unique-id='maindashboardview-r35a1dfb75b003f19-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          <div className="flex items-center gap-4" data-api-unique-id='maindashboardview-r04c5aae31d3d9b83-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            <div className="p-2 bg-primary rounded-lg" data-api-unique-id='maindashboardview-r2f6d6abdd941df9b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <LayoutDashboard className="w-6 h-6 text-primary-foreground" data-api-unique-id='maindashboardview-r9ab4da35cb64d95e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
            </div>
            <div className="flex flex-col" data-api-unique-id='maindashboardview-r94a6d00627f40ee3-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <h1 className="text-xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='maindashboardview-rb2b9036d7b7ecd37-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                Enterprise Resource Dashboard
              </h1>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium" data-api-unique-id='maindashboardview-r19a50d8dc8ecb11e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <RefreshCcw className="w-3 h-3 animate-spin-[3s] linear infinite" data-api-unique-id='maindashboardview-rbaa0f51bb39d54bf-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                Live Syncing • {new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 bg-muted/40 p-1.5 rounded-md border border-border" data-api-unique-id='maindashboardview-r8cbb380262841143-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            <div className="flex items-center gap-2 px-3" data-api-unique-id='maindashboardview-r0ae45a748247f18c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CalendarDays className="w-4 h-4 text-muted-foreground" data-api-unique-id='maindashboardview-rbdc41983ab5f003e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <Input type="date" className="w-[150px] h-8 bg-transparent border-none text-sm focus-visible:ring-0 px-2" value={state.localStartDate} onChange={e => handlers.setLocalStartDate(e.target.value)} data-api-unique-id='maindashboardview-rbf34c7f5ed8aa50c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <span className="text-muted-foreground font-bold" data-api-unique-id='maindashboardview-r5ef165ef2ff8ed86-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>-</span>
              <Input type="date" className="w-[150px] h-8 bg-transparent border-none text-sm focus-visible:ring-0 px-2" value={state.localEndDate} onChange={e => handlers.setLocalEndDate(e.target.value)} data-api-unique-id='maindashboardview-re121f3f52247121a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
            </div>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-8 rounded-sm shadow-sm" onClick={handlers.handleApplyDates} data-api-unique-id='maindashboardview-rb3296d3633e41a13-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              Update Metrics
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Financial Performance Matrix */}
      <section className="w-full" data-controller-name="Financial Performance Matrix" data-api-unique-id='maindashboardview-re5e1e6c55b940a45-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='maindashboardview-r042e7a3a769716c8-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          {state.kpisLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='maindashboardview-ra84ffb6523a6e555-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
               {_items.map((i, index) => <div key={i} className="h-32 bg-muted/30 animate-pulse rounded-lg border border-border" data-api-unique-id='maindashboardview-r33c75d86bdea196c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
            </div> : !state.kpis ? <div className="p-12 text-center border-2 border-dashed border-border rounded-xl bg-muted/10 text-muted-foreground" data-api-unique-id='maindashboardview-r9fd7a86fb17a987a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              No financial KPI data found for the selected interval.
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='maindashboardview-r08ea228f7379c1fd-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <KpiCard title="Total Sales" value={state.kpis.totalSales} growth={state.kpis.totalSalesGrowth} icon={<DollarSign className="w-5 h-5" data-api-unique-id='maindashboardview-r3b2d910ccded928e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} variant="primary" data-api-unique-id='maindashboardview-r4e256a037dd3186b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <KpiCard title="Total Expenses" value={state.kpis.totalExpenses} growth={state.kpis.totalExpensesGrowth} icon={<CreditCard className="w-5 h-5" data-api-unique-id='maindashboardview-r72f6c0931a4508fb-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} variant="destructive" data-api-unique-id='maindashboardview-r03fe41d884d7a008-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <KpiCard title="Personnel Cost" value={state.kpis.totalSalaries} growth={state.kpis.totalSalariesGrowth} icon={<Users className="w-5 h-5" data-api-unique-id='maindashboardview-r5b4087452d4957ee-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} variant="accent" data-api-unique-id='maindashboardview-rcb4bc6af2e7025af-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <KpiCard title="Net Profit" value={state.kpis.netProfit} growth={state.kpis.netProfitGrowth} icon={<Briefcase className="w-5 h-5" data-api-unique-id='maindashboardview-r16203ea2af1d84f5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} variant="success" data-api-unique-id='maindashboardview-read8d518f4380a5a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
            </div>}
        </div>
      </section>

      {/* 3. Trend Analysis & Transactions */}
      <section className="w-full bg-muted/20" data-controller-name="Trend Analysis & Transactions" data-api-unique-id='maindashboardview-r8d4c9628d2d9d6f6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='maindashboardview-rbb4b77e36e9b0d6c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" data-api-unique-id='maindashboardview-r00ec39bfc7f5a79b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            {/* Left: Trend Data Table */}
            <Card className="lg:col-span-2 bg-card border-border shadow-sm flex flex-col h-[500px]" data-api-unique-id='maindashboardview-r35d7a70913923629-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CardHeader className="flex flex-row items-center justify-between py-5 px-6 border-b border-border" data-api-unique-id='maindashboardview-rf0b6458a62550ce3-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <div className="flex flex-col gap-0.5" data-api-unique-id='maindashboardview-r81455b0e9c8d1ac1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  <CardTitle className="text-base font-header font-bold text-foreground" data-api-unique-id='maindashboardview-r2536cd4c7794bb15-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Operational Trends</CardTitle>
                  <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-semibold" data-api-unique-id='maindashboardview-r46c8254241cce2d8-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Sales vs Expenses Breakdown</p>
                </div>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] h-5" data-api-unique-id='maindashboardview-r1a89ba413c457fd6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Real-time Table</Badge>
              </CardHeader>
              <CardContent className="flex-grow p-0 overflow-hidden" data-api-unique-id='maindashboardview-r67ceace2630cc5f4-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                {state.chartLoading ? <div className="flex items-center justify-center h-full text-muted-foreground font-medium animate-pulse" data-api-unique-id='maindashboardview-r98dff02659f0f35c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    Aggregating trend data...
                  </div> : state.chartData.length === 0 ? <div className="flex flex-col items-center justify-center h-full text-muted-foreground" data-api-unique-id='maindashboardview-r739ccf58f9965290-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <Activity className="w-10 h-10 mb-3 opacity-10" data-api-unique-id='maindashboardview-rc31ef40fc2aaadc9-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                    <span className="text-sm" data-api-unique-id='maindashboardview-re0e92a5c22398796-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Zero records for this range</span>
                  </div> : <ScrollArea className="h-full" data-api-unique-id='maindashboardview-r2d238720c8ff731d-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <Table data-api-unique-id='maindashboardview-r130c6f686633ea59-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                      <TableHeader className="bg-muted/50 sticky top-0 z-10" data-api-unique-id='maindashboardview-re53700cb901f7f18-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                        <TableRow className="hover:bg-transparent" data-api-unique-id='maindashboardview-r92ceb21c3f508db0-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                          <TableHead className="w-1/4 h-10 font-bold text-foreground pl-6" data-api-unique-id='maindashboardview-r7abc7b145a0ede82-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Reference Date</TableHead>
                          <TableHead className="text-right h-10 font-bold text-foreground" data-api-unique-id='maindashboardview-rdfdd095a7f8202d5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Sales ($)</TableHead>
                          <TableHead className="text-right h-10 font-bold text-foreground" data-api-unique-id='maindashboardview-r64ac78a01e20bf6b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Expenses ($)</TableHead>
                          <TableHead className="text-right h-10 font-bold text-foreground pr-6" data-api-unique-id='maindashboardview-rb6d1c27241538e96-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Net Margin</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='maindashboardview-r0cc3e7ff4892d57b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                        {state.chartData.map((dp, index) => <TableRow key={dp.date} className="hover:bg-secondary/30 transition-colors border-border" data-api-unique-id='maindashboardview-r8ceed5c16d28424c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                            <TableCell className="font-body font-semibold text-foreground pl-6 py-3" data-api-unique-id='maindashboardview-r1a6f705ec8730e98-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{dp.date}</TableCell>
                            <TableCell className="text-right font-medium text-primary" data-api-unique-id='maindashboardview-rb0c5c4963271a27c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>${dp.sales.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-medium text-destructive" data-api-unique-id='maindashboardview-rc19a50fa0de57cc8-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>${dp.expenses.toLocaleString()}</TableCell>
                            <TableCell className="text-right pr-6" data-api-unique-id='maindashboardview-re148d4d873aa3c08-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              <span className={`font-bold ${dp.sales >= dp.expenses ? 'text-green-600' : 'text-red-600'}`} data-api-unique-id='maindashboardview-r7657d8e478247570-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                {((dp.sales - dp.expenses) / (dp.sales || 1) * 100).toFixed(1)}%
                              </span>
                            </TableCell>
                          </TableRow>)}
                      </TableBody>
                    </Table>
                  </ScrollArea>}
              </CardContent>
            </Card>

            {/* Right: Payment Feed */}
            <Card className="bg-card border-border shadow-sm flex flex-col h-[500px]" data-api-unique-id='maindashboardview-r1d4be3e72f81004b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CardHeader className="py-5 px-6 border-b border-border" data-api-unique-id='maindashboardview-r5996d9eb17213715-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <div className="flex items-center justify-between" data-api-unique-id='maindashboardview-raa8f2beed4327423-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  <div className="flex flex-col gap-0.5" data-api-unique-id='maindashboardview-r7e6346091c3f4917-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <CardTitle className="text-base font-header font-bold text-foreground" data-api-unique-id='maindashboardview-r9c95d45b72b01e51-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Transaction Log</CardTitle>
                    <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-semibold" data-api-unique-id='maindashboardview-r772863beb242e121-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Live Activity</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/5 text-xs font-bold" onClick={handlers.navigation.toRevenueList} data-api-unique-id='maindashboardview-r8aa7f88b51828e33-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    Full Audit
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-grow overflow-hidden" data-api-unique-id='maindashboardview-ra7db60e8307a15b6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                {state.paymentLoading ? <div className="p-6 space-y-4" data-api-unique-id='maindashboardview-r28adef8e4d78133c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    {_items2.map((i, index) => <div key={i} className="h-12 bg-muted/40 animate-pulse rounded-md" data-api-unique-id='maindashboardview-r3a0712ede9210c64-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
                  </div> : state.paymentFeed.length === 0 ? <div className="flex items-center justify-center h-full text-muted-foreground italic text-sm" data-api-unique-id='maindashboardview-r602a0d2fb88c22ef-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>No recorded payments.</div> : <ScrollArea className="h-full" data-api-unique-id='maindashboardview-rb45885b26754a8bd-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <div className="divide-y divide-border" data-api-unique-id='maindashboardview-r488230226c9c2daf-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                      {state.paymentFeed.map((payment, index) => <div key={payment.activity_id} className="p-4 px-6 hover:bg-secondary/20 flex items-center justify-between gap-4 transition-all" data-api-unique-id='maindashboardview-rcca24827e662f627-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                          <div className="flex items-center gap-4" data-api-unique-id='maindashboardview-r3dcb441ed5a75af1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                            <div className={`p-2 rounded-md ${payment.direction === 'INBOUND' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`} data-api-unique-id='maindashboardview-r7565a0865e60eb0b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              {payment.direction === 'INBOUND' ? <ArrowDownLeft className="w-4 h-4" data-api-unique-id='maindashboardview-rc0f094f5770fd774-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' /> : <ArrowUpRight className="w-4 h-4" data-api-unique-id='maindashboardview-rfea9bf9ec8cff7a6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />}
                            </div>
                            <div className="flex flex-col" data-api-unique-id='maindashboardview-rd8a59cc483d2ba50-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              <span className="text-sm font-bold text-foreground line-clamp-1 max-w-[140px]" data-api-unique-id='maindashboardview-rf64f43fbd77da866-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{payment.entity_name}</span>
                              <span className="text-[11px] text-muted-foreground font-medium" data-api-unique-id='maindashboardview-r8dd87dce74e4f3ce-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{new Date(payment.timestamp).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1.5" data-api-unique-id='maindashboardview-r0234459017a2209e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                            <span className={`text-sm font-black ${payment.direction === 'INBOUND' ? 'text-green-600' : 'text-foreground'}`} data-api-unique-id='maindashboardview-r1fda18bdfa828d6a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              {payment.direction === 'INBOUND' ? '+' : '-'}{payment.amount.toLocaleString()}
                            </span>
                            <Badge variant="outline" className="text-[9px] font-bold px-1.5 py-0 border-muted-foreground/30 text-muted-foreground uppercase" data-api-unique-id='maindashboardview-re5c2e103034447cd-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{payment.method}</Badge>
                          </div>
                        </div>)}
                    </div>
                  </ScrollArea>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Operational Execution Metrics */}
      <section className="w-full" data-controller-name="Operational Execution Metrics" data-api-unique-id='maindashboardview-r32345864252527fe-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='maindashboardview-r72942c333d22834a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch" data-api-unique-id='maindashboardview-r4a712817094c8f1e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            {/* Workflow Card */}
            <Card className="flex flex-col shadow-sm h-[420px]" data-api-unique-id='maindashboardview-rf8848164edd5f054-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CardHeader className="py-5 px-6 border-b border-border bg-muted/10" data-api-unique-id='maindashboardview-ra537285fd50678ef-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <CardTitle className="text-base font-header font-bold flex items-center gap-2" data-api-unique-id='maindashboardview-r25719787b3f16156-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  <ClipboardList className="w-4 h-4 text-primary" data-api-unique-id='maindashboardview-re30237a0573e6995-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                  Order Lifecycle
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-4" data-api-unique-id='maindashboardview-r9fbe08e9ef2f7967-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                {state.workflowLoading ? <div className="space-y-3" data-api-unique-id='maindashboardview-r2e335e2ec7a0ae01-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    {_items3.map((i, index) => <div key={i} className="h-14 bg-muted/30 rounded-lg animate-pulse" data-api-unique-id='maindashboardview-r1953d66c00206a85-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
                  </div> : <div className="grid grid-cols-1 gap-3" data-api-unique-id='maindashboardview-r3bcd0bdf52174a3a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    {state.orderWorkflow.map((ow, index) => <div key={ow.status} className="group flex items-center justify-between p-3.5 rounded-lg border border-border bg-card hover:border-primary/40 hover:bg-primary/[0.02] transition-all" data-api-unique-id='maindashboardview-r4b06ee9b755c2bdf-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                        <div className="flex flex-col" data-api-unique-id='maindashboardview-ref1de5b02bae80e9-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                          <span className="text-[10px] uppercase text-muted-foreground font-black tracking-widest" data-api-unique-id='maindashboardview-rf2d4fb238cb5d688-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{ORDER_STATUS_LABELS[ow.status]}</span>
                          <span className="text-xl font-black text-foreground" data-api-unique-id='maindashboardview-rb8e00d76f0f40921-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{ow.count}</span>
                        </div>
                        <Button variant="secondary" size="sm" className="h-8 text-[11px] font-bold bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground" onClick={() => handlers.viewOrderStatus(ow.status)} data-api-unique-id='maindashboardview-reed051af481b0e79-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                          Details
                        </Button>
                      </div>)}
                  </div>}
              </CardContent>
            </Card>

            {/* Inventory Alerts */}
            <Card className="flex flex-col border-destructive/20 shadow-sm h-[420px]" data-api-unique-id='maindashboardview-r787b1a21a895eba5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CardHeader className="py-5 px-6 border-b border-border bg-destructive/[0.02]" data-api-unique-id='maindashboardview-r9a3089e06c7e865d-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <CardTitle className="text-base font-header font-bold flex items-center gap-2 text-destructive" data-api-unique-id='maindashboardview-r065e52e379a079b5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  <AlertTriangle className="w-4 h-4" data-api-unique-id='maindashboardview-r61e5b10e7d493c9e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                  Inventory Hazards
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-4 overflow-hidden" data-api-unique-id='maindashboardview-re37e82bb4afe7aaa-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <ScrollArea className="h-full pr-3" data-api-unique-id='maindashboardview-rbd65339c2dec539c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  {state.alertsLoading ? <div className="space-y-4" data-api-unique-id='maindashboardview-r2f2c53029bccd488-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                      {_items4.map((i, index) => <div key={i} className="h-24 bg-muted/30 rounded-lg animate-pulse" data-api-unique-id='maindashboardview-r8b8b9c15dc4f240d-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
                    </div> : state.inventoryAlerts.length === 0 ? <div className="h-full flex items-center justify-center text-muted-foreground font-medium italic text-sm" data-api-unique-id='maindashboardview-r1de7389a50c67496-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>No critical shortages.</div> : <div className="space-y-4" data-api-unique-id='maindashboardview-r62cec630fab3d9a7-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                      {state.inventoryAlerts.map((alert, index) => <div key={alert.item_id} className="p-4 rounded-lg border border-border bg-card hover:shadow-md transition-all" data-api-unique-id='maindashboardview-r47da8bead63d14f1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                          <div className="flex justify-between items-start mb-3" data-api-unique-id='maindashboardview-r1ad3ebf8a2fa037c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                            <Badge className={alert.severity === 'OUT_OF_STOCK' ? 'bg-destructive text-destructive-foreground font-bold' : 'bg-orange-500 text-white font-bold'} data-api-unique-id='maindashboardview-r306a055f4a5a7b87-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              {ALERT_SEVERITY_LABELS[alert.severity]}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground font-mono font-bold" data-api-unique-id='maindashboardview-reb4cd41d0e442ac7-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'># {alert.item_code}</span>
                          </div>
                          <div className="text-sm font-black text-foreground mb-3 line-clamp-1" data-api-unique-id='maindashboardview-rc7e32b44b518f501-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{alert.item_name}</div>
                          <div className="flex items-center justify-between gap-4" data-api-unique-id='maindashboardview-r79bbce6cb49c7d0e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                             <div className="text-xs text-muted-foreground font-medium" data-api-unique-id='maindashboardview-rbe876968a21eaff4-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                Current: <span className="text-foreground font-black" data-api-unique-id='maindashboardview-r9dea5ee2f9db6265-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{alert.current_quantity}</span> / <span className="opacity-60" data-api-unique-id='maindashboardview-r7ea1846f2529c34f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{alert.threshold}</span>
                             </div>
                             <Button size="sm" className="h-8 text-[11px] font-bold bg-primary text-primary-foreground hover:shadow-sm" onClick={() => handlers.handleReplenish(alert)} data-api-unique-id='maindashboardview-rcffb8a85c81bcd20-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                               Stock Up
                             </Button>
                          </div>
                        </div>)}
                    </div>}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Floor Snapshot */}
            <Card className="flex flex-col shadow-sm h-[420px]" data-api-unique-id='maindashboardview-r219e119e7991ea7e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <CardContent className="p-0 flex-grow" data-api-unique-id='maindashboardview-rc274ad8b634fc56f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                <Tabs defaultValue="ATTENDANCE" className="w-full h-full flex flex-col" data-api-unique-id='maindashboardview-r0ba02280022b7ee2-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                  <TabsList className="w-full grid grid-cols-2 rounded-none bg-muted/50 border-b border-border h-14 p-0" data-api-unique-id='maindashboardview-rfaba449fbb4cfbbc-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <TabsTrigger value="ATTENDANCE" className="data-[state=active]:bg-card rounded-none h-full font-bold text-xs uppercase tracking-wider transition-none" data-api-unique-id='maindashboardview-rfb1fbdbee3579219-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Personnel</TabsTrigger>
                    <TabsTrigger value="PRODUCTION" className="data-[state=active]:bg-card rounded-none h-full font-bold text-xs uppercase tracking-wider transition-none" data-api-unique-id='maindashboardview-r15b2323633e22c1a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>In Production</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="ATTENDANCE" className="flex-grow p-6 m-0 overflow-hidden" data-api-unique-id='maindashboardview-ra9a1c0b1b6de533a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    {state.floorLoading ? <div className="grid grid-cols-2 gap-4" data-api-unique-id='maindashboardview-re3f6834575fcc1ac-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                        {_items5.map((i, index) => <div key={i} className="h-20 bg-muted/30 rounded-lg animate-pulse" data-api-unique-id='maindashboardview-ra14065b1c76ca2d4-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
                      </div> : <div className="grid grid-cols-2 gap-4" data-api-unique-id='maindashboardview-r48a530741fa61ed7-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                        <AttendanceBox label="Present" count={state.attendance?.present || 0} variant="success" data-api-unique-id='maindashboardview-rdf40c37db78ebb06-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                        <AttendanceBox label="Absent" count={state.attendance?.absent || 0} variant="destructive" data-api-unique-id='maindashboardview-r8f6b70d4e3c6043b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                        <AttendanceBox label="Late" count={state.attendance?.late || 0} variant="warning" data-api-unique-id='maindashboardview-r27c1fbaaba2b65f9-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                        <AttendanceBox label="On Leave" count={state.attendance?.onLeave || 0} variant="secondary" data-api-unique-id='maindashboardview-r6194e81ac35abc6f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
                      </div>}
                  </TabsContent>

                  <TabsContent value="PRODUCTION" className="flex-grow p-0 m-0 overflow-hidden" data-api-unique-id='maindashboardview-rd2504b95a10fa4ce-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                    <ScrollArea className="h-[310px]" data-api-unique-id='maindashboardview-r6a8f920c7deacfda-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                      {state.floorLoading ? <div className="p-6 space-y-4" data-api-unique-id='maindashboardview-r71c429e63c55f2a5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                          {_items6.map((i, index) => <div key={i} className="h-16 bg-muted/30 rounded-lg animate-pulse" data-api-unique-id='maindashboardview-r512de79d027a3b34-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />)}
                        </div> : state.production.length === 0 ? <div className="flex items-center justify-center h-full min-h-[300px] text-muted-foreground text-xs italic" data-api-unique-id='maindashboardview-r3f4ceb4f5025030f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>No active production lines.</div> : <div className="divide-y divide-border" data-api-unique-id='maindashboardview-r303dfec0064055b2-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
                          {state.production.map((prod, index) => <div key={prod.production_id} className="p-5 hover:bg-secondary/10" data-api-unique-id='maindashboardview-rf1941a773058194a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                              <div className="flex justify-between items-start mb-3" data-api-unique-id='maindashboardview-r1d53fb4d5296b7de-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                <span className="text-xs font-black text-foreground truncate pr-6" data-api-unique-id='maindashboardview-rb976ac809b951354-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{prod.product_name}</span>
                                <Badge variant="outline" className="text-[9px] font-bold px-1.5 py-0 uppercase border-primary/30 text-primary" data-api-unique-id='maindashboardview-r7f78a16ba3d3cb22-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{PRODUCTION_STATUS_LABELS[prod.status]}</Badge>
                              </div>
                              <div className="space-y-2" data-api-unique-id='maindashboardview-rc3d4852edeea65d6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-tight" data-api-unique-id='maindashboardview-rb047088050d54bc1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                  <span data-api-unique-id='maindashboardview-r133e0f1504c671f8-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>Progress: {Math.round(prod.produced_qty / (prod.planned_qty || 1) * 100)}%</span>
                                  <span className="text-foreground" data-api-unique-id='maindashboardview-r46284911fadf272c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>{prod.produced_qty} / {prod.planned_qty} Units</span>
                                </div>
                                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden" data-api-unique-id='maindashboardview-r4e182621a74ceec4-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1'>
                                  <div className="bg-primary h-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(37,99,235,0.4)]" style={{
                              width: `${prod.produced_qty / (prod.planned_qty || 1) * 100}%`
                            }} data-api-unique-id='maindashboardview-r6b672baf660bdb7f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' data-api-in-loop='1' />
                                </div>
                              </div>
                            </div>)}
                        </div>}
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Central Access Directory */}
      <section className="w-full border-t border-border bg-card/50" data-controller-name="Central Access Directory" data-api-unique-id='maindashboardview-rafd7fb648d83d348-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="container mx-auto px-8 py-12" data-api-unique-id='maindashboardview-r2e1987c80e5a1d8c-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          <div className="flex items-center gap-6 mb-10" data-api-unique-id='maindashboardview-r0498a12652dec5e2-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            <h2 className="text-xs font-header font-black uppercase tracking-[0.3em] text-muted-foreground whitespace-nowrap" data-api-unique-id='maindashboardview-ra449ba033cc560c4-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Central System Map</h2>
            <Separator className="flex-grow" data-api-unique-id='maindashboardview-rf6a9a006f737239a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12" data-api-unique-id='maindashboardview-ra4fc61af2a11f630-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
            <NavGroup title="CRM & Revenue" icon={<Users className="w-4 h-4" data-api-unique-id='maindashboardview-rbd73e4fdfa7bd43e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} data-api-unique-id='maindashboardview-r3188d0911f274506-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <NavButton onClick={() => handlers.navigation.toCustomerList()} data-api-unique-id='maindashboardview-rab4a6f400a33664a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Customer Database</NavButton>
              <NavButton onClick={() => handlers.navigation.toOrderList()} data-api-unique-id='maindashboardview-rb8952bc70635f48a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Sales Order Entry</NavButton>
              <NavButton onClick={() => handlers.navigation.toReturnList()} data-api-unique-id='maindashboardview-r55fd9a445bcf8b62-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Returns & Credits</NavButton>
              <NavButton onClick={() => handlers.navigation.toSalesReports()} data-api-unique-id='maindashboardview-r409e394e399cd393-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Sales Analytics</NavButton>
            </NavGroup>

            <NavGroup title="Supply Chain" icon={<Package className="w-4 h-4" data-api-unique-id='maindashboardview-rb6423ce7c1200df1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} data-api-unique-id='maindashboardview-r932c418ce86d79d6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <NavButton onClick={() => handlers.navigation.toSupplierList()} data-api-unique-id='maindashboardview-rfe68920a38d4d5bf-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Vendor Registry</NavButton>
              <NavButton onClick={() => handlers.navigation.toRawMaterialList()} data-api-unique-id='maindashboardview-rde9c44a013ae05b5-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Material Master</NavButton>
              <NavButton onClick={() => handlers.navigation.toMaterialPurchaseList()} data-api-unique-id='maindashboardview-r71736091a1957ef6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Purchase Orders</NavButton>
              <NavButton onClick={() => handlers.navigation.toFinalProductList()} data-api-unique-id='maindashboardview-rbecbd821810ddc2b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Product Catalog</NavButton>
              <NavButton onClick={() => handlers.navigation.toInventoryMovementLog()} data-api-unique-id='maindashboardview-r40fc17af2ae63523-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Ledger Logs</NavButton>
              <NavButton onClick={() => handlers.navigation.toDamagedInventoryList()} data-api-unique-id='maindashboardview-r59dda62f416d8715-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Scrap & Waste</NavButton>
            </NavGroup>

            <NavGroup title="Operations" icon={<Activity className="w-4 h-4" data-api-unique-id='maindashboardview-r3e6db98a54feedad-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} data-api-unique-id='maindashboardview-r79d31d55a59260cb-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <NavButton onClick={() => handlers.navigation.toProductionOrderList()} data-api-unique-id='maindashboardview-rdc3b4e24e733dd25-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Factory Orders</NavButton>
              <NavButton onClick={() => handlers.navigation.toAttendanceDashboard()} data-api-unique-id='maindashboardview-r4f6d757f1792d111-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Floor Attendance</NavButton>
              <NavButton onClick={() => handlers.navigation.toInventoryReports()} data-api-unique-id='maindashboardview-r1a412e7d97f71f04-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Stock Audits</NavButton>
            </NavGroup>

            <NavGroup title="Admin & Finance" icon={<ShieldCheck className="w-4 h-4" data-api-unique-id='maindashboardview-r0788de26e5afea2f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} data-api-unique-id='maindashboardview-rf58cfa8953a9d805-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <NavButton onClick={() => handlers.navigation.toEmployeeList()} data-api-unique-id='maindashboardview-re4b44b269bfcdf44-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Staff Profiles</NavButton>
              <NavButton onClick={() => handlers.navigation.toPayrollList()} data-api-unique-id='maindashboardview-recb305207b3dbe28-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Payroll Ledger</NavButton>
              <NavButton onClick={() => handlers.navigation.toExpenseList()} data-api-unique-id='maindashboardview-r03eab57f15e95d1f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Expense Tracking</NavButton>
              <NavButton onClick={() => handlers.navigation.toRevenueList()} data-api-unique-id='maindashboardview-r34b52c53d10a9fcb-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Revenue Records</NavButton>
              <NavButton onClick={() => handlers.navigation.toProfitLossReport()} data-api-unique-id='maindashboardview-rf5e9dd1e4842c55b-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Financial Health</NavButton>
            </NavGroup>

            <NavGroup title="System Core" icon={<Settings className="w-4 h-4" data-api-unique-id='maindashboardview-r66b119bc2d6b6ceb-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />} data-api-unique-id='maindashboardview-rfebeb3a5fd02f5ce-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <NavButton onClick={() => handlers.navigation.toUserManagement()} data-api-unique-id='maindashboardview-r9c6daa9f4dc5f57e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>User Permissions</NavButton>
              <NavButton onClick={() => handlers.navigation.toGeneralSettings()} data-api-unique-id='maindashboardview-ra7090b5f6faaa9ad-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Global Config</NavButton>
              <NavButton onClick={() => handlers.navigation.toBackupRestore()} data-api-unique-id='maindashboardview-r62e23d08f4529efb-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Data Redundancy</NavButton>
              <NavButton onClick={() => handlers.navigation.toAuditLogs()} data-api-unique-id='maindashboardview-r8b534f5806a40804-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>System Event Logs</NavButton>
            </NavGroup>
          </div>
        </div>
      </section>
    </div>;
};

/** Internal Sub-components **/

const KpiCard = ({
  title,
  value,
  growth,
  icon,
  variant
}: {
  title: string;
  value: number;
  growth: number;
  icon: React.ReactNode;
  variant: 'primary' | 'destructive' | 'accent' | 'success';
}) => {
  const variantStyles = {
    primary: 'border-l-primary/50 text-primary bg-primary/5',
    destructive: 'border-l-destructive/50 text-destructive bg-destructive/5',
    accent: 'border-l-orange-500/50 text-orange-600 bg-orange-50',
    success: 'border-l-green-600/50 text-green-700 bg-green-50'
  };
  return <Card className={`bg-card border-border border-l-4 ${variantStyles[variant]} hover:shadow-md transition-all group overflow-hidden`} data-api-unique-id='maindashboardview-ra52e029542e9dea8-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-5 pt-5" data-api-unique-id='maindashboardview-re8df584c6bf5b67e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <CardTitle className="text-[10px] font-header font-black text-muted-foreground uppercase tracking-[0.15em] transition-colors group-hover:text-foreground" data-api-unique-id='maindashboardview-rc20afda56c68e577-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          {title}
        </CardTitle>
        <div className="opacity-40 group-hover:opacity-100 transition-opacity" data-api-unique-id='maindashboardview-r1c8943b934acb4e2-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5" data-api-unique-id='maindashboardview-r745ebb43e25579ab-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        <div className="text-2xl font-black tracking-tighter text-foreground mb-2" data-api-unique-id='maindashboardview-r5b45fb32ff97923f-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          ${value.toLocaleString()}
        </div>
        <div className="flex items-center gap-2" data-api-unique-id='maindashboardview-rdb6ce7643fcb03cd-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
          {growth > 0 ? <div className="flex items-center gap-1 font-bold text-[10px] text-green-700 bg-green-100 px-1.5 py-0.5 rounded-sm" data-api-unique-id='maindashboardview-r0c351bd48cee0750-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <TrendingUp className="w-3 h-3" data-api-unique-id='maindashboardview-r0449e0ae2b9455f1-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <span data-api-unique-id='maindashboardview-rb53392ea85a9b3d6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>+{growth}%</span>
            </div> : growth < 0 ? <div className="flex items-center gap-1 font-bold text-[10px] text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-sm" data-api-unique-id='maindashboardview-rb980dd64082af266-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
              <TrendingDown className="w-3 h-3" data-api-unique-id='maindashboardview-r8b1c9f154e5c854e-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
              <span data-api-unique-id='maindashboardview-r60f53d0dad7f90c6-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>{growth}%</span>
            </div> : <div className="text-[10px] text-muted-foreground font-bold" data-api-unique-id='maindashboardview-rd1e00ee80fb84d63-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>Stable</div>}
          <span className="text-[10px] text-muted-foreground font-medium italic" data-api-unique-id='maindashboardview-r6b2eabf3004dec2a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>vs prior month</span>
        </div>
      </CardContent>
    </Card>;
};
const AttendanceBox = ({
  label,
  count,
  variant
}: {
  label: string;
  count: number;
  variant: 'success' | 'destructive' | 'warning' | 'secondary';
}) => {
  const styles = {
    success: 'bg-green-50 text-green-700 border-green-100',
    destructive: 'bg-red-50 text-red-700 border-red-100',
    warning: 'bg-orange-50 text-orange-700 border-orange-100',
    secondary: 'bg-secondary/40 text-muted-foreground border-border'
  };
  return <div className={`flex flex-col p-4 rounded-lg border shadow-sm transition-transform hover:scale-[1.02] ${styles[variant]}`} data-api-unique-id='maindashboardview-r503e23e2e40c9718-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
      <span className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1" data-api-unique-id='maindashboardview-r2b3bf2652736e983-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>{label}</span>
      <span className="text-2xl font-black" data-api-unique-id='maindashboardview-r3111e0e95fc60dd2-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>{count}</span>
    </div>;
};
const NavGroup = ({
  title,
  icon,
  children
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => <div className="space-y-4" data-api-unique-id='maindashboardview-r6b50d136ad95d027-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
    <h3 className="text-xs font-black flex items-center gap-2.5 text-foreground uppercase tracking-wider" data-api-unique-id='maindashboardview-r5eac8c4e5b5598e7-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
      <div className="p-1.5 bg-secondary rounded text-primary" data-api-unique-id='maindashboardview-r513ca5ebab0cf726-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
        {icon}
      </div>
      {title}
    </h3>
    <div className="flex flex-col gap-0.5 border-l-2 border-border ml-4 pl-5" data-api-unique-id='maindashboardview-r93b1d44e2c2b5c8a-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
      {children}
    </div>
  </div>;
const NavButton = ({
  onClick,
  children
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => <Button variant="link" onClick={onClick} className="h-8 p-0 text-muted-foreground hover:text-primary justify-start font-medium text-[13px] hover:no-underline flex items-center group" data-api-unique-id='maindashboardview-re8b665d0e5501a27-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView'>
    <ChevronRight className="w-3.5 h-3.5 mr-1.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" data-api-unique-id='maindashboardview-r732c57a0535346aa-s937934352' data-api-unique-page-name='src/backend/components/MainDashboardView' />
    {children}
  </Button>;