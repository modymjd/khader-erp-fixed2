'use client';

import React from 'react';
import { ChevronRight, Save, X, Plus, Undo2, Building2, ShieldCheck, AlertCircle, Briefcase } from "lucide-react";
import type { SupplierStatus } from '@/backend/actions/SupplierCreate';
import type { SupplierCreateState, SupplierCreateHandlers } from '@/backend/hooks/useSupplierCreate';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
interface Props {
  state: SupplierCreateState;
  handlers: SupplierCreateHandlers;
}

/**
 * SupplierCreateView
 * Industrial ERP design with high-density layout and strict alignment.
 * Optimized for clean minimalist white and blue style.
 */
export const SupplierCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    formData,
    materialTypes,
    materialInput,
    isSubmitting,
    statusLabels
  } = state;
  const {
    handleFormFieldChange,
    setMaterialInput,
    handleAddMaterial,
    handleMaterialKeyDown,
    handleRemoveMaterial,
    handleCancel,
    handleSave
  } = handlers;
  return <main className="min-h-screen bg-background font-body text-foreground selection:bg-accent selection:text-accent-foreground" data-api-unique-id='suppliercreateview-r728312538400c9bd-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
      {/* 🧭 Sticky Navigation & Global Actions */}
      <section data-controller-name="Page Header Navigation" className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm" data-api-unique-id='suppliercreateview-r43f172de55255139-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
        <div className="container mx-auto px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-api-unique-id='suppliercreateview-r40cc378a72d4b0a0-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
          <div className="space-y-1" data-api-unique-id='suppliercreateview-r12c7607674bfbe88-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
            <Breadcrumb data-api-unique-id='suppliercreateview-r3e03d5ea233d01a2-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              <BreadcrumbList data-api-unique-id='suppliercreateview-rd478d14d8928e1ce-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <BreadcrumbItem data-api-unique-id='suppliercreateview-r31588d0e2d18ebc2-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <BreadcrumbLink className="text-muted-foreground transition-none" data-api-unique-id='suppliercreateview-rcc639e9114d87b59-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>Suppliers</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator data-api-unique-id='suppliercreateview-rde04e78b83ebdb36-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" data-api-unique-id='suppliercreateview-rc21f9f7769ce0f02-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                </BreadcrumbSeparator>
                <BreadcrumbItem data-api-unique-id='suppliercreateview-rb8206f17e648d0cb-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <BreadcrumbPage className="text-foreground font-semibold" data-api-unique-id='suppliercreateview-re3d2ee2f498df558-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>Registration</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-header text-xl font-bold tracking-tight text-foreground flex items-center gap-2" data-api-unique-id='suppliercreateview-r5296b2c5833be275-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              <Building2 className="h-5 w-5 text-primary" data-api-unique-id='suppliercreateview-r8c4e0b0b73371996-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
              Supplier Creation Portal
            </h1>
          </div>

          <div className="flex items-center gap-2.5" data-api-unique-id='suppliercreateview-r458b65a420ae80c6-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
            <Button variant="outline" className="h-9 px-4 border-border hover:bg-muted hover:text-foreground transition-all" disabled={isSubmitting} onClick={handleCancel} data-api-unique-id='suppliercreateview-rf839397b17a68484-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              <Undo2 className="mr-2 h-4 w-4" data-api-unique-id='suppliercreateview-rf22bb1db94f8c816-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
              Discard
            </Button>
            <Button className="h-9 px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all" disabled={isSubmitting} onClick={handleSave} data-api-unique-id='suppliercreateview-rbdd0a6baf4ae3fd6-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              <Save className="mr-2 h-4 w-4" data-api-unique-id='suppliercreateview-rb09e6a8beb967a20-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
              Deploy Record
            </Button>
          </div>
        </div>
      </section>

      {/* 🛠 Main Configuration Form */}
      <section data-controller-name="Supplier Registration Form" className="w-full" data-api-unique-id='suppliercreateview-rce7f02a6d879272f-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='suppliercreateview-r9e8995bd316ad8e3-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
          <form className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" onSubmit={e => e.preventDefault()} data-api-unique-id='suppliercreateview-r8ba53340c48fce74-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
            
            {/* Left Column: Core Identity (8 Cols) */}
            <div className="lg:col-span-8 space-y-8" data-api-unique-id='suppliercreateview-r944dd3adb24c4065-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              
              {/* Profile Module */}
              <Card className="rounded-lg border-border shadow-xs overflow-hidden" data-api-unique-id='suppliercreateview-radd6ac14e5e622ac-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliercreateview-r920e4d60c1846418-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <div className="flex items-center gap-2" data-api-unique-id='suppliercreateview-r739f23eae8de7e37-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <ShieldCheck className="h-4 w-4 text-primary" data-api-unique-id='suppliercreateview-r3a63e54c6d869709-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    <CardTitle className="font-header text-base font-bold line-clamp-1 uppercase tracking-wider text-muted-foreground/80" data-api-unique-id='suppliercreateview-r3b22e790a5a61a8e-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      Corporate Identity
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='suppliercreateview-r3f2063091d110453-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='suppliercreateview-r27e5422181232aa9-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <div className="md:col-span-2 space-y-2.5" data-api-unique-id='suppliercreateview-rbf2e767d80558340-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <Label htmlFor="supplier_name" className="text-xs font-bold uppercase tracking-tight text-muted-foreground flex items-center" data-api-unique-id='suppliercreateview-r2d785ee4fc07ded7-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        Legal Entity Name <span className="text-destructive ml-1" data-api-unique-id='suppliercreateview-r6e9c3efb739b9a54-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>*</span>
                      </Label>
                      <Input id="supplier_name" value={formData.supplier_name} onChange={e => handleFormFieldChange('supplier_name', e.target.value)} placeholder="Enter full legal company name" disabled={isSubmitting} className="h-10 px-4 bg-background focus-visible:ring-1 focus-visible:ring-primary" data-api-unique-id='suppliercreateview-r150d839e3814647e-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    </div>

                    <div className="space-y-2.5" data-api-unique-id='suppliercreateview-ra7a9bd6d8a244693-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <Label htmlFor="supplier_phone" className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='suppliercreateview-ra2bf588de76e3e1b-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        Primary Contact Number
                      </Label>
                      <Input id="supplier_phone" value={formData.supplier_phone || ''} onChange={e => handleFormFieldChange('supplier_phone', e.target.value)} placeholder="+1 (000) 000-0000" disabled={isSubmitting} className="h-10 px-4" data-api-unique-id='suppliercreateview-r0811498bf4d4f8b8-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    </div>

                    <div className="space-y-2.5" data-api-unique-id='suppliercreateview-r3362d7d6f39b0446-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <Label htmlFor="supplier_email" className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='suppliercreateview-r7793307aa4971afa-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        Official Correspondence Email
                      </Label>
                      <Input id="supplier_email" type="email" value={formData.supplier_email || ''} onChange={e => handleFormFieldChange('supplier_email', e.target.value)} placeholder="procurement@entity.com" disabled={isSubmitting} className="h-10 px-4" data-api-unique-id='suppliercreateview-re52d2e0815db35e5-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    </div>

                    <div className="md:col-span-2 space-y-2.5" data-api-unique-id='suppliercreateview-r2fa38a2db8f8e59f-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <Label htmlFor="supplier_address" className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='suppliercreateview-r7ac61f9d029f1d37-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        Operational Headquarters Address
                      </Label>
                      <Textarea id="supplier_address" value={formData.supplier_address || ''} onChange={e => handleFormFieldChange('supplier_address', e.target.value)} placeholder="Provide detailed physical location including postal code" disabled={isSubmitting} className="min-h-[100px] px-4 py-3 bg-background resize-none" data-api-unique-id='suppliercreateview-r403006f686e0bfc1-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Operations Module */}
              <Card className="rounded-lg border-border shadow-xs overflow-hidden" data-api-unique-id='suppliercreateview-r883b38987be5492b-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliercreateview-r1faa0fc800070659-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <div className="flex items-center gap-2" data-api-unique-id='suppliercreateview-r617e76ebfc5b457a-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <Briefcase className="h-4 w-4 text-primary" data-api-unique-id='suppliercreateview-rbe84b6dabeffb5dc-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                    <CardTitle className="font-header text-base font-bold line-clamp-1 uppercase tracking-wider text-muted-foreground/80" data-api-unique-id='suppliercreateview-r4b86f81ec3fba565-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      Material & Financial Logic
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-8" data-api-unique-id='suppliercreateview-re3a29b117534e779-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <div className="space-y-3" data-api-unique-id='suppliercreateview-r14e03026e3bbbe1c-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <Label htmlFor="material_input" className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='suppliercreateview-ra471e99a39fc69f3-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      Supply Chain Categories
                    </Label>
                    <div className="flex gap-2" data-api-unique-id='suppliercreateview-rf7dde2cc4b4aea62-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <Input id="material_input" value={materialInput} onChange={e => setMaterialInput(e.target.value)} onKeyDown={handleMaterialKeyDown} placeholder="Tag material type (e.g. Steel, Logic Boards)" disabled={isSubmitting} className="flex-1 h-10 px-4" data-api-unique-id='suppliercreateview-r7400ec9d6819d58b-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                      <Button type="button" variant="secondary" onClick={() => handleAddMaterial()} disabled={!materialInput.trim() || isSubmitting} className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border" data-api-unique-id='suppliercreateview-rd9c13f4520e0e648-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        <Plus className="h-4 w-4 mr-1" data-api-unique-id='suppliercreateview-r828fe877a6258646-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' /> Commit
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 p-3 border border-dashed border-border rounded-md bg-muted/5 min-h-[50px] items-center" data-api-unique-id='suppliercreateview-rb48a3e491e3f40ed-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      {materialTypes.length === 0 ? <span className="text-xs text-muted-foreground italic px-1" data-api-unique-id='suppliercreateview-r452ae6b84c579909-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>Awaiting material classification...</span> : materialTypes.map((material, index) => <Badge key={material} variant="secondary" className="bg-accent text-accent-foreground border-transparent px-3 py-1 flex items-center gap-1.5 transition-all animate-in fade-in zoom-in duration-200" data-api-unique-id='suppliercreateview-r42e4a94e28edc655-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' data-api-in-loop='1'>
                            <span className="text-[11px] font-bold uppercase" data-api-unique-id='suppliercreateview-r8e8b1f210eed730c-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' data-api-in-loop='1' data-api-bind-info={`materialTypes-${index}-$item`} data-api-map-var-name='material'>{material}</span>
                            <button type="button" onClick={() => !isSubmitting && handleRemoveMaterial(material)} className="ml-1 rounded-full hover:bg-destructive hover:text-destructive-foreground p-0.5 transition-colors" data-api-unique-id='suppliercreateview-r8c727104dab7a8dc-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' data-api-in-loop='1'>
                              <X className="h-3 w-3" data-api-unique-id='suppliercreateview-r1114c261c9f4e3df-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' data-api-in-loop='1' />
                            </button>
                          </Badge>)}
                    </div>
                  </div>

                  <div className="space-y-2.5" data-api-unique-id='suppliercreateview-r35b848d7e0e4de7d-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <Label htmlFor="supplier_paymentTerms" className="text-xs font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='suppliercreateview-rc970d7cde34ce9c3-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      Financial Payment Terms
                    </Label>
                    <Textarea id="supplier_paymentTerms" value={formData.supplier_paymentTerms || ''} onChange={e => handleFormFieldChange('supplier_paymentTerms', e.target.value)} placeholder="Define terms (e.g., Net 30, 2% 10 Net 30)" disabled={isSubmitting} className="min-h-[80px] px-4 py-3 bg-background resize-none" data-api-unique-id='suppliercreateview-r0a8cbddc1769c1f6-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Status & Administration (4 Cols) */}
            <div className="lg:col-span-4 space-y-6" data-api-unique-id='suppliercreateview-r83914258295384a8-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
              
              {/* System Governance Module */}
              <Card className="rounded-lg border-border shadow-xs overflow-hidden" data-api-unique-id='suppliercreateview-re06250013692d588-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliercreateview-rf55352beedb0f601-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <CardTitle className="font-header text-base font-bold line-clamp-1 uppercase tracking-wider text-muted-foreground/80 text-center" data-api-unique-id='suppliercreateview-rfa1b180f176f1a94-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    Governance Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='suppliercreateview-ra3dc84813a4d4027-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <RadioGroup value={formData.supplier_status} onValueChange={val => handleFormFieldChange('supplier_status', val as SupplierStatus)} disabled={isSubmitting} className="grid gap-3" data-api-unique-id='suppliercreateview-r1f6f3d08d9f24679-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    <div className={`group flex items-center justify-between border rounded-lg p-4 transition-all duration-200 cursor-pointer ${formData.supplier_status === 'ACTIVE' ? 'bg-primary/5 border-primary shadow-sm' : 'border-border bg-background hover:bg-muted/30'}`} data-api-unique-id='suppliercreateview-r60160da5dc7f73dd-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <div className="flex items-center space-x-3" data-api-unique-id='suppliercreateview-rb30146baceb8d36c-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        <RadioGroupItem value="ACTIVE" id="status_active" className="text-primary border-primary" data-api-unique-id='suppliercreateview-r6fdab28e0f0453b1-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                        <Label htmlFor="status_active" className="text-sm font-bold cursor-pointer text-foreground" data-api-unique-id='suppliercreateview-r342dce01fdebcc9c-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                          {statusLabels.ACTIVE}
                        </Label>
                      </div>
                      {formData.supplier_status === 'ACTIVE' && <div className="h-2 w-2 rounded-full bg-primary animate-pulse" data-api-unique-id='suppliercreateview-r796bda0cc8bfeaf6-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />}
                    </div>
                    
                    <div className={`group flex items-center justify-between border rounded-lg p-4 transition-all duration-200 cursor-pointer ${formData.supplier_status === 'INACTIVE' ? 'bg-destructive/5 border-destructive shadow-sm' : 'border-border bg-background hover:bg-muted/30'}`} data-api-unique-id='suppliercreateview-rfc78695d982fbfe8-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                      <div className="flex items-center space-x-3" data-api-unique-id='suppliercreateview-r8d87badefad35408-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                        <RadioGroupItem value="INACTIVE" id="status_inactive" className="text-destructive border-destructive" data-api-unique-id='suppliercreateview-r5bc1ce24f4563a1c-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                        <Label htmlFor="status_inactive" className="text-sm font-bold cursor-pointer text-foreground" data-api-unique-id='suppliercreateview-rd017947f968b0277-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                          {statusLabels.INACTIVE}
                        </Label>
                      </div>
                      {formData.supplier_status === 'INACTIVE' && <div className="h-2 w-2 rounded-full bg-destructive" data-api-unique-id='suppliercreateview-rc46452747b249234-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Administrative Notes Module */}
              <Card className="rounded-lg border-border shadow-xs overflow-hidden h-full flex flex-col" data-api-unique-id='suppliercreateview-rb3c9965af5454bcd-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliercreateview-r0e1ac0e565f09d63-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <CardTitle className="font-header text-base font-bold line-clamp-1 uppercase tracking-wider text-muted-foreground/80" data-api-unique-id='suppliercreateview-rd846ea92e083b0d2-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                    Internal Repository Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 flex-grow" data-api-unique-id='suppliercreateview-r2f6926633a3d8143-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  <Textarea id="supplier_notes" value={formData.supplier_notes || ''} onChange={e => handleFormFieldChange('supplier_notes', e.target.value)} placeholder="Capture audit trails, compliance deviations, or procurement observations..." disabled={isSubmitting} className="min-h-[220px] px-4 py-3 bg-background resize-none h-full" data-api-unique-id='suppliercreateview-rcbb8c225dd825247-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                </CardContent>
              </Card>

              {/* Compliance Guidance */}
              <Alert className="bg-accent/30 border-accent text-accent-foreground py-4" data-api-unique-id='suppliercreateview-r4b5eb1305c8750d1-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                <AlertCircle className="h-4 w-4" data-api-unique-id='suppliercreateview-r6d942b1dd77aae24-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView' />
                <AlertTitle className="text-xs font-bold uppercase tracking-wider mb-1" data-api-unique-id='suppliercreateview-refe317b77caeec21-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>Standard Protocol</AlertTitle>
                <AlertDescription className="text-xs leading-relaxed opacity-90" data-api-unique-id='suppliercreateview-r480221897b236ee3-s3825936806' data-api-unique-page-name='src/backend/components/SupplierCreateView'>
                  Deactivating a supplier restricts future procurement cycles while maintaining integrity for historical data audit trails.
                </AlertDescription>
              </Alert>
            </div>
          </form>
        </div>
      </section>
    </main>;
};