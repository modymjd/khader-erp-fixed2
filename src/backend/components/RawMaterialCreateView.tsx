'use client';

import React from 'react';
import { ChevronRight, Save, PlusCircle, X, Info, ArrowRight, Package, Boxes, Truck, DollarSign, AlertCircle } from 'lucide-react';
import type { RawMaterialCreateState, RawMaterialCreateHandlers } from '@/backend/hooks/useRawMaterialCreate';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
interface Props {
  state: RawMaterialCreateState;
  handlers: RawMaterialCreateHandlers;
}

/**
 * RawMaterialCreateView
 * A production-grade UI for creating raw materials in an ERP context.
 * Features: Industrial alignment, semantic color mapping, and strict grid discipline.
 */
export const RawMaterialCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    form,
    isSubmitting,
    suppliers,
    materialTypes,
    measurementUnits,
    supplierSnapshot,
    isSnapshotLoading,
    totalAssetValue,
    supplierStatusLabels
  } = state;
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='rawmaterialcreateview-r004cfa9baf9175a3-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
      {/* 1.1 Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Page Header and Toolbar" data-api-unique-id='rawmaterialcreateview-rd8a0ecfb38031b7c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='rawmaterialcreateview-r348ac31accbdc39d-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-api-unique-id='rawmaterialcreateview-r42928d32544c4c0c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
            <div className="space-y-1" data-api-unique-id='rawmaterialcreateview-r3fa3e744668af59d-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
              {/* Breadcrumbs - No hover as per requirement */}
              <nav className="flex items-center text-sm text-muted-foreground mb-2" data-api-unique-id='rawmaterialcreateview-r56967c01fdc993b4-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                <span data-api-unique-id='rawmaterialcreateview-r56506bd79aef5520-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Inventory</span>
                <ChevronRight className="h-4 w-4 mx-1" data-api-unique-id='rawmaterialcreateview-r0809fe0811bb3cf7-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                <span data-api-unique-id='rawmaterialcreateview-ref3ff284c474b26c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Raw Materials</span>
                <ChevronRight className="h-4 w-4 mx-1" data-api-unique-id='rawmaterialcreateview-r1133bc613124dbed-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                <span className="text-foreground font-medium" data-api-unique-id='rawmaterialcreateview-r7ffb2375576bee39-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Create New</span>
              </nav>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='rawmaterialcreateview-rf874d2aaf98335ac-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Create Raw Material</h1>
              <p className="text-sm text-muted-foreground" data-api-unique-id='rawmaterialcreateview-ra2191f47f399c426-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Register new stock items into the global inventory matrix.</p>
            </div>

            {/* Action Toolbar */}
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='rawmaterialcreateview-r673d7d3b5a303cc6-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
              <Button variant="outline" className="h-10 px-4 border-border text-foreground hover:bg-secondary hover:text-secondary-foreground" disabled={isSubmitting} onClick={handlers.handleCancel} data-api-unique-id='rawmaterialcreateview-r4772654b9c4a2872-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                <X className="mr-2 h-4 w-4" data-api-unique-id='rawmaterialcreateview-raf393890f50de732-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                Cancel
              </Button>
              <Button variant="secondary" className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground" disabled={isSubmitting} onClick={() => handlers.handleActionCreate('save_and_add')} data-api-unique-id='rawmaterialcreateview-rdfd2e61313782ca8-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                <PlusCircle className="mr-2 h-4 w-4" data-api-unique-id='rawmaterialcreateview-r8567db8ffb549e3e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                Save & Add Another
              </Button>
              <Button variant="secondary" className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground" disabled={isSubmitting || !form.supplierId} onClick={() => handlers.handleActionCreate('save_and_keep_supplier')} data-api-unique-id='rawmaterialcreateview-r7fe0825645bf351c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                Keep Supplier
              </Button>
              <Button variant="default" className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary shadow-sm" disabled={isSubmitting} onClick={() => handlers.handleActionCreate('save')} data-api-unique-id='rawmaterialcreateview-rf02690524b340c8d-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                <Save className="mr-2 h-4 w-4" data-api-unique-id='rawmaterialcreateview-re25493b8184e8638-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                Create Material
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 1.2 Main Workspace */}
      <section className="w-full" data-controller-name="Material Creation Workspace" data-api-unique-id='rawmaterialcreateview-rd55e424ae50468e1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='rawmaterialcreateview-r1e17b9c2beaf4706-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='rawmaterialcreateview-r9e47a528f3cc7487-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
            
            {/* Left Column: Form Inputs */}
            <div className="lg:col-span-8 space-y-6" data-api-unique-id='rawmaterialcreateview-r84b647b7284c8ea7-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
              <form className="space-y-6" onSubmit={e => e.preventDefault()} data-api-unique-id='rawmaterialcreateview-rd7ff8afe1d769507-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                
                {/* A. Basic Information */}
                <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='rawmaterialcreateview-rbad3950271fdf27a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='rawmaterialcreateview-r12c2fb73eb2cb273-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="flex items-center justify-center h-10 w-10 bg-primary rounded-md" data-api-unique-id='rawmaterialcreateview-r8867fdf3ea724c83-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <Package className="h-5 w-5 text-primary-foreground" data-api-unique-id='rawmaterialcreateview-r345ad8d2519b4407-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                    </div>
                    <div data-api-unique-id='rawmaterialcreateview-r96c009ad145b6f92-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <CardTitle className="font-header text-lg line-clamp-2" data-api-unique-id='rawmaterialcreateview-r7df154d705cc7d6e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Basic Information</CardTitle>
                      <CardDescription className="line-clamp-2" data-api-unique-id='rawmaterialcreateview-r80b45385c5d12903-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Identity and classification of the material</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6" data-api-unique-id='rawmaterialcreateview-r36946654b792505e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='rawmaterialcreateview-rfbb605a33fbe399b-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <div className="space-y-2 md:col-span-2" data-api-unique-id='rawmaterialcreateview-rac40b1ccd2808386-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="materialName" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-r87f35826e4e48728-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Material Name</Label>
                        <Input id="materialName" placeholder="e.g. Aluminum Alloy 6061-T6" className="h-10 px-3 bg-background" value={form.name} onChange={e => handlers.handleFormChange('name', e.target.value)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-ra033b0a8d875cd62-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                      </div>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-r19c80b4795ff4bda-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="materialType" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-r3bfd826bb73f3993-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Material Type</Label>
                        <Select value={form.materialType} onValueChange={val => handlers.handleFormChange('materialType', val)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r2e8c757ae1cf3fa5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                          <SelectTrigger className="h-10 bg-background border-input" id="materialType" data-api-unique-id='rawmaterialcreateview-re6cfee835d4605f3-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <SelectValue placeholder="Select type" data-api-unique-id='rawmaterialcreateview-re6bc107d6ef142e5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-md" data-api-unique-id='rawmaterialcreateview-r55faa0f7d064e9d8-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            {materialTypes.map((type, index) => <SelectItem key={type} value={type} className="rounded-md" data-api-unique-id='rawmaterialcreateview-rf15889ebbdc94733-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' data-api-in-loop='1' data-api-bind-info={`materialTypes-${index}-$item`} data-api-map-var-name='type'>
                                {type}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-r60ba75cdde68e7d5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="measurementUnit" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-r34b303064410b02a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Measurement Unit</Label>
                        <Select value={form.measurementUnit} onValueChange={val => handlers.handleFormChange('measurementUnit', val)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r56b2c1885d0cd3e2-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                          <SelectTrigger className="h-10 bg-background border-input" id="measurementUnit" data-api-unique-id='rawmaterialcreateview-rb31dc77cdf5f17f1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <SelectValue placeholder="Select unit" data-api-unique-id='rawmaterialcreateview-ra976e052672f81b5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-md" data-api-unique-id='rawmaterialcreateview-rcfe5eb52a954ee60-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            {measurementUnits.map((unit, index) => <SelectItem key={unit} value={unit} className="rounded-md" data-api-unique-id='rawmaterialcreateview-r53c19745b9b0800f-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' data-api-in-loop='1' data-api-bind-info={`measurementUnits-${index}-$item`} data-api-map-var-name='unit'>
                                {unit}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* B. Inventory & Thresholds */}
                <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='rawmaterialcreateview-r2948488e089edef6-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='rawmaterialcreateview-r31a6d722a4caaf06-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="flex items-center justify-center h-10 w-10 bg-primary rounded-md" data-api-unique-id='rawmaterialcreateview-r24cd9da998755d23-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <Boxes className="h-5 w-5 text-primary-foreground" data-api-unique-id='rawmaterialcreateview-rb2ecaae3c609e7a1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                    </div>
                    <div data-api-unique-id='rawmaterialcreateview-ref5aa91b36a72576-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <CardTitle className="font-header text-lg line-clamp-2" data-api-unique-id='rawmaterialcreateview-re2a6299373847706-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Inventory & Thresholds</CardTitle>
                      <CardDescription className="line-clamp-2" data-api-unique-id='rawmaterialcreateview-rbfc00aa600e55bdd-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Manage stock levels and low-stock trigger points</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6" data-api-unique-id='rawmaterialcreateview-rfe1b0116ae1596b2-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='rawmaterialcreateview-r79b22a534ddbebac-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-rf6ea419f0e3d4612-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="quantity" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-rb48b68a33ec7cf7a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Opening Quantity</Label>
                        <Input id="quantity" type="number" min="0" step="0.001" placeholder="0.000" className="h-10 px-3 bg-background" value={form.quantity} onChange={e => handlers.handleFormChange('quantity', e.target.value)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r58bf63cf3c254d33-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                      </div>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-r801e10cdd4c5d3fd-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="threshold" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-rbb54a39be6ccebef-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Low-Stock Threshold</Label>
                        <Input id="threshold" type="number" min="0" step="0.001" placeholder="0.000" className="h-10 px-3 bg-background" value={form.threshold} onChange={e => handlers.handleFormChange('threshold', e.target.value)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r1ef6791d1c1f24a1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* C. Procurement & Costing */}
                <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='rawmaterialcreateview-r206728f771ad4207-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='rawmaterialcreateview-r7938fad530e76dd3-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="flex items-center justify-center h-10 w-10 bg-primary rounded-md" data-api-unique-id='rawmaterialcreateview-r558482290c6d6e8c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <Truck className="h-5 w-5 text-primary-foreground" data-api-unique-id='rawmaterialcreateview-r7821dbc03a88172c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                    </div>
                    <div data-api-unique-id='rawmaterialcreateview-r9a995d6f9dc22922-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <CardTitle className="font-header text-lg line-clamp-2" data-api-unique-id='rawmaterialcreateview-r280c112186d2d664-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Procurement & Costing</CardTitle>
                      <CardDescription className="line-clamp-2" data-api-unique-id='rawmaterialcreateview-r900b0f9921bd3112-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Supplier association and financial valuation</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6" data-api-unique-id='rawmaterialcreateview-r5d38568c03b43158-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='rawmaterialcreateview-r7682b67dad040db2-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-rbd93f9e09be0c284-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="supplier" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-r744211b1d650286b-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Primary Supplier</Label>
                        <Select value={form.supplierId} onValueChange={val => handlers.handleFormChange('supplierId', val)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r3efad1801dd1f504-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                          <SelectTrigger className="h-10 bg-background border-input" id="supplier" data-api-unique-id='rawmaterialcreateview-r0351c1d140c155eb-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <SelectValue placeholder="Select a supplier" data-api-unique-id='rawmaterialcreateview-r1494c2b962f55a11-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-md" data-api-unique-id='rawmaterialcreateview-r6fdb7bada640229c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            {suppliers.map((supplier, index) => <SelectItem key={supplier.supplier_id} value={supplier.supplier_id} className="rounded-md" data-api-unique-id='rawmaterialcreateview-ref607c269cc33cf4-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' data-api-in-loop='1' data-api-bind-info={`suppliers-${index}-supplier_code`} data-api-map-var-name='supplier'>
                                {supplier.supplier_code} — {supplier.supplier_name}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2" data-api-unique-id='rawmaterialcreateview-r18850c92280f4fb6-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Label htmlFor="unitPrice" className="text-sm font-semibold" data-api-unique-id='rawmaterialcreateview-race94a9ea8908411-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Initial Unit Price</Label>
                        <Input id="unitPrice" type="number" min="0" step="0.01" placeholder="0.00" className="h-10 px-3 bg-background" value={form.unitPrice} onChange={e => handlers.handleFormChange('unitPrice', e.target.value)} disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-r5434f298b8e27c12-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </form>
            </div>

            {/* Right Column: Previews & Analysis */}
            <div className="lg:col-span-4 space-y-6" data-api-unique-id='rawmaterialcreateview-r43dbd63f0ed911e4-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
              
              {/* D. Valuation Summary Card */}
              <Card className="border-border bg-card shadow-sm" data-api-unique-id='rawmaterialcreateview-r249765afc603eaf7-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border" data-api-unique-id='rawmaterialcreateview-rdcdc17444d883053-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <CardTitle className="font-header text-lg text-foreground" data-api-unique-id='rawmaterialcreateview-radee17c3e997d32b-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Valuation Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='rawmaterialcreateview-ra34711f7a1db356a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <div className="space-y-3" data-api-unique-id='rawmaterialcreateview-rfdada62448f8c9fb-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <div className="flex justify-between text-sm" data-api-unique-id='rawmaterialcreateview-rc55a0ccf27b45bd9-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <span className="text-muted-foreground" data-api-unique-id='rawmaterialcreateview-r37e4ceb8aebf6145-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Computed Quantity</span>
                      <span className="font-medium text-foreground tabular-nums" data-api-unique-id='rawmaterialcreateview-r0ce4cb36a426de9a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        {parseFloat(form.quantity) || 0} {form.measurementUnit || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm" data-api-unique-id='rawmaterialcreateview-r1f9981cf5e6192ea-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <span className="text-muted-foreground" data-api-unique-id='rawmaterialcreateview-ra8a150ae2f001994-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Unit Price</span>
                      <span className="font-medium text-foreground tabular-nums" data-api-unique-id='rawmaterialcreateview-r3f7c26a8f3ddec78-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        {parseFloat(form.unitPrice) || 0}
                      </span>
                    </div>
                    <Separator data-api-unique-id='rawmaterialcreateview-rea7672617c448d10-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                    <div className="flex justify-between items-center py-3 px-4 bg-accent/50 border border-accent rounded-md" data-api-unique-id='rawmaterialcreateview-r69c32adc9f12bcd2-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      <div className="flex items-center gap-2" data-api-unique-id='rawmaterialcreateview-r093ce3074c70318e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <DollarSign className="h-4 w-4 text-accent-foreground" data-api-unique-id='rawmaterialcreateview-r210c98f17775fb2f-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                        <span className="font-bold text-accent-foreground" data-api-unique-id='rawmaterialcreateview-rbaf8023d7dd4d437-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Total Asset Value</span>
                      </div>
                      <span className="text-2xl font-bold text-accent-foreground tabular-nums" data-api-unique-id='rawmaterialcreateview-r84ff214d74afea1e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        {totalAssetValue}
                      </span>
                    </div>
                  </div>

                  <Alert className="bg-secondary/50 border-secondary-foreground/10 text-secondary-foreground" data-api-unique-id='rawmaterialcreateview-ree2d25a63dad3700-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <Info className="h-4 w-4 text-primary" data-api-unique-id='rawmaterialcreateview-r2ff53e71ee3a8160-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                    <AlertTitle className="text-xs font-bold uppercase tracking-wider mb-1" data-api-unique-id='rawmaterialcreateview-r1d4ae0c92ed68de5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>System Audit Note</AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed opacity-90" data-api-unique-id='rawmaterialcreateview-r311ccb1b699fb794-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                      Opening quantities trigger an 
                      <code className="mx-1 px-1.5 py-0.5 bg-muted border border-border rounded font-mono" data-api-unique-id='rawmaterialcreateview-r0958f35b9d39a5a9-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>OPENING_BALANCE</code> 
                      movement record.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* E. Supplier Snapshot Card */}
              {form.supplierId && <Card className="border-border bg-card shadow-sm animate-in fade-in slide-in-from-top-2 duration-300" data-api-unique-id='rawmaterialcreateview-r2d0d28604898f053-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                  <CardHeader className="py-4 px-6 border-b border-border" data-api-unique-id='rawmaterialcreateview-r054548e06bc08e0e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    <CardTitle className="font-header text-lg text-foreground" data-api-unique-id='rawmaterialcreateview-r7ab29b262de6ad7a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Supplier Snapshot</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6" data-api-unique-id='rawmaterialcreateview-r91d0c215f397a369-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                    {isSnapshotLoading ? <div className="space-y-4" data-api-unique-id='rawmaterialcreateview-rdcfdcc3a8a6172e4-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <Skeleton className="h-5 w-full" data-api-unique-id='rawmaterialcreateview-ra15e274d84b6f6c1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                        <Skeleton className="h-5 w-2/3" data-api-unique-id='rawmaterialcreateview-r50df70400562e35c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                        <Skeleton className="h-5 w-3/4" data-api-unique-id='rawmaterialcreateview-r131d7d13959bcb5e-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                      </div> : supplierSnapshot ? <>
                        <div className="space-y-4" data-api-unique-id='rawmaterialcreateview-rd0b5fc1da9d28de8-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                          <div className="flex justify-between items-center" data-api-unique-id='rawmaterialcreateview-r67e44b4ec91758f2-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <span className="text-sm text-muted-foreground" data-api-unique-id='rawmaterialcreateview-rf7cd1675f14c4e3d-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Identity Code</span>
                            <Badge variant="outline" className="font-mono text-xs py-1 px-2 border-border bg-muted/50" data-api-unique-id='rawmaterialcreateview-rf3091d2e5b863a30-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                              {supplierSnapshot.supplier_code}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-center" data-api-unique-id='rawmaterialcreateview-rb4805a2e619e964c-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <span className="text-sm text-muted-foreground" data-api-unique-id='rawmaterialcreateview-r1302e34298021b20-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Compliance Status</span>
                            <Badge className="bg-primary text-primary-foreground hover:bg-primary font-medium px-2 py-0.5" data-api-unique-id='rawmaterialcreateview-r48567475c1c47fa1-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                              {supplierStatusLabels[supplierSnapshot.supplier_status]}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-center" data-api-unique-id='rawmaterialcreateview-r7f5d7bca0d917016-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                            <span className="text-sm text-muted-foreground" data-api-unique-id='rawmaterialcreateview-ra410f8785bdc66bb-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Total Liability</span>
                            <span className="font-bold text-destructive tabular-nums text-lg" data-api-unique-id='rawmaterialcreateview-r66ee9cd9f120b002-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                              ${supplierSnapshot.supplier_outstandingBalance.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </span>
                          </div>
                        </div>

                        <Separator data-api-unique-id='rawmaterialcreateview-r712a8bc3f33588b6-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />

                        <Button variant="ghost" size="sm" className="w-full text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 group h-9" onClick={handlers.handleViewSupplierInventory} data-api-unique-id='rawmaterialcreateview-r686969127b56ecba-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                          <span className="font-medium" data-api-unique-id='rawmaterialcreateview-r0bb6c7776a2758be-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Analyze Supplier Portfolio</span>
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" data-api-unique-id='rawmaterialcreateview-rd3d15607436f6834-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                        </Button>
                      </> : <div className="flex flex-col items-center justify-center py-6 text-center space-y-2" data-api-unique-id='rawmaterialcreateview-recaefc2fb99140b5-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>
                        <AlertCircle className="h-8 w-8 text-muted-foreground/50" data-api-unique-id='rawmaterialcreateview-rf6993b7270f8375a-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView' />
                        <span className="text-sm text-muted-foreground" data-api-unique-id='rawmaterialcreateview-r377778dbc112f4df-s3860384111' data-api-unique-page-name='src/backend/components/RawMaterialCreateView'>Supplier metadata unavailable</span>
                      </div>}
                  </CardContent>
                </Card>}
            </div>

          </div>
        </div>
      </section>
    </div>;
};