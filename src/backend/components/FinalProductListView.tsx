'use client';

import React from 'react';
import { Plus, Search, RotateCcw, Download, Settings2, ChevronLeft, ChevronRight, Package, AlertTriangle, DollarSign, Activity, ChevronRight as BreadcrumbSeparator, Eye, Edit3 } from 'lucide-react';
import type { StockLevelFilter } from '@/backend/actions/FinalProductList';
import type { FinalProductListState, FinalProductListHandlers } from '@/backend/hooks/useFinalProductList';

// Shadcn UI components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
interface Props {
  state: FinalProductListState;
  handlers: FinalProductListHandlers;
}

/**
 * Industrial-Grade Product Management View
 * Clean minimalist white/blue theme with rigid alignment and data density.
 */
export const FinalProductListView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body antialiased" data-api-unique-id='finalproductlistview-rf10b5c6202c08ff9-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
      {/* 1. Header & Primary Action Section */}
      <section className="w-full border-b border-border bg-white" data-controller-name="Header & Primary Action" data-api-unique-id='finalproductlistview-re9258cbaaff9591b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='finalproductlistview-rde7de79e5fac9f9f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-api-unique-id='finalproductlistview-rd1b45331ef8d3e3d-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            <div className="space-y-1" data-api-unique-id='finalproductlistview-r2537931f5f2e7068-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <nav className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80" data-api-unique-id='finalproductlistview-r4ff8d309ff886900-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <span data-api-unique-id='finalproductlistview-rbdebb59ec606fd2c-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Inventory Control</span>
                <BreadcrumbSeparator className="w-3 h-3 text-muted-foreground/40" data-api-unique-id='finalproductlistview-rdb930389e992cdb7-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                <span className="text-primary" data-api-unique-id='finalproductlistview-re8b0ccc4da3474a6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Final Products Catalog</span>
              </nav>
              <h1 className="text-3xl font-extrabold font-display tracking-tight text-foreground" data-api-unique-id='finalproductlistview-r86b6dd97f766ef1b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                Inventory Matrix
              </h1>
            </div>
            <Button onClick={handlers.handleCreate} className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6 font-bold shadow-sm transition-all flex items-center gap-2" data-api-unique-id='finalproductlistview-rcce5a06a81d86d75-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <Plus className="w-4 h-4" data-api-unique-id='finalproductlistview-r5bf741d32f397315-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
              Provision New Product
            </Button>
          </div>
        </div>
      </section>

      {/* 2. KPI Metrics Section */}
      <section className="w-full bg-background" data-controller-name="Inventory Health Analytics" data-api-unique-id='finalproductlistview-rec2592e62ffc1995-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='finalproductlistview-r0e7fc0882158b271-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-api-unique-id='finalproductlistview-r1dc1a41a733a705c-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            <KPIMetricCard title="Operational Assets" value={state.kpis?.kpi_totalActive ?? 0} subtext="Active Market Units" icon={<Package className="w-5 h-5" data-api-unique-id='finalproductlistview-r8486c3000efc9c3d-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />} loading={state.isLoadingKpis} variant="default" data-api-unique-id='finalproductlistview-rc9ec1800be596d31-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
            <KPIMetricCard title="Inactive Inventory" value={state.kpis?.kpi_totalDiscontinued ?? 0} subtext="Decommissioned SKUs" icon={<Activity className="w-5 h-5" data-api-unique-id='finalproductlistview-re09865429fc20260-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />} loading={state.isLoadingKpis} variant="muted" data-api-unique-id='finalproductlistview-r5af6238b935a7d02-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
            <KPIMetricCard title="Stock Criticality" value={state.kpis?.kpi_lowStockCount ?? 0} subtext="Under Safety Threshold" icon={<AlertTriangle className="w-5 h-5" data-api-unique-id='finalproductlistview-re09b1da26bf2b8d3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />} loading={state.isLoadingKpis} variant="warning" data-api-unique-id='finalproductlistview-rf486abd3186101b3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
            <KPIMetricCard title="Total Asset Valuation" value={`$${(state.kpis?.kpi_totalFinancialValue ?? 0).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`} subtext="Current Net Worth" icon={<DollarSign className="w-5 h-5" data-api-unique-id='finalproductlistview-r6b15b01d09575964-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />} loading={state.isLoadingKpis} variant="success" data-api-unique-id='finalproductlistview-ra5124cefd26e5437-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
          </div>
        </div>
      </section>

      {/* 3. Filtering & Search Toolbar */}
      <section className="w-full border-y border-border bg-white" data-controller-name="Search & Refinement Controls" data-api-unique-id='finalproductlistview-rc35978b241b52658-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='finalproductlistview-r654da2e0a845c5c2-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          <div className="flex flex-wrap items-center gap-3" data-api-unique-id='finalproductlistview-rd3a52580ea25a780-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            {/* Rigid Search Field */}
            <div className="flex-1 min-w-[320px] relative" data-api-unique-id='finalproductlistview-r0abb2537d8b951a5-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <Input value={state.keyword} onChange={handlers.handleKeywordChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} placeholder="Lookup by product code or nomenclature..." className="h-10 px-4 bg-muted/20 border-border focus:ring-1 focus:ring-primary w-full text-sm placeholder:text-muted-foreground/50" data-api-unique-id='finalproductlistview-r3e180b16ea8d3467-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
            </div>

            {/* Industrial Selectors */}
            <div className="flex flex-wrap items-center gap-2" data-api-unique-id='finalproductlistview-r4beaf5d503c17f7e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <Select value={state.category} onValueChange={handlers.handleCategoryChange} data-api-unique-id='finalproductlistview-rda66865fa95337e6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <SelectTrigger className="w-[160px] h-10 bg-white border-border rounded-md text-xs font-semibold shadow-none" data-api-unique-id='finalproductlistview-r1cd92edf9faf1424-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectValue placeholder="Asset Category" data-api-unique-id='finalproductlistview-r5b69b6d556af0e40-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md border-border" data-api-unique-id='finalproductlistview-r85595a5f14c1cfc6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectItem value="__ALL__" data-api-unique-id='finalproductlistview-refaf52cd255335d0-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>All Categories</SelectItem>
                  {state.categoryOptions.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='finalproductlistview-rea5dd7e148c3606e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>{cat}</SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={state.status} onValueChange={val => handlers.handleStatusChange(val as any)} data-api-unique-id='finalproductlistview-re488652d36d6c3cd-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <SelectTrigger className="w-[160px] h-10 bg-white border-border rounded-md text-xs font-semibold shadow-none" data-api-unique-id='finalproductlistview-r7cf2996913a89b41-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectValue placeholder="Status" data-api-unique-id='finalproductlistview-r3b37c6ff040b744b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md border-border" data-api-unique-id='finalproductlistview-rb700ea046cab7fdc-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectItem value="__ALL__" data-api-unique-id='finalproductlistview-rd7289a188d3eedd3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>All States</SelectItem>
                  {(Object.keys(state.STATUS_LABELS) as Array<keyof typeof state.STATUS_LABELS>).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='finalproductlistview-r322a77d1b5fdc2d1-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>{state.STATUS_LABELS[key]}</SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={state.stockLevel} onValueChange={val => handlers.handleStockLevelChange(val as StockLevelFilter)} data-api-unique-id='finalproductlistview-r771bb20fdffccc1d-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <SelectTrigger className="w-[160px] h-10 bg-white border-border rounded-md text-xs font-semibold shadow-none" data-api-unique-id='finalproductlistview-r816c2c8e6975567b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectValue placeholder="Stock Level" data-api-unique-id='finalproductlistview-re71650e823c18d82-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md border-border" data-api-unique-id='finalproductlistview-r9ae9407d5af4f80d-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  {(Object.keys(state.STOCK_FILTER_LABELS) as StockLevelFilter[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='finalproductlistview-r49b0ff0be0d6ffdc-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>{state.STOCK_FILTER_LABELS[key]}</SelectItem>)}
                </SelectContent>
              </Select>

              <div className="flex items-center gap-1.5 ml-2" data-api-unique-id='finalproductlistview-r63877fc6c3700009-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <Button onClick={handlers.handleReset} variant="outline" size="icon" className="h-10 w-10 border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors" title="Reset Environment" data-api-unique-id='finalproductlistview-r953896e337d82c41-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <RotateCcw className="w-4 h-4" data-api-unique-id='finalproductlistview-r7cfbb3ea4711d1d9-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </Button>
                <Button variant="secondary" className="h-10 bg-secondary text-secondary-foreground hover:bg-secondary/80 text-xs font-bold px-4 gap-2" disabled data-api-unique-id='finalproductlistview-ra2a97b42996ce714-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <Download className="w-4 h-4" data-api-unique-id='finalproductlistview-ra260871b664f1fe6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                  CSV Export
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Data Matrix Section */}
      <section className="w-full" data-controller-name="Product Data Grid" data-api-unique-id='finalproductlistview-r2491ea774c83c445-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='finalproductlistview-r66847ae54f7b9752-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          <Card className="border-border shadow-md overflow-hidden bg-white" data-api-unique-id='finalproductlistview-r901923e2acbd262e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            <Table data-api-unique-id='finalproductlistview-r4e169362f7bd0f8e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <TableHeader className="bg-muted/30" data-api-unique-id='finalproductlistview-r07dce167c30a3726-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id='finalproductlistview-r087db6913351a682-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <TableHead className="w-[120px] h-12 text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground pl-6" data-api-unique-id='finalproductlistview-r93590fd4f17773f2-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>ID Code</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground" data-api-unique-id='finalproductlistview-rf265bac3fee46b7a-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Product Specification</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground" data-api-unique-id='finalproductlistview-r692259a82287d086-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Classification</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground text-right" data-api-unique-id='finalproductlistview-rae3d1027207af32b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Price / Net Value</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground text-right" data-api-unique-id='finalproductlistview-r7abbc5d94022098f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Current Qty</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground text-center" data-api-unique-id='finalproductlistview-r60a2c8a6f9296123-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Health</TableHead>
                  <TableHead className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground text-center" data-api-unique-id='finalproductlistview-r55d851c6d124dd73-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Status</TableHead>
                  <TableHead className="w-[100px] h-12 text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground text-right pr-6" data-api-unique-id='finalproductlistview-re5605ceefd46f5b0-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='finalproductlistview-r4153a997fb23d8b6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                {state.isLoadingList ? Array.from({
                length: 6
              }).map((_, index) => <TableRow key={index} className="border-b border-border" data-api-unique-id='finalproductlistview-r1eeb841dc919c7d0-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                      <TableCell colSpan={8} className="py-4 px-6" data-api-unique-id='finalproductlistview-r4fb10062d6e4b450-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'><Skeleton className="h-4 w-full bg-muted" data-api-unique-id='finalproductlistview-r7feb606a6893588e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1' /></TableCell>
                    </TableRow>) : state.list.length === 0 ? <TableRow data-api-unique-id='finalproductlistview-rb9aee83b23005da9-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                    <TableCell colSpan={8} className="h-48 text-center text-muted-foreground font-medium italic" data-api-unique-id='finalproductlistview-rd98dd9bfd9140a9c-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                      Zero records match your current filter parameters.
                    </TableCell>
                  </TableRow> : state.list.map((item, index) => <TableRow key={item.finalproduct_id} className="group hover:bg-accent/30 transition-all border-b border-border" data-api-unique-id='finalproductlistview-r543b8c49665232df-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                      <TableCell className="pl-6 font-mono text-[11px] font-bold text-primary/80" data-api-unique-id='finalproductlistview-ra8351629f3f269e3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        {item.finalproduct_productCode}
                      </TableCell>
                      <TableCell className="py-4" data-api-unique-id='finalproductlistview-r35c05210cc1a8324-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <div className="flex flex-col" data-api-unique-id='finalproductlistview-r3875802751d4345c-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          <span className="text-sm font-bold text-foreground line-clamp-1" data-api-unique-id='finalproductlistview-r46d2372ca33b3455-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>{item.finalproduct_name}</span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id='finalproductlistview-ra90e0148d7195acd-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <span className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground/70 bg-muted/50 px-2 py-0.5 rounded" data-api-unique-id='finalproductlistview-r9c42390b5197df25-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          {item.finalproduct_category || 'N/A'}
                        </span>
                      </TableCell>
                      <TableCell className="text-right" data-api-unique-id='finalproductlistview-r2c66ea33bd380255-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <div className="flex flex-col items-end" data-api-unique-id='finalproductlistview-rb20ead266f2a09ad-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          <span className="text-xs font-mono text-muted-foreground" data-api-unique-id='finalproductlistview-r3436511306dfddb7-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>${item.finalproduct_unitPrice.toFixed(2)}</span>
                          <span className="text-sm font-mono font-bold text-foreground" data-api-unique-id='finalproductlistview-r0cc04640712f4ce3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>${item.finalproduct_totalValue.toLocaleString()}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right" data-api-unique-id='finalproductlistview-r705f820e0ba0ffc7-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <div className="flex flex-col items-end" data-api-unique-id='finalproductlistview-r9b9f039770b57310-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          <span className={`text-sm font-mono font-bold ${item.finalproduct_quantity <= item.finalproduct_lowStockThreshold ? 'text-destructive' : 'text-foreground'}`} data-api-unique-id='finalproductlistview-rbe534795a8a04c1c-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                            {item.finalproduct_quantity.toFixed(2)}
                          </span>
                          <span className="text-[10px] font-mono text-muted-foreground/60" data-api-unique-id='finalproductlistview-r0c5fc2fa44a13256-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>Min: {item.finalproduct_lowStockThreshold.toFixed(0)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center" data-api-unique-id='finalproductlistview-r4c682ba5696a0f9a-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <Badge className={`
                            h-5 text-[10px] px-2 font-black border-none shadow-none
                            ${item.finalproduct_stockHealth === 'NORMAL' ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}
                          `} data-api-unique-id='finalproductlistview-r1d3d293d404eebda-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          {state.STOCK_LEVEL_LABELS[item.finalproduct_stockHealth]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center" data-api-unique-id='finalproductlistview-r36b5e0423ead24b4-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <Badge variant="outline" className={`
                            h-5 text-[10px] px-2 font-black border-2
                            ${item.finalproduct_status === 'ACTIVE' ? 'border-primary/20 text-primary' : 'border-muted text-muted-foreground'}
                          `} data-api-unique-id='finalproductlistview-rfecd960a8a8aaaf8-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          {state.STATUS_LABELS[item.finalproduct_status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-right" data-api-unique-id='finalproductlistview-r4e2e1cc32c4b0688-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                        <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='finalproductlistview-r20fe4a34b9e225fc-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                          <Button onClick={() => handlers.handleView(item.finalproduct_id)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-white hover:text-primary border border-transparent hover:border-border" data-api-unique-id='finalproductlistview-r5278684a059ed22b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                            <Eye className="w-4 h-4" data-api-unique-id='finalproductlistview-ra8eb73977d0c1c1f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1' />
                          </Button>
                          <Button onClick={() => handlers.handleEdit(item.finalproduct_id)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-white hover:text-primary border border-transparent hover:border-border" data-api-unique-id='finalproductlistview-r266e36963c4c3adb-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1'>
                            <Edit3 className="w-4 h-4" data-api-unique-id='finalproductlistview-r8f5e8d2f1da72cd9-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' data-api-in-loop='1' />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </Card>
        </div>
      </section>

      {/* 5. Pagination & Control Footer */}
      <section className="w-full border-t border-border bg-white" data-controller-name="Pagination & Footer Navigation" data-api-unique-id='finalproductlistview-rceef240be7290be1-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='finalproductlistview-re1e09f1bec7d3fa7-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='finalproductlistview-rbee9343bb6b8d3f6-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            <div className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest" data-api-unique-id='finalproductlistview-r9eaf9791a43f342a-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              Records <span className="text-foreground" data-api-unique-id='finalproductlistview-rebef4c5df60911fb-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>{state.startRecord}</span>—<span className="text-foreground" data-api-unique-id='finalproductlistview-r08c8577774011eb5-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>{state.endRecord}</span> of <span className="text-foreground" data-api-unique-id='finalproductlistview-rfe0487e4f0982891-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>{state.total}</span> entries
            </div>
            
            <div className="flex items-center gap-8" data-api-unique-id='finalproductlistview-r90965b2752994ca7-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
              <div className="flex items-center gap-3" data-api-unique-id='finalproductlistview-r333f4d14e9babacb-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <span className="text-[10px] font-black uppercase tracking-tighter text-muted-foreground/40" data-api-unique-id='finalproductlistview-r62f00d060abdc805-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>Density</span>
                <Select value={state.pageSize.toString()} onValueChange={handlers.handlePageSizeChange} data-api-unique-id='finalproductlistview-r3dfef75f6be832c2-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <SelectTrigger className="w-[72px] h-8 text-xs font-bold bg-muted/20 border-border" data-api-unique-id='finalproductlistview-r380a523adb93a6f5-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                    <SelectValue data-api-unique-id='finalproductlistview-r19384f63ad0ec280-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='finalproductlistview-r2a9e0c4e7409c2ba-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                    <SelectItem value="20" data-api-unique-id='finalproductlistview-r94b699ec05a98d0f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>20</SelectItem>
                    <SelectItem value="50" data-api-unique-id='finalproductlistview-rb2afa548353f0f84-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>50</SelectItem>
                    <SelectItem value="100" data-api-unique-id='finalproductlistview-r30c71a4db7e99ddc-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2" data-api-unique-id='finalproductlistview-rf9e16c1e90df85b3-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                <Button onClick={() => handlers.setPage(p => Math.max(1, p - 1))} disabled={state.page <= 1 || state.isLoadingList} variant="outline" size="sm" className="h-8 w-8 p-0 border-border" data-api-unique-id='finalproductlistview-ra6315debbcec285a-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='finalproductlistview-rd04edba5d5baeb0b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </Button>
                
                <div className="flex items-center gap-1.5 h-8 px-4 rounded-md border border-border bg-muted/30 text-xs font-black" data-api-unique-id='finalproductlistview-rb3bc1b44f6845a22-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <span className="text-primary" data-api-unique-id='finalproductlistview-r8b3243eed12c2d5f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>{state.page}</span>
                  <span className="text-muted-foreground/30" data-api-unique-id='finalproductlistview-r5e5b7647dde876fa-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>/</span>
                  <span className="text-muted-foreground" data-api-unique-id='finalproductlistview-rb5c0f74864ed75cc-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>{state.totalPages}</span>
                </div>
                
                <Button onClick={() => handlers.setPage(p => Math.min(state.totalPages, p + 1))} disabled={state.page >= state.totalPages || state.isLoadingList} variant="outline" size="sm" className="h-8 w-8 p-0 border-border" data-api-unique-id='finalproductlistview-r12d2fdff4d2da81b-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='finalproductlistview-r16f53cf5aa0f2805-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};

/**
 * High-Density KPI Card
 */
const KPIMetricCard = ({
  title,
  value,
  subtext,
  icon,
  variant = 'default',
  loading = false
}: {
  title: string;
  value: string | number;
  subtext: string;
  icon: React.ReactNode;
  variant?: 'default' | 'warning' | 'success' | 'muted';
  loading?: boolean;
}) => {
  const variantStyles = {
    default: "text-primary bg-primary/10",
    muted: "text-muted-foreground bg-muted",
    warning: "text-destructive bg-destructive/10",
    success: "text-success bg-success/10"
  };
  const textStyles = {
    default: "text-foreground",
    muted: "text-muted-foreground",
    warning: "text-destructive",
    success: "text-success"
  };
  return <Card className="border-border shadow-sm bg-white group hover:border-primary/50 transition-all duration-300" data-api-unique-id='finalproductlistview-r976bd5a7bc36335e-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 px-5 pt-5" data-api-unique-id='finalproductlistview-rca61670130d09894-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground/60" data-api-unique-id='finalproductlistview-rf46690d2c2bb5ef8-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          {title}
        </CardTitle>
        <div className={`p-2 rounded-md transition-colors ${variantStyles[variant]}`} data-api-unique-id='finalproductlistview-rb8fa1c9bd1171d99-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5" data-api-unique-id='finalproductlistview-r7141c62a239d9647-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
        {loading ? <Skeleton className="h-9 w-28 bg-muted/50" data-api-unique-id='finalproductlistview-r5403b66e7b87220f-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView' /> : <div className={`text-2xl font-extrabold font-display tracking-tight leading-none ${textStyles[variant]}`} data-api-unique-id='finalproductlistview-rab27746758de2064-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
            {value}
          </div>}
        <p className="text-[10px] font-bold text-muted-foreground/40 mt-1.5 uppercase tracking-tighter" data-api-unique-id='finalproductlistview-rf81c3b16adeb3d90-s1108652380' data-api-unique-page-name='src/backend/components/FinalProductListView'>
          {subtext}
        </p>
      </CardContent>
    </Card>;
};
export default FinalProductListView;