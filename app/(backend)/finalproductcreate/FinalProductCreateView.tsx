'use client'

import React from 'react'
import { 
  ChevronRight, 
  PackagePlus, 
  Calculator, 
  Activity, 
  History, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import type { FinalProductStatus } from '@/backend/actions/FinalProductCreate'
import type { 
  FinalProductCreateState, 
  FinalProductCreateHandlers 
} from '@/backend/hooks/useFinalProductCreate'

interface Props {
  state: FinalProductCreateState
  handlers: FinalProductCreateHandlers
}

export const FinalProductCreateView = ({ state, handlers }: Props) => {
  const { form, categories, isCategoriesLoading, isSubmitting, previewData, statusLabels } = state
  const { onFormChange, onDiscard, onSubmit } = handlers

  return (
    <section 
      data-controller-name="Product Creation Matrix"
      className="min-h-screen bg-background font-body text-foreground"
    >
      <div className="container mx-auto px-8 py-8 flex flex-col gap-6">
        
        {/* Header Area */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-1">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <span className="text-muted-foreground">Inventory</span>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <span className="text-muted-foreground">Final Products</span>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Initialize New</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="text-3xl font-display font-bold tracking-tight">Create Final Product</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 font-medium"
              onClick={onDiscard}
              disabled={isSubmitting}
            >
              Cancel / Discard
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-semibold"
              onClick={onSubmit}
              disabled={isSubmitting || isCategoriesLoading}
            >
              {isSubmitting ? 'Committing...' : 'Commit & Initialize'}
            </Button>
          </div>
        </header>

        {/* Main Workspace Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start">
          
          {/* Left Split: Input Matrix */}
          <div className="flex flex-col gap-6">
            
            {/* Panel A: Product Identification */}
            <Card className="border-border bg-card shadow-sm">
              <CardHeader className="pb-4 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <PackagePlus className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-display uppercase tracking-wider">Product Identification</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Product Code</Label>
                    <Input
                      className="h-10 px-3 bg-muted border-input focus-visible:ring-ring"
                      value={form.code}
                      onChange={e => onFormChange('code', e.target.value)}
                      placeholder="Auto-generated if blank"
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Product Name</Label>
                    <Input
                      className="h-10 px-3 border-input focus-visible:ring-ring"
                      value={form.name}
                      onChange={e => onFormChange('name', e.target.value)}
                      placeholder="Enter primary designation"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Category</Label>
                    <Select
                      value={form.category}
                      onValueChange={(val) => onFormChange('category', val)}
                      disabled={isSubmitting || isCategoriesLoading}
                    >
                      <SelectTrigger className="h-10 px-3 rounded-md border-input">
                        <SelectValue placeholder={isCategoriesLoading ? "Loading..." : "Select classification"} />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat} className="rounded-md">
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Commercial Status</Label>
                    <Select
                      value={form.status}
                      onValueChange={(val) => onFormChange('status', val as FinalProductStatus)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-10 px-3 rounded-md border-input">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        {Object.entries(statusLabels).map(([key, label]) => (
                          <SelectItem key={key} value={key} className="rounded-md">
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Panel B: Inventory & Financial Metrics */}
            <Card className="border-border bg-card shadow-sm">
              <CardHeader className="pb-4 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-success" />
                  <CardTitle className="text-lg font-display uppercase tracking-wider">Inventory & Financial Metrics</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Unit Price (USD)</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      className="h-10 px-3 border-input font-mono"
                      value={form.unitPrice}
                      onChange={e => onFormChange('unitPrice', e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Opening Quantity</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.001"
                      className="h-10 px-3 border-input font-mono"
                      value={form.openingQuantity}
                      onChange={e => onFormChange('openingQuantity', e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground">Low-Stock Threshold</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.001"
                      className="h-10 px-3 border-input font-mono"
                      value={form.lowStockThreshold}
                      onChange={e => onFormChange('lowStockThreshold', e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Split: Valuation & Impact Monitoring */}
          <aside className="flex flex-col gap-6 sticky top-8">
            
            {/* Panel C: Live Valuation Monitor */}
            <Card className="border-border bg-muted/50 border-l-4 border-l-primary shadow-sm overflow-hidden">
              <CardHeader className="pb-4 bg-muted/20">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  <CardTitle className="text-base font-display font-semibold uppercase">Financial Preview</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Base Unit Price</span>
                  <span className="font-mono font-medium">${previewData.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Initial Stock Volume</span>
                  <span className="font-mono font-medium">{previewData.quantity.toLocaleString(undefined, { minimumFractionDigits: 3 })} Units</span>
                </div>
                <Separator className="bg-border" />
                <div className="flex justify-between items-center pt-2">
                  <span className="text-base font-bold text-foreground">Opening Valuation</span>
                  <span className="text-xl font-display font-bold text-primary">
                    ${previewData.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Panel D: System Operation Log Preview */}
            <Card className="border-border bg-card shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-warning" />
                  <CardTitle className="text-base font-display font-semibold uppercase">Pending System Actions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <ul className="space-y-4">
                  <li className="flex gap-3 text-sm leading-tight text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span>Create new Master Record in <strong>Final Products</strong> directory.</span>
                  </li>
                  
                  {previewData.quantity > 0 && (
                    <li className="flex gap-3 text-sm leading-tight text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span>
                        Generate <code className="bg-secondary px-1 rounded text-primary text-xs font-bold">OPENING_BALANCE</code> 
                        movement log for {previewData.quantity.toFixed(3)} units.
                      </span>
                    </li>
                  )}
                  
                  <li className="flex gap-3 text-sm leading-tight text-muted-foreground">
                    <AlertCircle className="w-4 h-4 text-info shrink-0 mt-0.5" />
                    <span>
                      Initialize <code className="bg-secondary px-1 rounded text-primary text-xs font-bold">LOW_STOCK</code> 
                      monitoring at threshold {previewData.threshold.toFixed(3)}.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div className="p-4 rounded-lg bg-info/10 border border-info/20 flex gap-3">
              <div className="w-1 h-12 bg-info rounded-full shrink-0" />
              <p className="text-xs text-info-foreground/80 leading-relaxed italic">
                Data entered here will immediately impact general ledger reports and inventory valuation averages upon initialization.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </section>
  )
}
