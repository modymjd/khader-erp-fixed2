'use client';

import React from 'react';
import { ChevronRight, History, Info, Package, CreditCard, BarChart4, Truck, Save, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import type { RawMaterialEditState, RawMaterialEditHandlers } from '@/backend/hooks/useRawMaterialEdit';
interface Props {
  state: RawMaterialEditState;
  handlers: RawMaterialEditHandlers;
}

/**
 * RawMaterialEditView - Industrial-grade Master Data Management
 * Design Style: Clean Minimalist White & Blue with strict ERP alignment.
 */
export const RawMaterialEditView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    saving,
    detailData,
    suppliers,
    formData,
    stockStatus,
    STOCK_STATUS_LABELS,
    MATERIAL_TYPES,
    MEASUREMENT_UNITS,
    EMPTY_SUPPLIER_VALUE
  } = state;
  const {
    handleSubmit,
    handleCancel,
    setFormData
  } = handlers;
  if (loading || !formData || !detailData) {
    return <div className="flex h-[80vh] w-full items-center justify-center bg-background" data-api-unique-id='rawmaterialeditview-rdcec7c966f3f1850-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
        <div className="flex flex-col items-center gap-4" data-api-unique-id='rawmaterialeditview-r129d3f9993fa1b8f-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" data-api-unique-id='rawmaterialeditview-r1d9fba59f08c35b6-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
          <p className="font-body text-sm font-medium text-muted-foreground" data-api-unique-id='rawmaterialeditview-r3decc8affba71ed6-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Synchronizing Master Data...</p>
        </div>
      </div>;
  }
  const totalValue = (formData.unitPrice || 0) * (detailData.quantity || 0);
  return <div className="min-h-screen bg-background pb-32 font-body text-foreground selection:bg-accent selection:text-accent-foreground" data-api-unique-id='rawmaterialeditview-r2582a09974d64e52-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
      {/* 1. Page Navigation & Identification */}
      <section className="w-full border-b border-border bg-card shadow-xs" data-controller-name="Header and Breadcrumbs" data-api-unique-id='rawmaterialeditview-ref3ce1fada824741-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='rawmaterialeditview-r63170ebd0a252aba-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-api-unique-id='rawmaterialeditview-rf04a8e81c9a090ef-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
            <div className="space-y-3" data-api-unique-id='rawmaterialeditview-r77aab1619a8f33b0-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              <Breadcrumb data-api-unique-id='rawmaterialeditview-r914cabc4b4c39e29-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <BreadcrumbList data-api-unique-id='rawmaterialeditview-ree154dab114bb076-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <BreadcrumbItem data-api-unique-id='rawmaterialeditview-r4aea8a8b4041f985-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <span className="text-muted-foreground" data-api-unique-id='rawmaterialeditview-r5e1e4fa069c7f08e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Inventory Management</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator data-api-unique-id='rawmaterialeditview-rdcd475b8855e3b3c-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/50" data-api-unique-id='rawmaterialeditview-r493f2b45e76bafc9-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                  </BreadcrumbSeparator>
                  <BreadcrumbItem data-api-unique-id='rawmaterialeditview-r4e7e1a8c7e871837-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <span className="text-muted-foreground" data-api-unique-id='rawmaterialeditview-r51a09b127b672777-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Raw Materials</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator data-api-unique-id='rawmaterialeditview-rdf549d831a51fc70-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/50" data-api-unique-id='rawmaterialeditview-r4ef528fff3b31261-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                  </BreadcrumbSeparator>
                  <BreadcrumbItem data-api-unique-id='rawmaterialeditview-r54359475b627911c-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <BreadcrumbPage className="font-semibold text-primary" data-api-unique-id='rawmaterialeditview-rf11561c9694cb2b5-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      {detailData.materialCode}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              
              <div className="flex flex-wrap items-center gap-4" data-api-unique-id='rawmaterialeditview-r13f7b1cd9023623e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <h1 className="font-header text-3xl font-bold tracking-tight" data-api-unique-id='rawmaterialeditview-r8bfc42a2d3e447d6-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  Material Master Record
                </h1>
                <Badge className={`px-3 py-1 font-bold uppercase tracking-wider shadow-none ${stockStatus === 'LOW_STOCK' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`} data-api-unique-id='rawmaterialeditview-r8f6dd551476b213d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  {STOCK_STATUS_LABELS[stockStatus]}
                </Badge>
              </div>
            </div>
            
            <div className="flex shrink-0 items-center gap-3" data-api-unique-id='rawmaterialeditview-rb144529aa823512b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              <Button variant="outline" className="h-10 gap-2 font-semibold hover:bg-secondary hover:text-secondary-foreground" data-api-unique-id='rawmaterialeditview-r198c95a1beadf885-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <History className="h-4 w-4" data-api-unique-id='rawmaterialeditview-r7f4f360da720b59d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                History Logs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Form Grid */}
      <section className="w-full" data-controller-name="Master Data Form" data-api-unique-id='rawmaterialeditview-rfef109f3ab97b797-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='rawmaterialeditview-r864d3d2c5e59d8ab-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-api-unique-id='rawmaterialeditview-r3ee61dc9703b573d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
            
            {/* Left Column: Core Definition */}
            <div className="space-y-8 lg:col-span-7" data-api-unique-id='rawmaterialeditview-r61e087e7410b8113-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              <Card className="overflow-hidden border-border bg-card shadow-sm transition-shadow hover:shadow-md" data-api-unique-id='rawmaterialeditview-rca9c23cd5d32cea2-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='rawmaterialeditview-ra21ede8b9f6f00a0-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='rawmaterialeditview-r733f2845897838fe-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" data-api-unique-id='rawmaterialeditview-r9a9dd23be0c314cf-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <Package className="h-4 w-4" data-api-unique-id='rawmaterialeditview-r6cb027a1159fdf64-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='rawmaterialeditview-ra7136325eb5105d2-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>General Specification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2" data-api-unique-id='rawmaterialeditview-r468c022b6d8feeab-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-rafb4809c7573f3f5-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='rawmaterialeditview-rd673c7f4c257ac83-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>System Material Code</Label>
                    <Input value={detailData.materialCode} readOnly className="h-10 border-dashed bg-muted/50 font-mono font-medium text-muted-foreground transition-colors" data-api-unique-id='rawmaterialeditview-r484bf7e736e1e5aa-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-ra8e7e730cb738fbd-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-r228fdedc677bad1e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Display Name</Label>
                    <Input value={formData.name} onChange={e => setFormData({
                    ...formData,
                    name: e.target.value
                  })} required className="h-10 px-4 focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Enter material label" data-api-unique-id='rawmaterialeditview-r56495394e7733794-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r465f1864887e0ab3-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-r7edcf52d7296e0e6-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Classification Type</Label>
                    <Select value={formData.materialType} onValueChange={v => setFormData({
                    ...formData,
                    materialType: v
                  })} data-api-unique-id='rawmaterialeditview-r412f417412b6b92b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <SelectTrigger className="h-10 px-4" data-api-unique-id='rawmaterialeditview-re6707a6c0b604f53-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <SelectValue placeholder="Select classification" data-api-unique-id='rawmaterialeditview-r6cedbf4ef9819d28-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                      </SelectTrigger>
                      <SelectContent className="border-border" data-api-unique-id='rawmaterialeditview-r382bb5a43c67a35d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        {MATERIAL_TYPES.map((t, index) => <SelectItem key={t} value={t} className="focus:bg-accent focus:text-accent-foreground" data-api-unique-id='rawmaterialeditview-r3d1120c80b1ce175-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' data-api-in-loop='1' data-api-bind-info={`MATERIAL_TYPES-${index}-$item`} data-api-map-var-name='t'>
                            {t}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r732ff89d8214eaf0-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-r76e73df593b5b703-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Base Unit of Measure</Label>
                    <Select value={formData.measurementUnit} onValueChange={v => setFormData({
                    ...formData,
                    measurementUnit: v
                  })} data-api-unique-id='rawmaterialeditview-r47a7f35b35131832-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <SelectTrigger className="h-10 px-4" data-api-unique-id='rawmaterialeditview-r8fb1c4f2c7e7ec58-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <SelectValue placeholder="Select unit" data-api-unique-id='rawmaterialeditview-r77407542fa455eff-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                      </SelectTrigger>
                      <SelectContent className="border-border" data-api-unique-id='rawmaterialeditview-r7254888e20faf983-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        {MEASUREMENT_UNITS.map((u, index) => <SelectItem key={u} value={u} className="focus:bg-accent focus:text-accent-foreground" data-api-unique-id='rawmaterialeditview-r1322839303d5de7b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' data-api-in-loop='1' data-api-bind-info={`MEASUREMENT_UNITS-${index}-$item`} data-api-map-var-name='u'>
                            {u}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-border bg-card shadow-sm transition-shadow hover:shadow-md" data-api-unique-id='rawmaterialeditview-rf7e0f62865d291e8-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='rawmaterialeditview-r8e9193267f2f23d3-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='rawmaterialeditview-r4016ab6f457b6c17-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" data-api-unique-id='rawmaterialeditview-rd02152b60b256ece-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <CreditCard className="h-4 w-4" data-api-unique-id='rawmaterialeditview-rebea378ad4c58fe1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='rawmaterialeditview-rb037d670625a00c1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Financial Valuation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2" data-api-unique-id='rawmaterialeditview-r15754c2d10724b77-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r7d5630ac7dc3660f-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-rc45e454924523683-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Standard Cost (USD)</Label>
                    <div className="relative" data-api-unique-id='rawmaterialeditview-r70c7e2cce4202c2f-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" data-api-unique-id='rawmaterialeditview-ree6c1069e8b13df4-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>$</span>
                      <Input type="number" step="0.01" value={formData.unitPrice} onChange={e => setFormData({
                      ...formData,
                      unitPrice: parseFloat(e.target.value)
                    })} required className="h-10 pl-7 pr-4" data-api-unique-id='rawmaterialeditview-r2ac2829375daee26-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r9dba1aecc6b4fcc1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='rawmaterialeditview-r866b497c91430b9a-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Inventory Net Value</Label>
                    <div className="flex h-10 items-center rounded-md border border-input bg-accent/30 px-4 font-mono font-bold text-accent-foreground" data-api-unique-id='rawmaterialeditview-rf088bd9edb1afd88-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      ${totalValue.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Dynamic Status & Controls */}
            <div className="space-y-8 lg:col-span-5" data-api-unique-id='rawmaterialeditview-rbd00255195fbe53e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              <Card className="overflow-hidden border-border bg-card shadow-sm transition-shadow hover:shadow-md" data-api-unique-id='rawmaterialeditview-ra6440c86826d517d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='rawmaterialeditview-r103d3b156659bd9e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='rawmaterialeditview-rf71b448ea78d1a70-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" data-api-unique-id='rawmaterialeditview-r815bcd93518b5112-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <BarChart4 className="h-4 w-4" data-api-unique-id='rawmaterialeditview-r3d29c80b04792ca2-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='rawmaterialeditview-rb78962bf785cff0c-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Stock Control</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6" data-api-unique-id='rawmaterialeditview-rb405fcbf03ad13ee-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <Alert className="border-primary/20 bg-primary/5" data-api-unique-id='rawmaterialeditview-r091cc7db5dcbc43b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Info className="h-4 w-4 text-primary" data-api-unique-id='rawmaterialeditview-r19bcbdd47618fbc5-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    <AlertTitle className="text-sm font-bold text-primary" data-api-unique-id='rawmaterialeditview-rf5ca4a755687d66e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>System Notice</AlertTitle>
                    <AlertDescription className="text-xs text-primary/80" data-api-unique-id='rawmaterialeditview-rdfb557ab61811e12-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      Material quantities are derived from ledger transactions and cannot be manually overridden here.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-2 gap-4" data-api-unique-id='rawmaterialeditview-r27104bea237206ff-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-ree950e81bf1ec489-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='rawmaterialeditview-r34de73544064cd4d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>On-Hand Balance</Label>
                      <div className="flex h-10 items-center justify-between rounded-md border border-border bg-muted/20 px-4 font-mono text-sm font-bold" data-api-unique-id='rawmaterialeditview-r4b2fb9d0713df91e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <span data-api-unique-id='rawmaterialeditview-r37b6ff9f7cb1e9c7-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>{detailData.quantity}</span>
                        <span className="text-[10px] text-muted-foreground" data-api-unique-id='rawmaterialeditview-rfe6cca8aa712f1ba-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>{formData.measurementUnit}</span>
                      </div>
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r913d2c32ddb10374-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-rd442ff1db62a0ba9-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Low Limit Threshold</Label>
                      <Input type="number" step="0.001" value={formData.lowStockThreshold} onChange={e => setFormData({
                      ...formData,
                      lowStockThreshold: parseFloat(e.target.value)
                    })} required className="h-10 px-4" data-api-unique-id='rawmaterialeditview-r7d157cf20754b996-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                  </div>

                  <div className={`flex items-center justify-between rounded-lg border p-4 transition-all ${detailData.quantity < formData.lowStockThreshold ? 'border-destructive/30 bg-destructive/5' : 'border-primary/20 bg-primary/5'}`} data-api-unique-id='rawmaterialeditview-r13f983c1423098cb-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <span className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='rawmaterialeditview-r0f7b4b7bf24f8d49-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Safety Preview:</span>
                    {detailData.quantity < formData.lowStockThreshold ? <div className="flex items-center gap-2 text-destructive" data-api-unique-id='rawmaterialeditview-r03b9a34cfa8b726b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <AlertCircle className="h-4 w-4" data-api-unique-id='rawmaterialeditview-rdd566d9e11d2d410-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                        <span className="text-sm font-black italic uppercase" data-api-unique-id='rawmaterialeditview-r09aaabe73fd34ac0-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Below Safety Margin</span>
                      </div> : <div className="flex items-center gap-2 text-primary" data-api-unique-id='rawmaterialeditview-rb759ba8676049075-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" data-api-unique-id='rawmaterialeditview-rbb05ff35b2b783f7-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                        <span className="text-sm font-black italic uppercase" data-api-unique-id='rawmaterialeditview-rdd44bd92869cb49a-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Sufficient Stock</span>
                      </div>}
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-border bg-card shadow-sm transition-shadow hover:shadow-md" data-api-unique-id='rawmaterialeditview-r794bd6dc32ded8cc-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='rawmaterialeditview-re6068839c1adf334-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='rawmaterialeditview-r9ab565f1ebae3061-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" data-api-unique-id='rawmaterialeditview-rca15d9252b7b4a2c-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <Truck className="h-4 w-4" data-api-unique-id='rawmaterialeditview-r4e1d4e2bb077ca38-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='rawmaterialeditview-r59b775e75b6c5704-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Logistics Source</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6" data-api-unique-id='rawmaterialeditview-r976618293bac5ff1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r1541e907fd5269d1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='rawmaterialeditview-r8ae9ca9f357566de-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Main External Supplier</Label>
                    <Select value={formData.supplierId} onValueChange={v => setFormData({
                    ...formData,
                    supplierId: v
                  })} data-api-unique-id='rawmaterialeditview-r4b6a0f39f0063897-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                      <SelectTrigger className="h-10 px-4" data-api-unique-id='rawmaterialeditview-rd06ed609aff36bc4-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <SelectValue placeholder="Locate Supplier" data-api-unique-id='rawmaterialeditview-rdbcbc74c24d24de1-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                      </SelectTrigger>
                      <SelectContent className="border-border" data-api-unique-id='rawmaterialeditview-r71e59fe8725f55b0-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                        <SelectItem value={EMPTY_SUPPLIER_VALUE} className="italic text-muted-foreground" data-api-unique-id='rawmaterialeditview-r91f600a8bf38ad96-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                          Not Contracted
                        </SelectItem>
                        {suppliers.map((s, index) => <SelectItem key={s.id} value={s.id} data-api-unique-id='rawmaterialeditview-r7e8a29c8208a8d25-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' data-api-in-loop='1' data-api-bind-info={`suppliers-${index}-name`} data-api-map-var-name='s'>
                            {s.name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='rawmaterialeditview-r4f1c524106093e10-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='rawmaterialeditview-rc0f59dce7d84fa21-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>Last Receipt Date</Label>
                    <Input value={detailData.lastPurchaseDate || 'N/A'} readOnly className="h-10 border-none bg-muted/30 px-4 font-mono text-sm text-muted-foreground" data-api-unique-id='rawmaterialeditview-r8873413ee0984931-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Global Action bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl" data-controller-name="Action Bar" data-api-unique-id='rawmaterialeditview-r580ac9d728a84339-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='rawmaterialeditview-r390706ef7e1d6b1d-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
          <div className="flex items-center justify-between" data-api-unique-id='rawmaterialeditview-rf8752fb6c50415a7-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
            <div className="hidden text-sm font-medium text-muted-foreground md:block" data-api-unique-id='rawmaterialeditview-r98fbe40cfc0cfe30-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              Draft changes are unsaved.
            </div>
            <div className="flex w-full items-center justify-end gap-4 md:w-auto" data-api-unique-id='rawmaterialeditview-r65ee1c56e6638200-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
              <Button type="button" variant="secondary" onClick={handleCancel} className="h-11 px-8 font-bold text-secondary-foreground shadow-sm transition-all active:scale-95" data-api-unique-id='rawmaterialeditview-r55464fddfe54a043-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                <X className="mr-2 h-4 w-4" data-api-unique-id='rawmaterialeditview-r909f05dc7f49a308-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                Discard
              </Button>
              <Button type="submit" disabled={saving} onClick={() => {
              const form = document.querySelector('form');
              if (form) form.requestSubmit();
            }} className="h-11 bg-primary px-10 font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:translate-y-[-1px] active:scale-95 disabled:opacity-70" data-api-unique-id='rawmaterialeditview-rf8c4e9e8c24dab0e-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                {saving ? <div className="flex items-center gap-2" data-api-unique-id='rawmaterialeditview-reabed5427816fb36-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" data-api-unique-id='rawmaterialeditview-r2ca3a45f5dc1db1b-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    Updating...
                  </div> : <div className="flex items-center gap-2" data-api-unique-id='rawmaterialeditview-ra65e5e84592b70ea-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView'>
                    <Save className="h-4 w-4" data-api-unique-id='rawmaterialeditview-rf4c9db67517d7b70-s2745256266' data-api-unique-page-name='src/backend/components/RawMaterialEditView' />
                    Commit Changes
                  </div>}
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>;
};
export default RawMaterialEditView;