'use client'

import React from 'react';
import { 
  ChevronRight, 
  Save, 
  X, 
  History, 
  Package, 
  AlertCircle, 
  DollarSign, 
  BarChart3, 
  ShieldCheck 
} from 'lucide-react';
import type { FinalProductStatus } from '@/backend/actions/FinalProductEdit';
import type { FinalProductEditState, FinalProductEditHandlers } from '@/backend/hooks/useFinalProductEdit';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface Props {
  state: FinalProductEditState;
  handlers: FinalProductEditHandlers;
}

export const FinalProductEditView = ({ state, handlers }: Props) => {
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
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-primary">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="font-header text-sm font-medium tracking-wide uppercase">Loading product data...</p>
        </div>
      </div>
    );
  }

  if (!formData || !readOnlyData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-muted-foreground">
        <div className="text-center">
          <Package className="mx-auto mb-4 h-12 w-12 opacity-20" />
          <p className="font-header text-lg">No product data found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Global Page Header */}
      <section 
        className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10" 
        data-controller-name="Global Page Header"
      >
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              {/* Breadcrumb Navigation */}
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">
                <span>Final Products List</span>
                <ChevronRight className="h-3 w-3" />
                <span>Product Detail</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-primary font-bold">Edit Product</span>
              </nav>
              
              <div className="flex items-center gap-3">
                <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  Edit Final Product: <span className="text-primary">{formData.finalproduct_name}</span>
                </h1>
                <Badge variant="outline" className="font-mono text-[10px] bg-muted/30 border-border">
                  ID: {formData.finalproduct_productCode}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button 
                type="button" 
                variant="secondary" 
                onClick={handleCancel} 
                disabled={isSaving}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 font-semibold"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button 
                type="submit" 
                form="edit-product-form"
                disabled={isSaving}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-semibold shadow-lg shadow-primary/20"
              >
                {isSaving ? (
                  <span className="flex items-center">
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Saving...
                  </span>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Product
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="bg-background" data-controller-name="Product Configuration Area">
        <div className="container mx-auto px-8 py-8">
          <form id="edit-product-form" onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Master Data & Configurations */}
            <div className="lg:col-span-8 space-y-8">
              {/* General Information */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/20 pb-4">
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">General Information</CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground">Basic product details and identification.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="productCode" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Product Code</Label>
                    <Input 
                      id="productCode" 
                      className="h-11 bg-muted/30 border-border focus:ring-primary px-4 font-mono"
                      value={formData.finalproduct_productCode}
                      onChange={(e) => handleFieldChange('finalproduct_productCode', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Category</Label>
                    <Input 
                      id="category" 
                      className="h-11 bg-muted/30 border-border focus:ring-primary px-4"
                      value={formData.finalproduct_category}
                      onChange={(e) => handleFieldChange('finalproduct_category', e.target.value)}
                      placeholder="e.g. Beverages"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="productName" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Product Name</Label>
                    <Input 
                      id="productName" 
                      className="h-11 bg-muted/30 border-border focus:ring-primary px-4 text-lg font-medium"
                      value={formData.finalproduct_name}
                      onChange={(e) => handleFieldChange('finalproduct_name', e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Pricing & Valuation */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/20 pb-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-success" />
                    <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Pricing & Valuation</CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground">Financial metrics for the final product.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="max-w-xs space-y-2">
                    <Label htmlFor="unitPrice" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unit Price</Label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold group-focus-within:text-primary transition-colors">$</div>
                      <Input 
                        id="unitPrice" 
                        type="number"
                        step="0.01"
                        min="0"
                        className="h-11 pl-8 bg-muted/30 border-border focus:ring-primary font-mono text-lg"
                        value={formData.finalproduct_unitPrice}
                        onChange={(e) => handleFieldChange('finalproduct_unitPrice', Number(e.target.value))}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Inventory Control */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/20 pb-4">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="h-5 w-5 text-warning" />
                    <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Inventory Control & Thresholds</CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground">Manage stock safety levels and alerts.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <Alert className="bg-warning/10 border-warning/20 text-warning-foreground py-4">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    <AlertTitle className="font-bold">Automated Re-evaluation</AlertTitle>
                    <AlertDescription className="text-sm opacity-90">
                      Updating threshold levels will immediately trigger a system-wide low-stock re-evaluation for this product.
                    </AlertDescription>
                  </Alert>

                  <div className="max-w-xs space-y-2">
                    <Label htmlFor="lowStockThreshold" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Low Stock Threshold</Label>
                    <div className="flex items-center gap-0">
                      <Input 
                        id="lowStockThreshold" 
                        type="number"
                        step="0.001"
                        min="0"
                        className="h-11 rounded-r-none bg-muted/30 border-border focus:ring-primary font-mono text-lg px-4"
                        value={formData.finalproduct_lowStockThreshold}
                        onChange={(e) => handleFieldChange('finalproduct_lowStockThreshold', Number(e.target.value))}
                        required
                      />
                      <div className="h-11 flex items-center px-4 bg-muted border border-l-0 border-border text-muted-foreground text-xs font-bold rounded-r-md uppercase">Units</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Status Control & Contextual Data */}
            <div className="lg:col-span-4 space-y-8">
              {/* Commercial Control */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-info" />
                    <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Commercial Control</CardTitle>
                  </div>
                  <CardDescription>Lifecycle Status</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-muted-foreground uppercase">Visibility Status</Label>
                    <Select 
                      value={formData.finalproduct_status} 
                      onValueChange={(val) => handleFieldChange('finalproduct_status', val as FinalProductStatus)}
                    >
                      <SelectTrigger className="h-11 bg-muted/30 border-border focus:ring-primary w-full px-4 font-semibold">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border rounded-md">
                        <SelectItem value="ACTIVE" className="py-2.5 focus:bg-accent focus:text-accent-foreground">{statusLabels.ACTIVE}</SelectItem>
                        <SelectItem value="INACTIVE" className="py-2.5 focus:bg-accent focus:text-accent-foreground">{statusLabels.INACTIVE}</SelectItem>
                        <SelectItem value="DISCONTINUED" className="py-2.5 focus:bg-accent focus:text-accent-foreground">{statusLabels.DISCONTINUED}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className="text-xs text-muted-foreground bg-muted/20 p-3 rounded border border-border/50 italic">
                    Product status directly impacts availability in active Sales Orders and Production Pipelines.
                  </p>
                </CardContent>
              </Card>

              {/* System Controlled Inventory */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/10">
                  <CardTitle className="font-header text-md font-bold uppercase tracking-wide">System Inventory Snapshot</CardTitle>
                  <CardDescription className="text-[11px] leading-tight">
                    Strictly controlled by transactions. Manual edits are prohibited.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-end justify-between border-b border-border/50 pb-4">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Current Quantity</Label>
                      <div className="text-3xl font-display font-bold text-foreground">
                        {readOnlyData.finalproduct_quantity.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="flex items-end justify-between border-b border-border/50 pb-4">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Inventory Value</Label>
                      <div className="text-xl font-mono font-semibold text-success">
                        ${readOnlyData.finalproduct_totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <Label className="text-[10px] font-bold text-muted-foreground uppercase">Last Sync</Label>
                      <span className="text-[11px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">
                        {formattedUpdatedAt}
                      </span>
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleViewHistory}
                    className="w-full h-10 border-primary/20 text-primary hover:bg-primary/5 hover:text-primary font-bold transition-all uppercase text-xs"
                  >
                    <History className="mr-2 h-4 w-4" />
                    View Movement History
                  </Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
