'use client'

import React from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import {
  LayoutDashboard,
  Calendar,
  Filter,
  Download,
  AlertTriangle,
  History,
  TrendingUp,
  Box,
  ChevronRight,
} from 'lucide-react'
import type { InventoryReportsState, InventoryReportsHandlers } from '@/backend/hooks/useInventoryReports'
import type { InventoryItemType } from '@/backend/actions/InventoryReports'

interface Props {
  state: InventoryReportsState
  handlers: InventoryReportsHandlers
}

export const InventoryReportsView = ({ state, handlers }: Props) => {
  const renderLoading = () => (
    <div className="flex items-center justify-center h-24 text-muted-foreground animate-pulse font-body">
      Processing industrial data...
    </div>
  )

  const renderEmptyTable = (columns: number) => (
    <TableRow>
      <TableCell colSpan={columns} className="h-32 text-center text-muted-foreground font-body">
        No records found for current filters
      </TableCell>
    </TableRow>
  )

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Top Bar: Context & Global Controls */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10" data-controller-name="Context & Controls">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold font-display tracking-tight flex items-center gap-3">
                <LayoutDashboard className="w-8 h-8 text-primary" />
                Inventory Analytics & Status
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">Real-time oversight of manufacturing assets and movement</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-secondary p-1 rounded-md border border-border">
                <Select
                  value={state.formFields.itemType}
                  onValueChange={(val) => handlers.handleFormFieldChange('itemType', val)}
                >
                  <SelectTrigger className="w-[180px] h-9 border-none bg-transparent focus:ring-0">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm">
                    <SelectItem value="ALL" className="rounded-sm">All Categories</SelectItem>
                    <SelectItem value="RAW_MATERIAL" className="rounded-sm">{state.itemTypeLabels['RAW_MATERIAL']}</SelectItem>
                    <SelectItem value="FINAL_PRODUCT" className="rounded-sm">{state.itemTypeLabels['FINAL_PRODUCT']}</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  size="sm" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-7"
                  onClick={handlers.handleApplyTypeFilter}
                >
                  Apply
                </Button>
              </div>

              <div className="flex items-center gap-2 bg-secondary p-1 rounded-md border border-border">
                <div className="flex items-center px-2">
                  <Calendar className="w-4 h-4 text-muted-foreground mr-2" />
                  <Input
                    type="date"
                    className="w-[140px] h-7 border-none bg-transparent focus-visible:ring-0 p-1 text-xs"
                    value={state.formFields.startDate}
                    onChange={(e) => handlers.handleFormFieldChange('startDate', e.target.value)}
                  />
                  <span className="text-muted-foreground px-2">—</span>
                  <Input
                    type="date"
                    className="w-[140px] h-7 border-none bg-transparent focus-visible:ring-0 p-1 text-xs"
                    value={state.formFields.endDate}
                    onChange={(e) => handlers.handleFormFieldChange('endDate', e.target.value)}
                  />
                </div>
                <Button 
                  size="sm" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-7"
                  onClick={handlers.handleApplyDateFilter}
                >
                  Filter
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 text-xs hover:bg-accent hover:text-accent-foreground"
                  onClick={handlers.handleClearFilters}
                >
                  Clear
                </Button>
              </div>

              <Dialog open={state.isExportDialogOpen} onOpenChange={handlers.setIsExportDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 font-semibold">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] border-border bg-card text-card-foreground">
                  <DialogHeader>
                    <DialogTitle className="font-display text-xl">Export Inventory Report</DialogTitle>
                    <DialogDescription className="text-muted-foreground">Select high-fidelity format for your regulatory report</DialogDescription>
                  </DialogHeader>
                  <div className="py-6 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Output Format</label>
                      <Select value={state.exportFormat} onValueChange={handlers.setExportFormat}>
                        <SelectTrigger className="w-full h-11">
                          <SelectValue placeholder="Select Format" />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm">
                          <SelectItem value="CSV" className="rounded-sm">CSV Spreadsheet (.csv)</SelectItem>
                          <SelectItem value="PDF" className="rounded-sm">Production Report (.pdf)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter className="gap-2 sm:gap-0">
                    <DialogClose asChild>
                      <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-accent">Cancel</Button>
                    </DialogClose>
                    <Button 
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={handlers.handleExportData}
                    >
                      Process Export
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Executive KPI Row */}
      <section className="w-full" data-controller-name="Executive KPI Row">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-border shadow-xs overflow-hidden">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground font-header uppercase tracking-wider mb-2">Inventory Total Value</p>
                {state.isLoading || !state.kpis ? (
                  <div className="h-10 w-32 bg-muted animate-pulse rounded" />
                ) : (
                  <>
                    <div className="text-3xl font-bold font-display text-primary">
                      ${state.kpis.total_inventory_value.toLocaleString()}
                    </div>
                    <div className="mt-3 flex gap-4 text-xs">
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">Raw</span>
                        <span className="font-semibold">${state.kpis.raw_material_value.toLocaleString()}</span>
                      </div>
                      <div className="w-[1px] bg-border h-full" />
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">Final</span>
                        <span className="font-semibold">${state.kpis.final_product_value.toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs overflow-hidden">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground font-header uppercase tracking-wider mb-2">Stock Health Status</p>
                {state.isLoading || !state.kpis ? (
                  <div className="h-10 w-24 bg-muted animate-pulse rounded" />
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold font-display">
                        {state.kpis.active_low_stock_count}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Active Alerts</p>
                    </div>
                    {state.kpis.active_low_stock_count > 0 ? (
                      <Badge className="bg-destructive text-destructive-foreground px-3 py-1 rounded-sm border-none font-semibold">
                        CRITICAL
                      </Badge>
                    ) : (
                      <Badge className="bg-success text-success-foreground px-3 py-1 rounded-sm border-none font-semibold">
                        HEALTHY
                      </Badge>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs overflow-hidden">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground font-header uppercase tracking-wider mb-2">Stagnation Metric</p>
                {state.isLoading || !state.kpis ? (
                  <div className="h-10 w-24 bg-muted animate-pulse rounded" />
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold font-display">
                      {state.kpis.aging_items_count}
                    </div>
                    <AlertTriangle className={`w-6 h-6 ${state.kpis.aging_items_count > 10 ? 'text-warning' : 'text-muted-foreground opacity-30'}`} />
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-3">Non-moving items &gt; 90 days</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs overflow-hidden">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground font-header uppercase tracking-wider mb-2">Movement Volume</p>
                {state.isLoading || !state.kpis ? (
                  <div className="h-10 w-24 bg-muted animate-pulse rounded" />
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold font-display">
                      {state.kpis.total_transactions}
                    </div>
                    <TrendingUp className="w-6 h-6 text-info" />
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-3">Total transactions in period</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 2: Core Analytics Grid */}
      <section className="w-full" data-controller-name="Core Analytics Grid">
        <div className="container mx-auto px-8 pb-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch">
            {/* Movement Trend */}
            <Card className="bg-card border-border flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-secondary/20 py-4 px-6">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-header line-clamp-1">Movement Volume Trend</CardTitle>
                  <CardDescription className="text-xs line-clamp-1">Tracking inbound vs outbound logistical flows</CardDescription>
                </div>
                <History className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <div className="overflow-x-auto">
                  {state.isLoading || !state.trends ? renderLoading() : (
                    <Table>
                      <TableHeader className="bg-secondary/40">
                        <TableRow className="border-border">
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4">Date</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4 text-right">Inbound (Qty)</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4 text-right">Outbound (Qty)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.trends.length === 0 ? renderEmptyTable(3) : state.trends.map((trend) => (
                          <TableRow key={trend.date} className="hover:bg-accent/30 border-border">
                            <TableCell className="px-6 py-4 font-medium">{trend.date}</TableCell>
                            <TableCell className="px-6 py-4 text-right text-success font-semibold">+{trend.inbound_volume}</TableCell>
                            <TableCell className="px-6 py-4 text-right text-destructive font-semibold">-{trend.outbound_volume}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Asset Allocation */}
            <Card className="bg-card border-border flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-secondary/20 py-4 px-6">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-header line-clamp-1">Current Asset Allocation</CardTitle>
                  <CardDescription className="text-xs line-clamp-1">Value composition across categories and types</CardDescription>
                </div>
                <Box className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <div className="overflow-x-auto">
                  {state.isLoading || !state.allocations ? renderLoading() : (
                    <Table>
                      <TableHeader className="bg-secondary/40">
                        <TableRow className="border-border">
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4">Category</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4">Item Classification</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-4 text-right">Aggregated Value</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.allocations.length === 0 ? renderEmptyTable(3) : state.allocations.map((alloc, idx) => (
                          <TableRow key={`${alloc.item_type}-${alloc.category_name}-${idx}`} className="hover:bg-accent/30 border-border">
                            <TableCell className="px-6 py-4 font-medium">{alloc.category_name}</TableCell>
                            <TableCell className="px-6 py-4">
                              <Badge variant="outline" className="border-border text-muted-foreground uppercase text-[10px] font-bold">
                                {state.itemTypeLabels[alloc.item_type as InventoryItemType]}
                              </Badge>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-right font-display text-info">${alloc.total_value.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 3: Actionable Data Matrices */}
      <section className="w-full" data-controller-name="Actionable Data Matrices">
        <div className="container mx-auto px-8 pb-12">
          <div className="grid grid-cols-1 gap-8">
            {/* Low-Stock Alerts */}
            <Card className="bg-card border-border overflow-hidden">
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between border-b border-border/50 bg-muted/30 py-4 px-6 gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-header text-destructive flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Critical Low-Stock Thresholds
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="bg-secondary/50 border-border hover:bg-accent h-8 text-xs font-semibold" onClick={handlers.navigateToRawMaterials}>
                    Manage Raw Materials
                  </Button>
                  <Button variant="outline" size="sm" className="bg-secondary/50 border-border hover:bg-accent h-8 text-xs font-semibold" onClick={handlers.navigateToFinalProducts}>
                    Audit Final Products
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  {state.isLoading || !state.lowStockAlerts ? renderLoading() : (
                    <Table>
                      <TableHeader className="bg-secondary/20">
                        <TableRow className="border-border">
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3">Code & Name</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3">Classification</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-right">Current Qty</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-right">Safety Limit</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-center">Status</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.lowStockAlerts.length === 0 ? renderEmptyTable(6) : state.lowStockAlerts.map((alert) => (
                          <TableRow key={`alert-${alert.item_id}`} className="hover:bg-destructive/5 border-border group">
                            <TableCell className="px-6 py-4">
                              <div className="font-bold text-sm tracking-tight">{alert.item_code}</div>
                              <div className="text-xs text-muted-foreground line-clamp-1">{alert.item_name}</div>
                            </TableCell>
                            <TableCell className="px-6 py-4">
                              <span className="text-xs opacity-70">{state.itemTypeLabels[alert.item_type as InventoryItemType]}</span>
                              <div className="text-[10px] text-muted-foreground italic">{alert.category || 'N/A'}</div>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-right font-display text-destructive font-bold">{alert.current_quantity.toLocaleString()}</TableCell>
                            <TableCell className="px-6 py-4 text-right text-muted-foreground">{alert.threshold_limit.toLocaleString()}</TableCell>
                            <TableCell className="px-6 py-4 text-center">
                              <Badge className="bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20 rounded-sm text-[10px] px-2 py-0.5 font-bold uppercase">
                                DEFICIT
                              </Badge>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-right">
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                className="h-8 w-8 p-0 bg-secondary/80 hover:bg-primary hover:text-primary-foreground transition-colors border border-border"
                                onClick={() => handlers.navigateToMovementLog({ item_id: alert.item_id, item_type: alert.item_type as InventoryItemType })}
                              >
                                <History className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Aging & Non-moving Items */}
            <Card className="bg-card border-border overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/30 py-4 px-6">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-header flex items-center gap-2">
                    <History className="w-5 h-5 text-warning" />
                    Inactive Inventory Identification
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  {state.isLoading || !state.agingItems ? renderLoading() : (
                    <Table>
                      <TableHeader className="bg-secondary/20">
                        <TableRow className="border-border">
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3">Inventory Profile</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3">Category</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-right">Available Stock</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3">Last Movement</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-center">Days Idle</TableHead>
                          <TableHead className="font-semibold text-xs uppercase text-muted-foreground px-6 py-3 text-right">Audit Trail</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.agingItems.length === 0 ? renderEmptyTable(6) : state.agingItems.map((item) => (
                          <TableRow key={`aging-${item.item_id}`} className="hover:bg-accent/30 border-border">
                            <TableCell className="px-6 py-4">
                              <div className="font-bold text-sm tracking-tight">{item.item_code}</div>
                              <div className="text-xs text-muted-foreground line-clamp-1">{item.item_name}</div>
                            </TableCell>
                            <TableCell className="px-6 py-4">
                              <span className="text-xs opacity-70">{state.itemTypeLabels[item.item_type as InventoryItemType]}</span>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-right font-display">{item.current_quantity.toLocaleString()}</TableCell>
                            <TableCell className="px-6 py-4">
                              <span className="text-xs text-muted-foreground font-mono">
                                {item.last_movement_date ? item.last_movement_date.split('T')[0] : 'NEVER'}
                              </span>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-center">
                              <div className={`text-sm font-bold ${item.days_idle > 60 ? 'text-warning' : 'text-muted-foreground'}`}>
                                {item.days_idle > 990 ? '99+' : item.days_idle} <span className="text-[10px] font-normal opacity-70">DAYS</span>
                              </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-right">
                              <Button 
                                size="sm" 
                                variant="secondary"
                                className="h-8 px-3 bg-secondary/80 hover:bg-primary hover:text-primary-foreground transition-colors border border-border text-[10px] uppercase font-bold"
                                onClick={() => handlers.navigateToMovementLog({ item_id: item.item_id, item_type: item.item_type as InventoryItemType })}
                              >
                                View Log <ChevronRight className="w-3 h-3 ml-1" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
