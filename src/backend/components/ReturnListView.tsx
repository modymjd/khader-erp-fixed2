'use client';

import React from 'react';
import type { ReturnType, ReturnStatus } from '@/backend/actions/ReturnList';
import type { ReturnListState, ReturnListHandlers } from '@/backend/hooks/useReturnList';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Eye, FileEdit, FileText, FilterX, Plus, LayoutDashboard, Box, TrendingUp, Download, Calendar } from 'lucide-react';
interface Props {
  state: ReturnListState;
  handlers: ReturnListHandlers;
}
export const ReturnListView = ({
  state,
  handlers
}: Props) => {
  // Semantic status mapping following contrast constraints
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return 'bg-secondary text-secondary-foreground border-border';
      case 'PROCESSED':
        return 'bg-primary text-primary-foreground border-transparent';
      case 'CANCELLED':
        return 'bg-destructive text-destructive-foreground border-transparent';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='returnlistview-rfcc81aadaa8924f5-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
      {/* SECTION 1: Header & KPIs */}
      <section className="border-b border-border bg-card" data-controller-name="Return Summary Dashboard" data-api-unique-id='returnlistview-r9e74428783b22547-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='returnlistview-r4b101a5b99b4d157-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" data-api-unique-id='returnlistview-r68d11b976fe44e09-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
            {/* Identity & Breadcrumb */}
            <div className="space-y-2" data-api-unique-id='returnlistview-r450712ca13bd2d2c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <nav className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em]" data-api-unique-id='returnlistview-r3197938db86eb370-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <span className="hover:text-foreground transition-colors cursor-default" data-api-unique-id='returnlistview-r6382a5c329e52ca1-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Inventory</span>
                <span className="h-1 w-1 rounded-full bg-border" data-api-unique-id='returnlistview-r12db97881c533a24-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                <span className="text-primary" data-api-unique-id='returnlistview-r7cd2294620631d16-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Returns Archive</span>
              </nav>
              <h1 className="font-header text-4xl font-extrabold tracking-tight text-foreground" data-api-unique-id='returnlistview-r051663b9fc380638-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                Returns Management
              </h1>
              <p className="text-sm text-muted-foreground max-w-md" data-api-unique-id='returnlistview-r1c022833253202d8-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                Monitor logistics flow, reconcile financial impacts, and manage customer return cycles.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 w-full lg:w-auto" data-api-unique-id='returnlistview-r89d1a5eddcfabbcb-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Card className="flex items-center gap-4 px-5 py-4 border-border bg-muted/20 shadow-none" data-api-unique-id='returnlistview-r257ef0eb0a327559-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground" data-api-unique-id='returnlistview-r2bade73b07e48844-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <FileText className="h-6 w-6" data-api-unique-id='returnlistview-r3942135cf0f93dd0-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </div>
                <div className="min-w-[120px]" data-api-unique-id='returnlistview-rd1a35c524145d267-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider" data-api-unique-id='returnlistview-rc3b2faaee578a1c7-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Pending Drafts</p>
                  <p className="text-2xl font-bold font-display leading-none mt-1" data-api-unique-id='returnlistview-rff4e4deefdedabee-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>{state.pendingDrafts}</p>
                </div>
              </Card>

              <Card className="flex items-center gap-4 px-5 py-4 border-border bg-muted/20 shadow-none" data-api-unique-id='returnlistview-rdd72fa57908cf96e-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground" data-api-unique-id='returnlistview-raace13ce19cd6813-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <TrendingUp className="h-6 w-6" data-api-unique-id='returnlistview-r57c74eae19088b56-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </div>
                <div className="min-w-[120px]" data-api-unique-id='returnlistview-r49475bf00cf960a2-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider" data-api-unique-id='returnlistview-rcd4d7007903f2692-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Financial Impact</p>
                  <p className="text-2xl font-bold font-display leading-none mt-1" data-api-unique-id='returnlistview-rf605246462d398c7-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                    ${state.processedImpact.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </p>
                </div>
              </Card>

              <Card className="flex items-center gap-4 px-5 py-4 border-border bg-muted/20 shadow-none" data-api-unique-id='returnlistview-r8edc1d3ed538e85d-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground" data-api-unique-id='returnlistview-r4131b29bdba42eed-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <Box className="h-6 w-6" data-api-unique-id='returnlistview-rc4ec08eb967f23a1-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </div>
                <div className="min-w-[120px]" data-api-unique-id='returnlistview-r6915c06060c7333d-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider" data-api-unique-id='returnlistview-r6f445c4838ad4393-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Total Volume</p>
                  <p className="text-2xl font-bold font-display leading-none mt-1" data-api-unique-id='returnlistview-r1dd002896a802e9b-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>{state.totalVolume}</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Filter Toolbar */}
      <section className="bg-background/50 sticky top-0 z-10 backdrop-blur-sm border-b border-border/50" data-controller-name="Advanced Filter Bar" data-api-unique-id='returnlistview-rae5cbd10b621fa40-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='returnlistview-r436e9ee144f377df-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
          <div className="flex flex-wrap items-center gap-3" data-api-unique-id='returnlistview-r2deeade0556387e7-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
            {/* Search */}
            <div className="flex-1 min-w-[300px]" data-api-unique-id='returnlistview-r377cdbb6747de1d9-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <div className="relative group" data-api-unique-id='returnlistview-r3a2ff089b02e586c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <Input className="h-10 pl-4 border-input bg-card focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground/60" placeholder="Search Return ID, Source Reference..." value={state.localKeyword} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id='returnlistview-r3fedc27e87c1ec9c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
              </div>
            </div>

            {/* Type Filter */}
            <div className="w-44 shrink-0" data-api-unique-id='returnlistview-r6efa8a4564b1060c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Select value={state.filters.type || ''} onValueChange={val => handlers.handleFilterChange('type', val as ReturnType)} data-api-unique-id='returnlistview-ree91c774c2318a90-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <SelectTrigger className="h-10 bg-card border-input hover:bg-muted/50 transition-colors" data-api-unique-id='returnlistview-r08cdc8b6ac60ed09-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectValue placeholder="All Return Types" data-api-unique-id='returnlistview-ref0292243bce9d3e-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md border-border" data-api-unique-id='returnlistview-r68cd0a9fd76141e2-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='returnlistview-rcffc27c38a8bcabc-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>All Types</SelectItem>
                  {Object.entries(state.TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm" data-api-unique-id='returnlistview-r0bdaa02f613ec98a-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                      {label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Status Filter */}
            <div className="w-44 shrink-0" data-api-unique-id='returnlistview-rd28b0cc9fd4f7b55-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Select value={state.filters.status || ''} onValueChange={val => handlers.handleFilterChange('status', val as ReturnStatus)} data-api-unique-id='returnlistview-r19c308179d5719ae-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <SelectTrigger className="h-10 bg-card border-input hover:bg-muted/50 transition-colors" data-api-unique-id='returnlistview-r28f0cfd32e14be07-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectValue placeholder="All Status" data-api-unique-id='returnlistview-r7facc933a2123fa4-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md border-border" data-api-unique-id='returnlistview-rb643903880760919-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='returnlistview-rc912ef41467e0eb5-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>All Status</SelectItem>
                  {Object.entries(state.STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm" data-api-unique-id='returnlistview-ra5dae9957954df94-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                      {label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="w-44 shrink-0 flex items-center bg-card border border-input rounded-md px-3 h-10" data-api-unique-id='returnlistview-r0ebf7116422d9285-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Calendar className="h-4 w-4 text-muted-foreground mr-2 shrink-0" data-api-unique-id='returnlistview-r4a00db78a7c28d60-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
              <Input type="date" className="h-full border-none bg-transparent p-0 text-xs focus-visible:ring-0 cursor-pointer" value={state.filters.startDate || ''} onChange={e => handlers.handleFilterChange('startDate', e.target.value)} data-api-unique-id='returnlistview-rb57fa06f82d3d950-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
            </div>
            <div className="w-44 shrink-0 flex items-center bg-card border border-input rounded-md px-3 h-10" data-api-unique-id='returnlistview-r591573d4162f5720-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Calendar className="h-4 w-4 text-muted-foreground mr-2 shrink-0" data-api-unique-id='returnlistview-r014381d834af6dc0-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
              <Input type="date" className="h-full border-none bg-transparent p-0 text-xs focus-visible:ring-0 cursor-pointer" value={state.filters.endDate || ''} onChange={e => handlers.handleFilterChange('endDate', e.target.value)} data-api-unique-id='returnlistview-red76dc99e2954a88-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 ml-auto shrink-0" data-api-unique-id='returnlistview-r3fc6a18456228883-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Button variant="outline" size="icon" className="h-10 w-10 border-input hover:bg-accent hover:text-accent-foreground transition-all" onClick={handlers.handleClearFilters} title="Reset Filters" data-api-unique-id='returnlistview-r967d3f1c7d08ce05-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <FilterX className="h-4 w-4" data-api-unique-id='returnlistview-ra6d5367e51eda828-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
              </Button>
              <Button variant="secondary" className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-semibold gap-2" data-api-unique-id='returnlistview-re42157ed1303cf43-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <Download className="h-4 w-4" data-api-unique-id='returnlistview-r5b3f2ea71df982d1-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                Export
              </Button>
              
              <Select onValueChange={handlers.handleCreateReturn} data-api-unique-id='returnlistview-ree4ad6f25df82d83-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <SelectTrigger className="h-10 px-4 bg-primary text-primary-foreground border-none hover:bg-primary/90 transition-all font-bold shadow-sm" data-api-unique-id='returnlistview-r79c28134a5813de0-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <Plus className="mr-2 h-4 w-4" data-api-unique-id='returnlistview-r558adee5008d955b-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                  <SelectValue placeholder="New Record" data-api-unique-id='returnlistview-rf9999834ba0f52e4-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </SelectTrigger>
                <SelectContent className="rounded-md" data-api-unique-id='returnlistview-ra86bc9144ad8d30b-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectItem value="CUSTOMER_RETURN" className="rounded-sm" data-api-unique-id='returnlistview-r34a204b3153280aa-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Customer Return</SelectItem>
                  <SelectItem value="SUPPLIER_RETURN" className="rounded-sm" data-api-unique-id='returnlistview-rba3123404de16e9d-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Supplier Return</SelectItem>
                  <SelectItem value="INTERNAL_RETURN" className="rounded-sm" data-api-unique-id='returnlistview-re2aa692f5f93f6cb-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Internal Return</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Main Data Table */}
      <section className="flex-1" data-controller-name="Return Records Inventory" data-api-unique-id='returnlistview-r90e22ea50a0fbd62-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='returnlistview-rc26f609dd5c50ff8-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
          <Card className="border border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='returnlistview-raca0abb9eda01532-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
            <div className="overflow-x-auto" data-api-unique-id='returnlistview-raa37f7118ac982d9-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <Table data-api-unique-id='returnlistview-rcc51c688d51f81ab-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <TableHeader className="bg-muted/30" data-api-unique-id='returnlistview-r9754a1a4bccb1800-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <TableRow className="border-b border-border hover:bg-transparent" data-api-unique-id='returnlistview-r8a840978eccf18fe-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                    <TableHead className="w-[140px] h-12 font-bold text-foreground text-xs uppercase tracking-wider" data-api-unique-id='returnlistview-r49e9cc40e05a7dd9-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Return Code</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground text-xs uppercase tracking-wider" data-api-unique-id='returnlistview-ra2c6619ad022e202-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Category</TableHead>
                    <TableHead className="w-[180px] font-bold text-foreground text-xs uppercase tracking-wider" data-api-unique-id='returnlistview-r81561a109ddf77fb-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Source Reference</TableHead>
                    <TableHead className="min-w-[240px] font-bold text-foreground text-xs uppercase tracking-wider" data-api-unique-id='returnlistview-r630fb468fd532a79-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Manifest Summary</TableHead>
                    <TableHead className="w-[150px] font-bold text-foreground text-xs uppercase tracking-wider text-right" data-api-unique-id='returnlistview-r72ef3b3051291f06-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Value (USD)</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground text-xs uppercase tracking-wider" data-api-unique-id='returnlistview-r7272e22eec0d487e-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Processing Date</TableHead>
                    <TableHead className="w-[130px] font-bold text-foreground text-xs uppercase tracking-wider text-center" data-api-unique-id='returnlistview-r42c77f958048da06-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Lifecycle</TableHead>
                    <TableHead className="w-[100px] text-right font-bold text-foreground text-xs uppercase tracking-wider pr-6" data-api-unique-id='returnlistview-r0452d408492b223c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Manage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='returnlistview-r09f1bf5cd6526c32-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  {state.loading ? <TableRow data-api-unique-id='returnlistview-r69ec5fe464814c78-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                      <TableCell colSpan={8} className="h-80 text-center" data-api-unique-id='returnlistview-r378a08531f04902c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                        <div className="flex flex-col items-center justify-center gap-4" data-api-unique-id='returnlistview-rb84bd4936a36eda6-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" data-api-unique-id='returnlistview-r921c5115a016dcc3-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                          <p className="text-sm font-medium text-muted-foreground animate-pulse" data-api-unique-id='returnlistview-r3263f2e36ef63f9f-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Synchronizing Data Grid...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id='returnlistview-rf81454713c0b01e0-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                      <TableCell colSpan={8} className="h-80 text-center" data-api-unique-id='returnlistview-r5cc16663e9f07f03-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground" data-api-unique-id='returnlistview-ra03ba3e389a9a36a-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                          <LayoutDashboard className="h-16 w-16 opacity-10" data-api-unique-id='returnlistview-r8736427d2bff7350-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                          <p className="text-sm font-medium" data-api-unique-id='returnlistview-r6a31aae0109c7927-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>No results matched your current configuration.</p>
                          <Button variant="link" className="text-primary font-bold" onClick={handlers.handleClearFilters} data-api-unique-id='returnlistview-rd0f2394135d97103-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Reset all filters</Button>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.returndoc_id} className="border-b border-border/40 hover:bg-muted/20 transition-colors group" data-api-unique-id='returnlistview-r862da72e780eaa2e-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                        <TableCell className="font-bold text-primary py-4 text-sm" data-api-unique-id='returnlistview-r8f01e304704fc465-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          {item.returndoc_returnCode}
                        </TableCell>
                        <TableCell data-api-unique-id='returnlistview-re59a1e9907130adb-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-sm bg-accent/30 text-accent-foreground border border-accent/20" data-api-unique-id='returnlistview-rea15e77e2db4053c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                            {state.TYPE_LABELS[item.returndoc_type]}
                          </span>
                        </TableCell>
                        <TableCell data-api-unique-id='returnlistview-r1fc5e800c5c2e116-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          <code className="text-[11px] font-mono bg-muted/50 px-1.5 py-0.5 rounded border border-border text-muted-foreground" data-api-unique-id='returnlistview-r1c9305c08e5bf99f-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                            {item.returndoc_sourceReference}
                          </code>
                        </TableCell>
                        <TableCell data-api-unique-id='returnlistview-r996fd90d0bb6a7a0-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='returnlistview-rec55c7698171212a-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                            <span className="text-sm font-semibold line-clamp-1 text-foreground" data-api-unique-id='returnlistview-r92326ceb4c5741d4-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>{item.returndoc_itemsDescription}</span>
                            <span className="text-[11px] text-muted-foreground font-medium" data-api-unique-id='returnlistview-r91038de270c586bd-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>Qty: {item.returndoc_totalQuantity.toLocaleString()} Units</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-display font-bold text-sm" data-api-unique-id='returnlistview-r218b7e35255b5819-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          ${item.returndoc_financialImpact.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-[12px] font-medium" data-api-unique-id='returnlistview-r702187627fc61097-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          {new Date(item.returndoc_returnDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                        </TableCell>
                        <TableCell className="text-center" data-api-unique-id='returnlistview-r33be860be469e132-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          <Badge className={`${getStatusStyles(item.returndoc_status)} shadow-none border px-2 py-0.5 rounded-sm text-[10px] uppercase font-black tracking-tighter`} data-api-unique-id='returnlistview-r7d1360496b3b0b5f-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                            {state.STATUS_LABELS[item.returndoc_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right pr-6" data-api-unique-id='returnlistview-rf1a62685ce6416bc-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                          <div className="flex items-center justify-end gap-1" data-api-unique-id='returnlistview-r14b1a4995bba7bdd-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary-foreground transition-all" onClick={() => handlers.handleViewDetail(item.returndoc_id)} data-api-unique-id='returnlistview-r36e10faeabfc729c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                              <Eye className="h-4 w-4" data-api-unique-id='returnlistview-r47297ad10a967764-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1' />
                            </Button>
                            {item.returndoc_status === 'DRAFT' && <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-accent-foreground hover:bg-accent transition-all" onClick={() => handlers.handleViewDetail(item.returndoc_id)} data-api-unique-id='returnlistview-rb916dc10822989f4-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1'>
                                <FileEdit className="h-4 w-4" data-api-unique-id='returnlistview-rc860395472276ab7-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' data-api-in-loop='1' />
                              </Button>}
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* SECTION 4: Pagination Footer */}
      <section className="bg-card border-t border-border mt-auto sticky bottom-0" data-controller-name="Pagination Management" data-api-unique-id='returnlistview-r22682bf4c9c2a779-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='returnlistview-r4d653072044ae71c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" data-api-unique-id='returnlistview-rc4534362f3c5131e-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
            <div className="text-xs font-medium text-muted-foreground" data-api-unique-id='returnlistview-rfb0b0123f97025b1-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              Displaying <span className="font-bold text-foreground" data-api-unique-id='returnlistview-rfccaa54f160bd6a1-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>{state.list.length}</span> of <span className="font-bold text-foreground" data-api-unique-id='returnlistview-rbbcc01354f02f0ca-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>{state.total.toLocaleString()}</span> global records
            </div>

            <div className="flex flex-wrap items-center gap-6" data-api-unique-id='returnlistview-r6111ad98c633ff51-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
              <div className="flex items-center gap-3" data-api-unique-id='returnlistview-rd19f3e510ddfb16b-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='returnlistview-rdd2fd086bd900a99-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>Density</span>
                <Select value={state.pageSize.toString()} onValueChange={handlers.handlePageSizeChange} data-api-unique-id='returnlistview-r8f00d77a6253d82c-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <SelectTrigger className="w-[110px] h-9 bg-muted/20 border-input text-xs font-bold" data-api-unique-id='returnlistview-r7d93d216c161ca47-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                    <SelectValue data-api-unique-id='returnlistview-r08454d35b13c72ea-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='returnlistview-rcad985029ca9601f-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                    <SelectItem value="10" className="rounded-sm text-xs" data-api-unique-id='returnlistview-r38d3a9166f3f1073-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>10 rows</SelectItem>
                    <SelectItem value="20" className="rounded-sm text-xs" data-api-unique-id='returnlistview-r889011ca16a541a4-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>20 rows</SelectItem>
                    <SelectItem value="50" className="rounded-sm text-xs" data-api-unique-id='returnlistview-ra96186ab1637fd66-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>50 rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-1 border border-border rounded-lg p-1 bg-muted/10" data-api-unique-id='returnlistview-r8acaf832551ea710-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md" disabled={state.page <= 1} onClick={() => handlers.handlePageChange(state.page - 1)} data-api-unique-id='returnlistview-rff4bb49da647ddfa-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <ChevronLeft className="h-4 w-4" data-api-unique-id='returnlistview-r4fbc835998018d1b-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </Button>
                
                <div className="px-4 text-xs font-bold tabular-nums" data-api-unique-id='returnlistview-r494b5c1c0399ac91-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  Page {state.page} <span className="mx-2 text-muted-foreground/50" data-api-unique-id='returnlistview-re5a588c7ab863172-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>/</span> {state.totalPages || 1}
                </div>

                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md" disabled={state.page >= state.totalPages} onClick={() => handlers.handlePageChange(state.page + 1)} data-api-unique-id='returnlistview-r0bfa716839c2cc44-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView'>
                  <ChevronRight className="h-4 w-4" data-api-unique-id='returnlistview-r01fc497b1d694c85-s661802711' data-api-unique-page-name='src/backend/components/ReturnListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};