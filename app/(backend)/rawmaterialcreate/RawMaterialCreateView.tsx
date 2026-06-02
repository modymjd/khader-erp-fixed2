'use client'

import React from 'react'
import { 
  ChevronRight, 
  Save, 
  PlusCircle, 
  X, 
  Info, 
  ArrowRight,
  Package,
  Boxes,
  Truck,
  DollarSign
} from 'lucide-react'
import type { RawMaterialCreateState, RawMaterialCreateHandlers } from '@/backend/hooks/useRawMaterialCreate'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

interface Props {
  state: RawMaterialCreateState
  handlers: RawMaterialCreateHandlers
}

export const RawMaterialCreateView = ({ state, handlers }: Props) => {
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

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1.1 Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Page Header and Toolbar">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              {/* 1.1.1 Navigation Context */}
              <nav className="flex items-center text-sm text-muted-foreground mb-2">
                <span>Inventory</span>
                <ChevronRight className="h-4 w-4 mx-1" />
                <span>Raw Materials</span>
                <ChevronRight className="h-4 w-4 mx-1" />
                <span className="text-foreground font-medium">Create New</span>
              </nav>
              {/* 1.1.2 Title Area */}
              <h1 className="text-3xl font-header font-bold tracking-tight">Create Raw Material</h1>
            </div>

            {/* 1.1.3 Action Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              <Button 
                variant="secondary" 
                className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                disabled={isSubmitting} 
                onClick={handlers.handleCancel}
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button 
                variant="secondary" 
                className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                disabled={isSubmitting} 
                onClick={() => handlers.handleActionCreate('save_and_add')}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Save & Add Another
              </Button>
              <Button 
                variant="secondary" 
                className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                disabled={isSubmitting || !form.supplierId} 
                onClick={() => handlers.handleActionCreate('save_and_keep_supplier')}
              >
                Keep Supplier
              </Button>
              <Button 
                variant="default" 
                className="h-10 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting} 
                onClick={() => handlers.handleActionCreate('save')}
              >
                <Save className="mr-2 h-4 w-4" />
                Create Material
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 1.2 Main Content Layout */}
      <section className="w-full" data-controller-name="Material Creation Workspace">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* 1.2.1 Left Column (Primary Data Entry) */}
            <div className="lg:col-span-8 space-y-6">
              <form className="space-y-6">
                
                {/* A. Basic Information Card */}
                <Card className="border-border bg-card shadow-xs">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="p-2 bg-primary/10 rounded-md">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-header text-xl">Basic Information</CardTitle>
                      <CardDescription>Core identity and classification of the material</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4 px-6 pb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="materialName">Material Name</Label>
                        <Input 
                          id="materialName"
                          placeholder="Enter material name (e.g. Aluminum Alloy 6061)"
                          className="h-10"
                          value={form.name} 
                          onChange={(e) => handlers.handleFormChange('name', e.target.value)} 
                          disabled={isSubmitting}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="materialType">Material Type</Label>
                        <Select 
                          value={form.materialType} 
                          onValueChange={(val) => handlers.handleFormChange('materialType', val)}
                          disabled={isSubmitting}
                        >
                          <SelectTrigger className="h-10" id="materialType">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            {materialTypes.map((type) => (
                              <SelectItem key={type} value={type} className="rounded-sm">
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="measurementUnit">Measurement Unit</Label>
                        <Select 
                          value={form.measurementUnit} 
                          onValueChange={(val) => handlers.handleFormChange('measurementUnit', val)}
                          disabled={isSubmitting}
                        >
                          <SelectTrigger className="h-10" id="measurementUnit">
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {measurementUnits.map((unit) => (
                              <SelectItem key={unit} value={unit} className="rounded-sm">
                                {unit}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* B. Inventory & Thresholds Card */}
                <Card className="border-border bg-card shadow-xs">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="p-2 bg-warning/10 rounded-md">
                      <Boxes className="h-5 w-5 text-warning" />
                    </div>
                    <div>
                      <CardTitle className="font-header text-xl">Inventory & Thresholds</CardTitle>
                      <CardDescription>Manage stock levels and low-stock alerts</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 px-6 pb-6">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Opening Quantity</Label>
                      <Input 
                        id="quantity"
                        type="number" 
                        min="0"
                        step="0.001"
                        placeholder="0.000"
                        className="h-10"
                        value={form.quantity} 
                        onChange={(e) => handlers.handleFormChange('quantity', e.target.value)} 
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="threshold">Low-Stock Threshold</Label>
                      <Input 
                        id="threshold"
                        type="number" 
                        min="0"
                        step="0.001"
                        placeholder="0.000"
                        className="h-10"
                        value={form.threshold} 
                        onChange={(e) => handlers.handleFormChange('threshold', e.target.value)} 
                        disabled={isSubmitting}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* C. Procurement & Costing Card */}
                <Card className="border-border bg-card shadow-xs">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="p-2 bg-success/10 rounded-md">
                      <Truck className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <CardTitle className="font-header text-xl">Procurement & Costing</CardTitle>
                      <CardDescription>Financial and supplier associations</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 px-6 pb-6">
                    <div className="space-y-2">
                      <Label htmlFor="supplier">Primary Supplier</Label>
                      <Select 
                        value={form.supplierId} 
                        onValueChange={(val) => handlers.handleFormChange('supplierId', val)}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="h-10" id="supplier">
                          <SelectValue placeholder="Select a supplier" />
                        </SelectTrigger>
                        <SelectContent>
                          {suppliers.map((supplier) => (
                            <SelectItem key={supplier.supplier_id} value={supplier.supplier_id} className="rounded-sm">
                              {supplier.supplier_code} — {supplier.supplier_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unitPrice">Initial Unit Price</Label>
                      <Input 
                        id="unitPrice"
                        type="number" 
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className="h-10"
                        value={form.unitPrice} 
                        onChange={(e) => handlers.handleFormChange('unitPrice', e.target.value)} 
                        disabled={isSubmitting}
                      />
                    </div>
                  </CardContent>
                </Card>
              </form>
            </div>

            {/* 1.2.2 Right Column (Real-time Previews & Contextual Data) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* D. Valuation Preview Card */}
              <Card className="border-border bg-card shadow-sm">
                <CardHeader>
                  <CardTitle className="font-header text-lg">Opening Valuation Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Computed Quantity</span>
                      <span className="font-medium">{parseFloat(form.quantity) || 0} {form.measurementUnit || '-'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Computed Unit Price</span>
                      <span className="font-medium">{parseFloat(form.unitPrice) || 0}</span>
                    </div>
                    <Separator className="bg-border" />
                    <div className="flex justify-between items-center py-2 px-3 bg-muted/50 rounded-md">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-success" />
                        <span className="font-semibold text-foreground">Total Asset Value</span>
                      </div>
                      <span className="text-xl font-bold text-success tabular-nums">
                        {totalAssetValue}
                      </span>
                    </div>
                  </div>

                  <Alert className="bg-info/10 border-info/20 text-info-foreground">
                    <Info className="h-4 w-4 text-info" />
                    <AlertTitle className="text-xs font-bold uppercase tracking-wider mb-1">System Notice</AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed opacity-90">
                      Saving with an opening quantity &gt; 0 generates an 
                      <code className="mx-1 px-1 bg-info/20 rounded">OPENING_BALANCE</code> 
                      movement record for audit consistency.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* E. Supplier Snapshot Card */}
              {form.supplierId && (
                <Card className="border-border bg-card shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
                  <CardHeader>
                    <CardTitle className="font-header text-lg">Supplier Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isSnapshotLoading ? (
                      <div className="space-y-3">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-2/3" />
                      </div>
                    ) : supplierSnapshot ? (
                      <>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Supplier Code</span>
                            <Badge variant="outline" className="font-mono text-xs">
                              {supplierSnapshot.supplier_code}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Status</span>
                            <Badge className="bg-success text-success-foreground">
                              {supplierStatusLabels[supplierSnapshot.supplier_status]}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Outstanding Balance</span>
                            <span className="font-bold text-destructive">
                              {supplierSnapshot.supplier_outstandingBalance.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <Separator className="bg-border" />

                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="w-full text-primary hover:text-primary-foreground hover:bg-primary transition-colors flex items-center justify-between"
                          onClick={handlers.handleViewSupplierInventory}
                        >
                          <span>View Supplier Inventory</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <div className="text-center py-4 text-muted-foreground text-sm">
                        Supplier data unavailable.
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
