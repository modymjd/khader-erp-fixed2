'use client';

import React from 'react';
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, Badge, Textarea, Card, CardContent, CardHeader, CardTitle, Tabs, TabsContent, TabsList, TabsTrigger } from '@/backend/components/ui';
import { ChevronLeft, Download, Edit3, PlusCircle, Package, DollarSign, Tag, Truck, TrendingUp, History, AlertTriangle, ChevronRight, Calendar, Filter } from 'lucide-react';
import type { RawMaterialDetailState, RawMaterialDetailHandlers } from '@/backend/hooks/useRawMaterialDetail';
import type { TimeframeSelection, InventoryMovementType, PurchasePaymentStatus } from '@/backend/actions/RawMaterialDetail';
interface Props {
  state: RawMaterialDetailState;
  handlers: RawMaterialDetailHandlers;
}
const TIMEFRAME_LABELS: Record<TimeframeSelection, string> = {
  '7D': 'Last 7 Days',
  '30D': 'Last 30 Days',
  'YTD': 'Year to Date'
};
const MOVEMENT_TYPE_LABELS: Record<InventoryMovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment'
};
const PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
export const RawMaterialDetailView = ({
  state,
  handlers
}: Props) => {
  if (state.isPageLoading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-4" data-api-unique-id='rawmaterialdetailview-r7b72e86c30ce38a2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='rawmaterialdetailview-ra09fb2fa6e1164ce-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
        <p className="text-muted-foreground font-body animate-pulse uppercase tracking-widest text-xs" data-api-unique-id='rawmaterialdetailview-r750f4d9cb2665709-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          Synchronizing Industrial Data...
        </p>
      </div>;
  }
  if (!state.detailData) {
    return <div className="flex items-center justify-center min-h-screen bg-background" data-api-unique-id='rawmaterialdetailview-r2ae5a362e712c026-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <Card className="max-w-md border-destructive/20 bg-destructive/5" data-api-unique-id='rawmaterialdetailview-r2c738a39e684e566-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <CardContent className="pt-6 text-center space-y-4" data-api-unique-id='rawmaterialdetailview-r79ab1583745ff4f4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto" data-api-unique-id='rawmaterialdetailview-ra2c6dcdc901d8c07-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
            <h2 className="text-xl font-header font-bold text-destructive" data-api-unique-id='rawmaterialdetailview-rf5ff8993d468334f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Material Sync Error</h2>
            <p className="text-sm text-muted-foreground font-body" data-api-unique-id='rawmaterialdetailview-r984335c039ab9305-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>The requested material profile could not be retrieved from the central repository.</p>
          </CardContent>
        </Card>
      </div>;
  }
  const {
    detailData
  } = state;
  const renderPagination = (page: number, pageSize: number, total: number, setPage: (p: number) => void) => {
    const maxPage = Math.ceil(total / pageSize) || 1;
    return <div className="flex items-center justify-between px-6 py-4 bg-muted/30 border-t border-border" data-api-unique-id='rawmaterialdetailview-r55175db67053769a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <span className="text-xs text-muted-foreground font-body" data-api-unique-id='rawmaterialdetailview-r4dcf623ef64c1de2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          Showing <span className="text-foreground font-bold" data-api-unique-id='rawmaterialdetailview-r8e7fa8fb3adb5fd1-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{(page - 1) * pageSize + 1}</span> to <span className="text-foreground font-bold" data-api-unique-id='rawmaterialdetailview-rd854f0f4f3dbb476-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{Math.min(page * pageSize, total)}</span> of {total} records
        </span>
        <div className="flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r44d05c2161fef49d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)} className="h-8 px-4 text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialdetailview-r4b53f0c0a59c39bd-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            <ChevronLeft className="w-3.5 h-3.5 mr-1" data-api-unique-id='rawmaterialdetailview-rbbb50436d9d2ac8e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Prev
          </Button>
          <div className="flex items-center gap-1 mx-2" data-api-unique-id='rawmaterialdetailview-r9d8259838e6e2cdb-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
             <span className="text-xs font-bold text-primary" data-api-unique-id='rawmaterialdetailview-rd473c268902977af-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{page}</span>
             <span className="text-xs text-muted-foreground" data-api-unique-id='rawmaterialdetailview-r87f8152b89bf2fef-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>/</span>
             <span className="text-xs text-muted-foreground" data-api-unique-id='rawmaterialdetailview-r122d87706f1003fe-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{maxPage}</span>
          </div>
          <Button variant="outline" size="sm" disabled={page >= maxPage} onClick={() => setPage(page + 1)} className="h-8 px-4 text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialdetailview-rad584df4e7e6e507-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            Next <ChevronRight className="w-3.5 h-3.5 ml-1" data-api-unique-id='rawmaterialdetailview-ra138048d83411853-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
          </Button>
        </div>
      </div>;
  };
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='rawmaterialdetailview-r9cf07cc571b37c4f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
      {/* 1. Global Navigation & Action Header */}
      <section className="bg-white border-b border-border sticky top-0 z-10" data-controller-name="Material System Header" data-api-unique-id='rawmaterialdetailview-rce182164c86a49fd-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='rawmaterialdetailview-ra29383bb00a1083d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='rawmaterialdetailview-r85243615b32ee1cf-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            <div className="space-y-1" data-api-unique-id='rawmaterialdetailview-r39d6d1cfe534c253-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <nav className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-2" data-api-unique-id='rawmaterialdetailview-ra970bc2020954029-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <span data-api-unique-id='rawmaterialdetailview-rdb449fbbd17a443b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Inventory</span>
                <ChevronRight className="w-3 h-3" data-api-unique-id='rawmaterialdetailview-r18a93404de0a35d5-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                <span data-api-unique-id='rawmaterialdetailview-r90a0b7a3a2e5e530-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Raw Materials</span>
                <ChevronRight className="w-3 h-3 text-primary" data-api-unique-id='rawmaterialdetailview-r5bfffe24774ff7e3-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                <span className="text-primary" data-api-unique-id='rawmaterialdetailview-r6baa2ce6eda67072-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{detailData.material_code}</span>
              </nav>
              <div className="flex items-center gap-4" data-api-unique-id='rawmaterialdetailview-rfe9d60ac55d606d9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <h1 className="text-2xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='rawmaterialdetailview-r89a417f5930aa1a9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  {detailData.material_name}
                </h1>
                <Badge variant={detailData.is_low_stock ? "destructive" : "secondary"} className="rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase bg-opacity-10" data-api-unique-id='rawmaterialdetailview-r8a55da5a7f688ad5-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  {detailData.is_low_stock ? "Low Stock Critical" : "Stock Healthy"}
                </Badge>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" data-api-unique-id='rawmaterialdetailview-ra2ce47785285094f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <Button variant="outline" size="sm" onClick={handlers.handleDownloadReport} className="h-9 border-border text-xs font-bold uppercase hover:bg-secondary hover:text-secondary-foreground" data-api-unique-id='rawmaterialdetailview-r8d6ec66d3da98517-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <Download className="w-4 h-4 mr-2" data-api-unique-id='rawmaterialdetailview-r4e58c192475bdb80-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Export PDF
              </Button>
              
              <Dialog open={state.isManualMovementOpen} onOpenChange={handlers.setIsManualMovementOpen} data-api-unique-id='rawmaterialdetailview-r5554ccf571370138-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <DialogTrigger asChild data-api-unique-id='rawmaterialdetailview-rcce7539bd39108a4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <Button variant="outline" size="sm" className="h-9 border-border text-xs font-bold uppercase hover:bg-accent hover:text-accent-foreground" data-api-unique-id='rawmaterialdetailview-r94224e456f31e8e3-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <PlusCircle className="w-4 h-4 mr-2" data-api-unique-id='rawmaterialdetailview-r0d6eecd5344f1822-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Adj. Inventory
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[480px] h-auto overflow-auto rounded-lg" data-api-unique-id='rawmaterialdetailview-r55c4e31420bc0172-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <DialogHeader data-api-unique-id='rawmaterialdetailview-r17a5af9f1a020620-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <DialogTitle className="text-lg font-header font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r73df807e8aa5639b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Manual Inventory Adjustment</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-6 py-4" data-api-unique-id='rawmaterialdetailview-rc0dd3500e39747ce-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <div className="space-y-2" data-api-unique-id='rawmaterialdetailview-refbb9d479af29826-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='rawmaterialdetailview-r225d70b6039c2e9a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Adjustment Quantity</label>
                      <Input type="number" value={state.manualMovementForm.net_change} onChange={e => handlers.handleFormFieldChange('net_change', e.target.value)} placeholder="e.g. 100.00" className="h-11 px-4 text-sm font-mono border-input" data-api-unique-id='rawmaterialdetailview-r965598ae894f43a6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                      <p className="text-[10px] text-muted-foreground uppercase leading-relaxed italic" data-api-unique-id='rawmaterialdetailview-r5e9663aa8b82f561-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                        Input positive value for entry/restock, negative for deduction/waste.
                      </p>
                    </div>
                    <div className="space-y-2" data-api-unique-id='rawmaterialdetailview-re3e3cec04dacd984-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='rawmaterialdetailview-r0319204e03e65a35-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Adjustment Log / Reason</label>
                      <Textarea value={state.manualMovementForm.notes} onChange={e => handlers.handleFormFieldChange('notes', e.target.value)} placeholder="Provide details for the audit trail..." className="min-h-[120px] text-sm leading-relaxed border-input resize-none" data-api-unique-id='rawmaterialdetailview-r93fdf643ddf49c4f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                    </div>
                  </div>
                  <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t border-border" data-api-unique-id='rawmaterialdetailview-rde8798309f668c9c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <Button variant="ghost" className="text-xs font-bold uppercase" onClick={() => handlers.setIsManualMovementOpen(false)} data-api-unique-id='rawmaterialdetailview-re0bc3a2fe4e8a12e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Discard</Button>
                    <Button variant="default" className="bg-primary text-primary-foreground text-xs font-bold uppercase px-8" onClick={handlers.handleManualMovementSubmit} disabled={state.isManualMovementSubmitting || !state.manualMovementForm.net_change} data-api-unique-id='rawmaterialdetailview-rb949c248761cc368-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      {state.isManualMovementSubmitting ? "Syncing..." : "Commit Transaction"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button onClick={handlers.handleEditMaterial} size="sm" className="h-9 bg-primary text-primary-foreground font-bold text-xs uppercase shadow-sm" data-api-unique-id='rawmaterialdetailview-r6ac4c6672c3bc9a8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <Edit3 className="w-4 h-4 mr-2" data-api-unique-id='rawmaterialdetailview-r9e55727b0d686d4a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Performance Indicators */}
      <section className="bg-muted/10 border-b border-border" data-controller-name="Material Resource KPI" data-api-unique-id='rawmaterialdetailview-re7df93eaedf321b9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='rawmaterialdetailview-r0096f81ad1c72bb4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='rawmaterialdetailview-rb45559fb1f2b21b8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            <Card className="h-full border-border shadow-xs hover:shadow-sm transition-all duration-300" data-api-unique-id='rawmaterialdetailview-rb8fa264046c81604-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0" data-api-unique-id='rawmaterialdetailview-rae2d1ae15e855fe9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='rawmaterialdetailview-r4e61673eceddb7da-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Current Inventory</span>
                <Package className="w-4 h-4 text-primary" data-api-unique-id='rawmaterialdetailview-r92027278ce441f76-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
              </CardHeader>
              <CardContent className="space-y-4" data-api-unique-id='rawmaterialdetailview-r6d6df77d4f47a749-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="flex items-baseline gap-2" data-api-unique-id='rawmaterialdetailview-rd15b1e46575b60a8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <span className="text-3xl font-display font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r7862717ba6b7b171-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{detailData.current_quantity.toLocaleString()}</span>
                  <span className="text-xs font-medium text-muted-foreground uppercase" data-api-unique-id='rawmaterialdetailview-r1dbf254bcecab71b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>{detailData.measurement_unit}</span>
                </div>
                <div className="space-y-2" data-api-unique-id='rawmaterialdetailview-r545396ca23d73307-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <div className="flex justify-between text-[10px] font-bold uppercase" data-api-unique-id='rawmaterialdetailview-r41ded3f46a07568d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <span className="text-muted-foreground" data-api-unique-id='rawmaterialdetailview-ref964f1212ac9de6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Threshold Safety</span>
                    <span className={detailData.is_low_stock ? 'text-destructive' : 'text-primary'} data-api-unique-id='rawmaterialdetailview-r362c085096dec32e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      {detailData.low_stock_threshold} {detailData.measurement_unit} Min
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden" data-api-unique-id='rawmaterialdetailview-rb32c7d05c6a4d4c6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <div className={`h-full transition-all duration-700 ${detailData.is_low_stock ? 'bg-destructive' : 'bg-primary'}`} style={{
                    width: `${Math.min(100, detailData.current_quantity / (detailData.low_stock_threshold * 2 || 1) * 100)}%`
                  }} data-api-unique-id='rawmaterialdetailview-r51dbe251b53a16ca-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full border-border shadow-xs hover:shadow-sm transition-all duration-300" data-api-unique-id='rawmaterialdetailview-r922e1e96a2141cc1-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0" data-api-unique-id='rawmaterialdetailview-r82f9a6ef80ad478a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rd3d05fc8f08dd757-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Valuation</span>
                <DollarSign className="w-4 h-4 text-primary" data-api-unique-id='rawmaterialdetailview-r6d30f6bc4f54ed5e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
              </CardHeader>
              <CardContent className="space-y-1" data-api-unique-id='rawmaterialdetailview-r6ccef4a67c4f42a1-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="text-3xl font-display font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r3390c8ccd5508262-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  ${detailData.total_value.toLocaleString()}
                </div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='rawmaterialdetailview-r43034583ce9ee1d7-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  Avg Unit Cost: <span className="text-foreground" data-api-unique-id='rawmaterialdetailview-rbb070041058ab758-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>${detailData.unit_price.toFixed(2)}</span>
                </p>
              </CardContent>
            </Card>

            <Card className="h-full border-border shadow-xs hover:shadow-sm transition-all duration-300" data-api-unique-id='rawmaterialdetailview-rfae82d4ebdb9de37-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0" data-api-unique-id='rawmaterialdetailview-r739009496489c81e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='rawmaterialdetailview-r2bcfc0cedb0a15ac-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Profile Category</span>
                <Tag className="w-4 h-4 text-primary" data-api-unique-id='rawmaterialdetailview-r97b06f297e6820bb-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
              </CardHeader>
              <CardContent className="space-y-1" data-api-unique-id='rawmaterialdetailview-r2067f74f4ebbe260-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="text-xl font-header font-bold text-foreground line-clamp-1" data-api-unique-id='rawmaterialdetailview-r5abe7b4914b31f88-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  {detailData.material_type}
                </div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='rawmaterialdetailview-r97b35f60a1db4a57-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  Registered: {new Date(detailData.created_at).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>

            <Card className="h-full border-border shadow-xs hover:shadow-sm transition-all duration-300" data-api-unique-id='rawmaterialdetailview-r055cf8d123648c23-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0" data-api-unique-id='rawmaterialdetailview-r070d7dd7cf875b48-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rcc41815d21e6fc7e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Sourcing</span>
                <Truck className="w-4 h-4 text-primary" data-api-unique-id='rawmaterialdetailview-r0cfd9086de67313b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
              </CardHeader>
              <CardContent className="space-y-1" data-api-unique-id='rawmaterialdetailview-r6b5df9f2d58af124-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="text-xl font-header font-bold text-primary line-clamp-1" data-api-unique-id='rawmaterialdetailview-re1ed18383a4a7fd4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  {detailData.supplier_name || "Unassigned"}
                </div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='rawmaterialdetailview-r15c5518099e2dcf9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  Last Sync: {detailData.last_purchase_date ? new Date(detailData.last_purchase_date).toLocaleDateString() : 'No History'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Operational Intelligence */}
      <section className="bg-white" data-controller-name="Operational Analytics Grid" data-api-unique-id='rawmaterialdetailview-r970ff2fa7bac07bd-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='rawmaterialdetailview-r3b83edfd19eb2fa9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-api-unique-id='rawmaterialdetailview-r89b1ead06254de71-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            {/* Chart Area */}
            <div className="lg:col-span-5 flex flex-col gap-6" data-api-unique-id='rawmaterialdetailview-r7c888d8719f4d743-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <div className="flex items-center justify-between" data-api-unique-id='rawmaterialdetailview-r746260fdc6301d83-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="flex items-center gap-3" data-api-unique-id='rawmaterialdetailview-reebff6a00aa03457-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <div className="p-2 bg-primary/5 rounded-lg" data-api-unique-id='rawmaterialdetailview-rc1c5ef4d00e36198-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <TrendingUp className="w-5 h-5 text-primary" data-api-unique-id='rawmaterialdetailview-r0b072e23671bac5c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                  </div>
                  <h3 className="font-header text-lg font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-rc818803cdc958d2e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Consumption Trend</h3>
                </div>
                <Select value={state.consumptionTimeframe} onValueChange={(val: TimeframeSelection) => handlers.setConsumptionTimeframe(val)} data-api-unique-id='rawmaterialdetailview-rff83400c2ee300c9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <SelectTrigger className="w-[140px] h-9 bg-secondary/20 border-border text-xs font-bold uppercase" data-api-unique-id='rawmaterialdetailview-r7a984aa8e59f052c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <SelectValue placeholder="Period" data-api-unique-id='rawmaterialdetailview-r3d3b824c3df9f7ce-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border" data-api-unique-id='rawmaterialdetailview-r4b9e14808e48c325-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    {Object.entries(TIMEFRAME_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-xs font-medium focus:bg-primary focus:text-primary-foreground" data-api-unique-id='rawmaterialdetailview-rc7a6caa4ab6d5793-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <Card className="flex-1 bg-muted/5 border-border shadow-none overflow-hidden min-h-[360px] flex flex-col justify-center" data-api-unique-id='rawmaterialdetailview-r25df623315bb9d9f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <CardContent className="p-6" data-api-unique-id='rawmaterialdetailview-rfc50e6158bac1c5d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  {state.isConsumptionLoading ? <div className="flex flex-col items-center justify-center h-full gap-3 py-20 text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rfda95e44f36051b9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='rawmaterialdetailview-r2799c7a968d3312d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                      <span className="text-xs font-bold uppercase" data-api-unique-id='rawmaterialdetailview-r25d65ebce92d39e2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Calculating Trends...</span>
                    </div> : state.consumptionChartData.length > 0 ? <div className="space-y-6" data-api-unique-id='rawmaterialdetailview-rb25c4b759219bedf-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      {state.consumptionChartData.map((point, index) => <div key={point.date_label} className="group cursor-default" data-api-unique-id='rawmaterialdetailview-r26050414da4019dc-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                          <div className="flex justify-between items-end mb-2" data-api-unique-id='rawmaterialdetailview-rf52f547cf7683ada-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='rawmaterialdetailview-rc9938303a5cfe905-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{point.date_label}</span>
                            <span className="text-xs font-mono font-bold text-primary" data-api-unique-id='rawmaterialdetailview-r77c98e24f4b26fc1-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{point.consumed_quantity} {detailData.measurement_unit}</span>
                          </div>
                          <div className="h-2.5 w-full bg-secondary/50 rounded-sm overflow-hidden border border-border/50" data-api-unique-id='rawmaterialdetailview-rde8fe353f0bdd6e0-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <div className="h-full bg-primary transition-all duration-1000 ease-out group-hover:brightness-110" style={{
                        width: `${Math.min(100, point.consumed_quantity / (Math.max(...state.consumptionChartData.map((d, index1) => d.consumed_quantity)) || 1) * 100)}%`
                      }} data-api-unique-id='rawmaterialdetailview-re72a24dd1b9a20bf-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1' />
                          </div>
                        </div>)}
                    </div> : <div className="flex flex-col items-center justify-center py-20 text-muted-foreground opacity-40 grayscale" data-api-unique-id='rawmaterialdetailview-r52db3484a3f9bb2c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <AlertTriangle className="w-10 h-10 mb-4" data-api-unique-id='rawmaterialdetailview-ra7763a598abf0693-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                      <p className="text-xs font-bold uppercase tracking-widest" data-api-unique-id='rawmaterialdetailview-r9c6b01d1f3151fe4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Historical Data Void</p>
                    </div>}
                </CardContent>
              </Card>
            </div>

            {/* Production Usage Table */}
            <div className="lg:col-span-7 flex flex-col gap-6" data-api-unique-id='rawmaterialdetailview-refb76665e981ad3a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <div className="flex items-center gap-3" data-api-unique-id='rawmaterialdetailview-r686c464b812e9dd0-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="p-2 bg-primary/5 rounded-lg" data-api-unique-id='rawmaterialdetailview-r113012a62c8601f4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <History className="w-5 h-5 text-primary" data-api-unique-id='rawmaterialdetailview-r7af2f620183fb1e9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                </div>
                <h3 className="font-header text-lg font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r7ce30383a57b7fc5-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Linked Production History</h3>
              </div>
              <Card className="flex-1 border-border shadow-none overflow-hidden flex flex-col" data-api-unique-id='rawmaterialdetailview-r4f3698398e8bed8a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="overflow-x-auto flex-1" data-api-unique-id='rawmaterialdetailview-r49cfa08004215a25-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <Table data-api-unique-id='rawmaterialdetailview-r6d00374a3eab1a1c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <TableHeader className="bg-muted/30" data-api-unique-id='rawmaterialdetailview-rda7990afbd2afc48-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <TableRow className="hover:bg-transparent border-border" data-api-unique-id='rawmaterialdetailview-r9e43d3d2403cf619-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                        <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-10" data-api-unique-id='rawmaterialdetailview-r743c41ae5ae04c64-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Job Ref</TableHead>
                        <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-10" data-api-unique-id='rawmaterialdetailview-r82dc85d98e0ef852-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>End Product</TableHead>
                        <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest text-right h-10" data-api-unique-id='rawmaterialdetailview-r02a59a7ee71b137f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Allocation</TableHead>
                        <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-10" data-api-unique-id='rawmaterialdetailview-r8d2996588ea0142f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Executed At</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='rawmaterialdetailview-r4ade0b31a78b09c6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      {state.consumptionRecentUsage.length > 0 ? state.consumptionRecentUsage.map((item, index) => <TableRow key={item.order_id} className="border-border hover:bg-secondary/10 transition-colors" data-api-unique-id='rawmaterialdetailview-r3928c99b523c8c6c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <TableCell className="font-mono text-xs font-bold text-primary" data-api-unique-id='rawmaterialdetailview-r802c8029847557cd-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.order_code}</TableCell>
                            <TableCell className="max-w-[240px] truncate text-xs font-medium text-foreground" data-api-unique-id='rawmaterialdetailview-r745090d40d5e9d0f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.product_name}</TableCell>
                            <TableCell className="text-right font-bold text-xs" data-api-unique-id='rawmaterialdetailview-r4a7598c9858341aa-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                              {item.consumed_quantity} <span className="text-[10px] text-muted-foreground" data-api-unique-id='rawmaterialdetailview-r964ac4c96066cea0-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{detailData.measurement_unit}</span>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-[10px] font-bold uppercase" data-api-unique-id='rawmaterialdetailview-r63ddbce10aa0d08f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                              {item.completion_date ? new Date(item.completion_date).toLocaleDateString() : 'In Queue'}
                            </TableCell>
                          </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-rb3838405b4e1f3b7-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                          <TableCell colSpan={4} className="h-64 text-center" data-api-unique-id='rawmaterialdetailview-r3f69ed9fff1b5819-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                            <div className="flex flex-col items-center justify-center text-muted-foreground" data-api-unique-id='rawmaterialdetailview-re097228f7b889a01-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                              <Package className="w-10 h-10 mb-4 opacity-10" data-api-unique-id='rawmaterialdetailview-r7cfe183044b3cd2e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                              <p className="text-xs font-bold uppercase tracking-tighter opacity-50" data-api-unique-id='rawmaterialdetailview-r4aa884571b2b995e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>No production consumption records</p>
                            </div>
                          </TableCell>
                        </TableRow>}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ledger & Transactional History */}
      <section className="border-t border-border bg-muted/5" data-controller-name="Material Transaction Ledger" data-api-unique-id='rawmaterialdetailview-r84c5860cbd25b0be-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
        <div className="container mx-auto px-8 py-12" data-api-unique-id='rawmaterialdetailview-r1427775bdbf91944-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
          <Tabs defaultValue="movement" className="w-full space-y-8" data-api-unique-id='rawmaterialdetailview-r9df030552f264e29-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6" data-api-unique-id='rawmaterialdetailview-r5d7eb960311f5367-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <TabsList className="bg-muted p-1 rounded-lg border border-border h-auto" data-api-unique-id='rawmaterialdetailview-rc13e662793712eee-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <TabsTrigger value="movement" className="px-6 py-2 text-xs font-bold uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all" data-api-unique-id='rawmaterialdetailview-r0f214776761b34bc-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  Inventory Movements
                </TabsTrigger>
                <TabsTrigger value="purchases" className="px-6 py-2 text-xs font-bold uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all" data-api-unique-id='rawmaterialdetailview-r4b1fc0fe9259853d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  Procurement Log
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="movement" className="mt-0 space-y-6 animate-in fade-in duration-500" data-api-unique-id='rawmaterialdetailview-rca35246dcd05e88f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <div className="flex flex-wrap items-center gap-4 bg-white p-5 rounded-xl border border-border shadow-xs" data-api-unique-id='rawmaterialdetailview-rabe27a9105d5dbc0-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="flex flex-col gap-2 min-w-[240px]" data-api-unique-id='rawmaterialdetailview-rebe42db64b07efec-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                   <label className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r908c8c7a84a43b7c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                     <Calendar className="w-3 h-3" data-api-unique-id='rawmaterialdetailview-r0603c5d61adb806e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Date Range Control
                   </label>
                   <div className="flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r13aa93f68d8e1b18-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                     <Input type="date" value={state.movementDateFrom} onChange={e => {
                    handlers.setMovementDateFrom(e.target.value);
                    handlers.setMovementPage(1);
                  }} className="h-10 text-xs font-mono border-border flex-1 px-3" data-api-unique-id='rawmaterialdetailview-rf607b96a62912fe3-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                     <span className="text-muted-foreground text-xs" data-api-unique-id='rawmaterialdetailview-r701fdd91e5adf163-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>—</span>
                     <Input type="date" value={state.movementDateTo} onChange={e => {
                    handlers.setMovementDateTo(e.target.value);
                    handlers.setMovementPage(1);
                  }} className="h-10 text-xs font-mono border-border flex-1 px-3" data-api-unique-id='rawmaterialdetailview-r1ca52d4ca5a0889d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                   </div>
                </div>

                <div className="flex flex-col gap-2 min-w-[200px]" data-api-unique-id='rawmaterialdetailview-r7841b15461b68fff-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                   <label className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r439ccb98c61c61f8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                     <Filter className="w-3 h-3" data-api-unique-id='rawmaterialdetailview-r3a741a35fe584209-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Movement Filter
                   </label>
                   <Select value={state.movementTypeFilter} onValueChange={(val: InventoryMovementType | 'ALL') => {
                  handlers.setMovementTypeFilter(val);
                  handlers.setMovementPage(1);
                }} data-api-unique-id='rawmaterialdetailview-r8574b974554afc2c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <SelectTrigger className="h-10 text-xs font-bold uppercase border-border bg-white" data-api-unique-id='rawmaterialdetailview-r823ae5ea881f56c4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <SelectValue placeholder="All Categories" data-api-unique-id='rawmaterialdetailview-r9a98cd7ed109810b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border" data-api-unique-id='rawmaterialdetailview-r5fe170697605a3d6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <SelectItem value="ALL" className="text-xs font-medium focus:bg-primary focus:text-primary-foreground" data-api-unique-id='rawmaterialdetailview-r077936b235d7c522-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>All Categories</SelectItem>
                      {Object.entries(MOVEMENT_TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-xs font-medium focus:bg-primary focus:text-primary-foreground" data-api-unique-id='rawmaterialdetailview-rb3069586b85c85c3-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden" data-api-unique-id='rawmaterialdetailview-r5d00b6ae6b6a9225-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <Table data-api-unique-id='rawmaterialdetailview-rad5701fc98293632-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <TableHeader className="bg-muted/20" data-api-unique-id='rawmaterialdetailview-r7eb4be89f953a8fb-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <TableRow className="border-border hover:bg-transparent" data-api-unique-id='rawmaterialdetailview-rde921fb1b18e5cee-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest px-6 h-12" data-api-unique-id='rawmaterialdetailview-r33b7cd5e108bfc8d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>System Timestamp</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r98246fe444fc4972-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Category</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-rf01e33f1ab9fcabd-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Prev Balance</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r47c72d54f29ad8d8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Adjustment</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-rf792e90c9403cb31-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Final Balance</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r162f4905462429ea-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Operator</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r79701ce2a07c3189-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Audit Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='rawmaterialdetailview-r3af10be947d96a9f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    {state.isMovementLoading ? <TableRow data-api-unique-id='rawmaterialdetailview-r1e283957cda427f6-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><TableCell colSpan={7} className="h-48 text-center" data-api-unique-id='rawmaterialdetailview-r95855e24559e493e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><div className="animate-pulse text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rd3e1b5aad7b78b0b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Accessing Records...</div></TableCell></TableRow> : state.movementList.length > 0 ? state.movementList.map((item, index) => <TableRow key={item.movement_id} className="border-border hover:bg-secondary/5 transition-colors" data-api-unique-id='rawmaterialdetailview-r5e5a729819a58318-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                          <TableCell className="text-xs font-mono text-muted-foreground px-6" data-api-unique-id='rawmaterialdetailview-rfc818223235f60e1-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            {new Date(item.timestamp).toLocaleString([], {
                        dateStyle: 'short',
                        timeStyle: 'short'
                      })}
                          </TableCell>
                          <TableCell data-api-unique-id='rawmaterialdetailview-re420297c0a3c8802-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <Badge variant="secondary" className="text-[9px] font-black uppercase px-2 py-0 border-none bg-secondary text-secondary-foreground" data-api-unique-id='rawmaterialdetailview-r94273db7fdf68578-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                              {MOVEMENT_TYPE_LABELS[item.movement_type]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs" data-api-unique-id='rawmaterialdetailview-re0105ea5a20a8381-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.quantity_before.toLocaleString()}</TableCell>
                          <TableCell className={`text-right font-mono text-xs font-black ${item.net_change > 0 ? 'text-primary' : 'text-destructive'}`} data-api-unique-id='rawmaterialdetailview-rdeb3576d4263a06c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            {item.net_change > 0 ? `+${item.net_change.toLocaleString()}` : item.net_change.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r2537820b708e24b2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.quantity_after.toLocaleString()}</TableCell>
                          <TableCell className="text-xs font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-r23908030994f1e9a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.operator_name || 'System Auto'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground italic max-w-[180px] truncate" data-api-unique-id='rawmaterialdetailview-r6e6eb846051a61f9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.notes || '—'}</TableCell>
                        </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-rb7c500ffc333c5f9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><TableCell colSpan={7} className="h-64 text-center text-muted-foreground text-xs uppercase font-bold opacity-30" data-api-unique-id='rawmaterialdetailview-r055c68210042fe1b-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>No movement history detected for selected criteria</TableCell></TableRow>}
                  </TableBody>
                </Table>
                {renderPagination(state.movementPage, state.movementPageSize, state.movementTotal, handlers.setMovementPage)}
              </div>
            </TabsContent>

            <TabsContent value="purchases" className="mt-0 space-y-6 animate-in fade-in duration-500" data-api-unique-id='rawmaterialdetailview-rd4217f7af097dcd4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
              <div className="flex flex-wrap items-center gap-4 bg-white p-5 rounded-xl border border-border shadow-xs" data-api-unique-id='rawmaterialdetailview-r1f39e295820532f4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <div className="flex flex-col gap-2 min-w-[240px]" data-api-unique-id='rawmaterialdetailview-r6fa729d7fb2d85e7-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                   <label className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r3b9807c4ab05171a-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                     <Calendar className="w-3 h-3" data-api-unique-id='rawmaterialdetailview-r043d464c29afaca2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' /> Procurement Date Window
                   </label>
                   <div className="flex items-center gap-2" data-api-unique-id='rawmaterialdetailview-r179855c873ef0a97-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                     <Input type="date" value={state.purchaseDateFrom} onChange={e => {
                    handlers.setPurchaseDateFrom(e.target.value);
                    handlers.setPurchasePage(1);
                  }} className="h-10 text-xs font-mono border-border flex-1 px-3" data-api-unique-id='rawmaterialdetailview-rf649c49e25826d1c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                     <span className="text-muted-foreground text-xs" data-api-unique-id='rawmaterialdetailview-r29f59d4fb5612cc5-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>—</span>
                     <Input type="date" value={state.purchaseDateTo} onChange={e => {
                    handlers.setPurchaseDateTo(e.target.value);
                    handlers.setPurchasePage(1);
                  }} className="h-10 text-xs font-mono border-border flex-1 px-3" data-api-unique-id='rawmaterialdetailview-rca437d10e926621c-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' />
                   </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden" data-api-unique-id='rawmaterialdetailview-r29b3879ac00720c0-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                <Table data-api-unique-id='rawmaterialdetailview-rccfa20f185eac358-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                  <TableHeader className="bg-muted/20" data-api-unique-id='rawmaterialdetailview-r78e40388089d1d97-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    <TableRow className="border-border hover:bg-transparent" data-api-unique-id='rawmaterialdetailview-r8f38b8864b7b7385-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest px-6 h-12" data-api-unique-id='rawmaterialdetailview-r18a733844486d290-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Purchase Order</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-rf66c517d18f5e3f9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Issuance Date</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r8f11af521f14edd2-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Supplier Entity</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r8c358224917b9ea4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Vol. Received</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-rff3536af5c73821f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Unit Total</TableHead>
                      <TableHead className="font-header uppercase text-[10px] font-bold tracking-widest h-12" data-api-unique-id='rawmaterialdetailview-r3ffb5aa8a6c09e83-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Settlement</TableHead>
                      <TableHead className="text-right font-header uppercase text-[10px] font-bold tracking-widest px-6 h-12" data-api-unique-id='rawmaterialdetailview-rb39e06c6bb1bd76e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='rawmaterialdetailview-r59a2933b456cf655-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>
                    {state.isPurchaseLoading ? <TableRow data-api-unique-id='rawmaterialdetailview-r2f74f112f2031ddc-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><TableCell colSpan={7} className="h-48 text-center" data-api-unique-id='rawmaterialdetailview-r5a21c85915f00613-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><div className="animate-pulse text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rc3751b91ed561657-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>Compiling Procurement Data...</div></TableCell></TableRow> : state.purchaseList.length > 0 ? state.purchaseList.map((item, index) => <TableRow key={item.item_id} className="border-border hover:bg-secondary/5 transition-colors" data-api-unique-id='rawmaterialdetailview-rcb161e5223996a1f-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                          <TableCell className="font-mono text-xs font-black text-primary px-6 uppercase tracking-wider" data-api-unique-id='rawmaterialdetailview-r2f2b7a78c075bdf9-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.purchase_code}</TableCell>
                          <TableCell className="text-xs font-medium text-muted-foreground" data-api-unique-id='rawmaterialdetailview-rc6920314fa411071-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{new Date(item.purchase_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-xs font-bold text-foreground" data-api-unique-id='rawmaterialdetailview-rfc895fe74ab40602-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{item.supplier_name}</TableCell>
                          <TableCell className="text-right font-mono text-xs font-bold" data-api-unique-id='rawmaterialdetailview-r2cd4df9e56ac2faa-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            {item.purchased_quantity.toLocaleString()} <span className="text-[10px] text-muted-foreground font-medium uppercase" data-api-unique-id='rawmaterialdetailview-r723f5b3690d4c240-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>{detailData.measurement_unit}</span>
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs font-black text-foreground" data-api-unique-id='rawmaterialdetailview-r47647cab331cf850-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>${item.line_total.toLocaleString()}</TableCell>
                          <TableCell data-api-unique-id='rawmaterialdetailview-rbdc2a393f016dd9e-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <Badge variant={item.payment_status === 'FULLY_PAID' ? 'secondary' : item.payment_status === 'UNPAID' ? 'destructive' : 'outline'} className="text-[9px] font-black uppercase px-2 py-0 border-none rounded-sm" data-api-unique-id='rawmaterialdetailview-recdc5305c2f5cbd8-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                              {PAYMENT_STATUS_LABELS[item.payment_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right px-6" data-api-unique-id='rawmaterialdetailview-rb104915d3d967cc4-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                            <Button variant="outline" size="sm" onClick={() => handlers.handleGoToPurchaseDetail(item.purchase_id)} className="h-7 text-[9px] font-black uppercase border-border tracking-tighter hover:bg-primary hover:text-primary-foreground" data-api-unique-id='rawmaterialdetailview-r283e4572fb9e0c6d-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView' data-api-in-loop='1'>
                              Inspect
                            </Button>
                          </TableCell>
                        </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-r6ee3f74334a1b160-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'><TableCell colSpan={7} className="h-64 text-center text-muted-foreground text-xs uppercase font-bold opacity-30" data-api-unique-id='rawmaterialdetailview-r89ba29f40619b415-s2564779627' data-api-unique-page-name='src/backend/components/RawMaterialDetailView'>No procurement historical data found</TableCell></TableRow>}
                  </TableBody>
                </Table>
                {renderPagination(state.purchasePage, state.purchasePageSize, state.purchaseTotal, handlers.setPurchasePage)}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>;
};