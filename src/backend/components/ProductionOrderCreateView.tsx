'use client';

import React from 'react';
import type { ProductionOrderCreateState, ProductionOrderCreateHandlers } from '@/backend/hooks/useProductionOrderCreate';
import { ProductionStatus } from '@/backend/actions/ProductionOrderCreate';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Package, Users, ClipboardList, CheckCircle2, AlertTriangle, Plus, Trash2, Calendar, Layers, Info, ChevronRight, UserPlus, ArrowRight } from 'lucide-react';

// ===== Constants =====
const PRODUCTION_STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
interface Props {
  state: ProductionOrderCreateState;
  handlers: ProductionOrderCreateHandlers;
}
export const ProductionOrderCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    isSubmitting,
    products,
    materials,
    formData,
    selectedProduct,
    materialsValidation,
    availableEmployees,
    assignedEmployees,
    isValid
  } = state;
  const {
    handleFormChange,
    handleAddMaterialRow,
    handleUpdateMaterialRow,
    handleRemoveMaterialRow,
    handleAssignEmployee,
    handleUnassignEmployee,
    handleSubmit,
    handleCancel
  } = handlers;
  if (isLoading) {
    return <div className="flex h-screen w-full items-center justify-center bg-background" data-api-unique-id='productionordercreateview-r3507d1b71b9d677a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
        <div className="flex flex-col items-center gap-4" data-api-unique-id='productionordercreateview-ree13d6f1b41525d7-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent shadow-sm" data-api-unique-id='productionordercreateview-r25f20ac440828133-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
          <p className="text-sm font-medium text-muted-foreground animate-pulse" data-api-unique-id='productionordercreateview-r17f509f130ddb518-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Initializing manufacturing matrix...</p>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='productionordercreateview-r6e2accb9fa777d51-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
      {/* 1. Page Header */}
      <section data-controller-name="Header Navigation" className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-50" data-api-unique-id='productionordercreateview-r40ab96803c861ddf-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='productionordercreateview-r86da14ca3f568ce6-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2" data-api-unique-id='productionordercreateview-raa9ad57f4efb0f19-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <span data-api-unique-id='productionordercreateview-rb8571e47b34c3af2-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Operations</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='productionordercreateview-r6c39011f61dfd4ea-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
            <span data-api-unique-id='productionordercreateview-r40185cf4d8c03e6e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Production Orders</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='productionordercreateview-r5b89150dd91e3624-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
            <span className="text-primary" data-api-unique-id='productionordercreateview-r8fd61b209f406427-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Create New Entry</span>
          </div>
          <div className="flex items-center justify-between" data-api-unique-id='productionordercreateview-r5647d5080856061e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <div data-api-unique-id='productionordercreateview-r541504a8d35d3f7e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <h1 className="font-header text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3" data-api-unique-id='productionordercreateview-r057b6784e4ebeba9-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                New Production Order
              </h1>
              <p className="text-sm text-muted-foreground mt-1 font-medium" data-api-unique-id='productionordercreateview-rc0b3d7adf5d74b1c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Configure resource allocation and material requirements for production floor.</p>
            </div>
            <div className="flex items-center gap-4" data-api-unique-id='productionordercreateview-r4c97cbd6767e43df-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
               <Badge variant="outline" className="bg-accent/50 text-accent-foreground border-accent px-4 py-1.5 font-bold uppercase tracking-tighter shadow-xs" data-api-unique-id='productionordercreateview-r166ac9657ded938c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <Info className="mr-2 h-4 w-4" data-api-unique-id='productionordercreateview-rc7fcd920c2917c61-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                INITIATING: {PRODUCTION_STATUS_LABELS['PLANNED']}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-8 py-10 space-y-10 pb-32" data-api-unique-id='productionordercreateview-ra91d78c0faf904a7-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
        
        {/* 2. Configuration Grid */}
        <section data-controller-name="Core Parameters" data-api-unique-id='productionordercreateview-r163cd88a37640c3a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <Card className="border-border bg-card shadow-md overflow-hidden" data-api-unique-id='productionordercreateview-r5963b14da9c32544-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <CardHeader className="bg-muted/30 border-b border-border/50 py-4" data-api-unique-id='productionordercreateview-rd66f8261c754e278-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <CardTitle className="flex items-center gap-2.5 text-base font-header font-bold text-foreground" data-api-unique-id='productionordercreateview-raf03b26548a45ba3-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <Package className="h-5 w-5 text-primary" data-api-unique-id='productionordercreateview-r16f547263e70462d-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                Primary Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8" data-api-unique-id='productionordercreateview-r18e3ad291a89ecda-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8" data-api-unique-id='productionordercreateview-r81dfbcd83637b3ee-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <div className="space-y-2.5" data-api-unique-id='productionordercreateview-r115191662ca0b98e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-rf9ee14853cefcdc0-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Product Identifier</Label>
                  <Select value={formData.finalproduct_id} onValueChange={val => handleFormChange('finalproduct_id', val)} data-api-unique-id='productionordercreateview-r82d4c7b0ca0a9348-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <SelectTrigger className="h-11 border-input bg-background hover:bg-muted/20 transition-all" data-api-unique-id='productionordercreateview-r4eac75dd2f2f57ad-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      <SelectValue placeholder="Identify target product" data-api-unique-id='productionordercreateview-r266d8756fb9c4bd1-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border" data-api-unique-id='productionordercreateview-rc4cd4b6955f10583-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      {products.map((product, index) => <SelectItem key={product.finalproduct_id} value={product.finalproduct_id} className="cursor-pointer focus:bg-accent focus:text-accent-foreground" data-api-unique-id='productionordercreateview-r8ed8fcb603794e05-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`products-${index}-finalproduct_code`} data-api-map-var-name='product'>
                          {product.finalproduct_code} — {product.finalproduct_name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2.5" data-api-unique-id='productionordercreateview-rdd0988bd60873770-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-r826b88214e356b8b-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Available Inventory</Label>
                  <div className="h-11 flex items-center px-4 rounded-md bg-secondary/50 border border-border/50 font-bold text-secondary-foreground shadow-inner" data-api-unique-id='productionordercreateview-r67a4eada81198fae-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    {selectedProduct ? <span className="flex items-center gap-2" data-api-unique-id='productionordercreateview-r0ba4dd3a3780b1f3-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                        {selectedProduct.finalproduct_quantity.toLocaleString()} 
                        <span className="text-[10px] opacity-70" data-api-unique-id='productionordercreateview-rf12afee3753b5873-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>UNITS</span>
                      </span> : <span className="text-muted-foreground/30 font-normal italic" data-api-unique-id='productionordercreateview-rd3cff8417b985749-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Pending Selection</span>}
                  </div>
                </div>

                <div className="space-y-2.5" data-api-unique-id='productionordercreateview-r04f6588331449787-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-rd1bbaf64d4127b91-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Planned Output</Label>
                  <Input type="number" min={0} className="h-11 border-input bg-background focus:ring-2 focus:ring-primary/20 transition-all font-semibold px-4" placeholder="Enter target units" value={formData.production_plannedQuantity || ''} onChange={e => handleFormChange('production_plannedQuantity', Number(e.target.value))} data-api-unique-id='productionordercreateview-re1095c0f1933f580-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                </div>

                <div className="space-y-2.5" data-api-unique-id='productionordercreateview-r88b9aaf216088156-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-r6d1fd6caf58c8291-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Scheduled Date</Label>
                  <Input type="date" className="h-11 border-input bg-background focus:ring-2 focus:ring-primary/20 transition-all px-4 cursor-pointer" value={formData.production_date} onChange={e => handleFormChange('production_date', e.target.value)} data-api-unique-id='productionordercreateview-r664db98399451505-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Materials Validation Engine */}
        <section data-controller-name="Inventory Validation" data-api-unique-id='productionordercreateview-r00ff7e73a79307ee-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <Card className="border-border bg-card shadow-md overflow-hidden" data-api-unique-id='productionordercreateview-rc3fbd0e95027bee0-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <CardHeader className="flex flex-row items-center justify-between py-4 px-8 border-b border-border/50 bg-muted/30" data-api-unique-id='productionordercreateview-r33df143b7a27facc-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <CardTitle className="flex items-center gap-2.5 text-base font-header font-bold text-foreground" data-api-unique-id='productionordercreateview-r1d0fa7e692fc1c79-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <Layers className="h-5 w-5 text-primary" data-api-unique-id='productionordercreateview-r8ff83e606c6cb311-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                Resource Dependency & Validation
              </CardTitle>
              <Button onClick={handleAddMaterialRow} disabled={isSubmitting} size="sm" className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-5" data-api-unique-id='productionordercreateview-r79a3e02de089b185-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <Plus className="mr-2 h-4 w-4" data-api-unique-id='productionordercreateview-r3b2392718d5c7ac8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                Add Dependency
              </Button>
            </CardHeader>
            <CardContent className="p-8 space-y-6" data-api-unique-id='productionordercreateview-rcd067a33c4e1ce4c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              {formData.production_materials.length > 0 && <Alert variant={materialsValidation.allSufficient ? "default" : "destructive"} className={`border-2 ${materialsValidation.allSufficient ? "bg-green-50/50 border-green-200" : "bg-destructive/5 border-destructive/20"}`} data-api-unique-id='productionordercreateview-r35e3e1bfca821d70-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  {materialsValidation.allSufficient ? <CheckCircle2 className="h-5 w-5 text-green-600" data-api-unique-id='productionordercreateview-rd367b5825e73ba10-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' /> : <AlertTriangle className="h-5 w-5 text-destructive" data-api-unique-id='productionordercreateview-r0b75b6bcfd4c70a3-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />}
                  <AlertTitle className="font-bold text-sm ml-2" data-api-unique-id='productionordercreateview-r4cc4191925197279-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Inventory Status Assessment</AlertTitle>
                  <AlertDescription className="text-sm font-medium mt-1 ml-2" data-api-unique-id='productionordercreateview-r4d2a090a980c3c81-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    {materialsValidation.allSufficient ? "All material streams are optimized and sufficient. Production cycle cleared for execution." : "Critical inventory deficit detected. System will allow planning but execution lock is engaged."}
                  </AlertDescription>
                </Alert>}

              {formData.production_materials.length > 0 ? <div className="rounded-lg border border-border overflow-hidden shadow-sm" data-api-unique-id='productionordercreateview-r746c64f15e5d6e46-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Table data-api-unique-id='productionordercreateview-r47fd46441a8edf33-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <TableHeader className="bg-muted/80" data-api-unique-id='productionordercreateview-ra859323828026282-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id='productionordercreateview-r81a7fa51acd6247a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                        <TableHead className="text-[11px] font-black uppercase py-4 pl-6" data-api-unique-id='productionordercreateview-rfbec3cb733e239ba-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Material Unit</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4" data-api-unique-id='productionordercreateview-rcae62930b71373b8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Req. Qty</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4 text-center" data-api-unique-id='productionordercreateview-rc1080cc4bb68b07c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>UOM</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4" data-api-unique-id='productionordercreateview-re8a8825018645020-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Live Stock</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4" data-api-unique-id='productionordercreateview-r88af26321c526589-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Proj. Balance</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4" data-api-unique-id='productionordercreateview-r8104171b75ac8e2a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Stability</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4 text-right pr-6" data-api-unique-id='productionordercreateview-r3d0e32282c899249-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Management</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='productionordercreateview-rb48fc61ea0b789a8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      {materialsValidation.rows.map((row, index) => <TableRow key={index} className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors group" data-api-unique-id='productionordercreateview-r33d0cfbede5849f2-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                          <TableCell className="py-4 pl-6 w-[320px]" data-api-unique-id='productionordercreateview-r86db6093cd74768c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <Select value={row.rawmaterial_id} onValueChange={val => handleUpdateMaterialRow(index, 'rawmaterial_id', val)} data-api-unique-id='productionordercreateview-rac8e752ec2069a38-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                              <SelectTrigger className="h-10 border-input bg-background/50 group-hover:bg-background shadow-none" data-api-unique-id='productionordercreateview-r7ac2117db8096938-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                                <SelectValue placeholder="Resource link" data-api-unique-id='productionordercreateview-r501737c19fb8524f-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' />
                              </SelectTrigger>
                              <SelectContent className="rounded-md border-border" data-api-unique-id='productionordercreateview-rfeb572c995b8ec98-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                                {materials.map((mat, index1) => <SelectItem key={mat.rawmaterial_id} value={mat.rawmaterial_id} data-api-unique-id='productionordercreateview-rb199c114c62a32c8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`materialsValidation.rows-${index}-materials-${index1}-rawmaterial_code`} data-api-map-var-name='mat'>
                                    {mat.rawmaterial_code} — {mat.rawmaterial_name}
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='productionordercreateview-rfd530c040de80203-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <Input type="number" min={0} className="h-10 w-28 border-input bg-background/50 group-hover:bg-background font-mono text-center" value={row.material_plannedQuantity || ''} onChange={e => handleUpdateMaterialRow(index, 'material_plannedQuantity', Number(e.target.value))} data-api-unique-id='productionordercreateview-rab5d53b7649b469a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="py-4 text-center" data-api-unique-id='productionordercreateview-r786a19d561d27c14-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <Badge variant="secondary" className="text-[10px] font-black px-2 py-0.5 uppercase" data-api-unique-id='productionordercreateview-r41d97cb0c2dbb4fa-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>{row.unit || '—'}</Badge>
                          </TableCell>
                          <TableCell className="py-4 font-bold text-foreground/80" data-api-unique-id='productionordercreateview-rdaeed18fb04e28ee-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>{row.currentStock?.toLocaleString() || '0'}</TableCell>
                          <TableCell className={`py-4 font-black ${row.projected < 0 ? 'text-destructive' : 'text-green-600'}`} data-api-unique-id='productionordercreateview-rf3e845442478193b-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            {row.projected?.toLocaleString() || '0'}
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='productionordercreateview-r97d4fb9b2369730e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            {row.rawmaterial_id && <Badge variant={row.isSufficient ? "default" : "destructive"} className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-tight ${row.isSufficient ? "bg-green-600 text-white" : "bg-destructive text-destructive-foreground"}`} data-api-unique-id='productionordercreateview-r94b4dc1f45822574-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                                {row.isSufficient ? 'STABLE' : 'DEPLETED'}
                              </Badge>}
                          </TableCell>
                          <TableCell className="py-4 text-right pr-6" data-api-unique-id='productionordercreateview-r1ba2948cc868a3e2-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveMaterialRow(index)} disabled={isSubmitting} className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-all" data-api-unique-id='productionordercreateview-r089797562a50ccb5-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                              <Trash2 className="h-4 w-4" data-api-unique-id='productionordercreateview-r8854ea529562307a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                  <div className="bg-muted/40 px-6 py-3 border-t border-border flex justify-between items-center" data-api-unique-id='productionordercreateview-r08fb461ed88cbe8c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <span className="text-[11px] font-black uppercase text-muted-foreground tracking-widest" data-api-unique-id='productionordercreateview-r0a6e51a828c51913-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Aggregate Material Rows</span>
                    <Badge variant="secondary" className="font-mono px-3 py-1 font-bold" data-api-unique-id='productionordercreateview-r6b301a7f18a795a3-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>{formData.production_materials.length} SKUs</Badge>
                  </div>
                </div> : <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-border/60 rounded-xl bg-muted/10 transition-all hover:bg-muted/20" data-api-unique-id='productionordercreateview-rcceba4770bae949e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <div className="bg-background p-4 rounded-full shadow-sm mb-4" data-api-unique-id='productionordercreateview-rc87fdde9f8e332bd-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <Layers className="h-10 w-10 text-muted-foreground/30" data-api-unique-id='productionordercreateview-r6d1fa3d139aeb178-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                  </div>
                  <p className="text-sm font-bold text-muted-foreground/70 tracking-tight" data-api-unique-id='productionordercreateview-r991da8e6fc9fa5fe-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Resource manifest is empty</p>
                  <p className="text-xs text-muted-foreground/50 mt-1" data-api-unique-id='productionordercreateview-r9a6f78a413727590-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Initiate dependencies by clicking 'Add Dependency'</p>
                </div>}
            </CardContent>
          </Card>
        </section>

        {/* 4. Operations & Workforce */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch" data-api-unique-id='productionordercreateview-r073cc3b9d603a5e0-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <section data-controller-name="Personnel Allocation" className="flex flex-col" data-api-unique-id='productionordercreateview-r56c5db823918e8a1-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <Card className="border-border bg-card shadow-md flex flex-col h-full overflow-hidden" data-api-unique-id='productionordercreateview-re96104da92ea7da7-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <CardHeader className="bg-muted/30 py-4 px-6 border-b border-border/50" data-api-unique-id='productionordercreateview-rb6efdafef1dd815a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <CardTitle className="flex items-center gap-2.5 text-base font-header font-bold text-foreground" data-api-unique-id='productionordercreateview-r1e0e8eece4580662-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Users className="h-5 w-5 text-primary" data-api-unique-id='productionordercreateview-r979ceb5a8aafa0ff-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                  Workforce Allocation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col" data-api-unique-id='productionordercreateview-r768dcab34003bb4b-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[420px]" data-api-unique-id='productionordercreateview-r141f9b7bae2ee682-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  {/* Pool List */}
                  <div className="flex flex-col border border-border rounded-lg overflow-hidden bg-background" data-api-unique-id='productionordercreateview-r8c5746f0a0c000ec-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <div className="bg-muted/50 px-4 py-2.5 border-b border-border flex items-center justify-between" data-api-unique-id='productionordercreateview-rebc2835c158b2273-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-r2fbfac88c0ca966b-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Staff Pool</span>
                      <Badge variant="outline" className="text-[10px] font-bold h-5 px-2" data-api-unique-id='productionordercreateview-r5e17898adad56650-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>{availableEmployees.length}</Badge>
                    </div>
                    <div className="flex-1 overflow-auto p-2 space-y-1.5 scrollbar-thin" data-api-unique-id='productionordercreateview-r30f9041152994b88-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      {availableEmployees.length === 0 ? <div className="h-full flex flex-col items-center justify-center text-[11px] text-muted-foreground italic gap-2 px-4 text-center" data-api-unique-id='productionordercreateview-r633701fd06a8ce05-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                          All personnel currently deployed
                        </div> : availableEmployees.map((emp, index) => <div key={emp.employee_id} className="flex items-center justify-between p-3 rounded-md hover:bg-accent group transition-all border border-transparent hover:border-accent-foreground/10" data-api-unique-id='productionordercreateview-ra1e2a0acd3794783-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                          <div className="flex flex-col min-w-0" data-api-unique-id='productionordercreateview-r4428667cb5cc0fd8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <span className="text-sm font-bold text-foreground truncate" data-api-unique-id='productionordercreateview-rbb5ff696df9cde4e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`availableEmployees-${index}-employee_name`} data-api-map-var-name='emp'>{emp.employee_name}</span>
                            <span className="text-[10px] font-medium text-primary/70 uppercase tracking-tighter" data-api-unique-id='productionordercreateview-rbf3557cf38076c0e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`availableEmployees-${index}-employee_position`} data-api-map-var-name='emp'>{emp.employee_position}</span>
                          </div>
                          <Button variant="secondary" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground rounded-full transition-all" onClick={() => handleAssignEmployee(emp.employee_id)} disabled={isSubmitting} data-api-unique-id='productionordercreateview-r9eea6faf396ba1ea-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <UserPlus className="h-4 w-4" data-api-unique-id='productionordercreateview-r79fb006de9ee9f35-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' />
                          </Button>
                        </div>)}
                    </div>
                  </div>

                  {/* Assigned List */}
                  <div className="flex flex-col border border-border rounded-lg overflow-hidden bg-background shadow-inner" data-api-unique-id='productionordercreateview-r337b950bc6cb4f6c-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <div className="bg-primary/5 px-4 py-2.5 border-b border-border/50 flex items-center justify-between" data-api-unique-id='productionordercreateview-rffd607e56e18969d-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary" data-api-unique-id='productionordercreateview-r47cf4ffcd35b5daa-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Active Team</span>
                      <Badge className="bg-primary text-primary-foreground text-[10px] font-bold h-5 px-2" data-api-unique-id='productionordercreateview-r7825faf587d0d557-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>{assignedEmployees.length}</Badge>
                    </div>
                    <div className="flex-1 overflow-auto p-2 space-y-1.5 scrollbar-thin" data-api-unique-id='productionordercreateview-r5b1bb4e6d221fec9-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                      {assignedEmployees.length === 0 ? <div className="h-full flex flex-col items-center justify-center text-[11px] text-muted-foreground italic gap-2 px-4 text-center" data-api-unique-id='productionordercreateview-rd8a630e46d36cad9-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                          Deployment required to proceed
                        </div> : assignedEmployees.map((emp, index) => <div key={emp.employee_id} className="flex items-center justify-between p-3 rounded-md bg-accent/20 group border border-accent/30" data-api-unique-id='productionordercreateview-r93888c21191eb2ae-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                          <div className="flex flex-col min-w-0" data-api-unique-id='productionordercreateview-r49f84ea962303ee0-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <span className="text-sm font-bold text-foreground truncate" data-api-unique-id='productionordercreateview-r7f45c1efbbde21fe-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`assignedEmployees-${index}-employee_name`} data-api-map-var-name='emp'>{emp.employee_name}</span>
                            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-tight" data-api-unique-id='productionordercreateview-r664d0628d66f2652-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' data-api-bind-info={`assignedEmployees-${index}-employee_code`} data-api-map-var-name='emp'>UID: {emp.employee_code}</span>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 rounded-full" onClick={() => handleUnassignEmployee(emp.employee_id)} disabled={isSubmitting} data-api-unique-id='productionordercreateview-r722ed1de8453b4c8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1'>
                            <Trash2 className="h-4 w-4" data-api-unique-id='productionordercreateview-raf713602b75c83f7-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' data-api-in-loop='1' />
                          </Button>
                        </div>)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section data-controller-name="Operational Instructions" className="flex flex-col" data-api-unique-id='productionordercreateview-r80e2632ec0993421-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <Card className="border-border bg-card shadow-md flex flex-col h-full overflow-hidden" data-api-unique-id='productionordercreateview-raa8776573d014092-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <CardHeader className="bg-muted/30 py-4 px-6 border-b border-border/50" data-api-unique-id='productionordercreateview-rfc7636a2a942de66-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <CardTitle className="flex items-center gap-2.5 text-base font-header font-bold text-foreground" data-api-unique-id='productionordercreateview-ra15bce5dfa12f9c5-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <ClipboardList className="h-5 w-5 text-primary" data-api-unique-id='productionordercreateview-rb88a5aeeba0773cf-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                  Documentation & Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col gap-4" data-api-unique-id='productionordercreateview-r2c1616805323c410-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                <div className="space-y-3 flex-1 flex flex-col" data-api-unique-id='productionordercreateview-rbb5e96d019ef8c16-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordercreateview-r786a51842074918e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Manufacturing Protocol & Instructions</Label>
                  <Textarea className="flex-1 min-h-[300px] border-input bg-background/50 focus:bg-background focus:ring-2 focus:ring-primary/20 resize-none p-5 leading-relaxed text-sm font-medium" value={formData.production_notes || ''} onChange={e => handleFormChange('production_notes', e.target.value)} placeholder="Input specific manufacturing parameters, safety requirements, or logistical notes for the floor team..." data-api-unique-id='productionordercreateview-ra1a08b6fa0e12c50-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                  <div className="flex items-start gap-2 text-[10px] text-muted-foreground/70 font-bold bg-muted/30 p-3 rounded-md border border-border/50" data-api-unique-id='productionordercreateview-r5b91d6d109cc8781-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                    <Info className="h-3.5 w-3.5 text-primary shrink-0" data-api-unique-id='productionordercreateview-rf218dd43f420d030-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                    <span data-api-unique-id='productionordercreateview-r7d39841c7c4e61d8-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>PROTOCOL: THESE INSTRUCTIONS WILL BE ENCODED ONTO THE PRODUCTION TRAVELER AND DISPLAYED AT FLOOR TERMINALS.</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      {/* 5. Sticky Global Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-card/90 backdrop-blur-xl shadow-2xl" data-api-unique-id='productionordercreateview-rd7b5a30d32dc094e-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
        <div className="container mx-auto px-8 py-5 flex items-center justify-between" data-api-unique-id='productionordercreateview-rd05b5845aec60da1-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
          <div className="flex flex-col" data-api-unique-id='productionordercreateview-rd0ae31968edd6bd6-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='productionordercreateview-r4f837a1f818bd423-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Action Terminal</span>
            <Button variant="ghost" onClick={handleCancel} disabled={isSubmitting} className="text-muted-foreground hover:text-foreground font-bold p-0 h-auto hover:bg-transparent transition-colors" data-api-unique-id='productionordercreateview-r52325fbd6a6da0d7-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              Discard Order Draft
            </Button>
          </div>
          
          <div className="flex items-center gap-6" data-api-unique-id='productionordercreateview-r07b326f39a02dcbd-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
            <div className="hidden md:flex flex-col items-end" data-api-unique-id='productionordercreateview-rf793b498b2ac85dc-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='productionordercreateview-r0de906d3371d144f-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Order Integrity</span>
              <span className={`text-[11px] font-bold ${isValid ? 'text-green-600' : 'text-destructive'}`} data-api-unique-id='productionordercreateview-rdd37dfa17daffe26-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                {isValid ? 'VALIDATED & READY' : 'REQUISITION INCOMPLETE'}
              </span>
            </div>
            <Button size="lg" className={`h-14 px-10 rounded-lg font-black text-sm uppercase tracking-widest shadow-lg transition-all duration-300 ${!isValid || isSubmitting ? 'opacity-50 grayscale' : 'bg-primary hover:bg-primary/90 hover:scale-[1.02] active:scale-95'}`} onClick={handleSubmit} disabled={!isValid || isSubmitting} data-api-unique-id='productionordercreateview-r8aae23264b5c9b83-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
              {isSubmitting ? <div className="flex items-center gap-3" data-api-unique-id='productionordercreateview-r9b45fcc75c70659a-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <div className="h-5 w-5 animate-spin rounded-full border-3 border-primary-foreground border-t-transparent" data-api-unique-id='productionordercreateview-rbff0bd00a0433671-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                  <span data-api-unique-id='productionordercreateview-r385edb67ed24ede6-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Transmitting...</span>
                </div> : <div className="flex items-center gap-3" data-api-unique-id='productionordercreateview-r23f526fe790b12f4-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>
                  <span data-api-unique-id='productionordercreateview-rbaffe4c08d7e0894-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView'>Commit Production Order</span>
                  <ArrowRight className="h-5 w-5" data-api-unique-id='productionordercreateview-rf9bf75fccc98949d-s1661439889' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView' />
                </div>}
            </Button>
          </div>
        </div>
      </footer>
    </div>;
};