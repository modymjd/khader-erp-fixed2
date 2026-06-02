'use client';

import React from 'react';
import { ChevronRight, Plus, Trash2, Info, Receipt, CreditCard, FileText, AlertCircle, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { MaterialPurchaseCreateState, MaterialPurchaseCreateHandlers, LocalPurchaseItem } from '@/backend/hooks/useMaterialPurchaseCreate';
import type { PaymentMethodType } from '@/backend/actions/MaterialPurchaseCreate';
interface Props {
  state: MaterialPurchaseCreateState;
  handlers: MaterialPurchaseCreateHandlers;
}
export const MaterialPurchaseCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    supplierOptions,
    rawMaterialOptions,
    loadingOptions,
    isSubmitting,
    supplierId,
    purchaseDate,
    notes,
    items,
    paymentMethod,
    paymentDate,
    paymentReference,
    paymentNotes,
    paidAmountStr,
    derivedCalculations,
    PAYMENT_METHOD_LABELS,
    PAYMENT_STATUS_LABELS
  } = state;
  if (loadingOptions) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-6" data-api-unique-id='materialpurchasecreateview-rb2ffd9d3297ff29a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='materialpurchasecreateview-r78504123acd34014-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" data-api-unique-id='materialpurchasecreateview-rd2740414651db48a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
          <div className="absolute h-8 w-8 animate-pulse rounded-full bg-primary/10" data-api-unique-id='materialpurchasecreateview-rc648df028627dedf-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
        </div>
        <div className="text-center" data-api-unique-id='materialpurchasecreateview-rd2be8ccca1b378c1-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <h2 className="font-header text-xl font-bold tracking-tight text-foreground" data-api-unique-id='materialpurchasecreateview-r03a5a0eff79d6057-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>ERP Core Initializing</h2>
          <p className="font-body text-sm text-muted-foreground mt-1" data-api-unique-id='materialpurchasecreateview-r8613df2993e1db64-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Synchronizing materials and supplier databases...</p>
        </div>
      </div>;
  }
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'FULLY_PAID':
        return 'bg-emerald-500 text-white border-none';
      case 'PARTIALLY_PAID':
        return 'bg-amber-500 text-white border-none';
      case 'UNPAID':
        return 'bg-destructive text-destructive-foreground border-none';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };
  return <div className="min-h-screen bg-background font-body text-foreground pb-20" data-api-unique-id='materialpurchasecreateview-rfa136e3c413cc339-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
      {/* SECTION: Page Header */}
      <section className="w-full border-b border-border bg-card sticky top-0 z-50 shadow-sm" data-controller-name="Management Header" data-api-unique-id='materialpurchasecreateview-r4f47f0a0defb3005-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='materialpurchasecreateview-r1f329b719fe8a51d-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <div className="space-y-1" data-api-unique-id='materialpurchasecreateview-rf604d1c22f8d5222-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            <nav className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r1b0b162ad22fcd37-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              <span data-api-unique-id='materialpurchasecreateview-r2702741b09164283-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Procurement</span>
              <ChevronRight className="h-3 w-3 opacity-50" data-api-unique-id='materialpurchasecreateview-r409a6ab4c7a5d559-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
              <span className="text-primary font-bold" data-api-unique-id='materialpurchasecreateview-re531a2d66b9a126d-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>New Acquisition</span>
            </nav>
            <h1 className="font-header text-2xl font-black tracking-tight flex items-center gap-2" data-api-unique-id='materialpurchasecreateview-r43af3651e0b581d3-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              Create Material Purchase
              <Badge variant="outline" className="ml-2 h-5 text-[10px] font-bold border-primary/30 text-primary" data-api-unique-id='materialpurchasecreateview-rdaf84d3f2ae01de6-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>DRAFT MODE</Badge>
            </h1>
          </div>
          <div className="flex items-center gap-3" data-api-unique-id='materialpurchasecreateview-r7b8125c87f48bf11-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            <Button variant="outline" onClick={handlers.onCancel} disabled={isSubmitting} className="h-10 px-5 font-bold transition-all border-border hover:bg-secondary hover:text-secondary-foreground" data-api-unique-id='materialpurchasecreateview-r5ab146366f35a2e1-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              Discard
            </Button>
            <Button onClick={handlers.handlePostPurchase} disabled={isSubmitting} className="h-10 px-8 font-black bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 active:scale-95 transition-transform" data-api-unique-id='materialpurchasecreateview-rf4d7ed5990e64b87-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              {isSubmitting ? 'Finalizing...' : 'Post To Ledger'}
            </Button>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-8 py-8 grid grid-cols-12 gap-8 items-start" data-api-unique-id='materialpurchasecreateview-r5ce013f530def2f4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
        {/* Module A: Meta Information */}
        <section className="col-span-12 lg:col-span-4" data-controller-name="Purchase Metadata" data-api-unique-id='materialpurchasecreateview-r6b24301c64fab99c-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <Card className="border-border bg-card shadow-sm sticky top-24" data-api-unique-id='materialpurchasecreateview-r956a7cee3b5a246a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            <CardHeader className="pb-4 border-b border-border/50" data-api-unique-id='materialpurchasecreateview-r49a1839e4f874389-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              <div className="flex items-center gap-2.5" data-api-unique-id='materialpurchasecreateview-r53df6c8381df7901-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <div className="p-2 bg-primary/5 rounded-md" data-api-unique-id='materialpurchasecreateview-r9914c96ea2c347a3-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <Receipt className="h-4 w-4 text-primary" data-api-unique-id='materialpurchasecreateview-r415f709923a47978-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                </div>
                <CardTitle className="font-header text-sm font-black uppercase tracking-wider" data-api-unique-id='materialpurchasecreateview-rcb482f35809f54ae-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Transaction Registry</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6" data-api-unique-id='materialpurchasecreateview-r6d0bdb1f73dd6c82-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r784eab03044195a2-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r57246d2df53da764-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Registry ID</Label>
                <Input disabled placeholder="System Assigned" value="" className="h-10 bg-muted/30 font-mono text-xs border-dashed cursor-not-allowed px-3" data-api-unique-id='materialpurchasecreateview-r217dc6de83991ee3-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
              </div>
              
              <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r42a4a2947e04d543-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-rdec26f15b63a0e5c-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Vendor / Supplier</Label>
                <Select value={supplierId} onValueChange={handlers.setSupplierId} data-api-unique-id='materialpurchasecreateview-r7b327755c6c7cc81-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <SelectTrigger className="h-10 px-3 border-input focus:ring-1 focus:ring-primary" data-api-unique-id='materialpurchasecreateview-r30fa29bac66a07ff-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <SelectValue placeholder="Identify Supplier" data-api-unique-id='materialpurchasecreateview-reaac86343c687a9a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='materialpurchasecreateview-ra7ae0679b83c9be9-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    {supplierOptions.map((opt, index) => <SelectItem key={opt.supplier_id} value={opt.supplier_id} className="text-sm font-medium" data-api-unique-id='materialpurchasecreateview-r64cbd1ed63222909-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' data-api-bind-info={`supplierOptions-${index}-supplier_name`} data-api-map-var-name='opt'>
                        {opt.supplier_name}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r5efce25afaf2273c-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-primary" data-api-unique-id='materialpurchasecreateview-r588e496a832cdee6-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Execution Date</Label>
                <Input type="date" value={purchaseDate} onChange={e => handlers.setPurchaseDate(e.target.value)} className="h-10 px-3 focus:ring-1 focus:ring-primary font-mono" data-api-unique-id='materialpurchasecreateview-r6b8f8acbd87fda67-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
              </div>

              <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r0e2ec8f6f7b11170-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-ref608944957abf6e-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Strategic Notes</Label>
                <Textarea value={notes} onChange={e => handlers.setNotes(e.target.value)} placeholder="Record internal procurement remarks..." className="min-h-[120px] resize-none focus:ring-1 focus:ring-primary px-3 text-sm" data-api-unique-id='materialpurchasecreateview-r3e5dbf133416621a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Line Items & Matrix */}
        <div className="col-span-12 lg:col-span-8 space-y-8" data-api-unique-id='materialpurchasecreateview-r03381253bbdb9acf-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <section className="w-full" data-controller-name="Materials Inventory Grid" data-api-unique-id='materialpurchasecreateview-r3739ff547cbca47f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='materialpurchasecreateview-r5115d0d51cfea8c7-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              <CardHeader className="flex flex-row items-center justify-between py-4 border-b border-border/50 bg-muted/10 px-6" data-api-unique-id='materialpurchasecreateview-rc35130272f78468d-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <div className="flex items-center gap-2.5" data-api-unique-id='materialpurchasecreateview-rc1c74fdacd1af7b9-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <div className="p-2 bg-primary/5 rounded-md" data-api-unique-id='materialpurchasecreateview-r269eea8e70c7b2f0-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <History className="h-4 w-4 text-primary" data-api-unique-id='materialpurchasecreateview-r6a25799bc39b09fb-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                  </div>
                  <CardTitle className="font-header text-sm font-black uppercase tracking-wider" data-api-unique-id='materialpurchasecreateview-r24c3c8f476e958f4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Materials Matrix</CardTitle>
                </div>
                <Button variant="outline" size="sm" onClick={handlers.handleAddItem} className="h-8 gap-1.5 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground font-bold px-4" data-api-unique-id='materialpurchasecreateview-r0de61ec95ece2387-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <Plus className="h-3.5 w-3.5" data-api-unique-id='materialpurchasecreateview-r3b4ae863a74eab16-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' /> Append Item
                </Button>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='materialpurchasecreateview-r7d899aa562e9b400-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <div className="overflow-x-auto" data-api-unique-id='materialpurchasecreateview-ra404ae645ceab311-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <Table data-api-unique-id='materialpurchasecreateview-r0c531990a1bc2831-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <TableHeader className="bg-muted/30" data-api-unique-id='materialpurchasecreateview-r7cb600e9412d239f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <TableRow className="border-b border-border" data-api-unique-id='materialpurchasecreateview-r86ef41bced403f09-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <TableHead className="w-[40px] text-center text-[10px] font-black uppercase p-4" data-api-unique-id='materialpurchasecreateview-r91e9bd266293656f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Idx</TableHead>
                        <TableHead className="min-w-[200px] text-[10px] font-black uppercase" data-api-unique-id='materialpurchasecreateview-rba91fc4fbef91ce6-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Material Spec</TableHead>
                        <TableHead className="w-[100px] text-[10px] font-black uppercase text-center" data-api-unique-id='materialpurchasecreateview-r95a3d96925c59bbc-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Unit</TableHead>
                        <TableHead className="w-[140px] text-[10px] font-black uppercase" data-api-unique-id='materialpurchasecreateview-rd3d082becd4bc7fa-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Quantity</TableHead>
                        <TableHead className="w-[140px] text-[10px] font-black uppercase" data-api-unique-id='materialpurchasecreateview-rf4c226e3e755aad2-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Unit Cost ($)</TableHead>
                        <TableHead className="w-[120px] text-[10px] font-black uppercase text-right px-6" data-api-unique-id='materialpurchasecreateview-r3156b3608ae33523-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Line Ext.</TableHead>
                        <TableHead className="w-[60px] text-center text-[10px] font-black uppercase" data-api-unique-id='materialpurchasecreateview-r7fa6ca32ed062465-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='materialpurchasecreateview-re335190e19128925-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      {items.length === 0 ? <TableRow data-api-unique-id='materialpurchasecreateview-r4a2eedd0be2785b2-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <TableCell colSpan={7} className="h-40 text-center bg-muted/5" data-api-unique-id='materialpurchasecreateview-r87de0246a91f4b59-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <div className="flex flex-col items-center justify-center gap-3 opacity-40" data-api-unique-id='materialpurchasecreateview-rb28b0065c2699c3b-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                              <div className="p-4 rounded-full bg-muted" data-api-unique-id='materialpurchasecreateview-r55fe6a4f2c5162e4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                                <AlertCircle className="h-8 w-8" data-api-unique-id='materialpurchasecreateview-re43a27ebbb7e788f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                              </div>
                              <p className="text-xs font-bold uppercase tracking-tighter" data-api-unique-id='materialpurchasecreateview-r20eb456091b1597f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>No Materials Identified in Matrix</p>
                            </div>
                          </TableCell>
                        </TableRow> : items.map((item: LocalPurchaseItem, index) => {
                      const selectedMaterial = rawMaterialOptions.find(m => m.raw_material_id === item.rawMaterialId);
                      const unitText = selectedMaterial?.measurement_unit || 'N/A';
                      const lineTotal = (Number(item.quantityStr || 0) * Number(item.unitPriceStr || 0)).toFixed(2);
                      return <TableRow key={item.id} className="group border-b border-border/40 hover:bg-muted/20 transition-all" data-api-unique-id='materialpurchasecreateview-r3442524a585e8bd5-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                              <TableCell className="text-center font-mono text-[10px] font-bold text-muted-foreground" data-api-unique-id='materialpurchasecreateview-rf7db0083991b7161-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>{index + 1}</TableCell>
                              <TableCell data-api-unique-id='materialpurchasecreateview-rccfd1792b39d125c-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                <Select value={item.rawMaterialId} onValueChange={val => handlers.handleItemChange(item.id, 'rawMaterialId', val)} data-api-unique-id='materialpurchasecreateview-rb2c98669167314fc-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                  <SelectTrigger className="h-8 border-transparent bg-transparent hover:border-input group-hover:bg-card px-2 transition-all" data-api-unique-id='materialpurchasecreateview-r0b389d0997b8a494-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                    <SelectValue placeholder="Pick Material" data-api-unique-id='materialpurchasecreateview-rab4fb0993a3eb0a2-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' />
                                  </SelectTrigger>
                                  <SelectContent className="rounded-md" data-api-unique-id='materialpurchasecreateview-ra6a8a76e313da6df-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                    {rawMaterialOptions.map((opt, index1) => <SelectItem key={opt.raw_material_id} value={opt.raw_material_id} className="text-xs font-medium" data-api-unique-id='materialpurchasecreateview-r94c3dbd06297a763-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' data-api-bind-info={`items-${index}-rawMaterialOptions-${index1}-raw_material_name`} data-api-map-var-name='opt'>
                                        {opt.raw_material_name}
                                      </SelectItem>)}
                                  </SelectContent>
                                </Select>
                              </TableCell>
                              <TableCell className="text-center" data-api-unique-id='materialpurchasecreateview-r8af29751d1f34ad5-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                <Badge variant="secondary" className="rounded-sm font-mono text-[10px] uppercase h-5 bg-muted/50 border-none text-muted-foreground" data-api-unique-id='materialpurchasecreateview-r9cc5c7c60039ce07-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                  {unitText}
                                </Badge>
                              </TableCell>
                              <TableCell data-api-unique-id='materialpurchasecreateview-ra8ebd81b6b40fa8a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                <Input type="number" value={item.quantityStr} onChange={e => handlers.handleItemChange(item.id, 'quantityStr', e.target.value)} className="h-8 px-2 font-mono text-sm text-right bg-transparent group-hover:bg-card border-transparent focus:border-primary" data-api-unique-id='materialpurchasecreateview-r2356ab09294f32e1-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' />
                              </TableCell>
                              <TableCell data-api-unique-id='materialpurchasecreateview-rd243e6f82349e264-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                <Input type="number" value={item.unitPriceStr} onChange={e => handlers.handleItemChange(item.id, 'unitPriceStr', e.target.value)} className="h-8 px-2 font-mono text-sm text-right bg-transparent group-hover:bg-card border-transparent focus:border-primary" data-api-unique-id='materialpurchasecreateview-r3ac8b9f5e48a6f34-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' />
                              </TableCell>
                              <TableCell className="text-right font-mono font-bold text-primary px-6" data-api-unique-id='materialpurchasecreateview-r28564b41ed34f9de-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                {Number(lineTotal).toLocaleString(undefined, {
                            minimumFractionDigits: 2
                          })}
                              </TableCell>
                              <TableCell className="text-center" data-api-unique-id='materialpurchasecreateview-rd865bb4aa1adaad7-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                <Button variant="ghost" size="icon" onClick={() => handlers.handleRemoveItem(item.id)} className="h-7 w-7 text-muted-foreground hover:text-destructive transition-colors" data-api-unique-id='materialpurchasecreateview-r5869eb9a2d39a84d-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                  <Trash2 className="h-3.5 w-3.5" data-api-unique-id='materialpurchasecreateview-r7a4c0193ab692142-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1' />
                                </Button>
                              </TableCell>
                            </TableRow>;
                    })}
                    </TableBody>
                    <TableFooter className="bg-muted/40 border-t border-border" data-api-unique-id='materialpurchasecreateview-r1c9c8fd8300a13e3-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <TableRow data-api-unique-id='materialpurchasecreateview-r8a88ce8af9f9b9d4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <TableCell colSpan={4} className="py-6 px-6" data-api-unique-id='materialpurchasecreateview-re5b0867b8314f020-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <div className="flex gap-10" data-api-unique-id='materialpurchasecreateview-r1932ef247cbf9dec-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <div className="flex flex-col gap-1" data-api-unique-id='materialpurchasecreateview-r5c4ebfaad4ffcf73-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r55793b2079a0a0ea-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Aggregate Items</span>
                              <span className="text-lg font-mono font-bold" data-api-unique-id='materialpurchasecreateview-r9cf7d02e06b1811e-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>{derivedCalculations.totalItems}</span>
                            </div>
                            <div className="flex flex-col gap-1 border-l border-border pl-10" data-api-unique-id='materialpurchasecreateview-r39bf4929ab75e942-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-rff11b3ffc574f86a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Total Qty</span>
                              <span className="text-lg font-mono font-bold" data-api-unique-id='materialpurchasecreateview-r25d0888da31f3952-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>{derivedCalculations.totalQuantity.toFixed(2)}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell colSpan={3} className="text-right py-6 px-10" data-api-unique-id='materialpurchasecreateview-r27c5d3cf77dd1b78-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <div className="flex flex-col items-end gap-1" data-api-unique-id='materialpurchasecreateview-r5eb505476169e342-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-rdd6c1ec67d940206-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Net Subtotal</span>
                            <span className="text-3xl font-header font-black tracking-tighter text-foreground" data-api-unique-id='materialpurchasecreateview-r038f95b5bcc87341-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                              ${derivedCalculations.subtotal.toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2
                            })}
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Module C: Settlement */}
          <section className="w-full" data-controller-name="Financial Settlement" data-api-unique-id='materialpurchasecreateview-r0c328cf3344dd501-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='materialpurchasecreateview-rf981263dee084012-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
              <CardHeader className="py-4 border-b border-border/50 bg-muted/10 px-6" data-api-unique-id='materialpurchasecreateview-r3ca5e8eeb99a197d-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <div className="flex items-center gap-2.5" data-api-unique-id='materialpurchasecreateview-rc8aed1128a670543-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  <div className="p-2 bg-primary/5 rounded-md" data-api-unique-id='materialpurchasecreateview-r605b04264e6d218b-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <CreditCard className="h-4 w-4 text-primary" data-api-unique-id='materialpurchasecreateview-r86227ad0140a6c0f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                  </div>
                  <CardTitle className="font-header text-sm font-black uppercase tracking-wider" data-api-unique-id='materialpurchasecreateview-ree9f8b489c431cb6-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Settlement Configuration</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='materialpurchasecreateview-r26c9f308cc54d5a4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-border" data-api-unique-id='materialpurchasecreateview-r58c8de72d416e966-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                  {/* Left: Transaction Params */}
                  <div className="p-8 space-y-6" data-api-unique-id='materialpurchasecreateview-rd9df71fa4a4e3b12-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <div className="flex items-center gap-2 text-primary" data-api-unique-id='materialpurchasecreateview-r3d3f69996bf6c200-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <FileText className="h-4 w-4" data-api-unique-id='materialpurchasecreateview-r4e61c2ddca02c154-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]" data-api-unique-id='materialpurchasecreateview-rff113f92a810a802-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Transaction Protocol</span>
                    </div>
                    <div className="grid grid-cols-2 gap-6" data-api-unique-id='materialpurchasecreateview-raafbbc53f74b7518-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r322c544dc9843bd4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r037c41ff9e949694-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Payment Route</Label>
                        <Select value={paymentMethod} onValueChange={(val: PaymentMethodType) => handlers.setPaymentMethod(val)} data-api-unique-id='materialpurchasecreateview-r19e0fa478bfdf028-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <SelectTrigger className="h-10 border-input font-medium text-xs px-3" data-api-unique-id='materialpurchasecreateview-r891f08e3f938c992-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <SelectValue placeholder="Method" data-api-unique-id='materialpurchasecreateview-r9b2ed4213df9892a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-md" data-api-unique-id='materialpurchasecreateview-rcaa654e1cf7689b1-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethodType[]).map((key, index) => <SelectItem key={key} value={key} className="text-xs font-medium uppercase tracking-tight" data-api-unique-id='materialpurchasecreateview-rf5ec8e23cb5b57ef-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' data-api-in-loop='1'>
                                {PAYMENT_METHOD_LABELS[key]}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2" data-api-unique-id='materialpurchasecreateview-r4ae46f786ae25e8a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-rea4c9335ccbac9de-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Entry Date</Label>
                        <Input type="date" value={paymentDate} onChange={e => handlers.setPaymentDate(e.target.value)} className="h-10 px-3 font-mono text-xs focus:ring-1 focus:ring-primary" data-api-unique-id='materialpurchasecreateview-r4a03685b0cb6d857-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                      </div>
                      <div className="col-span-2 space-y-2" data-api-unique-id='materialpurchasecreateview-r0cee5b0b0b2f4202-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r09f11265023deda9-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Verification Reference</Label>
                        <Input value={paymentReference} onChange={e => handlers.setPaymentReference(e.target.value)} placeholder="Doc # / Transaction ID / Wire Ref" className="h-10 px-3 font-mono text-xs focus:ring-1 focus:ring-primary uppercase" data-api-unique-id='materialpurchasecreateview-r2fbfead747d3cbac-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                      </div>
                      <div className="col-span-2 space-y-2" data-api-unique-id='materialpurchasecreateview-r3771e47776253ebf-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r19871b9ea9a194a9-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Internal Remarks</Label>
                        <Textarea value={paymentNotes} onChange={e => handlers.setPaymentNotes(e.target.value)} placeholder="Settlement specific details..." className="min-h-[80px] resize-none px-3 text-xs" data-api-unique-id='materialpurchasecreateview-rdfa054f02688e923-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                      </div>
                    </div>
                  </div>

                  {/* Right: Cash Flow Summary */}
                  <div className="p-8 bg-muted/5 flex flex-col justify-between" data-api-unique-id='materialpurchasecreateview-r0b4394e1ac24afdc-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                    <div className="space-y-8" data-api-unique-id='materialpurchasecreateview-r96d5b7f60fabe471-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <div className="flex items-center justify-between border-b border-border/50 pb-4" data-api-unique-id='materialpurchasecreateview-r57fb80ce2910c582-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchasecreateview-r17b142cf5a27eca7-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Financial Status</span>
                        <Badge className={`px-4 py-1.5 text-[10px] font-black tracking-widest rounded-full uppercase shadow-sm ${getStatusVariant(derivedCalculations.paymentStatus)}`} data-api-unique-id='materialpurchasecreateview-rab2aa47d63a27a62-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          {PAYMENT_STATUS_LABELS[derivedCalculations.paymentStatus]}
                        </Badge>
                      </div>

                      <div className="space-y-6" data-api-unique-id='materialpurchasecreateview-r0b0021242fba38b8-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        <div className="space-y-3" data-api-unique-id='materialpurchasecreateview-r6178fc014d99e857-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2" data-api-unique-id='materialpurchasecreateview-ra2a91a2adc599732-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" data-api-unique-id='materialpurchasecreateview-rb9275c31c2c06cac-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                            Amount Committed
                          </Label>
                          <div className="relative" data-api-unique-id='materialpurchasecreateview-raf432ae011bd697e-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono font-bold text-primary" data-api-unique-id='materialpurchasecreateview-r3d00dd99dd57a71b-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>$</span>
                            <Input type="number" value={paidAmountStr} onChange={e => handlers.setPaidAmountStr(e.target.value)} className="h-16 pl-10 text-3xl font-mono font-black bg-white border-primary/20 shadow-inner focus:ring-2 focus:ring-primary/20 transition-all text-primary" data-api-unique-id='materialpurchasecreateview-r573b568366f02ca7-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView' />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 pt-4" data-api-unique-id='materialpurchasecreateview-ra8e85c8b6f8cdc24-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                          <Alert className="bg-destructive/5 border-destructive/20 rounded-md py-4" data-api-unique-id='materialpurchasecreateview-r418afd790cb2b001-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                            <div className="flex items-center justify-between w-full" data-api-unique-id='materialpurchasecreateview-r21f8ba7537eb8618-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                              <div className="space-y-0.5" data-api-unique-id='materialpurchasecreateview-rbce5b47fa76084fd-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                                <AlertTitle className="text-[10px] font-black text-destructive uppercase tracking-widest m-0" data-api-unique-id='materialpurchasecreateview-r249c4a5bdb66c008-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Liability Balance</AlertTitle>
                                <AlertDescription className="text-xs text-destructive/80 font-medium" data-api-unique-id='materialpurchasecreateview-r8e054719aa0bc69f-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>Pending vendor payment</AlertDescription>
                              </div>
                              <span className="text-2xl font-mono font-black text-destructive" data-api-unique-id='materialpurchasecreateview-r0c3b7e4124f48bc4-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                                ${derivedCalculations.remainingAmount.toLocaleString(undefined, {
                                minimumFractionDigits: 2
                              })}
                              </span>
                            </div>
                          </Alert>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8" data-api-unique-id='materialpurchasecreateview-r39b93a105778249c-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                      <p className="text-[9px] text-muted-foreground italic leading-relaxed text-center px-4" data-api-unique-id='materialpurchasecreateview-r9bca7787fe27760a-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
                        Posting this purchase will update raw material inventory stock levels and accounts payable ledgers automatically.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      {/* Global Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 h-16 bg-card/80 backdrop-blur-md border-t border-border z-[60] flex items-center" data-api-unique-id='materialpurchasecreateview-r662f698fbd8e5ab6-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
        <div className="container mx-auto px-8 flex justify-end gap-4" data-api-unique-id='materialpurchasecreateview-reed3ca895c1f0593-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
          <Button variant="ghost" onClick={handlers.onCancel} disabled={isSubmitting} className="h-10 px-8 text-xs font-black uppercase tracking-widest text-muted-foreground hover:bg-muted" data-api-unique-id='materialpurchasecreateview-rd8068246808ed5b5-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            Cancel Draft
          </Button>
          <Button onClick={handlers.handlePostPurchase} disabled={isSubmitting} className="h-10 px-12 bg-primary text-primary-foreground font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:translate-y-[-1px] transition-all" data-api-unique-id='materialpurchasecreateview-r52ffff3fb5298aa8-s2889434193' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView'>
            {isSubmitting ? 'Syncing...' : 'Commit Transaction'}
          </Button>
        </div>
      </footer>
    </div>;
};