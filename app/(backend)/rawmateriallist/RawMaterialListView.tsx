'use client'

import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Package, 
  Plus, 
  History, 
  Search, 
  Filter, 
  Download, 
  Columns, 
  Eye, 
  Edit3, 
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  AlertTriangle,
  Layers,
  Users,
  DollarSign
} from 'lucide-react';
import type { 
  RawMaterialListState, 
  RawMaterialListHandlers, 
  ColumnKey 
} from '@/backend/hooks/useRawMaterialList';

interface Props {
  state: RawMaterialListState;
  handlers: RawMaterialListHandlers;
}

export const RawMaterialListView = ({ state, handlers }: Props) => {
  const currentTimestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen bg-background font-body">
      {/* 1. Page Header Section */}
      <section className="border-b border-border bg-card" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-header font-bold tracking-tight text-foreground">
                  Raw Materials
                </h1>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <RefreshCw className="h-3 w-3" />
                Inventory managed system • Last sync: {currentTimestamp}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
                onClick={handlers.navigateToPurchaseRecord}
              >
                <History className="mr-2 h-4 w-4" />
                Record Material Purchase
              </Button>
              <Button 
                variant="default" 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handlers.navigateToCreate}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add New Raw Material
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Insight Section */}
      <section className="bg-background" data-controller-name="Inventory Insights">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground truncate max-w-[80%]">Total Distinct Materials</CardTitle>
                <Layers className="h-4 w-4 text-info" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-foreground">
                  {state.kpiData ? state.kpiData.total_materials_count.toLocaleString() : '-'}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground truncate max-w-[80%]">Total Inventory Value</CardTitle>
                <DollarSign className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-foreground">
                  {state.kpiData ? `$${state.kpiData.total_inventory_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '-'}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground truncate max-w-[80%]">Low Stock Items</CardTitle>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-foreground">
                  {state.kpiData ? state.kpiData.low_stock_items_count : '-'}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground truncate max-w-[80%]">Active Suppliers</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-foreground">
                  {state.kpiData ? state.kpiData.active_suppliers_count : '-'}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Primary Data Workspace Section */}
      <section className="bg-background" data-controller-name="Raw Material Matrix">
        <div className="container mx-auto px-8 pb-12">
          <Card className="border-border bg-card overflow-hidden">
            {/* Control & Filter Bar */}
            <div className="p-4 border-b border-border bg-muted/30">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-[300px]">
                    <Input
                      placeholder="Search material name or code..."
                      className="h-10 px-4 bg-background border-input"
                      value={state.searchInput}
                      onChange={handlers.handleSearchChange}
                      onCompositionStart={handlers.handleCompositionStart}
                      onCompositionEnd={handlers.handleCompositionEnd}
                      onKeyDown={handlers.handleSearchKeyDown}
                      onBlur={handlers.handleSearchBlur}
                    />
                  </div>
                  <Select
                    value={state.filters.filter_materialType || 'ALL'}
                    onValueChange={(v) => handlers.handleFilterChange('filter_materialType', v === 'ALL' ? undefined : v)}
                  >
                    <SelectTrigger className="w-[160px] h-10 bg-background">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="ALL">All Types</SelectItem>
                      {state.filterOptions.material_types.map(t => (
                        <SelectItem key={t} value={t} className="rounded-md">{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={state.filters.filter_supplierId || 'ALL'}
                    onValueChange={(v) => handlers.handleFilterChange('filter_supplierId', v === 'ALL' ? undefined : v)}
                  >
                    <SelectTrigger className="w-[180px] h-10 bg-background">
                      <SelectValue placeholder="All Suppliers" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="ALL">All Suppliers</SelectItem>
                      {state.filterOptions.suppliers.map(s => (
                        <SelectItem key={s.supplier_id} value={s.supplier_id} className="rounded-md">{s.supplier_name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={state.filters.filter_stockStatus || 'ALL'}
                    onValueChange={(v) => handlers.handleFilterChange('filter_stockStatus', v === 'ALL' ? undefined : v as any)}
                  >
                    <SelectTrigger className="w-[160px] h-10 bg-background">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="NORMAL" className="rounded-md">{state.STOCK_STATUS_LABELS['NORMAL']}</SelectItem>
                      <SelectItem value="LOW_STOCK" className="rounded-md">{state.STOCK_STATUS_LABELS['LOW_STOCK']}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    variant="ghost" 
                    className="h-10 text-muted-foreground hover:text-foreground hover:bg-accent"
                    onClick={handlers.clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-10 bg-background border-input">
                        <Columns className="mr-2 h-4 w-4" />
                        Columns
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                      {(Object.keys(state.COLUMN_LABELS) as ColumnKey[]).map(key => (
                        <DropdownMenuCheckboxItem
                          key={key}
                          checked={state.visibleColumns[key]}
                          onCheckedChange={() => handlers.toggleColumn(key)}
                        >
                          {state.COLUMN_LABELS[key]}
                        </DropdownMenuCheckboxItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button 
                    variant="outline" 
                    className="h-10 bg-background border-input"
                    onClick={handlers.handleExport}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            </div>

            {/* Data Matrix (Main Data Table) */}
            <div className="relative overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    {state.visibleColumns.code && <TableHead className="py-4 font-semibold text-foreground">{state.COLUMN_LABELS.code}</TableHead>}
                    {state.visibleColumns.type && <TableHead className="py-4 font-semibold text-foreground">{state.COLUMN_LABELS.type}</TableHead>}
                    {state.visibleColumns.supplier && <TableHead className="py-4 font-semibold text-foreground">{state.COLUMN_LABELS.supplier}</TableHead>}
                    {state.visibleColumns.price && <TableHead className="py-4 font-semibold text-foreground text-right">{state.COLUMN_LABELS.price}</TableHead>}
                    {state.visibleColumns.stock && <TableHead className="py-4 font-semibold text-foreground text-right">{state.COLUMN_LABELS.stock}</TableHead>}
                    {state.visibleColumns.threshold && <TableHead className="py-4 font-semibold text-foreground text-right">{state.COLUMN_LABELS.threshold}</TableHead>}
                    {state.visibleColumns.value && <TableHead className="py-4 font-semibold text-foreground text-right">{state.COLUMN_LABELS.value}</TableHead>}
                    {state.visibleColumns.status && <TableHead className="py-4 font-semibold text-foreground text-center">{state.COLUMN_LABELS.status}</TableHead>}
                    {state.visibleColumns.actions && <TableHead className="py-4 font-semibold text-foreground text-right">Actions</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isLoading ? (
                    <TableRow>
                      <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center gap-2">
                          <RefreshCw className="h-6 w-6 animate-spin" />
                          <span>Loading raw materials inventory...</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.listData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                        No raw materials found for the current filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.listData.map((item) => (
                      <TableRow key={item.rawmaterial_id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        {state.visibleColumns.code && (
                          <TableCell className="py-4">
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground line-clamp-1">{item.rawmaterial_name}</span>
                              <span className="text-xs text-muted-foreground font-mono">{item.rawmaterial_materialCode}</span>
                            </div>
                          </TableCell>
                        )}
                        {state.visibleColumns.type && <TableCell className="py-4 text-muted-foreground">{item.rawmaterial_materialType}</TableCell>}
                        {state.visibleColumns.supplier && <TableCell className="py-4 text-muted-foreground">{item.supplier?.supplier_name || '-'}</TableCell>}
                        {state.visibleColumns.price && (
                          <TableCell className="py-4 text-right font-mono text-foreground">
                            ${item.rawmaterial_unitPrice.toFixed(2)}
                          </TableCell>
                        )}
                        {state.visibleColumns.stock && (
                          <TableCell className="py-4 text-right font-mono text-foreground">
                            {item.rawmaterial_quantity.toFixed(3)} <span className="text-xs text-muted-foreground uppercase">{item.rawmaterial_measurementUnit}</span>
                          </TableCell>
                        )}
                        {state.visibleColumns.threshold && (
                          <TableCell className="py-4 text-right font-mono text-muted-foreground">
                            {item.rawmaterial_lowStockThreshold.toFixed(3)} <span className="text-[10px] uppercase">{item.rawmaterial_measurementUnit}</span>
                          </TableCell>
                        )}
                        {state.visibleColumns.value && (
                          <TableCell className="py-4 text-right font-mono font-semibold text-foreground">
                            ${item.rawmaterial_totalValue.toFixed(2)}
                          </TableCell>
                        )}
                        {state.visibleColumns.status && (
                          <TableCell className="py-4 text-center">
                            <Badge 
                              className={
                                item.rawmaterial_stockStatus === 'LOW_STOCK' 
                                  ? "bg-destructive text-destructive-foreground hover:bg-destructive" 
                                  : "bg-success text-success-foreground hover:bg-success"
                              }
                            >
                              {state.STOCK_STATUS_LABELS[item.rawmaterial_stockStatus]}
                            </Badge>
                          </TableCell>
                        )}
                        {state.visibleColumns.actions && (
                          <TableCell className="py-4 text-right">
                            <div className="flex justify-end gap-1">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-info hover:bg-info/10"
                                onClick={() => handlers.navigateToDetail(item.rawmaterial_id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                                onClick={() => handlers.navigateToEdit(item.rawmaterial_id)}
                              >
                                <Edit3 className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-success hover:bg-success/10"
                                onClick={() => handlers.navigateToPurchaseMaterial(item.rawmaterial_id)}
                              >
                                <ShoppingCart className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination & Footer Bar */}
            <div className="p-4 bg-muted/30 border-t border-border" data-controller-name="Navigation Footer">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-muted-foreground">
                  Showing <span className="text-foreground font-medium">{state.totalCount === 0 ? 0 : ((state.filters.page! - 1) * state.filters.page_size!) + 1}</span> to <span className="text-foreground font-medium">{Math.min(state.filters.page! * state.filters.page_size!, state.totalCount)}</span> of <span className="text-foreground font-medium">{state.totalCount}</span> entries
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Rows per page:</span>
                    <Select
                      value={state.filters.page_size?.toString()}
                      onValueChange={(v) => handlers.handleFilterChange('page_size', parseInt(v, 10))}
                    >
                      <SelectTrigger className="w-[80px] h-8 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem value="10" className="rounded-md">10</SelectItem>
                        <SelectItem value="20" className="rounded-md">20</SelectItem>
                        <SelectItem value="50" className="rounded-md">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-background"
                      disabled={state.filters.page === 1}
                      onClick={() => handlers.handleFilterChange('page', state.filters.page! - 1)}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>
                    <div className="flex items-center justify-center min-w-[32px] text-sm font-medium">
                      {state.filters.page}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-background"
                      disabled={state.filters.page! * state.filters.page_size! >= state.totalCount}
                      onClick={() => handlers.handleFilterChange('page', state.filters.page! + 1)}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
