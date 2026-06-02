'use client'

import React from 'react';
import { 
  ChevronRight, 
  Save, 
  X, 
  Plus, 
  AlertCircle, 
  Info, 
  TrendingUp, 
  Clock, 
  RotateCcw, 
  Calendar,
  Building2,
  Contact,
  BadgeDollarSign
} from "lucide-react";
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

export const SupplierEditView = ({ state, handlers }: Props) => {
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
    setMaterialInput,
  } = handlers;

  // ===== Loading State =====
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col gap-6">
        <section className="w-full border-b border-border bg-card/50" data-controller-name="Header Skeleton">
          <div className="container mx-auto px-8 py-6">
            <Skeleton className="h-4 w-48 mb-4" />
            <div className="flex justify-between items-center">
              <Skeleton className="h-10 w-64" />
              <div className="flex gap-3">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-32" />
              </div>
            </div>
          </div>
        </section>
        <section className="w-full" data-controller-name="Content Skeleton">
          <div className="container mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-8 flex flex-col gap-6">
              <Skeleton className="h-[200px] w-full" />
              <Skeleton className="h-[300px] w-full" />
            </div>
            <div className="col-span-4 flex flex-col gap-6">
              <Skeleton className="h-[400px] w-full" />
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!formData || !detailData) return null;

  return (
    <div className="min-h-screen bg-background font-body">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Supplier Editor Header">
        <div className="container mx-auto px-8 py-6">
          {/* Breadcrumb - Static */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span>Suppliers</span>
            <ChevronRight className="w-4 h-4" />
            <span>Supplier List</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">Edit Supplier</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">
                Edit Supplier Master Data
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Refine identification, contact, and commercial terms for {formData.supplier_name}.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                onClick={handleCancel} 
                disabled={isSaving}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-6 h-10"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 h-10"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Layout */}
      <section className="w-full" data-controller-name="Main Form Container">
        <div className="container mx-auto px-8 py-8 grid grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Editable Form Sections */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
            
            {/* Section 1: Core Identification */}
            <Card className="border-border shadow-xs overflow-hidden">
              <CardHeader className="bg-muted/30 border-b border-border py-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-header uppercase tracking-wider">Core Identification</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-muted-foreground">Supplier Code</Label>
                  <Input 
                    value={detailData.supplier_code} 
                    disabled 
                    className="bg-muted font-mono border-border h-10 px-3 cursor-not-allowed opacity-80"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Supplier Name</Label>
                  <Input 
                    value={formData.supplier_name} 
                    onChange={(e) => handleFieldChange('supplier_name', e.target.value)} 
                    placeholder="Enter full legal name"
                    className="h-10 px-3 border-border focus:ring-ring"
                  />
                </div>
                <div className="col-span-full space-y-4">
                  <Label className="text-sm font-semibold">Operational Status</Label>
                  <RadioGroup 
                    value={formData.supplier_status} 
                    onValueChange={(val: SupplierStatus) => handleFieldChange('supplier_status', val)}
                    className="flex items-center gap-8 bg-muted/20 p-4 rounded-md border border-border"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ACTIVE" id="status-active" className="text-success border-success" />
                      <Label htmlFor="status-active" className="cursor-pointer font-medium text-success">
                        {STATUS_LABELS.ACTIVE}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="INACTIVE" id="status-inactive" className="text-destructive border-destructive" />
                      <Label htmlFor="status-inactive" className="cursor-pointer font-medium text-destructive">
                        {STATUS_LABELS.INACTIVE}
                      </Label>
                    </div>
                  </RadioGroup>
                  {formData.supplier_status === 'INACTIVE' && (
                    <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Action Required</AlertTitle>
                      <AlertDescription>
                        Setting status to INACTIVE strictly blocks the creation of new purchase documents. Existing orders may still be processed.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Section 2: Contact Details */}
            <Card className="border-border shadow-xs overflow-hidden">
              <CardHeader className="bg-muted/30 border-b border-border py-4">
                <div className="flex items-center gap-2">
                  <Contact className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-header uppercase tracking-wider">Contact Details</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Phone Number</Label>
                  <Input 
                    type="tel"
                    value={formData.supplier_phone} 
                    onChange={(e) => handleFieldChange('supplier_phone', e.target.value)} 
                    placeholder="+1 (555) 000-0000"
                    className="h-10 px-3 border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Email Address</Label>
                  <Input 
                    type="email"
                    value={formData.supplier_email} 
                    onChange={(e) => handleFieldChange('supplier_email', e.target.value)} 
                    placeholder="finance@supplier.com"
                    className="h-10 px-3 border-border"
                  />
                </div>
                <div className="col-span-full space-y-2">
                  <Label className="text-sm font-semibold">Physical Address</Label>
                  <Textarea 
                    value={formData.supplier_address} 
                    onChange={(e) => handleFieldChange('supplier_address', e.target.value)} 
                    placeholder="Enter complete building, street, and postal details"
                    className="min-h-[100px] border-border resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Section 3: Commercial & Trading Terms */}
            <Card className="border-border shadow-xs overflow-hidden">
              <CardHeader className="bg-muted/30 border-b border-border py-4">
                <div className="flex items-center gap-2">
                  <BadgeDollarSign className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-header uppercase tracking-wider">Commercial & Trading Terms</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">Supplied Material Types</Label>
                  <div className="flex gap-2">
                    <Input 
                      value={materialInput}
                      onChange={(e) => setMaterialInput(e.target.value)}
                      onKeyDown={handleMaterialInputKeyDown}
                      placeholder="e.g. Raw Aluminum, Electronic Components"
                      className="h-10 px-3 border-border flex-1"
                    />
                    <Button 
                      variant="secondary" 
                      onClick={handleAddMaterial} 
                      type="button"
                      className="bg-accent text-accent-foreground hover:bg-accent/80"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {formData.supplier_materialTypes.length > 0 ? (
                      formData.supplier_materialTypes.map((mat) => (
                        <Badge 
                          key={mat} 
                          className="bg-primary/20 text-primary-foreground border-primary/30 py-1 px-3 flex items-center gap-1.5 hover:bg-primary/30"
                        >
                          {mat}
                          <button 
                            type="button" 
                            onClick={() => handleRemoveMaterial(mat)}
                            className="hover:text-destructive transition-colors focus:outline-none"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No material types defined.</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Payment Terms</Label>
                    <Textarea 
                      value={formData.supplier_paymentTerms} 
                      onChange={(e) => handleFieldChange('supplier_paymentTerms', e.target.value)} 
                      placeholder="Net 30, Wire Transfer only, etc."
                      className="min-h-[120px] border-border resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Internal Notes</Label>
                    <Textarea 
                      value={formData.supplier_notes} 
                      onChange={(e) => handleFieldChange('supplier_notes', e.target.value)} 
                      placeholder="Sensitive data or strategic procurement notes"
                      className="min-h-[120px] border-border resize-none"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Contextual & Analytical Data (Read-Only) */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            
            {/* Financial Summary */}
            <Card className="border-border shadow-xs">
              <CardHeader className="py-4 border-b border-border">
                <CardTitle className="text-sm font-header text-muted-foreground uppercase tracking-widest">Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col">
                  <Label className="text-xs font-semibold text-muted-foreground mb-1 uppercase">Outstanding Balance</Label>
                  <p className="text-3xl font-bold font-display text-primary">
                    ${detailData.supplier_outstandingBalance.toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics (KPIs) */}
            <Card className="border-border shadow-xs">
              <CardHeader className="py-4 border-b border-border">
                <CardTitle className="text-sm font-header text-muted-foreground uppercase tracking-widest">Performance KPIs</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-success/10 rounded-md">
                        <TrendingUp className="w-4 h-4 text-success" />
                      </div>
                      <span className="text-sm font-medium">Delivery Reliability</span>
                    </div>
                    <span className="text-lg font-bold font-display text-success">
                      {detailData.supplier_performanceMetrics?.deliveryReliability ?? 0}%
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-info/10 rounded-md">
                        <Clock className="w-4 h-4 text-info" />
                      </div>
                      <span className="text-sm font-medium">Avg. Lead Time</span>
                    </div>
                    <span className="text-lg font-bold font-display text-foreground">
                      {detailData.supplier_performanceMetrics?.averageLeadTimeDays ?? 0} <span className="text-xs text-muted-foreground">Days</span>
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-destructive/10 rounded-md">
                        <RotateCcw className="w-4 h-4 text-destructive" />
                      </div>
                      <span className="text-sm font-medium">Return Rate</span>
                    </div>
                    <span className="text-lg font-bold font-display text-destructive">
                      {detailData.supplier_performanceMetrics?.returnRate ?? 0}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Metadata */}
            <Card className="border-border bg-muted/20 shadow-xs">
              <CardHeader className="py-4 border-b border-border">
                <CardTitle className="text-sm font-header text-muted-foreground uppercase tracking-widest">System Metadata</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Record Created</span>
                  </div>
                  <span className="font-mono">{new Date(detailData.supplier_createdAt).toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Last Updated</span>
                  </div>
                  <span className="font-mono">{new Date(detailData.supplier_updatedAt).toLocaleString()}</span>
                </div>
                <Separator className="bg-border" />
                <div className="flex items-start gap-2 pt-1">
                  <Info className="w-3.5 h-3.5 text-muted-foreground mt-0.5" />
                  <p className="text-[10px] leading-relaxed text-muted-foreground uppercase">
                    Modifications to master data are audited and will be reflected in global procurement workflows immediately upon saving.
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
};
