'use client'

import React from 'react';
import { 
  ChevronRight, 
  History, 
  Info, 
  Package, 
  CreditCard, 
  BarChart4, 
  Truck, 
  Save, 
  X, 
  AlertCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { RawMaterialEditState, RawMaterialEditHandlers } from '@/backend/hooks/useRawMaterialEdit';

interface Props {
  state: RawMaterialEditState;
  handlers: RawMaterialEditHandlers;
}

export const RawMaterialEditView = ({ state, handlers }: Props) => {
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

  const { handleSubmit, handleCancel, setFormData } = handlers;

  if (loading || !formData || !detailData) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-muted-foreground font-body">Loading Master Data...</p>
        </div>
      </div>
    );
  }

  // Derived calculation for valuation
  const totalValue = (formData.unitPrice || 0) * (detailData.quantity || 0);

  return (
    <div className="min-h-screen bg-background pb-24 font-body">
      {/* 1. Global Page Header */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm" data-controller-name="Header and Breadcrumbs">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <Breadcrumb className="mb-2">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-muted-foreground">Inventory Management</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator><ChevronRight className="h-4 w-4" /></BreadcrumbSeparator>
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-muted-foreground">Raw Materials List</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator><ChevronRight className="h-4 w-4" /></BreadcrumbSeparator>
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-foreground">Edit: {detailData.materialCode}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="flex items-center gap-3">
                <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
                  Edit Raw Material Master Data
                </h1>
                <Badge 
                  variant={stockStatus === 'LOW_STOCK' ? 'destructive' : 'secondary'}
                  className={`font-semibold uppercase tracking-wider ${stockStatus !== 'LOW_STOCK' ? 'bg-success text-success-foreground' : ''}`}
                >
                  {STOCK_STATUS_LABELS[stockStatus]}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-9 gap-2">
                <History className="h-4 w-4" />
                View Movement History
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Layout */}
      <section className="w-full" data-controller-name="Master Data Form">
        <div className="container mx-auto px-8 py-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            
            {/* Left Column: Primary Master Data */}
            <div className="space-y-8">
              {/* Section panel: Core Identification */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">General Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Material Code</Label>
                    <Input 
                      value={detailData.materialCode} 
                      readOnly 
                      className="bg-muted/50 font-mono text-muted-foreground cursor-not-allowed" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Material Name</Label>
                    <Input 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      required 
                      className="h-10 px-3 border-input focus:ring-ring"
                      placeholder="e.g. High-Grade Aluminum"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Material Type</Label>
                    <Select 
                      value={formData.materialType} 
                      onValueChange={v => setFormData({...formData, materialType: v})}
                    >
                      <SelectTrigger className="h-10 rounded-md">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border">
                        {MATERIAL_TYPES.map(t => (
                          <SelectItem key={t} value={t} className="rounded-md">{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Measurement Unit</Label>
                    <Select 
                      value={formData.measurementUnit} 
                      onValueChange={v => setFormData({...formData, measurementUnit: v})}
                    >
                      <SelectTrigger className="h-10 rounded-md">
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border">
                        {MEASUREMENT_UNITS.map(u => (
                          <SelectItem key={u} value={u} className="rounded-md">{u}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Section panel: Financial Data */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Valuation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Unit Price (USD)</Label>
                    <Input 
                      type="number" 
                      step="0.01"
                      value={formData.unitPrice} 
                      onChange={e => setFormData({...formData, unitPrice: parseFloat(e.target.value)})} 
                      required 
                      className="h-10 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Total Value (Calculated)</Label>
                    <div className="flex h-10 items-center rounded-md border border-input bg-muted/30 px-3 text-foreground font-semibold">
                      ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Inventory Controls & Supply Chain */}
            <div className="space-y-8">
              {/* Section panel: Inventory & Threshold Control */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <BarChart4 className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Stock Management</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  <Alert className="border-info/20 bg-info/5 text-info-foreground">
                    <Info className="h-4 w-4" />
                    <AlertTitle className="text-sm font-semibold">Inventory Constraint</AlertTitle>
                    <AlertDescription className="text-xs opacity-80">
                      Physical stock quantities cannot be modified from the master data form. All adjustments must be processed through Inventory Movements or Material Purchases.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Current Quantity</Label>
                      <div className="flex h-10 items-center justify-between rounded-md border border-input bg-muted/50 px-3 text-muted-foreground font-mono">
                        <span>{detailData.quantity}</span>
                        <span className="text-[10px] uppercase font-bold opacity-60">{formData.measurementUnit}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Low Stock Threshold</Label>
                      <Input 
                        type="number" 
                        step="0.001"
                        value={formData.lowStockThreshold} 
                        onChange={e => setFormData({...formData, lowStockThreshold: parseFloat(e.target.value)})} 
                        required 
                        className="h-10 px-3"
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground font-medium">Threshold Status Preview:</span>
                      {detailData.quantity < formData.lowStockThreshold ? (
                        <div className="flex items-center gap-2 text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          <span className="text-sm font-bold">Below Threshold</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-success">
                          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                          <span className="text-sm font-bold">Healthy Stock</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Section panel: Supplier Association */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Procurement Source</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Primary Supplier</Label>
                    <Select 
                      value={formData.supplierId} 
                      onValueChange={v => setFormData({...formData, supplierId: v})}
                    >
                      <SelectTrigger className="h-10 rounded-md">
                        <SelectValue placeholder="Select Supplier" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border">
                        <SelectItem value={EMPTY_SUPPLIER_VALUE} className="rounded-md">None (Unassigned)</SelectItem>
                        {suppliers.map(s => (
                          <SelectItem key={s.id} value={s.id} className="rounded-md">{s.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Last Purchase Date</Label>
                    <Input 
                      value={detailData.lastPurchaseDate || 'No record'} 
                      readOnly 
                      className="bg-muted/30 text-muted-foreground cursor-default" 
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Page Footer / Form Actions */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-md" data-controller-name="Action Bar">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-end gap-3">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleCancel}
              className="h-11 px-6 font-semibold"
            >
              <X className="mr-2 h-4 w-4" />
              Discard Changes
            </Button>
            <Button 
              type="submit" 
              disabled={saving}
              onClick={() => {
                const form = document.querySelector('form');
                if (form) form.requestSubmit();
              }}
              className="h-11 bg-primary px-8 font-semibold text-primary-foreground hover:bg-primary/90 transition-all"
            >
              {saving ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Saving...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Material Data
                </div>
              )}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};
