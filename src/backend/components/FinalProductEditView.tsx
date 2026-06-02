'use client';

import React from 'react';
import { ChevronRight, Save, X, History, Package, AlertCircle, DollarSign, BarChart3, ShieldCheck, Loader2, Info } from 'lucide-react';
import type { FinalProductStatus } from '@/backend/actions/FinalProductEdit';
import type { FinalProductEditState, FinalProductEditHandlers } from '@/backend/hooks/useFinalProductEdit';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
interface Props {
  state: FinalProductEditState;
  handlers: FinalProductEditHandlers;
}
export const FinalProductEditView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    isSaving,
    formData,
    readOnlyData,
    formattedUpdatedAt,
    statusLabels
  } = state;
  const {
    handleFieldChange,
    handleSave,
    handleCancel,
    handleViewHistory
  } = handlers;
  if (isLoading) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background" data-api-unique-id='finalproducteditview-rea57d2cc9bec379c-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
        <Loader2 className="h-10 w-10 animate-spin text-primary" data-api-unique-id='finalproducteditview-r05db67b5f81247be-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
        <p className="mt-4 font-header text-sm font-bold tracking-widest text-muted-foreground uppercase" data-api-unique-id='finalproducteditview-r617dafae44bb36f7-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
          Initializing System Data...
        </p>
      </div>;
  }
  if (!formData || !readOnlyData) {
    return <div className="flex h-screen w-full items-center justify-center bg-background" data-api-unique-id='finalproducteditview-r82ab60c0f38c51d5-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
        <div className="flex flex-col items-center text-center" data-api-unique-id='finalproducteditview-ra4d4cb949ba6a5da-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
          <Package className="mb-6 h-16 w-16 text-muted/40" data-api-unique-id='finalproducteditview-r1f55d7b721ae29e0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
          <h2 className="font-header text-xl font-bold text-foreground" data-api-unique-id='finalproducteditview-rdc8a1df0318948c4-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Resource Not Found</h2>
          <p className="mt-2 text-muted-foreground" data-api-unique-id='finalproducteditview-r0542c4b1aa5533ea-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>The requested final product record is unavailable or has been removed.</p>
          <Button variant="outline" className="mt-6" onClick={handleCancel} data-api-unique-id='finalproducteditview-rb7dfde8b3e392259-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Return to List</Button>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='finalproducteditview-ra0be728ffb5fb8fe-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
      {/* SECTION: Page Control Header */}
      <section className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md" data-controller-name="Page Navigation and Controls" data-api-unique-id='finalproducteditview-r50799718704ae9a9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='finalproducteditview-r294d232e07838548-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between" data-api-unique-id='finalproducteditview-r1b02dbf0ee1cb7d1-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
            <div className="space-y-1.5" data-api-unique-id='finalproducteditview-re5989f1988132eb5-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
              <nav className="flex items-center gap-1.5 text-[10px] font-bold tracking-tight text-muted-foreground uppercase" data-api-unique-id='finalproducteditview-r5c6c8d13ad7a90d9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <span data-api-unique-id='finalproducteditview-rd053572c3860de5b-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Inventory</span>
                <ChevronRight className="h-3 w-3" data-api-unique-id='finalproducteditview-rccd4bc11c7b72aee-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                <span data-api-unique-id='finalproducteditview-ra965237fa284cb69-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Final Products</span>
                <ChevronRight className="h-3 w-3" data-api-unique-id='finalproducteditview-r7a8584a557a7d93d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                <span className="text-primary" data-api-unique-id='finalproducteditview-r23797265672332a0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Edit Record</span>
              </nav>
              
              <div className="flex items-center gap-3" data-api-unique-id='finalproducteditview-rdd388c9df1f77105-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <h1 className="font-header text-2xl font-bold tracking-tight text-foreground" data-api-unique-id='finalproducteditview-r319ce1b085e6a7c8-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  {formData.finalproduct_name}
                </h1>
                <Badge variant="secondary" className="rounded-sm font-mono text-[10px] tracking-wider bg-muted text-muted-foreground border-border" data-api-unique-id='finalproducteditview-r4b1006e95616323d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  UID: {formData.finalproduct_productCode}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-3" data-api-unique-id='finalproducteditview-r305ead9bba54bcf9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
              <Button variant="secondary" onClick={handleCancel} disabled={isSaving} className="h-10 px-5 font-bold uppercase tracking-wider text-xs bg-secondary text-secondary-foreground hover:bg-muted" data-api-unique-id='finalproducteditview-rdeb845a817c33ea3-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <X className="mr-2 h-4 w-4" data-api-unique-id='finalproducteditview-r8eca62486f89c1be-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                Discard
              </Button>
              <Button type="submit" form="product-edit-form" disabled={isSaving} className="h-10 px-6 font-bold uppercase tracking-wider text-xs bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" data-api-unique-id='finalproducteditview-red0c187c2677c2de-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                {isSaving ? <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" data-api-unique-id='finalproducteditview-r14bf87b126cc2100-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    Processing
                  </> : <>
                    <Save className="mr-2 h-4 w-4" data-api-unique-id='finalproducteditview-r882652730bd54386-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    Commit Changes
                  </>}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Content Editor */}
      <section className="w-full bg-background" data-controller-name="Product Specification Editor" data-api-unique-id='finalproducteditview-r796cfeacf0e2aa9d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='finalproducteditview-r0e6d55296b93796c-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
          <form id="product-edit-form" onSubmit={handleSave} className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-api-unique-id='finalproducteditview-r487c927ad9fa0dae-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
            
            {/* Primary Configuration (8 Columns) */}
            <div className="space-y-8 lg:col-span-8" data-api-unique-id='finalproducteditview-rec8aed4cd6b617cb-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
              
              {/* Product Identity */}
              <Card className="rounded-lg border-border shadow-xs" data-api-unique-id='finalproducteditview-rc9ce5b63fc88fcd8-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <CardHeader className="space-y-1 border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='finalproducteditview-rbe2677fa7bdda7fa-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="flex items-center gap-2" data-api-unique-id='finalproducteditview-r4a0f2d47551a8b58-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Package className="h-4 w-4 text-primary" data-api-unique-id='finalproducteditview-re4df5c060b9a6465-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproducteditview-r48cea4fceacdf1fe-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Core Identity</CardTitle>
                  </div>
                  <CardDescription className="text-xs" data-api-unique-id='finalproducteditview-rbeef07a4e8402ad9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Physical identification and classification parameters.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 p-6 sm:grid-cols-2" data-api-unique-id='finalproducteditview-r8a172da69d3b0b14-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="space-y-2.5" data-api-unique-id='finalproducteditview-r487cfd1663875054-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Label htmlFor="productCode" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r49b2d308d6ee9dd6-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Product Serial Code</Label>
                    <Input id="productCode" value={formData.finalproduct_productCode} onChange={e => handleFieldChange('finalproduct_productCode', e.target.value)} className="h-10 rounded-md border-border bg-background px-4 font-mono text-sm focus:ring-1 focus:ring-primary" required data-api-unique-id='finalproducteditview-r12802889fd10a951-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='finalproducteditview-r7dfab96e35e3e0ef-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Label htmlFor="category" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r2f3519225a085763-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Functional Category</Label>
                    <Input id="category" value={formData.finalproduct_category} onChange={e => handleFieldChange('finalproduct_category', e.target.value)} className="h-10 rounded-md border-border bg-background px-4 text-sm focus:ring-1 focus:ring-primary" placeholder="e.g., Electronics, Finished Goods" data-api-unique-id='finalproducteditview-r1c77003ab5f6abbe-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                  </div>
                  <div className="space-y-2.5 sm:col-span-2" data-api-unique-id='finalproducteditview-r99f813151320fbd3-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Label htmlFor="productName" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-rd263356d5524ad2c-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Display Name</Label>
                    <Input id="productName" value={formData.finalproduct_name} onChange={e => handleFieldChange('finalproduct_name', e.target.value)} className="h-11 rounded-md border-border bg-background px-4 text-base font-medium focus:ring-1 focus:ring-primary" required data-api-unique-id='finalproducteditview-r85d36d7a423f17f9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                  </div>
                </CardContent>
              </Card>

              {/* Economic Parameters */}
              <Card className="rounded-lg border-border shadow-xs" data-api-unique-id='finalproducteditview-r60817ecccbfaff66-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <CardHeader className="space-y-1 border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='finalproducteditview-r6d9334c45479da37-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="flex items-center gap-2" data-api-unique-id='finalproducteditview-r1bc2f3d205fa843c-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <DollarSign className="h-4 w-4 text-primary" data-api-unique-id='finalproducteditview-r91bc609d0e3613b0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproducteditview-ree449d7db6ff292e-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Financial Framework</CardTitle>
                  </div>
                  <CardDescription className="text-xs" data-api-unique-id='finalproducteditview-r0a05cff3ced7a43a-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Valuation metrics and pricing strategies.</CardDescription>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='finalproducteditview-rc6a82a3a3207d0a8-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2" data-api-unique-id='finalproducteditview-reee1fdad7e0fae77-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <div className="space-y-2.5" data-api-unique-id='finalproducteditview-r35f10b5feac17ae6-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <Label htmlFor="unitPrice" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-ra0d40c9ca1c1030a-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Market Unit Price (USD)</Label>
                      <Input id="unitPrice" type="number" step="0.01" min="0" value={formData.finalproduct_unitPrice} onChange={e => handleFieldChange('finalproduct_unitPrice', Number(e.target.value))} className="h-10 rounded-md border-border bg-background px-4 font-mono text-sm focus:ring-1 focus:ring-primary" required data-api-unique-id='finalproducteditview-r5c5b2ffc4c4b86e0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Operations Control */}
              <Card className="rounded-lg border-border shadow-xs" data-api-unique-id='finalproducteditview-rffafed6f6283a438-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <CardHeader className="space-y-1 border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='finalproducteditview-r9048cfce66f98f5e-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="flex items-center gap-2" data-api-unique-id='finalproducteditview-re54763367ca846c5-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <BarChart3 className="h-4 w-4 text-primary" data-api-unique-id='finalproducteditview-rfda8ccfe80e88371-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproducteditview-rac4f8d5c2bac14b3-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Stock Integrity</CardTitle>
                  </div>
                  <CardDescription className="text-xs" data-api-unique-id='finalproducteditview-rada11069ab7af8e0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Threshold settings for automated replenishment cycles.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-6" data-api-unique-id='finalproducteditview-r6943a40b195f7c1f-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <Alert className="border-accent bg-accent/20 py-3" data-api-unique-id='finalproducteditview-rd86eb8b0a0c001c0-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Info className="h-4 w-4 text-accent-foreground" data-api-unique-id='finalproducteditview-r68f0697fc980f8c8-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    <AlertTitle className="text-xs font-bold text-accent-foreground uppercase tracking-wider" data-api-unique-id='finalproducteditview-r2a8bf6e12fe9b92b-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Trigger Logic Active</AlertTitle>
                    <AlertDescription className="text-[11px] leading-relaxed text-accent-foreground/80" data-api-unique-id='finalproducteditview-r185b38efb1286019-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      Modifying the low stock threshold will force the system to re-calculate safety buffers across all regional distribution centers for this SKU.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2" data-api-unique-id='finalproducteditview-r17577de7f3ff0dd4-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <div className="space-y-2.5" data-api-unique-id='finalproducteditview-re52ad6d4c3da7b84-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <Label htmlFor="lowStockThreshold" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-rfcc5f640197d4c61-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Reorder Threshold (Units)</Label>
                      <Input id="lowStockThreshold" type="number" step="0.001" min="0" value={formData.finalproduct_lowStockThreshold} onChange={e => handleFieldChange('finalproduct_lowStockThreshold', Number(e.target.value))} className="h-10 rounded-md border-border bg-background px-4 font-mono text-sm focus:ring-1 focus:ring-primary" required data-api-unique-id='finalproducteditview-ra2b2953eb2216f6f-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Analytics (4 Columns) */}
            <div className="space-y-8 lg:col-span-4" data-api-unique-id='finalproducteditview-r3b9f6d830b08ec57-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
              
              {/* Commercial Lifecycle */}
              <Card className="rounded-lg border-border shadow-xs" data-api-unique-id='finalproducteditview-r2a694b51feecef31-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <CardHeader className="px-6 py-5" data-api-unique-id='finalproducteditview-ree15d2bd36c305a6-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="flex items-center gap-2" data-api-unique-id='finalproducteditview-r1c80b1e674d710de-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <ShieldCheck className="h-4 w-4 text-primary" data-api-unique-id='finalproducteditview-r679ed3adaf6116e1-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproducteditview-ra3abc1abd1aa8e43-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Lifecycle Status</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6" data-api-unique-id='finalproducteditview-rbe24fdda90a2a2fc-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="space-y-2" data-api-unique-id='finalproducteditview-r4b2c050b24e0f960-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r3c480b8a01efbe17-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Governance State</Label>
                    <Select value={formData.finalproduct_status} onValueChange={val => handleFieldChange('finalproduct_status', val as FinalProductStatus)} data-api-unique-id='finalproducteditview-r17be726da9a54f33-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <SelectTrigger className="h-10 rounded-md border-border bg-background px-4 font-semibold focus:ring-1 focus:ring-primary" data-api-unique-id='finalproducteditview-rd2692ed15293f3f6-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                        <SelectValue placeholder="Status Selection" data-api-unique-id='finalproducteditview-r5d90bb94356a5043-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border" data-api-unique-id='finalproducteditview-rcea1d2695accb4f9-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                        <SelectItem value="ACTIVE" className="text-sm focus:bg-accent focus:text-accent-foreground" data-api-unique-id='finalproducteditview-rf92ae74139ba14d3-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>{statusLabels.ACTIVE}</SelectItem>
                        <SelectItem value="INACTIVE" className="text-sm focus:bg-accent focus:text-accent-foreground" data-api-unique-id='finalproducteditview-r4a0a8173f379b361-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>{statusLabels.INACTIVE}</SelectItem>
                        <SelectItem value="DISCONTINUED" className="text-sm focus:bg-accent focus:text-accent-foreground" data-api-unique-id='finalproducteditview-rb5a47e1b274b807d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>{statusLabels.DISCONTINUED}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="rounded-md border border-border bg-muted/20 p-3" data-api-unique-id='finalproducteditview-r3d9c2218a0fce643-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <p className="text-[11px] leading-relaxed text-muted-foreground" data-api-unique-id='finalproducteditview-r3173c7ec3e057e87-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      * Status changes may impact active supply chain pipelines and customer-facing catalogs.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Data Snapshot */}
              <Card className="overflow-hidden rounded-lg border-border shadow-xs" data-api-unique-id='finalproducteditview-r4a24a4f092001649-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                <CardHeader className="bg-muted/30 px-6 py-5" data-api-unique-id='finalproducteditview-rdfdc472a438e92fb-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproducteditview-r3a44c001c72dd3b2-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Inventory Snapshot</CardTitle>
                  <CardDescription className="text-[10px] uppercase font-medium text-muted-foreground" data-api-unique-id='finalproducteditview-ra1d70da36a55a34d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Immutable Ledger Values</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-6" data-api-unique-id='finalproducteditview-r6e16174da909b8eb-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                  <div className="space-y-5" data-api-unique-id='finalproducteditview-r45bae768234399ee-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <div className="flex items-center justify-between" data-api-unique-id='finalproducteditview-rf07a4ce62fcd7f8f-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r92d7fac1acd30dfd-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Stock Volume</span>
                      <span className="font-header text-xl font-bold text-foreground" data-api-unique-id='finalproducteditview-r14c2faf8b9a91750-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                        {readOnlyData.finalproduct_quantity.toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between" data-api-unique-id='finalproducteditview-r3f3f5fe043447114-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r62f690edabfd56fd-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Total Assets</span>
                      <span className="font-mono text-lg font-bold text-primary" data-api-unique-id='finalproducteditview-rd4cc3076608693ad-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                        ${readOnlyData.finalproduct_totalValue.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                      </span>
                    </div>

                    <Separator className="bg-border" data-api-unique-id='finalproducteditview-r65ad0636e351850f-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />

                    <div className="flex items-center justify-between" data-api-unique-id='finalproducteditview-rb3d9d4e755d6c00d-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='finalproducteditview-r397e272a99d19ab6-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>Last Audit Sync</span>
                      <span className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground" data-api-unique-id='finalproducteditview-r04936ce616946236-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                        {formattedUpdatedAt}
                      </span>
                    </div>
                  </div>

                  <Button type="button" variant="outline" onClick={handleViewHistory} className="w-full h-10 border-border text-[10px] font-bold uppercase tracking-widest hover:bg-secondary hover:text-secondary-foreground transition-colors" data-api-unique-id='finalproducteditview-r6baa08768dc5dcf4-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView'>
                    <History className="mr-2 h-3.5 w-3.5" data-api-unique-id='finalproducteditview-r5f3908509d679506-s2814874344' data-api-unique-page-name='src/backend/components/FinalProductEditView' />
                    Audit Log
                  </Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>
    </div>;
};