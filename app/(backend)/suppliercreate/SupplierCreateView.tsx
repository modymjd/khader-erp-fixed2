'use client'

import React from 'react';
import { ChevronRight, Save, X, Plus, Undo2 } from "lucide-react";
import type { SupplierStatus } from '@/backend/actions/SupplierCreate';
import type { SupplierCreateState, SupplierCreateHandlers } from '@/backend/hooks/useSupplierCreate';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface Props {
  state: SupplierCreateState;
  handlers: SupplierCreateHandlers;
}

/**
 * SupplierCreateView - Industrial Dark ERP Design
 * Refined for high-density data entry with strict grid alignment.
 */
export const SupplierCreateView = ({ state, handlers }: Props) => {
  const { formData, materialTypes, materialInput, isSubmitting, statusLabels } = state;
  const {
    handleFormFieldChange,
    setMaterialInput,
    handleAddMaterial,
    handleMaterialKeyDown,
    handleRemoveMaterial,
    handleCancel,
    handleSave,
  } = handlers;

  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      {/* Sticky Header Section */}
      <section 
        data-controller-name="Page Header Navigation"
        className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md"
      >
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink className="text-muted-foreground">Suppliers</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <ChevronRight className="h-4 w-4" />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-foreground font-medium">Create New Supplier</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
              Create New Supplier
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border h-10 px-4 transition-all duration-200"
              disabled={isSubmitting}
              onClick={handleCancel}
            >
              <Undo2 className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-semibold shadow-sm transition-all duration-200"
              disabled={isSubmitting}
              onClick={handleSave}
            >
              <Save className="mr-2 h-4 w-4" />
              Save Supplier
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Form Area */}
      <section 
        data-controller-name="Supplier Registration Form"
        className="w-full"
      >
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Left Column: Primary Information */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Module A: Basic Information */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <CardTitle className="font-header text-lg font-semibold line-clamp-1">
                    Supplier Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="supplier_name" className="text-sm font-medium text-foreground flex items-center">
                        Supplier Name <span className="text-destructive ml-1">*</span>
                      </Label>
                      <Input
                        id="supplier_name"
                        value={formData.supplier_name}
                        onChange={(e) => handleFormFieldChange('supplier_name', e.target.value)}
                        placeholder="Enter official company name"
                        disabled={isSubmitting}
                        className="bg-background border-input focus:ring-2 focus:ring-ring h-10 px-3"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="supplier_phone" className="text-sm font-medium text-foreground">
                        Phone Number
                      </Label>
                      <Input
                        id="supplier_phone"
                        value={formData.supplier_phone || ''}
                        onChange={(e) => handleFormFieldChange('supplier_phone', e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        disabled={isSubmitting}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="supplier_email" className="text-sm font-medium text-foreground">
                        Email Address
                      </Label>
                      <Input
                        id="supplier_email"
                        type="email"
                        value={formData.supplier_email || ''}
                        onChange={(e) => handleFormFieldChange('supplier_email', e.target.value)}
                        placeholder="contact@supplier.com"
                        disabled={isSubmitting}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="supplier_address" className="text-sm font-medium text-foreground">
                        Physical Address
                      </Label>
                      <Textarea
                        id="supplier_address"
                        value={formData.supplier_address || ''}
                        onChange={(e) => handleFormFieldChange('supplier_address', e.target.value)}
                        placeholder="Enter full street address, city, and postal code"
                        disabled={isSubmitting}
                        className="min-h-[100px] bg-background border-input resize-none p-3"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Module B: Business Configuration */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <CardTitle className="font-header text-lg font-semibold line-clamp-1">
                    Supply Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="material_input" className="text-sm font-medium text-foreground">
                      Supplied Material Types
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="material_input"
                        value={materialInput}
                        onChange={(e) => setMaterialInput(e.target.value)}
                        onKeyDown={handleMaterialKeyDown}
                        placeholder="Type material and press Enter"
                        disabled={isSubmitting}
                        className="flex-1 bg-background border-input h-10 px-3"
                      />
                      <Button 
                        type="button" 
                        variant="secondary" 
                        onClick={() => handleAddMaterial()} 
                        disabled={!materialInput.trim() || isSubmitting}
                        className="bg-secondary text-secondary-foreground hover:bg-accent border border-border h-10 shrink-0"
                      >
                        <Plus className="h-4 w-4 mr-1" /> Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 min-h-[40px] p-3 border border-dashed border-border rounded-md bg-muted/10">
                      {materialTypes.length === 0 ? (
                        <span className="text-sm text-muted-foreground italic">No materials added yet.</span>
                      ) : (
                        materialTypes.map((material) => (
                          <Badge 
                            key={material} 
                            variant="secondary"
                            className="bg-accent text-accent-foreground px-2 py-1 flex items-center gap-1 group transition-all"
                          >
                            {material}
                            <button
                              type="button"
                              onClick={() => !isSubmitting && handleRemoveMaterial(material)}
                              className="ml-1 rounded-full hover:bg-destructive hover:text-destructive-foreground p-0.5 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supplier_paymentTerms" className="text-sm font-medium text-foreground">
                      Payment Terms
                    </Label>
                    <Textarea
                      id="supplier_paymentTerms"
                      value={formData.supplier_paymentTerms || ''}
                      onChange={(e) => handleFormFieldChange('supplier_paymentTerms', e.target.value)}
                      placeholder="e.g., Net 30, Due on receipt, 2% 10 Net 30"
                      disabled={isSubmitting}
                      className="min-h-[80px] bg-background border-input resize-none p-3"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Meta & Settings */}
            <div className="space-y-6">
              
              {/* Module C: Operational Status */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <CardTitle className="font-header text-lg font-semibold line-clamp-1">
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <RadioGroup
                    value={formData.supplier_status}
                    onValueChange={(val) => handleFormFieldChange('supplier_status', val as SupplierStatus)}
                    disabled={isSubmitting}
                    className="grid gap-4"
                  >
                    <div 
                      className={`flex items-center justify-between space-x-2 border rounded-md p-3 transition-colors ${
                        formData.supplier_status === 'ACTIVE' 
                          ? 'border-success bg-success/5' 
                          : 'border-border bg-background'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="ACTIVE" id="status_active" className="text-success border-success" />
                        <Label htmlFor="status_active" className="font-medium cursor-pointer">
                          {statusLabels.ACTIVE}
                        </Label>
                      </div>
                      {formData.supplier_status === 'ACTIVE' && (
                        <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                      )}
                    </div>
                    
                    <div 
                      className={`flex items-center justify-between space-x-2 border rounded-md p-3 transition-colors ${
                        formData.supplier_status === 'INACTIVE' 
                          ? 'border-destructive bg-destructive/5' 
                          : 'border-border bg-background'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="INACTIVE" id="status_inactive" className="text-destructive border-destructive" />
                        <Label htmlFor="status_inactive" className="font-medium cursor-pointer">
                          {statusLabels.INACTIVE}
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Module D: Internal Notes */}
              <Card className="border-border bg-card shadow-xs overflow-hidden flex flex-col">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <CardTitle className="font-header text-lg font-semibold line-clamp-1">
                    Internal Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <Textarea
                    id="supplier_notes"
                    value={formData.supplier_notes || ''}
                    onChange={(e) => handleFormFieldChange('supplier_notes', e.target.value)}
                    placeholder="Confidential administrative notes, compliance history, or specific procurement instructions..."
                    disabled={isSubmitting}
                    className="min-h-[200px] bg-background border-input resize-none p-3 h-full"
                  />
                </CardContent>
              </Card>

              {/* Tips / Info Alert (Contextual) */}
              <div className="p-4 rounded-lg border border-info/20 bg-info/5 text-info-foreground text-sm">
                <p className="flex gap-2">
                  <span className="font-bold shrink-0">Note:</span>
                  <span>Suppliers marked as Inactive will be hidden from new purchase orders but retained in historical records.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
