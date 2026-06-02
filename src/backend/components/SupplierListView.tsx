'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Download, Plus, Search, Filter, LayoutGrid, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Eye, Edit2, ShoppingCart, ArrowUpDown, TrendingUp, DollarSign, Users, AlertCircle, Hash, Mail, Phone, Activity } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { SupplierListState, SupplierListHandlers } from '@/backend/hooks/useSupplierList';
import type { SupplierStatus, SupplierBalanceFilter } from '@/backend/actions/SupplierList';
interface Props {
  state: SupplierListState;
  handlers: SupplierListHandlers;
}

/**
 * Supplier Management View
 * Features: High-density data grid, industrial-grade alignment, and semantic status tracking.
 */
export const SupplierListView = ({
  state,
  handlers
}: Props) => {
  const totalPages = Math.ceil(state.total / state.pageSize);
  return <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/10" data-api-unique-id='supplierlistview-r6720b81d8a67271b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
      {/* SECTION: Page Header */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Supplier System Header" data-api-unique-id='supplierlistview-r11438f0e75b4a517-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='supplierlistview-r32ea161826acc8a4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='supplierlistview-ra02acb3b70007530-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            <div className="space-y-1" data-api-unique-id='supplierlistview-r68f28c849a47fc88-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <h1 className="text-2xl font-bold font-header tracking-tight text-foreground flex items-center gap-2" data-api-unique-id='supplierlistview-r04e6c2fc896273a5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <Hash className="h-6 w-6 text-primary" data-api-unique-id='supplierlistview-ra71f63af6e018ac6-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                Supplier Directory
              </h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground" data-api-unique-id='supplierlistview-r8a2db2b5abbc21ad-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <div className="flex items-center gap-1.5" data-api-unique-id='supplierlistview-r716bfb77fe09bde0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <span className="relative flex h-2 w-2" data-api-unique-id='supplierlistview-r408d2019e71189c7-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" data-api-unique-id='supplierlistview-r4816aa3db2b8e390-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" data-api-unique-id='supplierlistview-rfd7e110f0b021fd2-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'></span>
                  </span>
                  <span className="font-medium" data-api-unique-id='supplierlistview-r3b45af0dfcbed5ad-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>System Online</span>
                </div>
                <Separator orientation="vertical" className="h-3" data-api-unique-id='supplierlistview-ra2ecb608fab3afff-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                <span data-api-unique-id='supplierlistview-r5fa4fb4562c19ef0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Registry Sync: {new Date().toLocaleString('en-US', {
                  hour12: false,
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='supplierlistview-rf594db5c69a80ef5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <Button variant="outline" className="h-10 px-4 border-input hover:bg-secondary hover:text-secondary-foreground transition-all" onClick={handlers.handleExport} data-api-unique-id='supplierlistview-r3db8b6930b2d7a33-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <Download className="mr-2 h-4 w-4" data-api-unique-id='supplierlistview-r4e2920da1c6d02c4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                Export CSV
              </Button>
              <Button className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" onClick={handlers.navigateToAdd} data-api-unique-id='supplierlistview-rae2b58ac5a536bc0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <Plus className="mr-2 h-4 w-4" data-api-unique-id='supplierlistview-rc1332331759c5a00-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                New Supplier
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: KPI Metrics */}
      <section className="w-full bg-muted/30" data-controller-name="Performance Indicators" data-api-unique-id='supplierlistview-r3552f6b2aa9b3316-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='supplierlistview-r178b85f37d5e59f5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-api-unique-id='supplierlistview-r946d830478f8ebc2-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            {state.isAnalyticsLoading ? Array.from({
            length: 4
          }).map((_, index) => <div key={index} className="h-28 rounded-lg bg-card border border-border animate-pulse" data-api-unique-id='supplierlistview-rbd3d845726e076fc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />) : state.analytics ? <>
                <MetricCard title="Total Partners" value={state.analytics.supplier_total_active} icon={<Users className="h-5 w-5 text-primary" data-api-unique-id='supplierlistview-r24d9133be2480bf0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />} trend="Active Registry" data-api-unique-id='supplierlistview-rb341549629a88b53-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                <MetricCard title="Outstanding Debt" value={state.analytics.supplier_total_balance.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD'
            })} icon={<DollarSign className="h-5 w-5 text-destructive" data-api-unique-id='supplierlistview-r21450038bab752f5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />} trend="Liability Load" isDestructive data-api-unique-id='supplierlistview-r4a8be7bc2134659c-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                <MetricCard title="Critical Balance" value={state.analytics.supplier_debt_count} icon={<AlertCircle className="h-5 w-5 text-orange-500" data-api-unique-id='supplierlistview-r553195e66ea39efd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />} trend="Debt Accounts" data-api-unique-id='supplierlistview-rc2b8e7409f5f03e9-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                <MetricCard title="Avg Reliability" value={`${state.analytics.supplier_avg_reliability}%`} icon={<Activity className="h-5 w-5 text-emerald-500" data-api-unique-id='supplierlistview-re1906181208267bb-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />} trend="Performance Score" data-api-unique-id='supplierlistview-r5ba4798427907303-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
              </> : null}
          </div>
        </div>
      </section>

      {/* SECTION: Control Console */}
      <section className="w-full" data-controller-name="Search and Filter Toolbar" data-api-unique-id='supplierlistview-r7e7ca803368458ed-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="container mx-auto px-8 pb-6" data-api-unique-id='supplierlistview-r5de4e383264f3b7e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <Card className="border-border shadow-none bg-card rounded-md" data-api-unique-id='supplierlistview-rdda6f253657d1b42-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            <CardContent className="p-4" data-api-unique-id='supplierlistview-r37aa16fcbf291124-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <div className="flex flex-wrap items-center gap-3" data-api-unique-id='supplierlistview-r0fe589909d2cb34d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                {/* Search Engine */}
                <div className="relative flex-1 min-w-[320px]" data-api-unique-id='supplierlistview-r9f529eb05b45d6b7-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" data-api-unique-id='supplierlistview-r391e28b7f4db9b8f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                  <Input className="pl-10 h-10 border-input focus-visible:ring-primary focus-visible:ring-offset-0 bg-background" placeholder="Search ID, Name, Contact info..." value={state.localSearch} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id='supplierlistview-r3ceb85ef52c25357-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                </div>

                {/* Status Selector */}
                <div className="w-[160px] flex-shrink-0" data-api-unique-id='supplierlistview-re7fdc2af28e9610d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <Select value={state.filters.status} onValueChange={val => handlers.handleFilterChange('status', val as SupplierStatus | 'ALL')} data-api-unique-id='supplierlistview-rbb1944f6393849bd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <SelectTrigger className="h-10 border-input bg-background font-medium" data-api-unique-id='supplierlistview-rc2009100c2856514-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <SelectValue placeholder="All Status" data-api-unique-id='supplierlistview-r1084b6f9a0aa83f3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='supplierlistview-r7dede1708795af6d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <SelectItem value="ALL" data-api-unique-id='supplierlistview-rb75dbfcdc34e353c-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>All Accounts</SelectItem>
                      <SelectItem value="ACTIVE" data-api-unique-id='supplierlistview-r93e8076130d81fd1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>{state.statusLabels.ACTIVE}</SelectItem>
                      <SelectItem value="INACTIVE" data-api-unique-id='supplierlistview-r61940aa7b224d1d3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>{state.statusLabels.INACTIVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Balance Segment */}
                <div className="bg-muted p-1 rounded-md flex items-center h-10 border border-input" data-api-unique-id='supplierlistview-r8ddac1f4e79b6a7e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <ToggleGroup type="single" value={state.filters.balanceFilter} onValueChange={val => val && handlers.handleFilterChange('balanceFilter', val as SupplierBalanceFilter)} className="gap-0" data-api-unique-id='supplierlistview-r56113ccff836acb5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    {Object.entries(state.balanceFilterLabels).map(([key, label], index) => <ToggleGroupItem key={key} value={key} className="h-8 px-3 text-[11px] uppercase tracking-wider font-bold data-[state=on]:bg-card data-[state=on]:text-primary data-[state=on]:shadow-sm" data-api-unique-id='supplierlistview-r8de71226ed14022d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                        {label}
                      </ToggleGroupItem>)}
                  </ToggleGroup>
                </div>

                {/* Materials Filter */}
                <Popover data-api-unique-id='supplierlistview-rda36f2fe64d94efd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <PopoverTrigger asChild data-api-unique-id='supplierlistview-rb809171fd80465ac-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <Button variant="outline" className="h-10 border-input bg-background font-medium" data-api-unique-id='supplierlistview-r69e297adf8ada49f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <Filter className="mr-2 h-4 w-4 text-muted-foreground" data-api-unique-id='supplierlistview-ref2f0732c208f68e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                      Materials ({state.filters.materialTypes.length})
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-3 bg-card border-border shadow-md" align="end" data-api-unique-id='supplierlistview-r6581a10563a3fdea-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <div className="space-y-4" data-api-unique-id='supplierlistview-ra0996854c66c7046-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='supplierlistview-r814331d2aca10f62-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Category Filter</div>
                      <div className="max-h-[240px] overflow-y-auto space-y-2.5 custom-scrollbar" data-api-unique-id='supplierlistview-r7acd250a1b4e1d9f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        {state.materialTypeOptions.map((type, index) => <div key={type} className="flex items-center space-x-3 group" data-api-unique-id='supplierlistview-r3deb83d456e75cd0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <Checkbox id={`type-${type}`} checked={state.filters.materialTypes.includes(type)} onCheckedChange={checked => {
                          const newTypes = checked ? [...state.filters.materialTypes, type] : state.filters.materialTypes.filter(t => t !== type);
                          handlers.handleFilterChange('materialTypes', newTypes);
                        }} data-api-unique-id='supplierlistview-rc9064c40143a8e5b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                            <Label htmlFor={`type-${type}`} className="text-sm font-medium cursor-pointer group-hover:text-primary transition-colors truncate" data-api-unique-id='supplierlistview-r549707fa79ac27b4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              {type}
                            </Label>
                          </div>)}
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <div className="flex items-center gap-2 ml-auto" data-api-unique-id='supplierlistview-redd168aa1d9ccd2e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <Button variant="ghost" size="sm" className="h-10 px-3 text-muted-foreground hover:text-foreground" onClick={handlers.handleClearFilters} data-api-unique-id='supplierlistview-rff30d4f08a489fb2-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    Reset
                  </Button>
                  
                  <Separator orientation="vertical" className="h-6 mx-1" data-api-unique-id='supplierlistview-r330601352889b30c-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />

                  {/* Density & Visibility */}
                  <div className="flex items-center gap-2" data-api-unique-id='supplierlistview-r6d311ef57c78c04b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <Popover data-api-unique-id='supplierlistview-rd8d16bf748bc1793-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <PopoverTrigger asChild data-api-unique-id='supplierlistview-rb096a6a2b6258303-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <Button variant="outline" size="icon" className="h-10 w-10 border-input bg-background" data-api-unique-id='supplierlistview-r1488f34007414132-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          <LayoutGrid className="h-4 w-4" data-api-unique-id='supplierlistview-rcc7b9df3a23bdcd0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-52 p-3" align="end" data-api-unique-id='supplierlistview-rdf979c5243bbd76e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <div className="space-y-3" data-api-unique-id='supplierlistview-r6843424bd755d3ac-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          <div className="text-[10px] font-bold uppercase text-muted-foreground" data-api-unique-id='supplierlistview-rbe4a59b4a8efb1db-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Columns</div>
                          <div className="space-y-2" data-api-unique-id='supplierlistview-r61fc1be237ce4ce2-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                            {Object.keys(state.columnVisibility).map((col, index) => <div key={col} className="flex items-center space-x-2" data-api-unique-id='supplierlistview-r64652b28880191ce-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                <Checkbox id={`col-${col}`} checked={state.columnVisibility[col as keyof typeof state.columnVisibility]} onCheckedChange={c => handlers.handleColumnVisibilityChange(col, !!c)} data-api-unique-id='supplierlistview-rc9f1990fcc03a712-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                                <Label htmlFor={`col-${col}`} className="text-xs capitalize font-medium" data-api-unique-id='supplierlistview-rfbbe7d80d469e9e0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' data-api-bind-info={`Object-${index}-$item`} data-api-map-var-name='col'>{col}</Label>
                              </div>)}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                    
                    <div className="flex items-center gap-2 px-3 h-10 border border-input rounded-md bg-muted/50" data-api-unique-id='supplierlistview-r5a8c2860a818de76-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <Checkbox id="density" checked={state.compactView} onCheckedChange={c => handlers.setCompactView(!!c)} data-api-unique-id='supplierlistview-ra220568707569e94-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                      <Label htmlFor="density" className="text-[11px] font-bold uppercase tracking-tight cursor-pointer" data-api-unique-id='supplierlistview-rf0ac17b7de16a9a3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Compact</Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION: Supplier Table */}
      <section className="w-full" data-controller-name="Main Supplier Data Grid" data-api-unique-id='supplierlistview-rccdfa438e37bf965-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='supplierlistview-rae47ba608bf8aaf7-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <Card className="border-border shadow-none overflow-hidden rounded-md bg-card" data-api-unique-id='supplierlistview-r2e0730417528a5f1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            <div className="overflow-x-auto" data-api-unique-id='supplierlistview-r6de5739e0f660166-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <Table data-api-unique-id='supplierlistview-rbcc54b2acbafdc79-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <TableHeader className="bg-muted/40" data-api-unique-id='supplierlistview-r6781c99aa7037605-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <TableRow className="border-border hover:bg-transparent" data-api-unique-id='supplierlistview-r0201a146a0e2c41d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    {state.columnVisibility.code && <TableHead className="w-[120px] font-bold text-foreground py-3" data-api-unique-id='supplierlistview-r6f1c9212c43cfe3a-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <button className="flex items-center gap-1.5" onClick={() => handlers.handleSortChange('supplierCode')} data-api-unique-id='supplierlistview-r0c171379742703dc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          ID/Code <SortIcon field="supplierCode" current={state.sort} data-api-unique-id='supplierlistview-r9e15fcab2c5ec2da-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                        </button>
                      </TableHead>}
                    {state.columnVisibility.profile && <TableHead className="min-w-[240px] font-bold text-foreground py-3" data-api-unique-id='supplierlistview-ra2e3a3bafa587ed0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <button className="flex items-center gap-1.5" onClick={() => handlers.handleSortChange('name')} data-api-unique-id='supplierlistview-r6cd82cdd92ec0dbd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          Entity Profile <SortIcon field="name" current={state.sort} data-api-unique-id='supplierlistview-r7233c7934c6f8525-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                        </button>
                      </TableHead>}
                    {state.columnVisibility.materials && <TableHead className="font-bold text-foreground py-3" data-api-unique-id='supplierlistview-r5b0fecc3e4a221e3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Category</TableHead>}
                    {state.columnVisibility.terms && <TableHead className="font-bold text-foreground py-3" data-api-unique-id='supplierlistview-rab272722959c43bc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Payment Terms</TableHead>}
                    {state.columnVisibility.performance && <TableHead className="font-bold text-foreground py-3" data-api-unique-id='supplierlistview-r9cccbfd44b32b321-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Performance</TableHead>}
                    {state.columnVisibility.balance && <TableHead className="text-right font-bold text-foreground py-3" data-api-unique-id='supplierlistview-rcf4f67019a3469c9-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <button className="flex items-center justify-end gap-1.5 w-full" onClick={() => handlers.handleSortChange('outstandingBalance')} data-api-unique-id='supplierlistview-r18e4579b905ca5a9-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          Balance <SortIcon field="outstandingBalance" current={state.sort} data-api-unique-id='supplierlistview-rcf03c8e57a8ec849-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                        </button>
                      </TableHead>}
                    {state.columnVisibility.status && <TableHead className="text-center font-bold text-foreground py-3" data-api-unique-id='supplierlistview-rdcc1da8d9ca6c4a1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Status</TableHead>}
                    <TableHead className="text-right font-bold text-foreground py-3" data-api-unique-id='supplierlistview-r1ba4ec5a44267c56-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='supplierlistview-rbc96e285842d500d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  {state.isLoading ? Array.from({
                  length: 8
                }).map((_, index) => <TableRow key={index} className="border-border" data-api-unique-id='supplierlistview-r5c03033337258a11-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'><TableCell colSpan={10} className="h-14 bg-muted/10 animate-pulse" data-api-unique-id='supplierlistview-r9422c95dd07b3268-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' /></TableRow>) : state.list.length === 0 ? <TableRow data-api-unique-id='supplierlistview-rd94cb022c004f084-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                      <TableCell colSpan={10} className="h-64 text-center" data-api-unique-id='supplierlistview-rdc3253dd4e28fda3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                        <div className="flex flex-col items-center justify-center text-muted-foreground" data-api-unique-id='supplierlistview-r7796d1e0cb559a94-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                          <Search className="h-10 w-10 mb-2 opacity-20" data-api-unique-id='supplierlistview-r6d83599b07476335-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                          <p className="text-sm font-medium" data-api-unique-id='supplierlistview-r359e6ba520d3c21b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>No records found for current criteria</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((supplier, index) => {
                  const deliveryReliability = supplier.supplier_performance_metrics?.supplier_delivery_reliability ?? 0;
                  return <TableRow key={supplier.supplier_id} className={cn("border-border group transition-all hover:bg-primary/[0.02]", state.compactView ? "h-11" : "h-20")} data-api-unique-id='supplierlistview-raca0683ff5a11e42-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                        {state.columnVisibility.code && <TableCell className="font-mono text-[13px] font-semibold text-primary" data-api-unique-id='supplierlistview-r23302bc499d9f30e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            {supplier.supplier_code}
                          </TableCell>}
                        {state.columnVisibility.profile && <TableCell data-api-unique-id='supplierlistview-r09873181710362dc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <div className="flex flex-col" data-api-unique-id='supplierlistview-r04fc217d493b3e5b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              <span className="font-bold text-foreground line-clamp-1" data-api-unique-id='supplierlistview-r10f4b5a4cff6b4db-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>{supplier.supplier_name}</span>
                              <div className="flex items-center gap-3 mt-0.5 text-[11px] text-muted-foreground" data-api-unique-id='supplierlistview-re609a608f9418ee4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                {supplier.supplier_phone && <span className="flex items-center gap-1" data-api-unique-id='supplierlistview-r063fc2a2d94de48c-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'><Phone className="h-3 w-3" data-api-unique-id='supplierlistview-rb3453c86b067d857-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' /> {supplier.supplier_phone}</span>}
                                {supplier.supplier_email && <span className="flex items-center gap-1" data-api-unique-id='supplierlistview-r150896824ce2d49f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'><Mail className="h-3 w-3" data-api-unique-id='supplierlistview-r6c9875ef0ce181ea-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' /> {supplier.supplier_email}</span>}
                              </div>
                            </div>
                          </TableCell>}
                        {state.columnVisibility.materials && <TableCell data-api-unique-id='supplierlistview-ra530884eaaa5de23-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <div className="flex flex-wrap gap-1" data-api-unique-id='supplierlistview-r8e6efce55892116b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              {supplier.supplier_material_types.slice(0, 2).map((mt, index1) => <Badge key={mt} variant="secondary" className="rounded-sm text-[10px] font-bold h-5 px-1.5 bg-secondary text-secondary-foreground border-none" data-api-unique-id='supplierlistview-rdde75e1231b419bd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' data-api-bind-info={`supplier.supplier_material_types-${index1}-$item`} data-api-map-var-name='mt'>
                                  {mt}
                                </Badge>)}
                              {supplier.supplier_material_types.length > 2 && <span className="text-[10px] text-muted-foreground font-medium" data-api-unique-id='supplierlistview-r80675582e139c090-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>+{supplier.supplier_material_types.length - 2} more</span>}
                            </div>
                          </TableCell>}
                        {state.columnVisibility.terms && <TableCell data-api-unique-id='supplierlistview-r9879d1cc45f3132e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <span className="text-[12px] text-muted-foreground line-clamp-2 max-w-[150px]" data-api-unique-id='supplierlistview-r387924580a76515d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              {supplier.supplier_payment_terms || "—"}
                            </span>
                          </TableCell>}
                        {state.columnVisibility.performance && <TableCell data-api-unique-id='supplierlistview-rd0bcda932995354b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            {supplier.supplier_performance_metrics ? <div className="space-y-1" data-api-unique-id='supplierlistview-rd0100adcb74f10ca-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                <div className="flex items-center justify-between gap-4 w-28" data-api-unique-id='supplierlistview-r335e4d64709f19bf-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                  <span className="text-[10px] uppercase text-muted-foreground font-bold tracking-tighter" data-api-unique-id='supplierlistview-r9575d2a43454cba4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>Reliability</span>
                                  <span className={cn("text-[11px] font-bold", deliveryReliability >= 90 ? "text-emerald-600" : "text-orange-600")} data-api-unique-id='supplierlistview-re50469977018aeb3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                    {deliveryReliability}%
                                  </span>
                                </div>
                                <div className="w-28 h-1 bg-muted rounded-full overflow-hidden" data-api-unique-id='supplierlistview-r6bedda049c43c293-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                                  <div className={cn("h-full", deliveryReliability >= 90 ? "bg-emerald-500" : "bg-orange-500")} style={{
                            width: `${deliveryReliability}%`
                          }} data-api-unique-id='supplierlistview-r703c02a6886eb6d0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                                </div>
                              </div> : "—"}
                          </TableCell>}
                        {state.columnVisibility.balance && <TableCell className="text-right font-mono font-bold text-[13px]" data-api-unique-id='supplierlistview-r1bcf7894ff898340-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <span className={supplier.supplier_outstanding_balance > 0 ? "text-destructive" : "text-emerald-600"} data-api-unique-id='supplierlistview-r0bbe6a4880fdc9ee-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              {supplier.supplier_outstanding_balance.toLocaleString('en-US', {
                          style: 'currency',
                          currency: 'USD'
                        })}
                            </span>
                          </TableCell>}
                        {state.columnVisibility.status && <TableCell className="text-center" data-api-unique-id='supplierlistview-r8ad8354aa10dccdd-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <Badge className={cn("h-5 px-2 rounded-sm text-[10px] font-bold uppercase tracking-wider", supplier.supplier_status === 'ACTIVE' ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : "bg-slate-100 text-slate-500 hover:bg-slate-100")} data-api-unique-id='supplierlistview-rfd1428670c337cbc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              {state.statusLabels[supplier.supplier_status]}
                            </Badge>
                          </TableCell>}
                        <TableCell className="text-right" data-api-unique-id='supplierlistview-r25e21f22cfb24e65-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='supplierlistview-ra2fe6947ee6daf90-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.navigateToDetail(supplier.supplier_id)} data-api-unique-id='supplierlistview-r0c2638060c046b71-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              <Eye className="h-4 w-4" data-api-unique-id='supplierlistview-re87e28c6c58b83d2-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.navigateToEdit(supplier.supplier_id)} data-api-unique-id='supplierlistview-rfbf0f88d33702566-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              <Edit2 className="h-4 w-4" data-api-unique-id='supplierlistview-r157b6819200cd750-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                            </Button>
                            <Separator orientation="vertical" className="h-4 mx-1" data-api-unique-id='supplierlistview-r07b030162367e3e0-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                            <Button className="h-8 px-3 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/80" onClick={() => handlers.navigateToPurchase(supplier.supplier_id)} data-api-unique-id='supplierlistview-rbe864ddc2a292e6f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1'>
                              <ShoppingCart className="mr-1.5 h-3.5 w-3.5" data-api-unique-id='supplierlistview-r2c67d39e6814176d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' data-api-in-loop='1' />
                              PO
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>;
                })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* SECTION: Pagination */}
      <section className="w-full border-t border-border bg-card sticky bottom-0 z-10" data-controller-name="Pagination Hub" data-api-unique-id='supplierlistview-re5cb912d22a2dc06-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="container mx-auto px-8 py-3" data-api-unique-id='supplierlistview-r5f91f2debf4e31b6-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <div className="flex items-center justify-between" data-api-unique-id='supplierlistview-r62a0ec93bbfed364-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            <div className="flex items-center gap-6" data-api-unique-id='supplierlistview-r2795c2dde222426b-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <span className="text-xs text-muted-foreground" data-api-unique-id='supplierlistview-r1b18390fb73ff044-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                Displaying <span className="font-bold text-foreground" data-api-unique-id='supplierlistview-rc167779cb681626e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>{(state.page - 1) * state.pageSize + 1} - {Math.min(state.page * state.pageSize, state.total)}</span> of <span className="font-bold text-foreground" data-api-unique-id='supplierlistview-r0f57dd02008f52f1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>{state.total}</span> Partners
              </span>
              <div className="flex items-center gap-2" data-api-unique-id='supplierlistview-rb790f4dc857bff76-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <span className="text-[10px] uppercase font-bold text-muted-foreground" data-api-unique-id='supplierlistview-rf3dbad82f6606fb9-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>Rows</span>
                <Select value={state.pageSize.toString()} onValueChange={v => handlers.setPageSize(Number(v))} data-api-unique-id='supplierlistview-r4b3c70627babd71a-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  <SelectTrigger className="h-8 w-[70px] bg-background border-input text-xs font-semibold" data-api-unique-id='supplierlistview-r2e81e990b937e6a1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <SelectValue data-api-unique-id='supplierlistview-r4371193f1ccceb1a-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='supplierlistview-r684f47da35a812d3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                    <SelectItem value="20" data-api-unique-id='supplierlistview-r8ad910139015357e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>20</SelectItem>
                    <SelectItem value="50" data-api-unique-id='supplierlistview-r76ff4eb728c461fe-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>50</SelectItem>
                    <SelectItem value="100" data-api-unique-id='supplierlistview-r294797e7246dfcec-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-1.5" data-api-unique-id='supplierlistview-r17c0a61b9573935f-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
              <Button size="icon" variant="outline" className="h-8 w-8 border-input hover:bg-secondary" disabled={state.page <= 1} onClick={() => handlers.setPage(1)} data-api-unique-id='supplierlistview-rdaf4dd9777443382-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <ChevronsLeft className="h-4 w-4" data-api-unique-id='supplierlistview-r27141d2ece01433e-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
              </Button>
              <Button size="icon" variant="outline" className="h-8 w-8 border-input hover:bg-secondary" disabled={state.page <= 1} onClick={() => handlers.setPage(state.page - 1)} data-api-unique-id='supplierlistview-r15b37a0b3d0e19b7-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <ChevronLeft className="h-4 w-4" data-api-unique-id='supplierlistview-r9d28de9519c6b2ac-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
              </Button>
              
              <div className="flex items-center gap-1 mx-2" data-api-unique-id='supplierlistview-rd668cd5c978247fb-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <span className="text-xs font-bold px-2 py-1 bg-muted rounded text-foreground" data-api-unique-id='supplierlistview-r23a15a601fabe8bf-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                  Page {state.page}
                </span>
                <span className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='supplierlistview-r74095140e7d4bf62-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>of {totalPages}</span>
              </div>

              <Button size="icon" variant="outline" className="h-8 w-8 border-input hover:bg-secondary" disabled={state.page >= totalPages} onClick={() => handlers.setPage(state.page + 1)} data-api-unique-id='supplierlistview-r7e24d4586e0dd7f1-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <ChevronRight className="h-4 w-4" data-api-unique-id='supplierlistview-rd415c1abaf9b0fdf-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
              </Button>
              <Button size="icon" variant="outline" className="h-8 w-8 border-input hover:bg-secondary" disabled={state.page >= totalPages} onClick={() => handlers.setPage(totalPages)} data-api-unique-id='supplierlistview-rc6f59bf98380c4c4-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
                <ChevronsRight className="h-4 w-4" data-api-unique-id='supplierlistview-rccd08005ca7dd53d-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>;
};

/**
 * Industrial Metric Card
 */
const MetricCard = ({
  title,
  value,
  icon,
  trend,
  isDestructive = false
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend: string;
  isDestructive?: boolean;
}) => <Card className="bg-card border-border shadow-none relative overflow-hidden group hover:border-primary/40 transition-colors" data-api-unique-id='supplierlistview-r645c5d6a3a956020-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
    <div className={cn("absolute top-0 left-0 w-1 h-full", isDestructive ? "bg-destructive/40" : "bg-primary/20")} data-api-unique-id='supplierlistview-r6f2e27c10b20a537-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />
    <CardContent className="p-5" data-api-unique-id='supplierlistview-r227961df89eff843-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
      <div className="flex items-start justify-between" data-api-unique-id='supplierlistview-rb8a2419ea80e87da-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
        <div className="space-y-1" data-api-unique-id='supplierlistview-r772bf04abce32ea5-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider font-header" data-api-unique-id='supplierlistview-r808296712cf7e5b9-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            {title}
          </p>
          <p className="text-2xl font-bold font-display text-foreground tabular-nums" data-api-unique-id='supplierlistview-refb8fe4910a94c12-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            {value}
          </p>
          <p className="text-[10px] font-medium text-muted-foreground/80 italic" data-api-unique-id='supplierlistview-r4ff0e7b2a90eb290-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
            {trend}
          </p>
        </div>
        <div className="p-2.5 bg-muted/50 rounded-sm group-hover:scale-105 transition-transform duration-300" data-api-unique-id='supplierlistview-r24fc1fb731568adc-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView'>
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>;

/**
 * Table Sort Indicator
 */
const SortIcon = ({
  field,
  current
}: {
  field: string;
  current: SupplierListState['sort'];
}) => {
  if (current.sortBy !== field) return <ArrowUpDown className="h-3 w-3 text-muted-foreground opacity-30" data-api-unique-id='supplierlistview-r6e4d513f882d15c3-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />;
  return current.sortOrder === 'asc' ? <TrendingUp className="h-3 w-3 text-primary" data-api-unique-id='supplierlistview-r3c54f9c994719b48-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' /> : <TrendingUp className="h-3 w-3 text-primary rotate-180" data-api-unique-id='supplierlistview-r7367e9f9cf639487-s211587216' data-api-unique-page-name='src/backend/components/SupplierListView' />;
};