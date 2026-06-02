'use client';

import React from 'react';
import { ChevronRight, PackagePlus, Calculator, Activity, History, CheckCircle2, AlertCircle, FileText, DollarSign, Layers, Archive, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { FinalProductStatus } from '@/backend/actions/FinalProductCreate';
import type { FinalProductCreateState, FinalProductCreateHandlers } from '@/backend/hooks/useFinalProductCreate';
interface Props {
  state: FinalProductCreateState;
  handlers: FinalProductCreateHandlers;
}
export const FinalProductCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    form,
    categories,
    isCategoriesLoading,
    isSubmitting,
    previewData,
    statusLabels
  } = state;
  const {
    onFormChange,
    onDiscard,
    onSubmit
  } = handlers;
  return <section data-controller-name="Final Product Creation Matrix" className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='finalproductcreateview-ra4d7a1a381576e9d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
      <div className="container mx-auto px-8 py-8" data-api-unique-id='finalproductcreateview-rc1f3cbee0fb49a89-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
        {/* Navigation & Action Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8" data-api-unique-id='finalproductcreateview-r0a71e9c998fea313-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
          <div className="space-y-3" data-api-unique-id='finalproductcreateview-rc3931a72a2dc84ee-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
            <Breadcrumb data-api-unique-id='finalproductcreateview-rfd636020992e6852-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <BreadcrumbList data-api-unique-id='finalproductcreateview-r5fc1bfa959be53bd-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <BreadcrumbItem className="text-muted-foreground/80" data-api-unique-id='finalproductcreateview-r8e8380cfa295111e-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Inventory</BreadcrumbItem>
                <BreadcrumbSeparator data-api-unique-id='finalproductcreateview-r739738adcb8eed97-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'><ChevronRight className="w-4 h-4" data-api-unique-id='finalproductcreateview-re4b537040304115b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' /></BreadcrumbSeparator>
                <BreadcrumbItem className="text-muted-foreground/80" data-api-unique-id='finalproductcreateview-r2dcda56bd3386692-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Final Products</BreadcrumbItem>
                <BreadcrumbSeparator data-api-unique-id='finalproductcreateview-rfb10503ed145e050-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'><ChevronRight className="w-4 h-4" data-api-unique-id='finalproductcreateview-rd703ee7297e00d35-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' /></BreadcrumbSeparator>
                <BreadcrumbItem data-api-unique-id='finalproductcreateview-r15e644f823df2d12-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <BreadcrumbPage className="font-medium text-foreground" data-api-unique-id='finalproductcreateview-r0895c10afc9be956-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Initialize Product</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="space-y-1" data-api-unique-id='finalproductcreateview-r81b32753c4f825ea-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <h1 className="text-3xl font-display font-bold tracking-tight text-foreground" data-api-unique-id='finalproductcreateview-rbfdf4b65bb1bf9de-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                Create Final Product
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='finalproductcreateview-r795bbdae27742186-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                Define specifications, initial inventory levels, and financial parameters for the new production unit.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 shrink-0" data-api-unique-id='finalproductcreateview-ra11bc9b4d591c3be-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
            <Button variant="outline" className="h-10 px-5 border-border hover:bg-secondary hover:text-secondary-foreground transition-colors font-medium" onClick={onDiscard} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-rd4f0b82089a4d795-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <ArrowLeft className="w-4 h-4 mr-2" data-api-unique-id='finalproductcreateview-r56628c77f13c483c-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
              Discard Changes
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-semibold shadow-sm transition-all" onClick={onSubmit} disabled={isSubmitting || isCategoriesLoading} data-api-unique-id='finalproductcreateview-r0c7707a0a741cd76-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              {isSubmitting ? <span className="flex items-center gap-2" data-api-unique-id='finalproductcreateview-r47226e1e3a139c88-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <Activity className="w-4 h-4 animate-spin" data-api-unique-id='finalproductcreateview-r2cb5af07ba0a00d5-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  Committing...
                </span> : 'Commit & Initialize'}
            </Button>
          </div>
        </header>

        {/* Main Configuration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='finalproductcreateview-rd36d8d7ed6737775-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
          
          {/* Left Column: Form Matrix (8/12) */}
          <div className="lg:col-span-8 flex flex-col gap-8" data-api-unique-id='finalproductcreateview-rdbb0dca7bf91d6b5-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
            
            {/* Panel 1: Core Identification */}
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='finalproductcreateview-re348f262b70b4534-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <CardHeader className="bg-muted/30 pb-4 border-b border-border/60" data-api-unique-id='finalproductcreateview-re561f321707eb867-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="flex items-center gap-3" data-api-unique-id='finalproductcreateview-r866d3f325c92eb15-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='finalproductcreateview-rc9023cc93e012efd-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <PackagePlus className="w-5 h-5 text-primary" data-api-unique-id='finalproductcreateview-r799e93fec21d2e5c-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>
                  <div data-api-unique-id='finalproductcreateview-rc2be2791f58b060f-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <CardTitle className="text-base font-header font-bold uppercase tracking-wider" data-api-unique-id='finalproductcreateview-r286b061e086864da-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Product Identification</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='finalproductcreateview-r61cfb26b4a06b74d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Primary naming and classification data</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8" data-api-unique-id='finalproductcreateview-ra36133391e7dd2b3-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8" data-api-unique-id='finalproductcreateview-r257b3ac1363b644a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r98404dcee27ee3ef-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal" data-api-unique-id='finalproductcreateview-r4bbdf7f69bc6c604-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      Product Reference Code
                    </Label>
                    <Input className="h-11 px-4 bg-muted/20 border-input focus-visible:ring-primary/30 transition-all font-mono" value={form.code} onChange={e => onFormChange('code', e.target.value)} placeholder="Auto-generated if left blank" disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r76d43414f01e137f-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>
                  
                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r0accc20ee29b5a33-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal" data-api-unique-id='finalproductcreateview-rc94ecb1cd8e9d2b4-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      Primary Designation Name
                    </Label>
                    <Input className="h-11 px-4 border-input focus-visible:ring-primary/30 transition-all" value={form.name} onChange={e => onFormChange('name', e.target.value)} placeholder="e.g. Industrial Turbine Blade X1" disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r96d4c362731ce28b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r6d68fb99851a720d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal" data-api-unique-id='finalproductcreateview-r08fb402dff509150-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      Inventory Classification
                    </Label>
                    <Select value={form.category} onValueChange={val => onFormChange('category', val)} disabled={isSubmitting || isCategoriesLoading} data-api-unique-id='finalproductcreateview-re16f69a53eedae22-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <SelectTrigger className="h-11 px-4 bg-background border-input rounded-md ring-offset-background" data-api-unique-id='finalproductcreateview-r0f82db9dbfc27b09-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        <SelectValue placeholder={isCategoriesLoading ? "Accessing database..." : "Select category"} data-api-unique-id='finalproductcreateview-r687e77c21ef2afff-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border shadow-md" data-api-unique-id='finalproductcreateview-r9f0be5110533092f-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        {categories.map((cat, index) => <SelectItem key={cat} value={cat} className="rounded-sm py-2 px-3 focus:bg-accent focus:text-accent-foreground" data-api-unique-id='finalproductcreateview-r18a46a2a4b8fc0c0-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' data-api-in-loop='1' data-api-bind-info={`categories-${index}-$item`} data-api-map-var-name='cat'>
                            {cat}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r9a417d09002dfbda-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal" data-api-unique-id='finalproductcreateview-r30c0a62e6fe66176-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      Lifecycle Status
                    </Label>
                    <Select value={form.status} onValueChange={val => onFormChange('status', val as FinalProductStatus)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r7a29e150d1da6491-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <SelectTrigger className="h-11 px-4 bg-background border-input rounded-md ring-offset-background" data-api-unique-id='finalproductcreateview-rf4ae340a7a565267-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        <SelectValue placeholder="Define lifecycle" data-api-unique-id='finalproductcreateview-r423dd0fd0a31fa12-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border shadow-md" data-api-unique-id='finalproductcreateview-re287a7cbd6625d81-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        {Object.entries(statusLabels).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm py-2 px-3 focus:bg-accent focus:text-accent-foreground" data-api-unique-id='finalproductcreateview-rf715727214f8cdfc-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' data-api-in-loop='1'>
                            {label}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Panel 2: Metrics Matrix */}
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='finalproductcreateview-re0a7aacb6411c2c1-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <CardHeader className="bg-muted/30 pb-4 border-b border-border/60" data-api-unique-id='finalproductcreateview-r4fb9f25596a05f4c-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="flex items-center gap-3" data-api-unique-id='finalproductcreateview-rdc9aef4a339f4e0a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <div className="p-2 bg-blue-50 rounded-md" data-api-unique-id='finalproductcreateview-r60bdedc71ac126ea-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Activity className="w-5 h-5 text-blue-600" data-api-unique-id='finalproductcreateview-rf8d0fff544ed0716-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>
                  <div data-api-unique-id='finalproductcreateview-r88b30977de260c65-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <CardTitle className="text-base font-header font-bold uppercase tracking-wider" data-api-unique-id='finalproductcreateview-r29811c8c078d7ba4-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Inventory & Financial Control</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='finalproductcreateview-rbdc7ed7030ea885f-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Valuation and threshold management</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8" data-api-unique-id='finalproductcreateview-r99cefe9a3181c085-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-api-unique-id='finalproductcreateview-r3b17fa1baf9d39a8-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r1d9e447e5ebf5d5b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal flex items-center gap-1.5" data-api-unique-id='finalproductcreateview-r1ce1bcaf80d47368-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <DollarSign className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-ra232a8437e4155b7-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' /> Unit Cost (USD)
                    </Label>
                    <Input type="number" min="0" step="0.01" className="h-11 px-4 border-input font-mono text-lg" value={form.unitPrice} onChange={e => onFormChange('unitPrice', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r6f69f0cd37684024-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-rab63c37ced397600-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal flex items-center gap-1.5" data-api-unique-id='finalproductcreateview-r243198c0e47ef47a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <Layers className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-r10261422af2a3490-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' /> Initial Stock
                    </Label>
                    <Input type="number" min="0" step="0.001" className="h-11 px-4 border-input font-mono text-lg" value={form.openingQuantity} onChange={e => onFormChange('openingQuantity', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r435db6067b2cc4bc-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='finalproductcreateview-r908f4a0d052e4bed-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <Label className="text-xs font-bold uppercase text-muted-foreground/80 tracking-normal flex items-center gap-1.5" data-api-unique-id='finalproductcreateview-r7297bc7c49e20155-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <Archive className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-r60b61f6efb4b84d9-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' /> Alert Threshold
                    </Label>
                    <Input type="number" min="0" step="0.001" className="h-11 px-4 border-input font-mono text-lg" value={form.lowStockThreshold} onChange={e => onFormChange('lowStockThreshold', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-r036edd0f0e9c8a06-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Summaries & Feedback (4/12) */}
          <aside className="lg:col-span-4 flex flex-col gap-6 sticky top-8" data-api-unique-id='finalproductcreateview-r28dfdde9a2704d35-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
            
            {/* Panel 3: Financial Pulse */}
            <Card className="border-border bg-accent/5 border-l-[6px] border-l-primary shadow-md overflow-hidden" data-api-unique-id='finalproductcreateview-re3db133181e6b1ea-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <CardHeader className="pb-4 bg-primary/5" data-api-unique-id='finalproductcreateview-r28651e98c6264376-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="flex items-center gap-2" data-api-unique-id='finalproductcreateview-r62e89ea64364493d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <Calculator className="w-4 h-4 text-primary" data-api-unique-id='finalproductcreateview-r92fc8cabe516faff-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  <CardTitle className="text-sm font-header font-bold uppercase text-primary tracking-widest" data-api-unique-id='finalproductcreateview-r3a4ef6f99fe45b2d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    Live Valuation
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-5" data-api-unique-id='finalproductcreateview-ra0c82622279b3e24-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="flex justify-between items-center group" data-api-unique-id='finalproductcreateview-r0915130496ebda3c-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors" data-api-unique-id='finalproductcreateview-rcf7a616e0960eb2b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Base Unit Rate</span>
                  <span className="font-mono font-bold text-base" data-api-unique-id='finalproductcreateview-r5db3eccc27cc7a7a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    ${previewData.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </span>
                </div>
                <div className="flex justify-between items-center group" data-api-unique-id='finalproductcreateview-r3accda38321e024b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors" data-api-unique-id='finalproductcreateview-r4458d93e7d91e5ca-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Volume Payload</span>
                  <span className="font-mono font-bold text-base" data-api-unique-id='finalproductcreateview-r57b06e745f4c84ec-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    {previewData.quantity.toLocaleString(undefined, {
                    minimumFractionDigits: 3
                  })}
                  </span>
                </div>
                <Separator className="bg-border/60" data-api-unique-id='finalproductcreateview-rb5ece0606d5ed67a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                <div className="flex flex-col gap-1 pt-2" data-api-unique-id='finalproductcreateview-rc1755662ded117ab-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='finalproductcreateview-r8ac6658cde837a85-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Total Opening Capitalization</span>
                  <div className="text-3xl font-display font-black text-primary tabular-nums" data-api-unique-id='finalproductcreateview-r48f748ae7c833800-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    ${previewData.total.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Panel 4: Operations Ledger Preview */}
            <Card className="border-border shadow-xs" data-api-unique-id='finalproductcreateview-r0a81eccb12341242-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <CardHeader className="pb-3 border-b border-border/40" data-api-unique-id='finalproductcreateview-rc752f457c86c4cf9-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <div className="flex items-center gap-2" data-api-unique-id='finalproductcreateview-rd49b3f98d7917560-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <History className="w-4 h-4 text-amber-500" data-api-unique-id='finalproductcreateview-r293ae9b211a77b34-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='finalproductcreateview-r8fdebad117f5d907-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    Initialization Sequence
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-5" data-api-unique-id='finalproductcreateview-r99537239e618f1a5-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                <ul className="space-y-4" data-api-unique-id='finalproductcreateview-r5ef16fcd81b29534-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                  <li className="flex gap-4 items-start group" data-api-unique-id='finalproductcreateview-r00e06c10657acedb-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 shrink-0" data-api-unique-id='finalproductcreateview-rd973353377aed865-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <CheckCircle2 className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-re894cf8d45505fad-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                    </div>
                    <div className="space-y-1" data-api-unique-id='finalproductcreateview-r62f4abff619cc146-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <p className="text-sm font-medium text-foreground leading-tight" data-api-unique-id='finalproductcreateview-r3767d1e03a8cfceb-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Master Directory Registry</p>
                      <p className="text-xs text-muted-foreground" data-api-unique-id='finalproductcreateview-rbe3048e07433c388-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Creates the primary identifier in the Final Products database.</p>
                    </div>
                  </li>
                  
                  {previewData.quantity > 0 && <li className="flex gap-4 items-start group" data-api-unique-id='finalproductcreateview-r6951bad06121432a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 shrink-0" data-api-unique-id='finalproductcreateview-reee2d1f1248db61a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        <CheckCircle2 className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-rb1aaaadd7a4868e7-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                      </div>
                      <div className="space-y-1" data-api-unique-id='finalproductcreateview-rb2618060f5b764ff-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        <p className="text-sm font-medium text-foreground leading-tight" data-api-unique-id='finalproductcreateview-r9adf4b57fb5d303b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Balance Initialization</p>
                        <p className="text-xs text-muted-foreground" data-api-unique-id='finalproductcreateview-r6cdf14690914aaf5-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                          Triggers <span className="font-mono bg-secondary px-1 text-[10px] font-bold text-primary" data-api-unique-id='finalproductcreateview-r228cc983639f27f1-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>OPENING_BALANCE</span> log for {previewData.quantity.toFixed(3)} units.
                        </p>
                      </div>
                    </li>}
                  
                  <li className="flex gap-4 items-start group" data-api-unique-id='finalproductcreateview-re817bba1e6802a6a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                    <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-blue-50 text-blue-600 shrink-0" data-api-unique-id='finalproductcreateview-r85be2d286ee1e24f-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <AlertCircle className="w-3.5 h-3.5" data-api-unique-id='finalproductcreateview-rc9c9972730acd34d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
                    </div>
                    <div className="space-y-1" data-api-unique-id='finalproductcreateview-r099b2fdabca67635-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                      <p className="text-sm font-medium text-foreground leading-tight" data-api-unique-id='finalproductcreateview-r021bf87ad0c8546b-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Watchdog Sentinel</p>
                      <p className="text-xs text-muted-foreground" data-api-unique-id='finalproductcreateview-rd4f8dc876466558d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                        Monitoring threshold set at <span className="font-mono bg-secondary px-1 text-[10px] font-bold text-blue-700" data-api-unique-id='finalproductcreateview-reeb3a15c45a6f72a-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>{previewData.threshold.toFixed(3)}</span>.
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Compliance Alert */}
            <Alert className="bg-blue-50/50 border-blue-200 py-3" data-api-unique-id='finalproductcreateview-r58cd5471845774ed-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
              <FileText className="w-4 h-4 text-blue-600" data-api-unique-id='finalproductcreateview-re3833890d4fa63d3-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView' />
              <AlertTitle className="text-xs font-bold text-blue-800 uppercase tracking-wide" data-api-unique-id='finalproductcreateview-r750ebd156a65218d-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>Ledger Impact</AlertTitle>
              <AlertDescription className="text-xs text-blue-700/80 italic mt-0.5 leading-relaxed" data-api-unique-id='finalproductcreateview-ra7e3280f7ce328cd-s1777836864' data-api-unique-page-name='src/backend/components/FinalProductCreateView'>
                Initial valuation will be committed to the General Ledger and affect average cost calculations immediately upon submission.
              </AlertDescription>
            </Alert>
          </aside>

        </div>
      </div>
    </section>;
};
export default FinalProductCreateView;