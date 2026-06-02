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
import { 
  Download, Plus, Search, Filter, LayoutGrid, 
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, 
  Eye, Edit2, ShoppingCart, ArrowUpDown, 
  TrendingUp, DollarSign, Users, AlertCircle, 
  Hash, Mail, Phone, Activity 
} from 'lucide-react';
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
export const SupplierListView = ({ state, handlers }: Props) => {
  const totalPages = Math.ceil(state.total / state.pageSize);

  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/10">
      {/* SECTION: Page Header */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Supplier System Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-header tracking-tight text-foreground flex items-center gap-2">
                <Hash className="h-6 w-6 text-primary" />
                Supplier Directory
              </h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-medium">System Online</span>
                </div>
                <Separator orientation="vertical" className="h-3" />
                <span>Registry Sync: {new Date().toLocaleString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="h-10 px-4 border-input hover:bg-secondary hover:text-secondary-foreground transition-all"
                onClick={handlers.handleExport}
              >
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button 
                className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                onClick={handlers.navigateToAdd}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Supplier
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: KPI Metrics */}
      <section className="w-full bg-muted/30" data-controller-name="Performance Indicators">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {state.isAnalyticsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-28 rounded-lg bg-card border border-border animate-pulse" />
              ))
            ) : state.analytics ? (
              <>
                <MetricCard 
                  title="Total Partners" 
                  value={state.analytics.supplier_total_active} 
                  icon={<Users className="h-5 w-5 text-primary" />} 
                  trend="Active Registry"
                />
                <MetricCard 
                  title="Outstanding Debt" 
                  value={state.analytics.supplier_total_balance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} 
                  icon={<DollarSign className="h-5 w-5 text-destructive" />} 
                  trend="Liability Load"
                  isDestructive
                />
                <MetricCard 
                  title="Critical Balance" 
                  value={state.analytics.supplier_debt_count} 
                  icon={<AlertCircle className="h-5 w-5 text-orange-500" />} 
                  trend="Debt Accounts"
                />
                <MetricCard 
                  title="Avg Reliability" 
                  value={`${state.analytics.supplier_avg_reliability}%`} 
                  icon={<Activity className="h-5 w-5 text-emerald-500" />} 
                  trend="Performance Score"
                />
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION: Control Console */}
      <section className="w-full" data-controller-name="Search and Filter Toolbar">
        <div className="container mx-auto px-8 pb-6">
          <Card className="border-border shadow-none bg-card rounded-md">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Search Engine */}
                <div className="relative flex-1 min-w-[320px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    className="pl-10 h-10 border-input focus-visible:ring-primary focus-visible:ring-offset-0 bg-background" 
                    placeholder="Search ID, Name, Contact info..." 
                    value={state.localSearch} 
                    onChange={handlers.handleSearchChange}
                    onCompositionStart={handlers.handleCompositionStart}
                    onCompositionEnd={handlers.handleCompositionEnd}
                  />
                </div>

                {/* Status Selector */}
                <div className="w-[160px] flex-shrink-0">
                  <Select 
                    value={state.filters.status} 
                    onValueChange={(val) => handlers.handleFilterChange('status', val as SupplierStatus | 'ALL')}
                  >
                    <SelectTrigger className="h-10 border-input bg-background font-medium">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm">
                      <SelectItem value="ALL">All Accounts</SelectItem>
                      <SelectItem value="ACTIVE">{state.statusLabels.ACTIVE}</SelectItem>
                      <SelectItem value="INACTIVE">{state.statusLabels.INACTIVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Balance Segment */}
                <div className="bg-muted p-1 rounded-md flex items-center h-10 border border-input">
                  <ToggleGroup 
                    type="single" 
                    value={state.filters.balanceFilter} 
                    onValueChange={(val) => val && handlers.handleFilterChange('balanceFilter', val as SupplierBalanceFilter)}
                    className="gap-0"
                  >
                    {Object.entries(state.balanceFilterLabels).map(([key, label]) => (
                      <ToggleGroupItem 
                        key={key} 
                        value={key} 
                        className="h-8 px-3 text-[11px] uppercase tracking-wider font-bold data-[state=on]:bg-card data-[state=on]:text-primary data-[state=on]:shadow-sm"
                      >
                        {label}
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </div>

                {/* Materials Filter */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="h-10 border-input bg-background font-medium">
                      <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                      Materials ({state.filters.materialTypes.length})
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-3 bg-card border-border shadow-md" align="end">
                    <div className="space-y-4">
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Category Filter</div>
                      <div className="max-h-[240px] overflow-y-auto space-y-2.5 custom-scrollbar">
                        {state.materialTypeOptions.map((type) => (
                          <div key={type} className="flex items-center space-x-3 group">
                            <Checkbox 
                              id={`type-${type}`} 
                              checked={state.filters.materialTypes.includes(type)} 
                              onCheckedChange={(checked) => {
                                const newTypes = checked 
                                  ? [...state.filters.materialTypes, type] 
                                  : state.filters.materialTypes.filter(t => t !== type);
                                handlers.handleFilterChange('materialTypes', newTypes);
                              }} 
                            />
                            <Label htmlFor={`type-${type}`} className="text-sm font-medium cursor-pointer group-hover:text-primary transition-colors truncate">
                              {type}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <div className="flex items-center gap-2 ml-auto">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-10 px-3 text-muted-foreground hover:text-foreground"
                    onClick={handlers.handleClearFilters}
                  >
                    Reset
                  </Button>
                  
                  <Separator orientation="vertical" className="h-6 mx-1" />

                  {/* Density & Visibility */}
                  <div className="flex items-center gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" size="icon" className="h-10 w-10 border-input bg-background">
                          <LayoutGrid className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-52 p-3" align="end">
                        <div className="space-y-3">
                          <div className="text-[10px] font-bold uppercase text-muted-foreground">Columns</div>
                          <div className="space-y-2">
                            {Object.keys(state.columnVisibility).map((col) => (
                              <div key={col} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`col-${col}`} 
                                  checked={state.columnVisibility[col as keyof typeof state.columnVisibility]} 
                                  onCheckedChange={(c) => handlers.handleColumnVisibilityChange(col, !!c)} 
                                />
                                <Label htmlFor={`col-${col}`} className="text-xs capitalize font-medium">{col}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                    
                    <div className="flex items-center gap-2 px-3 h-10 border border-input rounded-md bg-muted/50">
                      <Checkbox 
                        id="density" 
                        checked={state.compactView} 
                        onCheckedChange={(c) => handlers.setCompactView(!!c)} 
                      />
                      <Label htmlFor="density" className="text-[11px] font-bold uppercase tracking-tight cursor-pointer">Compact</Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION: Supplier Table */}
      <section className="w-full" data-controller-name="Main Supplier Data Grid">
        <div className="container mx-auto px-8 pb-8">
          <Card className="border-border shadow-none overflow-hidden rounded-md bg-card">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="border-border hover:bg-transparent">
                    {state.columnVisibility.code && (
                      <TableHead className="w-[120px] font-bold text-foreground py-3">
                        <button className="flex items-center gap-1.5" onClick={() => handlers.handleSortChange('supplierCode')}>
                          ID/Code <SortIcon field="supplierCode" current={state.sort} />
                        </button>
                      </TableHead>
                    )}
                    {state.columnVisibility.profile && (
                      <TableHead className="min-w-[240px] font-bold text-foreground py-3">
                        <button className="flex items-center gap-1.5" onClick={() => handlers.handleSortChange('name')}>
                          Entity Profile <SortIcon field="name" current={state.sort} />
                        </button>
                      </TableHead>
                    )}
                    {state.columnVisibility.materials && <TableHead className="font-bold text-foreground py-3">Category</TableHead>}
                    {state.columnVisibility.terms && <TableHead className="font-bold text-foreground py-3">Payment Terms</TableHead>}
                    {state.columnVisibility.performance && <TableHead className="font-bold text-foreground py-3">Performance</TableHead>}
                    {state.columnVisibility.balance && (
                      <TableHead className="text-right font-bold text-foreground py-3">
                        <button className="flex items-center justify-end gap-1.5 w-full" onClick={() => handlers.handleSortChange('outstandingBalance')}>
                          Balance <SortIcon field="outstandingBalance" current={state.sort} />
                        </button>
                      </TableHead>
                    )}
                    {state.columnVisibility.status && <TableHead className="text-center font-bold text-foreground py-3">Status</TableHead>}
                    <TableHead className="text-right font-bold text-foreground py-3">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isLoading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                      <TableRow key={i} className="border-border"><TableCell colSpan={10} className="h-14 bg-muted/10 animate-pulse" /></TableRow>
                    ))
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                          <Search className="h-10 w-10 mb-2 opacity-20" />
                          <p className="text-sm font-medium">No records found for current criteria</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((supplier) => {
                      const deliveryReliability = supplier.supplier_performance_metrics?.supplier_delivery_reliability ?? 0;

                      return (
                      <TableRow 
                        key={supplier.supplier_id} 
                        className={cn(
                          "border-border group transition-all hover:bg-primary/[0.02]", 
                          state.compactView ? "h-11" : "h-20"
                        )}
                      >
                        {state.columnVisibility.code && (
                          <TableCell className="font-mono text-[13px] font-semibold text-primary">
                            {supplier.supplier_code}
                          </TableCell>
                        )}
                        {state.columnVisibility.profile && (
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground line-clamp-1">{supplier.supplier_name}</span>
                              <div className="flex items-center gap-3 mt-0.5 text-[11px] text-muted-foreground">
                                {supplier.supplier_phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {supplier.supplier_phone}</span>}
                                {supplier.supplier_email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {supplier.supplier_email}</span>}
                              </div>
                            </div>
                          </TableCell>
                        )}
                        {state.columnVisibility.materials && (
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {supplier.supplier_material_types.slice(0, 2).map((mt) => (
                                <Badge key={mt} variant="secondary" className="rounded-sm text-[10px] font-bold h-5 px-1.5 bg-secondary text-secondary-foreground border-none">
                                  {mt}
                                </Badge>
                              ))}
                              {supplier.supplier_material_types.length > 2 && (
                                <span className="text-[10px] text-muted-foreground font-medium">+{supplier.supplier_material_types.length - 2} more</span>
                              )}
                            </div>
                          </TableCell>
                        )}
                        {state.columnVisibility.terms && (
                          <TableCell>
                            <span className="text-[12px] text-muted-foreground line-clamp-2 max-w-[150px]">
                              {supplier.supplier_payment_terms || "—"}
                            </span>
                          </TableCell>
                        )}
                        {state.columnVisibility.performance && (
                          <TableCell>
                            {supplier.supplier_performance_metrics ? (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between gap-4 w-28">
                                  <span className="text-[10px] uppercase text-muted-foreground font-bold tracking-tighter">Reliability</span>
                                  <span className={cn(
                                    "text-[11px] font-bold", 
                                    deliveryReliability >= 90 ? "text-emerald-600" : "text-orange-600"
                                  )}>
                                    {deliveryReliability}%
                                  </span>
                                </div>
                                <div className="w-28 h-1 bg-muted rounded-full overflow-hidden">
                                  <div 
                                    className={cn("h-full", deliveryReliability >= 90 ? "bg-emerald-500" : "bg-orange-500")}
                                    style={{ width: `${deliveryReliability}%` }}
                                  />
                                </div>
                              </div>
                            ) : "—"}
                          </TableCell>
                        )}
                        {state.columnVisibility.balance && (
                          <TableCell className="text-right font-mono font-bold text-[13px]">
                            <span className={supplier.supplier_outstanding_balance > 0 ? "text-destructive" : "text-emerald-600"}>
                              {supplier.supplier_outstanding_balance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                            </span>
                          </TableCell>
                        )}
                        {state.columnVisibility.status && (
                          <TableCell className="text-center">
                            <Badge className={cn(
                              "h-5 px-2 rounded-sm text-[10px] font-bold uppercase tracking-wider",
                              supplier.supplier_status === 'ACTIVE' 
                                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" 
                                : "bg-slate-100 text-slate-500 hover:bg-slate-100"
                            )}>
                              {state.statusLabels[supplier.supplier_status]}
                            </Badge>
                          </TableCell>
                        )}
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-accent hover:text-accent-foreground"
                              onClick={() => handlers.navigateToDetail(supplier.supplier_id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-accent hover:text-accent-foreground"
                              onClick={() => handlers.navigateToEdit(supplier.supplier_id)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Separator orientation="vertical" className="h-4 mx-1" />
                            <Button 
                              className="h-8 px-3 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/80"
                              onClick={() => handlers.navigateToPurchase(supplier.supplier_id)}
                            >
                              <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
                              PO
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* SECTION: Pagination */}
      <section className="w-full border-t border-border bg-card sticky bottom-0 z-10" data-controller-name="Pagination Hub">
        <div className="container mx-auto px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-xs text-muted-foreground">
                Displaying <span className="font-bold text-foreground">{(state.page - 1) * state.pageSize + 1} - {Math.min(state.page * state.pageSize, state.total)}</span> of <span className="font-bold text-foreground">{state.total}</span> Partners
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Rows</span>
                <Select value={state.pageSize.toString()} onValueChange={(v) => handlers.setPageSize(Number(v))}>
                  <SelectTrigger className="h-8 w-[70px] bg-background border-input text-xs font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Button 
                size="icon" 
                variant="outline" 
                className="h-8 w-8 border-input hover:bg-secondary" 
                disabled={state.page <= 1} 
                onClick={() => handlers.setPage(1)}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="h-8 w-8 border-input hover:bg-secondary" 
                disabled={state.page <= 1} 
                onClick={() => handlers.setPage(state.page - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center gap-1 mx-2">
                <span className="text-xs font-bold px-2 py-1 bg-muted rounded text-foreground">
                  Page {state.page}
                </span>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">of {totalPages}</span>
              </div>

              <Button 
                size="icon" 
                variant="outline" 
                className="h-8 w-8 border-input hover:bg-secondary" 
                disabled={state.page >= totalPages} 
                onClick={() => handlers.setPage(state.page + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="h-8 w-8 border-input hover:bg-secondary" 
                disabled={state.page >= totalPages} 
                onClick={() => handlers.setPage(totalPages)}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * Industrial Metric Card
 */
const MetricCard = ({ title, value, icon, trend, isDestructive = false }: { 
  title: string; 
  value: string | number; 
  icon: React.ReactNode; 
  trend: string;
  isDestructive?: boolean;
}) => (
  <Card className="bg-card border-border shadow-none relative overflow-hidden group hover:border-primary/40 transition-colors">
    <div className={cn(
      "absolute top-0 left-0 w-1 h-full", 
      isDestructive ? "bg-destructive/40" : "bg-primary/20"
    )} />
    <CardContent className="p-5">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider font-header">
            {title}
          </p>
          <p className="text-2xl font-bold font-display text-foreground tabular-nums">
            {value}
          </p>
          <p className="text-[10px] font-medium text-muted-foreground/80 italic">
            {trend}
          </p>
        </div>
        <div className="p-2.5 bg-muted/50 rounded-sm group-hover:scale-105 transition-transform duration-300">
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>
);

/**
 * Table Sort Indicator
 */
const SortIcon = ({ field, current }: { field: string; current: SupplierListState['sort'] }) => {
  if (current.sortBy !== field) return <ArrowUpDown className="h-3 w-3 text-muted-foreground opacity-30" />;
  return current.sortOrder === 'asc' 
    ? <TrendingUp className="h-3 w-3 text-primary" /> 
    : <TrendingUp className="h-3 w-3 text-primary rotate-180" />;
};
