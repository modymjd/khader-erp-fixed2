'use client';

import React from 'react';
import { Plus, Download, Search, RotateCcw, MoreHorizontal, ChevronLeft, ChevronRight, ClipboardList, Activity, CheckCircle2, XCircle, Calendar, Layers, ArrowRight } from 'lucide-react';
import type { ProductionStatus } from '@/backend/actions/ProductionOrderList';
import type { ProductionOrderListState, ProductionOrderListHandlers } from '@/backend/hooks/useProductionOrderList';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';

// Status styling mapping strictly following contrast rules
const STATUS_CONFIG: Record<ProductionStatus, {
  label: string;
  badgeClass: string;
  icon: React.ReactNode;
}> = {
  PLANNED: {
    label: 'Planned',
    badgeClass: 'bg-secondary text-secondary-foreground',
    icon: <ClipboardList className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='productionorderlistview-rd32104067af0c5b8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
  },
  IN_PROGRESS: {
    label: 'In Progress',
    badgeClass: 'bg-accent text-accent-foreground border border-accent-foreground/10',
    icon: <Activity className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='productionorderlistview-rce51331b9db6023c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
  },
  COMPLETED: {
    label: 'Completed',
    badgeClass: 'bg-primary text-primary-foreground',
    icon: <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='productionorderlistview-r4b9afab76fe1a8e7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
  },
  CANCELLED: {
    label: 'Cancelled',
    badgeClass: 'bg-destructive text-destructive-foreground',
    icon: <XCircle className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='productionorderlistview-rbdbb6eaee4754f6f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
  }
};
interface Props {
  state: ProductionOrderListState;
  handlers: ProductionOrderListHandlers;
}
export const ProductionOrderListView = ({
  state,
  handlers
}: Props) => {
  const {
    searchInput,
    filter,
    pagination,
    loading,
    summaryLoading,
    products,
    list,
    total,
    summary
  } = state;
  const {
    setSearchInput,
    triggerSearch,
    handleFilterChange,
    resetFilters,
    handlePageChange,
    handlePageSizeChange,
    handleExport,
    navigateToCreate,
    navigateToDetail,
    navigateToEdit
  } = handlers;
  return <div className="flex flex-col min-h-screen bg-background text-foreground font-body" data-api-unique-id='productionorderlistview-ra303fc500abbaa14-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
      {/* SECTION: PAGE HEADER */}
      <section className="w-full border-b bg-white" data-controller-name="Page Header & Global Actions" data-api-unique-id='productionorderlistview-ra89d63a168e3638e-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='productionorderlistview-r929da7c1f11028c5-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='productionorderlistview-r244fcedc04616f4f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            <div className="space-y-1" data-api-unique-id='productionorderlistview-r08f6c39ea538be1c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              <nav className="flex items-center text-xs font-medium uppercase tracking-wider text-muted-foreground" data-api-unique-id='productionorderlistview-rb0364ed8853644b8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <span data-api-unique-id='productionorderlistview-r05d549bab6cd0926-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Production</span>
                <span className="mx-2 opacity-50" data-api-unique-id='productionorderlistview-r91856d82887fb3ee-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>/</span>
                <span className="text-primary" data-api-unique-id='productionorderlistview-ra71d6865aa2433a8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Order Management</span>
              </nav>
              <h1 className="text-2xl font-bold font-header tracking-tight text-slate-900" data-api-unique-id='productionorderlistview-r7248fc9fd4c0a1d7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Production Orders</h1>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='productionorderlistview-r133c79df19c798e2-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              <Button variant="outline" onClick={handleExport} className="h-10 px-4 flex items-center gap-2 border-slate-200 hover:bg-slate-50 transition-all" data-api-unique-id='productionorderlistview-rc1b52fb58a4d69ef-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Download className="w-4 h-4" data-api-unique-id='productionorderlistview-r0f3783e17611b704-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <span data-api-unique-id='productionorderlistview-r4854df496ec7d43f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Export Data</span>
              </Button>
              <Button variant="default" onClick={navigateToCreate} className="h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm flex items-center gap-2 transition-all" data-api-unique-id='productionorderlistview-r67b09835da45022c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Plus className="w-4 h-4" data-api-unique-id='productionorderlistview-r3d4350f9244b80cf-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <span data-api-unique-id='productionorderlistview-r0a7eae0e50d4f874-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Create Order</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PERFORMANCE METRICS */}
      <section className="w-full bg-slate-50/50 border-b" data-controller-name="Performance Metrics" data-api-unique-id='productionorderlistview-r24932aee5eabaea6-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='productionorderlistview-r0c3d33f1158108c4-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='productionorderlistview-rd8a3d61993c18728-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            {summaryLoading ? Array.from({
            length: 4
          }).map((_, index) => <Skeleton key={index} className="h-28 w-full rounded-lg bg-slate-200/50" data-api-unique-id='productionorderlistview-r7eea22f96fe3837e-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' />) : <>
                <KPICard title="Planned Orders" count={summary.planned_count} subText={`${summary.planned_volume.toLocaleString()} units projected`} icon={<ClipboardList className="w-5 h-5 text-slate-500" data-api-unique-id='productionorderlistview-r3ece048032a17aef-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />} data-api-unique-id='productionorderlistview-rc8b195b1a5098f20-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <KPICard title="Active Production" count={summary.inProgress_count} subText={`${summary.inProgress_volume.toLocaleString()} units in line`} icon={<Activity className="w-5 h-5 text-blue-600" data-api-unique-id='productionorderlistview-rb8655d5dc75c33cf-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />} accent data-api-unique-id='productionorderlistview-rf1a45f64877da173-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <KPICard title="Fulfilled" count={summary.completed_count} subText={`${summary.completed_volume.toLocaleString()} units verified`} icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" data-api-unique-id='productionorderlistview-rc6eebd87d546aa7c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />} data-api-unique-id='productionorderlistview-rdea511d2a4655a31-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <KPICard title="Rejected/Cancelled" count={summary.cancelled_count} subText={`${summary.cancelled_volume.toLocaleString()} units loss`} icon={<XCircle className="w-5 h-5 text-rose-600" data-api-unique-id='productionorderlistview-r2bb48985012ad94a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />} data-api-unique-id='productionorderlistview-r968e321a33ffa71a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
              </>}
          </div>
        </div>
      </section>

      {/* SECTION: FILTER TOOLBAR */}
      <section className="w-full bg-white border-b sticky top-0 z-20 shadow-sm" data-controller-name="Order Filtering" data-api-unique-id='productionorderlistview-rc66b6322ed0f129a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='productionorderlistview-r985f96ef3a50c6b7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id='productionorderlistview-r78cefd794f42ad55-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='productionorderlistview-r063b08a1441e3460-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              {/* Search Group */}
              <div className="flex items-center border rounded-md focus-within:ring-2 focus-within:ring-primary/20 transition-all bg-white group" data-api-unique-id='productionorderlistview-rd04c1ce21f35d4b5-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Input className="w-56 h-10 border-0 focus-visible:ring-0 px-4 placeholder:text-slate-400" placeholder="Order ID..." value={searchInput} onChange={e => setSearchInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && triggerSearch()} data-api-unique-id='productionorderlistview-r5efaeaa75c060d8f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 border-l rounded-none hover:bg-slate-50" onClick={triggerSearch} data-api-unique-id='productionorderlistview-r3b9686b45cdb5417-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <Search className="w-4 h-4 text-slate-500" data-api-unique-id='productionorderlistview-r6b80479884d08214-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                </Button>
              </div>

              {/* Product Select */}
              <div className="w-52 shrink-0" data-api-unique-id='productionorderlistview-re62b2c816771f433-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Select value={filter.productId || "ALL"} onValueChange={val => handleFilterChange('productId', val === 'ALL' ? '' : val)} data-api-unique-id='productionorderlistview-r94efd45a7ce3fbad-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <SelectTrigger className="h-10 border-slate-200 bg-white px-3" data-api-unique-id='productionorderlistview-re4d02c35302efffd-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectValue placeholder="All Products" data-api-unique-id='productionorderlistview-rf61fef63f56cd724-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='productionorderlistview-rc8d40156859090ee-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectItem value="ALL" data-api-unique-id='productionorderlistview-r8c7f8cbada36ee36-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>All Products</SelectItem>
                    {products.map((p, index) => <SelectItem key={p.product_id} value={p.product_id} className="rounded-md" data-api-unique-id='productionorderlistview-r67cbe69e50e1b6e1-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' data-api-bind-info={`products-${index}-product_name`} data-api-map-var-name='p'>
                        {p.product_name}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Select */}
              <div className="w-44 shrink-0" data-api-unique-id='productionorderlistview-r6a5bb834358dcb70-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Select value={filter.status || "ALL"} onValueChange={val => handleFilterChange('status', val === 'ALL' ? '' : val as ProductionStatus)} data-api-unique-id='productionorderlistview-r7c0d6f9588904125-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <SelectTrigger className="h-10 border-slate-200 bg-white px-3" data-api-unique-id='productionorderlistview-r0f6289356af2acae-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectValue placeholder="All Status" data-api-unique-id='productionorderlistview-r20cccf85e56288ba-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='productionorderlistview-rbf558ea86017ae12-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectItem value="ALL" data-api-unique-id='productionorderlistview-rb022d3ecb93f353a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>All Status</SelectItem>
                    {Object.entries(STATUS_CONFIG).map(([key, config], index) => <SelectItem key={key} value={key} className="rounded-md" data-api-unique-id='productionorderlistview-r09f8d6fca8914271-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{config.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Date Range */}
              <div className="flex items-center gap-2" data-api-unique-id='productionorderlistview-raabcde95071196a2-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Input type="date" className="h-10 w-40 border-slate-200 bg-white px-3" value={filter.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='productionorderlistview-r7e2cfaef46a29e4f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <span className="text-slate-400 font-medium" data-api-unique-id='productionorderlistview-r6974302a1721249d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>to</span>
                <Input type="date" className="h-10 w-40 border-slate-200 bg-white px-3" value={filter.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='productionorderlistview-r782d5b7441d46b05-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
              </div>
            </div>

            <Button variant="ghost" onClick={resetFilters} className="h-10 text-slate-500 hover:text-slate-900 hover:bg-slate-100 px-4 flex items-center gap-2" data-api-unique-id='productionorderlistview-r867a9ae1f2ed075b-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              <RotateCcw className="w-4 h-4" data-api-unique-id='productionorderlistview-r0a3b30b0e2e7a8ef-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
              <span data-api-unique-id='productionorderlistview-rbb928bc0b84b3cb7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Reset</span>
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION: DATA GRID */}
      <section className="flex-1 w-full bg-slate-50/30" data-controller-name="Order Management List" data-api-unique-id='productionorderlistview-rc2d95f8785a9ac12-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='productionorderlistview-rd2373bf96449c129-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <Card className="border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white" data-api-unique-id='productionorderlistview-ra199783d4c88d471-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            {loading ? <div className="p-12 space-y-4" data-api-unique-id='productionorderlistview-rcd1fd6c77ab9f357-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Skeleton className="h-12 w-full rounded-md" data-api-unique-id='productionorderlistview-r9c8d5f91e8ccfade-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <Skeleton className="h-12 w-full rounded-md" data-api-unique-id='productionorderlistview-r2eab7bd89ba2247c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <Skeleton className="h-12 w-full rounded-md" data-api-unique-id='productionorderlistview-r77b0f261a666681e-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                <Skeleton className="h-12 w-full rounded-md" data-api-unique-id='productionorderlistview-r8ed96d4f8a850954-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
              </div> : list.length === 0 ? <div className="flex flex-col items-center justify-center py-32 text-slate-400" data-api-unique-id='productionorderlistview-r825ec4ab5b1c0e4c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6" data-api-unique-id='productionorderlistview-r4d608b2302982e81-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <Layers className="w-8 h-8 opacity-40" data-api-unique-id='productionorderlistview-rcad72932bcb45a18-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1" data-api-unique-id='productionorderlistview-red466872258f2595-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>No Orders Found</h3>
                <p className="text-sm max-w-[320px] text-center mb-6" data-api-unique-id='productionorderlistview-r0dc8072690863cae-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>We couldn't find any production orders matching your current filter criteria.</p>
                <Button variant="outline" onClick={resetFilters} className="border-slate-300" data-api-unique-id='productionorderlistview-ra693dacb6e502eb0-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  Clear All Filters
                </Button>
              </div> : <div className="overflow-x-auto" data-api-unique-id='productionorderlistview-r3a5f158eb9d4924a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Table data-api-unique-id='productionorderlistview-r4a879c83534553af-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <TableHeader className="bg-slate-50/80" data-api-unique-id='productionorderlistview-r6d9e04760f32ef3f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <TableRow className="border-b border-slate-200" data-api-unique-id='productionorderlistview-rfa71021c0fb65971-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest" data-api-unique-id='productionorderlistview-rd9b3de6610aadb4c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Order Reference</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest" data-api-unique-id='productionorderlistview-r2535e32618b2b596-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Product Information</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest" data-api-unique-id='productionorderlistview-radfe7e3ade89e1d4-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Process Status</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest text-right" data-api-unique-id='productionorderlistview-r37feb0a348a9dcf8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Planned</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest text-right" data-api-unique-id='productionorderlistview-ra6fe4351ef988cda-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Produced</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest text-right" data-api-unique-id='productionorderlistview-rad3b10fab2cfc1f8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Defects</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest" data-api-unique-id='productionorderlistview-rd5d285d1df2e7c24-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Schedule</TableHead>
                      <TableHead className="py-4 px-6 font-bold text-slate-800 uppercase text-[10px] tracking-widest text-center" data-api-unique-id='productionorderlistview-rcd1cadf59df9ce44-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='productionorderlistview-rda1a57db165c7fe9-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    {list.map((row, index) => <TableRow key={row.productionOrder_id} className="group border-b border-slate-100 hover:bg-slate-50/80 transition-all duration-200" data-api-unique-id='productionorderlistview-ra77edd73f03c2dab-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                        <TableCell className="py-4 px-6 font-mono text-sm font-semibold text-primary hover:underline cursor-pointer decoration-2 underline-offset-4" onClick={() => navigateToDetail(row.productionOrder_id)} data-api-unique-id='productionorderlistview-rb12a5b46479048b6-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-productionOrder_code`} data-api-map-var-name='row'>
                          {row.productionOrder_code}
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='productionorderlistview-r2da071a802367447-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                          <div className="font-medium text-slate-900 max-w-[220px] truncate" data-api-unique-id='productionorderlistview-r3d6d12180b1c2a55-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-product_name`} data-api-map-var-name='row'>{row.product_name}</div>
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='productionorderlistview-r566e9f2989807d70-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                          <Badge className={`px-2.5 py-0.5 inline-flex items-center text-[11px] font-bold rounded-full shadow-none ${STATUS_CONFIG[row.productionOrder_status].badgeClass}`} data-api-unique-id='productionorderlistview-rb12e9057d6a5c12a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                            {STATUS_CONFIG[row.productionOrder_status].icon}
                            {STATUS_CONFIG[row.productionOrder_status].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono text-slate-600" data-api-unique-id='productionorderlistview-r69763dc1f6ef8828-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{row.productionOrder_plannedQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono font-bold text-slate-900" data-api-unique-id='productionorderlistview-r5e7415582790b6d7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{row.productionOrder_producedQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono text-destructive font-medium" data-api-unique-id='productionorderlistview-rb7f520fba3f7208a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{row.productionOrder_wasteQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='productionorderlistview-rddc45d53eeeb3874-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-1" data-api-unique-id='productionorderlistview-rd6457f8b9af528e7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500" data-api-unique-id='productionorderlistview-ree6116a1364f8fad-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                              <Calendar className="w-3 h-3" data-api-unique-id='productionorderlistview-r0a1ca4c081895f98-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' />
                              <span data-api-unique-id='productionorderlistview-rc21f2843e982e3cf-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{row.productionOrder_date.split('T')[0]}</span>
                            </div>
                            {row.productionOrder_completionDate && <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase" data-api-unique-id='productionorderlistview-r2899dc7d66e6bee7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                                <ArrowRight className="w-3 h-3" data-api-unique-id='productionorderlistview-rb0fecdec411f692d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' />
                                <span data-api-unique-id='productionorderlistview-r839c97c43374bd3d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>{row.productionOrder_completionDate.split('T')[0]}</span>
                              </div>}
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6 text-center" data-api-unique-id='productionorderlistview-rd05dd5d448dfb9db-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                          <DropdownMenu data-api-unique-id='productionorderlistview-r47e9a240f6e454a0-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                            <DropdownMenuTrigger asChild data-api-unique-id='productionorderlistview-rdb3c1055cd3a9d38-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900 hover:bg-white border hover:border-slate-200" data-api-unique-id='productionorderlistview-rd55f16fb7b41bf75-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                                <MoreHorizontal className="w-4 h-4" data-api-unique-id='productionorderlistview-r5e3213d9e37a6a73-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1' />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 p-1" data-api-unique-id='productionorderlistview-r7ac1e6afc9d68696-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                              <DropdownMenuItem className="cursor-pointer py-2 px-3 rounded-md text-sm font-medium focus:bg-slate-50 focus:text-primary" onClick={() => navigateToDetail(row.productionOrder_id)} data-api-unique-id='productionorderlistview-rb05953cdc154bf37-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                                Full Detailed View
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer py-2 px-3 rounded-md text-sm font-medium focus:bg-slate-50 focus:text-primary" onClick={() => navigateToEdit(row.productionOrder_id)} data-api-unique-id='productionorderlistview-r349687b7b639751d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' data-api-in-loop='1'>
                                Modify Order
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
              </div>}
          </Card>
        </div>
      </section>

      {/* SECTION: PAGINATION */}
      <section className="w-full bg-white border-t py-4" data-controller-name="Pagination Navigation" data-api-unique-id='productionorderlistview-r3a5b3a7f06fb25df-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="container mx-auto px-8" data-api-unique-id='productionorderlistview-r1299e1c805f1de03-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6" data-api-unique-id='productionorderlistview-rc69faa609679dae5-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            <div className="text-sm font-medium text-slate-500" data-api-unique-id='productionorderlistview-r3682696eba80e488-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              Displaying <span className="text-slate-900 font-bold" data-api-unique-id='productionorderlistview-r7328680a9b764b07-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>{(pagination.page - 1) * pagination.pageSize + 1}</span> to <span className="text-slate-900 font-bold" data-api-unique-id='productionorderlistview-r75fe7ba4c66ec893-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>{Math.min(pagination.page * pagination.pageSize, total)}</span> of <span className="text-slate-900 font-bold" data-api-unique-id='productionorderlistview-r794d964f349d7af7-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>{total}</span> records
            </div>

            <div className="flex items-center gap-8" data-api-unique-id='productionorderlistview-r2d0e795b5bf20e57-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              <div className="flex items-center gap-3" data-api-unique-id='productionorderlistview-r07c8a6d894c24510-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400" data-api-unique-id='productionorderlistview-rd772a0b8a9eb5014-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>View</span>
                <Select value={String(pagination.pageSize)} onValueChange={val => handlePageSizeChange(Number(val))} data-api-unique-id='productionorderlistview-r06b02b3e1227658d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <SelectTrigger className="w-20 h-9 border-slate-200 bg-white font-mono text-xs" data-api-unique-id='productionorderlistview-r6cf862d6315a3393-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectValue data-api-unique-id='productionorderlistview-rc264f492ed71ca92-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='productionorderlistview-r30732287e28677c8-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                    <SelectItem value="10" className="rounded-md" data-api-unique-id='productionorderlistview-r272a692250a0a42a-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>10</SelectItem>
                    <SelectItem value="20" className="rounded-md" data-api-unique-id='productionorderlistview-rf94031fc7a1cac51-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>20</SelectItem>
                    <SelectItem value="50" className="rounded-md" data-api-unique-id='productionorderlistview-r95a055d5288a71a2-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-1" data-api-unique-id='productionorderlistview-r5ce978b0af38d11e-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                <Button variant="outline" size="sm" className="h-9 px-3 border-slate-200 hover:bg-slate-50" disabled={pagination.page <= 1} onClick={() => handlePageChange(pagination.page - 1)} data-api-unique-id='productionorderlistview-r0d1901157edcb34d-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='productionorderlistview-r7034ef6e83b1e9c9-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                </Button>
                <div className="flex items-center px-4 h-9 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-700 mx-1" data-api-unique-id='productionorderlistview-r7b744d249359c09e-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  Page {pagination.page} / {Math.max(1, Math.ceil(total / pagination.pageSize))}
                </div>
                <Button variant="outline" size="sm" className="h-9 px-3 border-slate-200 hover:bg-slate-50" disabled={pagination.page >= Math.ceil(total / pagination.pageSize)} onClick={() => handlePageChange(pagination.page + 1)} data-api-unique-id='productionorderlistview-r412c25957053aa21-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='productionorderlistview-r7878e32d8796590c-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};

/**
 * KPI Card Sub-component
 */
function KPICard({
  title,
  count,
  subText,
  icon,
  accent = false
}: {
  title: string;
  count: number;
  subText: string;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return <Card className={`border-slate-200 shadow-sm transition-all duration-300 hover:translate-y-[-2px] ${accent ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/5' : 'bg-white'}`} data-api-unique-id='productionorderlistview-r394659eb68f56e26-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
      <CardContent className="p-6" data-api-unique-id='productionorderlistview-r69f8a15d8e2c45ae-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
        <div className="flex items-start justify-between" data-api-unique-id='productionorderlistview-re43fdfc9e57afead-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
          <div className="space-y-3" data-api-unique-id='productionorderlistview-rdd399c581bc7afb2-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400" data-api-unique-id='productionorderlistview-reb75f3fcbfdfca29-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>{title}</p>
            <div className="flex items-baseline gap-2" data-api-unique-id='productionorderlistview-ra2f99013a66fc42f-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
              <span className="text-3xl font-bold font-header tracking-tighter text-slate-900" data-api-unique-id='productionorderlistview-r81b236b57fdf6c67-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
                {count.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-slate-400" data-api-unique-id='productionorderlistview-rc10f1e4c6821df1b-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>units</span>
            </div>
            <p className="text-xs font-medium text-slate-500" data-api-unique-id='productionorderlistview-r17305fcd300c0d65-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>{subText}</p>
          </div>
          <div className={`p-2.5 rounded-lg ${accent ? 'bg-primary/10 text-primary' : 'bg-slate-100'}`} data-api-unique-id='productionorderlistview-r54a447f18a949df3-s3348640195' data-api-unique-page-name='src/backend/components/ProductionOrderListView'>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>;
}
export default ProductionOrderListView;