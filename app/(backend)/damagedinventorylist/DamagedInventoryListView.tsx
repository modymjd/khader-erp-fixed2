'use client'

import React from 'react';
import type { InventoryItemType } from '@/backend/actions/DamagedInventoryList';
import type { DamagedInventoryListState, DamagedInventoryListHandlers } from '@/backend/hooks/useDamagedInventoryList';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { 
  Badge 
} from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Calendar, 
  TrendingDown, 
  Package, 
  FileWarning,
  XCircle,
  RefreshCw,
  LayoutDashboard
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface Props {
  state: DamagedInventoryListState;
  handlers: DamagedInventoryListHandlers;
}

export const DamagedInventoryListView = ({ state, handlers }: Props) => {
  const {
    filterForm,
    page,
    pageSize,
    loading,
    data,
    total,
    kpis,
    employeeOptions,
    viewingRecord,
    ITEM_TYPE_LABELS
  } = state;

  const {
    handleFilterChange,
    applyFilters,
    clearFilters,
    handleRecordDamage,
    setViewingRecord,
    setPage,
    setPageSize
  } = handlers;

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Module */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <Breadcrumb className="mb-2">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-muted-foreground cursor-default">Inventory</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-foreground font-semibold">Damaged Inventory</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-3xl font-display font-bold tracking-tight">Damaged Inventory</h1>
              <p className="text-muted-foreground text-sm">Monitor and record inventory losses across materials and products.</p>
            </div>
            <Button 
              onClick={handleRecordDamage} 
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-6 gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Record Damage</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. KPI Summary Module */}
      <section className="w-full py-8" data-controller-name="KPI Summary">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border shadow-xs hover:border-destructive/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Financial Impact</p>
                    <h3 className="text-3xl font-display font-bold text-destructive">
                      ${kpis?.totalCostImpact?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                    </h3>
                  </div>
                  <div className="p-3 bg-destructive/10 rounded-lg">
                    <TrendingDown className="w-6 h-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Volume Impact</p>
                    <h3 className="text-3xl font-display font-bold text-primary">
                      {kpis?.totalQuantityLost?.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 }) || '0.000'}
                    </h3>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs hover:border-warning/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Incident Count</p>
                    <h3 className="text-3xl font-display font-bold text-warning">
                      {kpis?.incidentCount || 0}
                    </h3>
                  </div>
                  <div className="p-3 bg-warning/10 rounded-lg">
                    <FileWarning className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Advanced Filter Module */}
      <section className="w-full pb-8" data-controller-name="Filter Matrix">
        <div className="container mx-auto px-8">
          <Card className="bg-card border-border border-t-2 border-t-primary/50">
            <CardHeader className="py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <CardTitle className="text-lg font-header">Filter Controls</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[240px] space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Search Keyword</label>
                  <Input
                    className="h-10 px-4 bg-muted/50 border-input focus:ring-2 focus:ring-primary"
                    placeholder="Damage code or item name..."
                    value={filterForm.keyword}
                    onChange={(e) => handleFilterChange('keyword', e.target.value)}
                  />
                </div>

                <div className="w-[180px] space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Item Type</label>
                  <Select 
                    value={filterForm.itemType} 
                    onValueChange={(val) => handleFilterChange('itemType', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-input">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-md" value="ALL">All Types</SelectItem>
                      <SelectItem className="rounded-md" value="RAW_MATERIAL">{ITEM_TYPE_LABELS.RAW_MATERIAL}</SelectItem>
                      <SelectItem className="rounded-md" value="FINAL_PRODUCT">{ITEM_TYPE_LABELS.FINAL_PRODUCT}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[220px] space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Responsible Employee</label>
                  <Select 
                    value={filterForm.responsibleEmployeeId} 
                    onValueChange={(val) => handleFilterChange('responsibleEmployeeId', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-input">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-md" value="ALL">All Employees</SelectItem>
                      {employeeOptions.map(emp => (
                        <SelectItem key={emp.id} value={emp.id} className="rounded-md">
                          {emp.employeeCode} - {emp.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[160px] space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Start Date</label>
                  <Input 
                    type="date"
                    className="h-10 px-4 bg-muted/50 border-input"
                    value={filterForm.startDate}
                    onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  />
                </div>

                <div className="w-[160px] space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">End Date</label>
                  <Input 
                    type="date"
                    className="h-10 px-4 bg-muted/50 border-input"
                    value={filterForm.endDate}
                    onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={applyFilters} className="bg-primary text-primary-foreground h-10 px-4 hover:bg-primary/90">
                    <Search className="w-4 h-4 mr-2" /> Apply
                  </Button>
                  <Button variant="secondary" onClick={clearFilters} className="bg-secondary text-secondary-foreground h-10 px-4 border border-border">
                    <RefreshCw className="w-4 h-4 mr-2" /> Reset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. Data Matrix Module */}
      <section className="w-full pb-12" data-controller-name="Inventory Table">
        <div className="container mx-auto px-8">
          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50 border-b border-border">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground">ID / Date</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground">Item Details</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground text-center">Type</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground text-right">Qty Lost</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground text-right">Cost Impact</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground">Responsible</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground">Reason</TableHead>
                      <TableHead className="font-header text-xs uppercase font-bold py-4 px-6 text-muted-foreground text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2">
                            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            <span className="text-muted-foreground font-medium">Fetching inventory records...</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : data.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <XCircle className="w-12 h-12 opacity-20" />
                            <span className="font-medium">No damage records found matching criteria.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      data.map((row) => (
                        <TableRow key={row.id} className="border-b border-border hover:bg-muted/30 transition-colors group">
                          <TableCell className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-mono text-sm font-semibold text-foreground">{row.damageCode}</span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> {new Date(row.damageDate).toLocaleDateString()}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground line-clamp-1">{row.itemName}</span>
                              <span className="text-xs text-muted-foreground font-mono">{row.itemCode}</span>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-center">
                            <Badge variant="outline" className={`rounded-sm text-[10px] uppercase font-bold ${
                              row.itemType === 'RAW_MATERIAL' ? 'border-info text-info bg-info/5' : 'border-primary text-primary bg-primary/5'
                            }`}>
                              {ITEM_TYPE_LABELS[row.itemType as InventoryItemType] || row.itemType}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-right font-mono text-sm">
                            {row.quantityLost?.toFixed(3)}
                          </TableCell>
                          <TableCell className="px-6 py-4 text-right font-mono font-semibold text-destructive">
                            ${row.costImpact?.toFixed(2)}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <span className="text-sm font-medium text-foreground">{row.responsibleEmployeeName || '—'}</span>
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <span className="text-xs text-muted-foreground line-clamp-1 max-w-[150px]">{row.reason}</span>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-right">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => setViewingRecord(row)}
                              className="bg-accent text-accent-foreground hover:bg-accent/80 h-8 gap-2"
                            >
                              <Eye className="w-3.5 h-3.5" /> Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Module */}
              <div className="flex flex-col sm:flex-row items-center justify-between px-8 py-4 bg-muted/30 border-t border-border gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    Total records: <span className="text-foreground font-semibold">{total}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Rows per page:</span>
                    <Select
                      value={pageSize.toString()}
                      onValueChange={(val) => {
                        setPageSize(Number(val));
                        setPage(1);
                      }}
                    >
                      <SelectTrigger className="h-8 w-[100px] bg-card border-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem className="rounded-md" value="10">10 Rows</SelectItem>
                        <SelectItem className="rounded-md" value="20">20 Rows</SelectItem>
                        <SelectItem className="rounded-md" value="50">50 Rows</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    Page <span className="text-foreground">{page}</span> of {Math.ceil(total / pageSize)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button 
                      variant="outline" 
                      size="icon"
                      className="h-8 w-8 bg-card"
                      disabled={page <= 1 || loading} 
                      onClick={() => setPage(p => Math.max(1, (typeof p === 'number' ? p : 1) - 1))}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      className="h-8 w-8 bg-card"
                      disabled={page * pageSize >= total || loading} 
                      onClick={() => setPage(p => (typeof p === 'number' ? p : 1) + 1)}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Record Details Dialog */}
      <Dialog open={!!viewingRecord} onOpenChange={(open) => !open && setViewingRecord(null)}>
        <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-auto max-h-[90vh]">
          <DialogHeader className="p-6 border-b border-border bg-muted/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <LayoutDashboard className="w-5 h-5 text-primary" />
              </div>
              <DialogTitle className="text-xl font-header">Damage Record Details</DialogTitle>
            </div>
          </DialogHeader>
          
          {viewingRecord && (
            <div className="p-6 space-y-8 font-body">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground mb-1 tracking-widest">General Information</p>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Damage ID</span>
                        <span className="font-mono text-sm font-semibold">{viewingRecord.damageCode}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Report Date</span>
                        <span className="text-sm font-medium">{new Date(viewingRecord.damageDate).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Item Type</span>
                        <Badge variant="outline" className="rounded-sm">
                          {ITEM_TYPE_LABELS[viewingRecord.itemType as InventoryItemType]}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground mb-1 tracking-widest">Impact Analysis</p>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Quantity Lost</span>
                        <span className="text-sm font-bold text-primary">{viewingRecord.quantityLost.toFixed(3)} Units</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Financial Cost</span>
                        <span className="text-sm font-bold text-destructive">${viewingRecord.costImpact.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 py-2">
                        <span className="text-muted-foreground text-sm">Responsible</span>
                        <span className="text-sm font-medium">{viewingRecord.responsibleEmployeeName || 'Not Assigned'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg border border-border">
                <p className="text-xs font-bold uppercase text-muted-foreground mb-2 tracking-widest">Item Specification</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-md font-mono text-xs font-bold text-muted-foreground">
                    IMG
                  </div>
                  <div>
                    <h4 className="font-header font-bold text-foreground">{viewingRecord.itemName}</h4>
                    <p className="text-xs text-muted-foreground font-mono">{viewingRecord.itemCode}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground mb-2 tracking-widest">Root Cause / Reason</p>
                <div className="p-4 bg-background border border-border rounded-lg text-sm text-foreground leading-relaxed">
                  {viewingRecord.reason || "No detailed reason provided for this damage record."}
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter className="p-6 border-t border-border bg-muted/30">
            <Button 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border" 
              onClick={() => setViewingRecord(null)}
            >
              Close Details
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
