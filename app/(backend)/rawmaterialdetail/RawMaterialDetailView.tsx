'use client'

import React from 'react'
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  Badge,
  Textarea,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/backend/components/ui'
import { 
  ChevronLeft, 
  Download, 
  Edit3, 
  PlusCircle, 
  Package, 
  DollarSign, 
  Tag, 
  Truck, 
  TrendingUp, 
  History,
  AlertTriangle,
  ChevronRight
} from 'lucide-react'
import type { RawMaterialDetailState, RawMaterialDetailHandlers } from '@/backend/hooks/useRawMaterialDetail'
import type { TimeframeSelection, InventoryMovementType, PurchasePaymentStatus } from '@/backend/actions/RawMaterialDetail'

interface Props {
  state: RawMaterialDetailState
  handlers: RawMaterialDetailHandlers
}

const TIMEFRAME_LABELS: Record<TimeframeSelection, string> = {
  '7D': 'Last 7 Days',
  '30D': 'Last 30 Days',
  'YTD': 'Year to Date',
}

const MOVEMENT_TYPE_LABELS: Record<InventoryMovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment',
}

const PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid',
}

export const RawMaterialDetailView = ({ state, handlers }: Props) => {
  if (state.isPageLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-muted-foreground animate-pulse font-body">
        Initializing industrial data stream...
      </div>
    )
  }

  if (!state.detailData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-destructive font-header">
        Material identification failed. Data record not found.
      </div>
    )
  }

  const { detailData } = state

  const renderPagination = (page: number, pageSize: number, total: number, setPage: (p: number) => void) => {
    const maxPage = Math.ceil(total / pageSize) || 1
    return (
      <div className="flex items-center justify-between px-2 py-4 border-t border-border">
        <span className="text-sm text-muted-foreground font-body">
          Page <span className="text-foreground font-medium">{page}</span> of {maxPage}
        </span>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="h-8 px-3"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Previous
          </Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={page >= maxPage}
            onClick={() => setPage(page + 1)}
            className="h-8 px-3"
          >
            Next <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body pb-12">
      {/* 1. Page Header Module */}
      <section className="border-b border-border bg-card/30" data-controller-name="Material Global Header">
        <div className="container mx-auto px-8 py-6">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-4 uppercase tracking-wider font-header">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span>Raw Materials</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground">{detailData.material_name}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold font-header text-foreground leading-tight">
                  {detailData.material_name}
                </h1>
                <Badge 
                  variant={detailData.is_low_stock ? "destructive" : "secondary"}
                  className="rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase"
                >
                  {detailData.is_low_stock ? "Low Stock Alert" : "Adequate Inventory"}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground">
                <span className="bg-secondary px-2 py-0.5 rounded text-secondary-foreground">ID: {detailData.material_code}</span>
                <span>•</span>
                <span>{detailData.material_type}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" onClick={handlers.handleDownloadReport} className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground">
                <Download className="w-4 h-4 mr-2" /> Download Report
              </Button>
              
              <Dialog open={state.isManualMovementOpen} onOpenChange={handlers.setIsManualMovementOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-border hover:bg-accent hover:text-accent-foreground">
                    <PlusCircle className="w-4 h-4 mr-2" /> Log Manual Movement
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-header">Manual Inventory Adjustment</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Net Change Quantity</label>
                      <Input 
                        type="number" 
                        value={state.manualMovementForm.net_change} 
                        onChange={(e) => handlers.handleFormFieldChange('net_change', e.target.value)} 
                        placeholder="e.g. 50.00 or -25.50"
                        className="bg-background border-input focus:ring-ring px-3"
                      />
                      <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Positive for additions, Negative for deductions</p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Adjustment Reason / Notes</label>
                      <Textarea 
                        value={state.manualMovementForm.notes} 
                        onChange={(e) => handlers.handleFormFieldChange('notes', e.target.value)} 
                        placeholder="Detail the reason for this manual entry..."
                        className="bg-background border-input min-h-[100px]"
                      />
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button variant="secondary" onClick={() => handlers.setIsManualMovementOpen(false)}>Cancel Action</Button>
                    <Button 
                      variant="default"
                      className="bg-primary text-primary-foreground"
                      onClick={handlers.handleManualMovementSubmit} 
                      disabled={state.isManualMovementSubmitting || !state.manualMovementForm.net_change}
                    >
                      {state.isManualMovementSubmitting ? "Processing..." : "Commit Log"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button onClick={handlers.handleEditMaterial} className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Edit3 className="w-4 h-4 mr-2" /> Edit Material Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Identity & Metrics Dashboard */}
      <section data-controller-name="Core Material Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* KPI 1 */}
            <Card className="bg-card border-border flex flex-col h-full shadow-xs">
              <CardHeader className="pb-2 space-y-0">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Package className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-header">Stock Level</span>
                </div>
                <CardTitle className="text-2xl font-display text-foreground truncate">
                  {detailData.current_quantity.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">{detailData.measurement_unit}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="space-y-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Threshold: {detailData.low_stock_threshold}</span>
                    <span className={`font-bold ${detailData.is_low_stock ? 'text-destructive' : 'text-success'}`}>
                      {Math.round((detailData.current_quantity / (detailData.low_stock_threshold || 1)) * 100)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${detailData.is_low_stock ? 'bg-destructive' : 'bg-primary'}`}
                      style={{ width: `${Math.min(100, (detailData.current_quantity / (detailData.low_stock_threshold * 2 || 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* KPI 2 */}
            <Card className="bg-card border-border flex flex-col h-full shadow-xs">
              <CardHeader className="pb-2 space-y-0">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-header">Financial Value</span>
                </div>
                <CardTitle className="text-2xl font-display text-foreground truncate">
                  ${detailData.total_value.toLocaleString()}
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <p className="text-xs text-muted-foreground">
                  Unit Cost: <span className="text-foreground font-medium">${detailData.unit_price.toFixed(2)}</span> / {detailData.measurement_unit}
                </p>
              </CardContent>
            </Card>

            {/* KPI 3 */}
            <Card className="bg-card border-border flex flex-col h-full shadow-xs">
              <CardHeader className="pb-2 space-y-0">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Tag className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-header">Classification</span>
                </div>
                <CardTitle className="text-2xl font-display text-foreground truncate">
                  {detailData.material_type}
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <p className="text-xs text-muted-foreground">
                  Registered: <span className="text-foreground font-medium">{new Date(detailData.created_at).toLocaleDateString()}</span>
                </p>
              </CardContent>
            </Card>

            {/* KPI 4 */}
            <Card className="bg-card border-border flex flex-col h-full shadow-xs">
              <CardHeader className="pb-2 space-y-0">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-header">Primary Sourcing</span>
                </div>
                <CardTitle className="text-lg font-bold text-primary truncate leading-tight">
                  {detailData.supplier_name || "Unassigned"}
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <p className="text-xs text-muted-foreground truncate">
                  Last Buy: <span className="text-foreground font-medium">{detailData.last_purchase_date ? new Date(detailData.last_purchase_date).toLocaleDateString() : 'Never'}</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Consumption Analytics Module */}
      <section data-controller-name="Consumption Analytics" className="border-t border-border bg-muted/20">
        <div className="container mx-auto px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Trends Section */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-header text-lg font-bold">Consumption Trend</h3>
                </div>
                <Select 
                  value={state.consumptionTimeframe} 
                  onValueChange={(val: TimeframeSelection) => handlers.setConsumptionTimeframe(val)}
                >
                  <SelectTrigger className="w-[140px] h-9 bg-background">
                    <SelectValue placeholder="Period" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(TIMEFRAME_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Card className="bg-card border-border h-[320px] relative overflow-hidden flex flex-col">
                <CardContent className="p-6 flex-1">
                  {state.isConsumptionLoading ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm italic">
                      Syncing consumption data...
                    </div>
                  ) : state.consumptionChartData.length > 0 ? (
                    <div className="flex flex-col justify-end gap-3 h-full">
                      {state.consumptionChartData.map((point) => (
                        <div key={point.date_label} className="space-y-1">
                          <div className="flex justify-between text-[10px] text-muted-foreground">
                            <span>{point.date_label}</span>
                            <span className="text-foreground font-mono">{point.consumed_quantity} {detailData.measurement_unit}</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-chart-1 rounded-full transition-all"
                              style={{ width: `${Math.min(100, (point.consumed_quantity / (Math.max(...state.consumptionChartData.map(d => d.consumed_quantity)) || 1)) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full space-y-2 opacity-50">
                      <AlertTriangle className="w-8 h-8" />
                      <p className="text-xs">No consumption data detected</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Usage Section */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                <h3 className="font-header text-lg font-bold">Recent Production Usage</h3>
              </div>
              <Card className="bg-card border-border overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="font-header uppercase text-[10px] tracking-wider text-muted-foreground">Order Ref</TableHead>
                      <TableHead className="font-header uppercase text-[10px] tracking-wider text-muted-foreground">Product</TableHead>
                      <TableHead className="font-header uppercase text-[10px] tracking-wider text-muted-foreground text-right">Consumed</TableHead>
                      <TableHead className="font-header uppercase text-[10px] tracking-wider text-muted-foreground">Completion</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.consumptionRecentUsage.length > 0 ? (
                      state.consumptionRecentUsage.map((item) => (
                        <TableRow key={item.order_id} className="border-border hover:bg-muted/50 transition-colors">
                          <TableCell className="font-mono text-xs text-primary font-medium">{item.order_code}</TableCell>
                          <TableCell className="max-w-[200px] truncate text-sm">{item.product_name}</TableCell>
                          <TableCell className="text-right font-bold text-sm">{item.consumed_quantity} {detailData.measurement_unit}</TableCell>
                          <TableCell className="text-muted-foreground text-xs whitespace-nowrap">
                            {item.completion_date ? new Date(item.completion_date).toLocaleDateString() : 'Processing'}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="h-48 text-center text-muted-foreground italic">
                          No recent production orders utilizing this material.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Comprehensive Audit & Transaction Logs */}
      <section data-controller-name="Operational Ledger" className="border-t border-border">
        <div className="container mx-auto px-8 py-10">
          <Tabs defaultValue="movement" className="w-full">
            <div className="flex items-center justify-between mb-8">
              <TabsList className="bg-secondary p-1 h-auto">
                <TabsTrigger 
                  value="movement" 
                  className="px-6 py-2 rounded-sm text-sm font-header data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Inventory Movements
                </TabsTrigger>
                <TabsTrigger 
                  value="purchases" 
                  className="px-6 py-2 rounded-sm text-sm font-header data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Purchase History
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="movement" className="mt-0 space-y-6 focus-visible:ring-0">
              <div className="flex flex-wrap items-center gap-4 bg-secondary/20 p-4 rounded-lg border border-border">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold ml-1">Date Range</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="date"
                      value={state.movementDateFrom}
                      onChange={(e) => {
                        handlers.setMovementDateFrom(e.target.value)
                        handlers.setMovementPage(1)
                      }}
                      className="w-[160px] h-10 bg-background px-3"
                    />
                    <span className="text-muted-foreground">—</span>
                    <Input
                      type="date"
                      value={state.movementDateTo}
                      onChange={(e) => {
                        handlers.setMovementDateTo(e.target.value)
                        handlers.setMovementPage(1)
                      }}
                      className="w-[160px] h-10 bg-background px-3"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold ml-1">Type Filter</span>
                  <Select
                    value={state.movementTypeFilter}
                    onValueChange={(val: InventoryMovementType | 'ALL') => {
                      handlers.setMovementTypeFilter(val)
                      handlers.setMovementPage(1)
                    }}
                  >
                    <SelectTrigger className="w-[200px] h-10 bg-background">
                      <SelectValue placeholder="All Movements" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL" className="rounded-none">All Types</SelectItem>
                      {Object.entries(MOVEMENT_TYPE_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-md border border-border overflow-hidden bg-card shadow-sm">
                <Table>
                  <TableHeader className="bg-secondary/40">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="w-[180px] font-header text-[10px] uppercase tracking-wider">Timestamp</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Type</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Balance Before</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Net Change</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Balance After</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Operator</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Remarks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isMovementLoading ? (
                      <TableRow><TableCell colSpan={7} className="h-64 text-center text-muted-foreground animate-pulse">Syncing logs...</TableCell></TableRow>
                    ) : state.movementList.length > 0 ? (
                      state.movementList.map((item) => (
                        <TableRow key={item.movement_id} className="border-border hover:bg-muted/30">
                          <TableCell className="text-xs whitespace-nowrap text-muted-foreground">
                            {new Date(item.timestamp).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-secondary text-[10px] px-1.5 py-0">
                              {MOVEMENT_TYPE_LABELS[item.movement_type]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">{item.quantity_before.toLocaleString()}</TableCell>
                          <TableCell className={`text-right font-mono text-xs font-bold ${item.net_change > 0 ? 'text-success' : 'text-destructive'}`}>
                            {item.net_change > 0 ? `+${item.net_change.toLocaleString()}` : item.net_change.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">{item.quantity_after.toLocaleString()}</TableCell>
                          <TableCell className="text-xs font-medium">{item.operator_name || 'System'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground italic max-w-[200px] truncate">{item.notes || '-'}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={7} className="h-64 text-center text-muted-foreground">No movement records detected for this period.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
                {renderPagination(state.movementPage, state.movementPageSize, state.movementTotal, handlers.setMovementPage)}
              </div>
            </TabsContent>

            <TabsContent value="purchases" className="mt-0 space-y-6 focus-visible:ring-0">
              <div className="flex flex-wrap items-center gap-4 bg-secondary/20 p-4 rounded-lg border border-border">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold ml-1">Purchase Date Range</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="date"
                      value={state.purchaseDateFrom}
                      onChange={(e) => {
                        handlers.setPurchaseDateFrom(e.target.value)
                        handlers.setPurchasePage(1)
                      }}
                      className="w-[160px] h-10 bg-background px-3"
                    />
                    <span className="text-muted-foreground">—</span>
                    <Input
                      type="date"
                      value={state.purchaseDateTo}
                      onChange={(e) => {
                        handlers.setPurchaseDateTo(e.target.value)
                        handlers.setPurchasePage(1)
                      }}
                      className="w-[160px] h-10 bg-background px-3"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-border overflow-hidden bg-card shadow-sm">
                <Table>
                  <TableHeader className="bg-secondary/40">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Purchase Code</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Order Date</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Supplier</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Quantity</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Line Total</TableHead>
                      <TableHead className="font-header text-[10px] uppercase tracking-wider">Status</TableHead>
                      <TableHead className="text-right font-header text-[10px] uppercase tracking-wider">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isPurchaseLoading ? (
                      <TableRow><TableCell colSpan={7} className="h-64 text-center text-muted-foreground animate-pulse">Retrieving history...</TableCell></TableRow>
                    ) : state.purchaseList.length > 0 ? (
                      state.purchaseList.map((item) => (
                        <TableRow key={item.item_id} className="border-border hover:bg-muted/30">
                          <TableCell className="font-mono text-xs font-bold text-primary uppercase">{item.purchase_code}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{new Date(item.purchase_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm font-medium">{item.supplier_name}</TableCell>
                          <TableCell className="text-right font-mono text-xs">{item.purchased_quantity.toLocaleString()} {detailData.measurement_unit}</TableCell>
                          <TableCell className="text-right font-mono text-xs font-bold">${item.line_total.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={item.payment_status === 'FULLY_PAID' ? 'secondary' : item.payment_status === 'UNPAID' ? 'destructive' : 'outline'}
                              className="text-[10px] px-2 py-0"
                            >
                              {PAYMENT_STATUS_LABELS[item.payment_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => handlers.handleGoToPurchaseDetail(item.purchase_id)}
                              className="h-8 text-[10px] uppercase font-bold border-border"
                            >
                              Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={7} className="h-64 text-center text-muted-foreground">No historical purchases found for selected filters.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
                {renderPagination(state.purchasePage, state.purchasePageSize, state.purchaseTotal, handlers.setPurchasePage)}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
