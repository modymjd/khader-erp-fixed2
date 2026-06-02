'use client';

import React from 'react';
import { ChevronRight, Save, X, Plus, AlertCircle, Info, TrendingUp, Clock, RotateCcw, Calendar, Building2, Contact, BadgeDollarSign, Hash, Mail, Phone, MapPin, CreditCard, FileText } from "lucide-react";
import type { SupplierStatus } from '@/backend/actions/SupplierEdit';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import type { SupplierEditState, SupplierEditHandlers } from '@/backend/hooks/useSupplierEdit';
interface Props {
  state: SupplierEditState;
  handlers: SupplierEditHandlers;
}
export const SupplierEditView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    isSaving,
    detailData,
    formData,
    materialInput,
    STATUS_LABELS
  } = state;
  const {
    handleFieldChange,
    handleAddMaterial,
    handleMaterialInputKeyDown,
    handleRemoveMaterial,
    handleSave,
    handleCancel,
    setMaterialInput
  } = handlers;

  // ===== Loading State =====
  if (isLoading) {
    return <div className="min-h-screen bg-background flex flex-col" data-api-unique-id='suppliereditview-r50b553468fe99a3c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
        <section className="w-full border-b border-border bg-card" data-controller-name="Header Skeleton" data-api-unique-id='suppliereditview-r8bbcdd31e08d8ff4-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
          <div className="container mx-auto px-8 py-10" data-api-unique-id='suppliereditview-r747297c9982ff7c0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            <Skeleton className="h-4 w-48 mb-6" data-api-unique-id='suppliereditview-ra30e75b8bdf5f9ad-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
            <div className="flex justify-between items-center" data-api-unique-id='suppliereditview-r7bc1e664a9073c26-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <div className="space-y-3" data-api-unique-id='suppliereditview-r300d685847303aee-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <Skeleton className="h-10 w-80" data-api-unique-id='suppliereditview-rffb84ad24063bfbe-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                <Skeleton className="h-4 w-96" data-api-unique-id='suppliereditview-r81f9e8054ad35ff4-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              </div>
              <div className="flex gap-3" data-api-unique-id='suppliereditview-rd623806dd95bbf11-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <Skeleton className="h-11 w-32" data-api-unique-id='suppliereditview-r96521fe0c320c32a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                <Skeleton className="h-11 w-40" data-api-unique-id='suppliereditview-rc496a7411f99baff-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              </div>
            </div>
          </div>
        </section>
        <section className="w-full flex-1" data-controller-name="Content Skeleton" data-api-unique-id='suppliereditview-r5492821382efec46-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
          <div className="container mx-auto px-8 py-8 grid grid-cols-12 gap-8" data-api-unique-id='suppliereditview-rcba3cc22c6335ff9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-8" data-api-unique-id='suppliereditview-r3d70988dd336cd7a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <Skeleton className="h-[280px] w-full rounded-lg" data-api-unique-id='suppliereditview-rfd764ae25418764c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              <Skeleton className="h-[320px] w-full rounded-lg" data-api-unique-id='suppliereditview-r58eef10a4bfe153b-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              <Skeleton className="h-[350px] w-full rounded-lg" data-api-unique-id='suppliereditview-rf48501bade3bcc38-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6" data-api-unique-id='suppliereditview-r0ed8f7c397c3495e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <Skeleton className="h-[140px] w-full rounded-lg" data-api-unique-id='suppliereditview-r14b83263391e20ee-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              <Skeleton className="h-[280px] w-full rounded-lg" data-api-unique-id='suppliereditview-raa48694938b60817-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
              <Skeleton className="h-[240px] w-full rounded-lg" data-api-unique-id='suppliereditview-r88563043d4a486c8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
            </div>
          </div>
        </section>
      </div>;
  }
  if (!formData || !detailData) return null;
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='suppliereditview-rb69517e38d57c3a8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card sticky top-0 z-50 shadow-sm" data-controller-name="Supplier Editor Header" data-api-unique-id='suppliereditview-r87d2441b60c2f5e5-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='suppliereditview-r0b71d19e7367fbd5-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-4 uppercase tracking-wider" data-api-unique-id='suppliereditview-r24272ca493ba970b-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            <span data-api-unique-id='suppliereditview-r41f38d4d7020b081-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Suppliers</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='suppliereditview-rbc27ec7b8e1ddc17-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
            <span data-api-unique-id='suppliereditview-rb43270ee8739cd9d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Master Registry</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='suppliereditview-rb20a397e1429cf8c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
            <span className="text-primary" data-api-unique-id='suppliereditview-rd8c0ddb16145aaff-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Edit Record</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='suppliereditview-r92dec3b886a42979-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            <div className="space-y-1" data-api-unique-id='suppliereditview-r0db92e3dd0364484-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <h1 className="text-3xl font-bold font-header tracking-tight text-foreground flex items-center gap-3" data-api-unique-id='suppliereditview-r5ac372a08a7a1b95-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                {formData.supplier_name}
                <Badge variant="outline" className="font-mono text-[10px] px-2 py-0 h-5 border-primary/20 bg-primary/5 text-primary" data-api-unique-id='suppliereditview-rbc5627a49d2c6162-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  {detailData.supplier_code}
                </Badge>
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl line-clamp-1" data-api-unique-id='suppliereditview-r10cc699261d170ae-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                Administrative console for managing procurement identification, contact protocols, and commercial obligations.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0" data-api-unique-id='suppliereditview-raaa9477f9f17ab60-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <Button variant="outline" onClick={handleCancel} disabled={isSaving} className="h-10 px-6 border-border hover:bg-muted hover:text-muted-foreground transition-all duration-200" data-api-unique-id='suppliereditview-r1ca87e71eef30e47-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <X className="w-4 h-4 mr-2" data-api-unique-id='suppliereditview-r88587dd054884bc6-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving} className="h-10 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200" data-api-unique-id='suppliereditview-rb017e7132a6ed517-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <Save className="w-4 h-4 mr-2" data-api-unique-id='suppliereditview-re9ac9dffa8119a1f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                {isSaving ? "Synchronizing..." : "Commit Changes"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Layout */}
      <main className="w-full" data-controller-name="Supplier Specification Form" data-api-unique-id='suppliereditview-r00c58bc8c59435ee-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
        <div className="container mx-auto px-8 py-8 grid grid-cols-12 gap-8 items-start" data-api-unique-id='suppliereditview-rd36a3584048299d3-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
          
          {/* Left Column: Input Modules */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-8" data-api-unique-id='suppliereditview-r8b907712eb5e9bd2-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            
            {/* Module 1: Identity & Compliance */}
            <Card className="border-border shadow-xs overflow-hidden ring-1 ring-border/50" data-api-unique-id='suppliereditview-rc0bf8b07a6aa5b3b-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliereditview-r15f0fd1b68cfbe67-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="flex items-center gap-3" data-api-unique-id='suppliereditview-r431ccf0ba80f2ba0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='suppliereditview-rc40c87e5be1f92e1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Building2 className="w-4 h-4 text-primary" data-api-unique-id='suppliereditview-r5d7938b526823062-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  </div>
                  <div data-api-unique-id='suppliereditview-re978c1163b6c38b5-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-foreground" data-api-unique-id='suppliereditview-rc62f348a063e0833-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Identity & Compliance</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='suppliereditview-rc2160dfaa926207d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Primary identification and operational status control</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='suppliereditview-r9e95228ae45a39d5-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="space-y-2" data-api-unique-id='suppliereditview-r275ac81a1a16f234-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="flex items-center justify-between" data-api-unique-id='suppliereditview-r017fc2b967e9be63-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r0a53d0e1915c670f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <Hash className="w-3 h-3" data-api-unique-id='suppliereditview-r5312fbaa56c1de47-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> System Code
                    </Label>
                  </div>
                  <Input value={detailData.supplier_code} disabled className="bg-muted/50 font-mono text-xs border-border h-10 px-4 cursor-not-allowed border-dashed" data-api-unique-id='suppliereditview-r90da82afead68acc-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                </div>
                <div className="space-y-2" data-api-unique-id='suppliereditview-r60bc1dc10c575c08-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r2aae6d0cc753bef9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <FileText className="w-3 h-3" data-api-unique-id='suppliereditview-r8057bb2ed04be605-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Legal Entity Name
                  </Label>
                  <Input value={formData.supplier_name} onChange={e => handleFieldChange('supplier_name', e.target.value)} placeholder="Enter official registered name" className="h-10 px-4 border-border focus:ring-2 focus:ring-primary/20 transition-all font-medium" data-api-unique-id='suppliereditview-r2885d291417e5b9f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                </div>
                <div className="col-span-full space-y-4 pt-2" data-api-unique-id='suppliereditview-rcc3eaa262b188183-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='suppliereditview-r6b720eb9f8af0770-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Operational Life-cycle State</Label>
                  <RadioGroup value={formData.supplier_status} onValueChange={(val: SupplierStatus) => handleFieldChange('supplier_status', val)} className="flex flex-wrap items-center gap-6 p-4 rounded-lg border border-border bg-muted/20" data-api-unique-id='suppliereditview-rd1d73a6ed6a2d232-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center space-x-3 group" data-api-unique-id='suppliereditview-r215ef8638b05fa70-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <RadioGroupItem value="ACTIVE" id="status-active" className="text-primary border-primary ring-offset-background" data-api-unique-id='suppliereditview-r7f40cede1a6d3bee-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      <Label htmlFor="status-active" className="cursor-pointer font-semibold text-sm group-hover:text-primary transition-colors" data-api-unique-id='suppliereditview-rcf68d4dbc2648854-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        {STATUS_LABELS.ACTIVE}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 group" data-api-unique-id='suppliereditview-rc8a68bd6abef6677-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <RadioGroupItem value="INACTIVE" id="status-inactive" className="text-destructive border-destructive" data-api-unique-id='suppliereditview-rad0c995ad0f51722-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      <Label htmlFor="status-inactive" className="cursor-pointer font-semibold text-sm group-hover:text-destructive transition-colors" data-api-unique-id='suppliereditview-r5eea2e10a553503c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        {STATUS_LABELS.INACTIVE}
                      </Label>
                    </div>
                  </RadioGroup>
                  
                  {formData.supplier_status === 'INACTIVE' && <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 rounded-lg animate-in fade-in slide-in-from-top-1" data-api-unique-id='suppliereditview-r7410a8065b37e9c1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <AlertCircle className="h-4 w-4 text-destructive" data-api-unique-id='suppliereditview-rb7cfbc97764f80ee-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      <AlertTitle className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='suppliereditview-r9235f0f7bb2f8987-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Access Suspension Notice</AlertTitle>
                      <AlertDescription className="text-xs leading-relaxed opacity-90" data-api-unique-id='suppliereditview-r85843b450686f8e1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        Immediate blockade active. No new purchase requisitions or logistical documents can be generated. Active lifecycle phase is effectively terminated.
                      </AlertDescription>
                    </Alert>}
                </div>
              </CardContent>
            </Card>

            {/* Module 2: Communication Infrastructure */}
            <Card className="border-border shadow-xs overflow-hidden ring-1 ring-border/50" data-api-unique-id='suppliereditview-r5ec2b22df7ae89f9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliereditview-rd34636da44c49c6f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="flex items-center gap-3" data-api-unique-id='suppliereditview-r1dfc023f859bb489-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='suppliereditview-rc5edabeaff9f0b85-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Contact className="w-4 h-4 text-primary" data-api-unique-id='suppliereditview-r481dd1435e832458-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  </div>
                  <div data-api-unique-id='suppliereditview-r737734f8854bad5c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-foreground" data-api-unique-id='suppliereditview-r8f6f0cd098aaa631-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Communication Points</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='suppliereditview-ree22ea350ac2e744-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Direct contact channels and physical logistics base</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='suppliereditview-ra0aafc08999c3e9c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="space-y-2" data-api-unique-id='suppliereditview-r1e59a27dfa6448d7-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r016913462484ecc2-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Phone className="w-3 h-3" data-api-unique-id='suppliereditview-r582848eb92b4064d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Primary Telephone
                  </Label>
                  <Input type="tel" value={formData.supplier_phone} onChange={e => handleFieldChange('supplier_phone', e.target.value)} placeholder="+X XXX-XXX-XXXX" className="h-10 px-4 border-border focus:ring-2 focus:ring-primary/20 transition-all" data-api-unique-id='suppliereditview-r22e17e31e909975b-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                </div>
                <div className="space-y-2" data-api-unique-id='suppliereditview-r53d6e432fd6e1d58-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-rbed2c60b4b3abc98-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Mail className="w-3 h-3" data-api-unique-id='suppliereditview-rf83bc316f359e566-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Electronic Correspondence
                  </Label>
                  <Input type="email" value={formData.supplier_email} onChange={e => handleFieldChange('supplier_email', e.target.value)} placeholder="official@domain.com" className="h-10 px-4 border-border focus:ring-2 focus:ring-primary/20 transition-all font-mono text-xs" data-api-unique-id='suppliereditview-rcce888ba32506859-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                </div>
                <div className="col-span-full space-y-2" data-api-unique-id='suppliereditview-rbe079d6041ff26c8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r06ab390cc9f12063-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <MapPin className="w-3 h-3" data-api-unique-id='suppliereditview-raf0c6882ba52290a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Physical Operations Address
                  </Label>
                  <Textarea value={formData.supplier_address} onChange={e => handleFieldChange('supplier_address', e.target.value)} placeholder="Full facility location, building number, street, and postal code..." className="min-h-[100px] border-border resize-none p-4 text-sm leading-relaxed focus:ring-2 focus:ring-primary/20 transition-all" data-api-unique-id='suppliereditview-rdf4730964b2351dc-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                </div>
              </CardContent>
            </Card>

            {/* Module 3: Commercial & Material Scope */}
            <Card className="border-border shadow-xs overflow-hidden ring-1 ring-border/50" data-api-unique-id='suppliereditview-r99d2f23ae52fc155-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='suppliereditview-rd7453fbd309266aa-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="flex items-center gap-3" data-api-unique-id='suppliereditview-r834f0827a2bbd4e4-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='suppliereditview-r0d8aa8b0cf10c966-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <BadgeDollarSign className="w-4 h-4 text-primary" data-api-unique-id='suppliereditview-r608ea39245573964-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  </div>
                  <div data-api-unique-id='suppliereditview-r8ffb1ea4543463ad-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-foreground" data-api-unique-id='suppliereditview-r0429a06cc901e675-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Commercial Parameters</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='suppliereditview-r52ad161db941c0f1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Material classification and financial settlement protocols</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-8" data-api-unique-id='suppliereditview-rc00013f4ead0d0d8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="space-y-4" data-api-unique-id='suppliereditview-rc32cab14f1ba89be-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='suppliereditview-r1091a5a8b2727ee8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Material Category Matrix</Label>
                  <div className="flex gap-2" data-api-unique-id='suppliereditview-r8d5c25f77665147c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Input value={materialInput} onChange={e => setMaterialInput(e.target.value)} onKeyDown={handleMaterialInputKeyDown} placeholder="e.g. Raw Polymers, Industrial Gas" className="h-10 px-4 border-border flex-1 text-sm" data-api-unique-id='suppliereditview-r1326358ee2a6ff6d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                    <Button variant="secondary" onClick={handleAddMaterial} type="button" className="h-10 px-5 bg-accent text-accent-foreground hover:bg-accent/80 font-bold border border-primary/10" data-api-unique-id='suppliereditview-r0be8e0811e1036e6-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <Plus className="w-4 h-4 mr-1.5" data-api-unique-id='suppliereditview-r635aa3df9ae6fd22-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      Add Tag
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2.5 min-h-[40px] p-3 rounded-lg border border-dashed border-border bg-muted/10" data-api-unique-id='suppliereditview-r512cf23d8420cd4a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    {formData.supplier_materialTypes.length > 0 ? formData.supplier_materialTypes.map((mat, index) => <Badge key={mat} className="bg-primary/10 text-primary border-primary/20 py-1.5 px-3 flex items-center gap-2 hover:bg-primary/20 transition-colors rounded-md shadow-sm" data-api-unique-id='suppliereditview-r9199378306b3b072-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' data-api-in-loop='1'>
                          <span className="text-[11px] font-bold tracking-tight uppercase" data-api-unique-id='suppliereditview-r22dc0719ef093908-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' data-api-in-loop='1' data-api-bind-info={`formData.supplier_materialTypes-${index}-$item`} data-api-map-var-name='mat'>{mat}</span>
                          <button type="button" onClick={() => handleRemoveMaterial(mat)} className="text-primary/60 hover:text-destructive transition-colors focus:outline-none" data-api-unique-id='suppliereditview-r492db1d8088ee43f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' data-api-in-loop='1'>
                            <X className="w-3 h-3" data-api-unique-id='suppliereditview-r4201e8197d8efdd1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' data-api-in-loop='1' />
                          </button>
                        </Badge>) : <p className="text-[11px] text-muted-foreground italic flex items-center gap-2" data-api-unique-id='suppliereditview-rb6fefb0381359c62-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <Info className="w-3 h-3" data-api-unique-id='suppliereditview-re63364cd381be50f-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> No material classifications assigned to this entity.
                      </p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='suppliereditview-r2452667fadbd6dc0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="space-y-2" data-api-unique-id='suppliereditview-r2285683ea610dfa0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r5b09e78779117cf7-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <CreditCard className="w-3 h-3" data-api-unique-id='suppliereditview-rbf71124ae503e8a1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Settlement Terms
                    </Label>
                    <Textarea value={formData.supplier_paymentTerms} onChange={e => handleFieldChange('supplier_paymentTerms', e.target.value)} placeholder="Net 30, COD, Bank Guarantee requirements..." className="min-h-[120px] border-border resize-none text-sm p-4 bg-card" data-api-unique-id='suppliereditview-re42a6305d5dfa8d0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='suppliereditview-r1672b9936f376944-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Label className="text-[11px] font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='suppliereditview-r13dc834e06c1763d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <Info className="w-3 h-3" data-api-unique-id='suppliereditview-r8b48faa81f62f30d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Strategic Notes
                    </Label>
                    <Textarea value={formData.supplier_notes} onChange={e => handleFieldChange('supplier_notes', e.target.value)} placeholder="Internal risk assessments or procurement strategy notes..." className="min-h-[120px] border-border resize-none text-sm p-4 bg-card" data-api-unique-id='suppliereditview-r4138030389e31479-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Analytical Insight & System Meta */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6 sticky top-[108px]" data-api-unique-id='suppliereditview-rffdb4fa14030d9eb-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
            
            {/* Financial Status */}
            <Card className="border-border shadow-md ring-1 ring-primary/5 bg-gradient-to-br from-card to-primary/[0.02]" data-api-unique-id='suppliereditview-r4096e59f8a54f823-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="py-4 px-6 border-b border-border/50" data-api-unique-id='suppliereditview-r23bbc113a94a05b1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='suppliereditview-r59014621840bae03-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Financial Liability</CardTitle>
              </CardHeader>
              <CardContent className="p-6" data-api-unique-id='suppliereditview-rbee4d6df259df97a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="flex flex-col gap-1" data-api-unique-id='suppliereditview-r504e92ad52cbbb9e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <Label className="text-[10px] font-bold text-primary uppercase tracking-tight" data-api-unique-id='suppliereditview-r58f93a1c4bae8c8e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Accounts Payable</Label>
                  <p className="text-4xl font-bold font-header tracking-tighter text-foreground" data-api-unique-id='suppliereditview-r89aa375469ecf712-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <span className="text-xl mr-1 opacity-40" data-api-unique-id='suppliereditview-rff4a9aca0cd38dea-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>$</span>
                    {detailData.supplier_outstandingBalance.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground bg-muted/40 p-2 rounded border border-border/30" data-api-unique-id='suppliereditview-r1f1346db87b45c7e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <Info className="w-3 h-3 shrink-0" data-api-unique-id='suppliereditview-r61a05cce02a7be1c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                    <span data-api-unique-id='suppliereditview-rf38e960b323d831e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Calculated across all pending invoices and credit memos.</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Matrix */}
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='suppliereditview-r3cd0774adda75986-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="py-4 px-6 border-b border-border bg-muted/20" data-api-unique-id='suppliereditview-r7b29395fc488ac16-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='suppliereditview-r88a44bd9b9682a62-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Performance Index</CardTitle>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='suppliereditview-rd1b3305af280a06d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="divide-y divide-border/60" data-api-unique-id='suppliereditview-r6a73346176b8152c-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="p-5 flex items-center justify-between hover:bg-muted/30 transition-colors" data-api-unique-id='suppliereditview-r9fe3d43ec39364b0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center gap-4" data-api-unique-id='suppliereditview-r5846cbc12297d76a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <div className="p-2.5 bg-green-500/10 rounded-lg" data-api-unique-id='suppliereditview-rc40f81392aba663e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <TrendingUp className="w-4 h-4 text-green-600" data-api-unique-id='suppliereditview-rea7cfd10ab80d3e9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      </div>
                      <div className="space-y-0.5" data-api-unique-id='suppliereditview-r0645845c945f0def-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <span className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='suppliereditview-r6805c7081b4fb9b6-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Fulfillment Rate</span>
                        <p className="text-[10px] text-muted-foreground" data-api-unique-id='suppliereditview-r9b7e9298e89c8899-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Order accuracy & timeliness</p>
                      </div>
                    </div>
                    <span className="text-xl font-bold font-header text-green-600" data-api-unique-id='suppliereditview-r9eedac9f520c8fb2-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      {detailData.supplier_performanceMetrics?.deliveryReliability ?? 0}%
                    </span>
                  </div>
                  
                  <div className="p-5 flex items-center justify-between hover:bg-muted/30 transition-colors" data-api-unique-id='suppliereditview-r92a89d41ccc823d9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center gap-4" data-api-unique-id='suppliereditview-rb989459490d81bd9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <div className="p-2.5 bg-blue-500/10 rounded-lg" data-api-unique-id='suppliereditview-r68e7993eab2505f8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <Clock className="w-4 h-4 text-blue-600" data-api-unique-id='suppliereditview-r8b195288e6c165b0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      </div>
                      <div className="space-y-0.5" data-api-unique-id='suppliereditview-r6ca907b9071f115a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <span className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='suppliereditview-r23b394fc66338e9a-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Lead Latency</span>
                        <p className="text-[10px] text-muted-foreground" data-api-unique-id='suppliereditview-rc34aefa6a0d7c001-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Mean duration in days</p>
                      </div>
                    </div>
                    <div className="text-right" data-api-unique-id='suppliereditview-r89bdc48fff1c5c03-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <span className="text-xl font-bold font-header" data-api-unique-id='suppliereditview-rbca623579f58c3aa-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        {detailData.supplier_performanceMetrics?.averageLeadTimeDays ?? 0}
                      </span>
                      <span className="ml-1.5 text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='suppliereditview-r9c770090ac67b043-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Days</span>
                    </div>
                  </div>

                  <div className="p-5 flex items-center justify-between hover:bg-muted/30 transition-colors" data-api-unique-id='suppliereditview-rd951b32803e6539e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center gap-4" data-api-unique-id='suppliereditview-r14d749b8c732378e-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <div className="p-2.5 bg-destructive/10 rounded-lg" data-api-unique-id='suppliereditview-rf17ff98210779208-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <RotateCcw className="w-4 h-4 text-destructive" data-api-unique-id='suppliereditview-r8b2a595fdca57425-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                      </div>
                      <div className="space-y-0.5" data-api-unique-id='suppliereditview-r388c3d89ed1b9be9-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                        <span className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='suppliereditview-r6102951d8acc6557-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Rejection Ratio</span>
                        <p className="text-[10px] text-muted-foreground" data-api-unique-id='suppliereditview-r25a7e0d1d1479445-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>Quality control failures</p>
                      </div>
                    </div>
                    <span className="text-xl font-bold font-header text-destructive" data-api-unique-id='suppliereditview-r543bd54622107512-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      {detailData.supplier_performanceMetrics?.returnRate ?? 0}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Audit Trail & Meta */}
            <Card className="border-border bg-muted/40 shadow-none border-dashed" data-api-unique-id='suppliereditview-re30b0ee7d9dd61a3-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
              <CardHeader className="py-4 px-6 border-b border-border/50" data-api-unique-id='suppliereditview-r10b8ddf620ee6e12-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='suppliereditview-re25f0b5d561e6fb1-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>System Governance</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4" data-api-unique-id='suppliereditview-r13317d9891e4093d-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                <div className="space-y-3" data-api-unique-id='suppliereditview-rb66965981424e3c4-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <div className="flex items-center justify-between" data-api-unique-id='suppliereditview-rce5bdbd77a5d4eb8-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tight" data-api-unique-id='suppliereditview-r271e76079f978b12-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <Calendar className="w-3 h-3" data-api-unique-id='suppliereditview-rd512726b355df930-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Registered
                    </div>
                    <span className="text-[10px] font-mono font-medium text-foreground bg-card px-2 py-0.5 rounded border border-border" data-api-unique-id='suppliereditview-rc0adda4966627ce0-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      {new Date(detailData.supplier_createdAt).toLocaleDateString()} {new Date(detailData.supplier_createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between" data-api-unique-id='suppliereditview-r41fdd8b5e1d5d118-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tight" data-api-unique-id='suppliereditview-r2f3a16d162d1a258-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      <Clock className="w-3 h-3" data-api-unique-id='suppliereditview-r387207d11ff27a5b-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' /> Last Revision
                    </div>
                    <span className="text-[10px] font-mono font-medium text-foreground bg-card px-2 py-0.5 rounded border border-border" data-api-unique-id='suppliereditview-rab7304068f051749-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                      {new Date(detailData.supplier_updatedAt).toLocaleDateString()} {new Date(detailData.supplier_updatedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                    </span>
                  </div>
                </div>
                
                <Separator className="bg-border/50" data-api-unique-id='suppliereditview-rc1478d85839b6556-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                
                <div className="flex items-start gap-3 opacity-70" data-api-unique-id='suppliereditview-r92494d5fc9928245-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                  <AlertCircle className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" data-api-unique-id='suppliereditview-rdf3badc604efd959-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView' />
                  <p className="text-[9px] leading-normal font-medium text-muted-foreground uppercase tracking-wider" data-api-unique-id='suppliereditview-r5654464eae81d093-s1166970717' data-api-unique-page-name='src/backend/components/SupplierEditView'>
                    Commitment of this data triggers immediate downstream updates across procurement, inventory, and finance modules. Modifications are logged for audit compliance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>;
};