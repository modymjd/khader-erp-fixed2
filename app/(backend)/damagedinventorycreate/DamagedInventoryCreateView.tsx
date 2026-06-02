'use client'

import React from 'react'
import { 
  ChevronRight, 
  Calendar as CalendarIcon, 
  AlertCircle, 
  ArrowRight, 
  ShieldAlert, 
  History, 
  Info,
  Package 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

import type { DamagedInventoryCreateState, DamagedInventoryCreateHandlers } from '@/backend/hooks/useDamagedInventoryCreate'
import type { InventoryItemType } from '@/backend/actions/DamagedInventoryCreate'

interface Props {
  state: DamagedInventoryCreateState
  handlers: DamagedInventoryCreateHandlers
}

export const DamagedInventoryCreateView = ({ state, handlers }: Props) => {
  const {
    formState,
    items,
    employees,
    isLoadingInitial,
    isLoadingItems,
    isSubmitting,
    previewMetrics,
    displayDateObj,
    ITEM_TYPE_LABELS,
    REASON_OPTIONS
  } = state;

  const {
    handleFormFieldChange,
    handleDateSelect,
    handleSubmit,
    onCancel,
    onViewList,
    onViewLogs
  } = handlers;

  if (isLoadingInitial) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="font-header text-sm text-muted-foreground animate-pulse">Initializing Control Center...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Section */}
      <section className="border-b border-border bg-card/30" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1">
              {/* Breadcrumb - No Action Policy */}
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span>Inventory Management</span>
                <ChevronRight className="h-3 w-3" />
                <span>Damaged Records</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">Record Damage</span>
              </nav>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Record Damaged Inventory
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                size="sm"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 font-semibold"
                disabled={isSubmitting} 
                onClick={onCancel}
              >
                Cancel
              </Button>
              <Button 
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-semibold shadow-lg shadow-primary/20"
                disabled={isSubmitting} 
                onClick={handleSubmit}
              >
                Confirm & Post Record
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Area */}
      <section data-controller-name="Damage Record Entry">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            
            {/* Column A: Data Entry Form (Left Side) */}
            <div className="lg:col-span-8 space-y-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <CardTitle className="font-header text-lg font-semibold uppercase tracking-wider">Item Identification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {/* Item Category */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Item Category</Label>
                    <RadioGroup 
                      value={formState.itemType} 
                      onValueChange={(val: string) => handleFormFieldChange('itemType', val as InventoryItemType)}
                      disabled={isSubmitting}
                      className="flex flex-wrap gap-4"
                    >
                      <div className={cn(
                        "flex items-center space-x-2 rounded-md border p-3 transition-all",
                        formState.itemType === 'RAW_MATERIAL' ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border hover:bg-accent/50"
                      )}>
                        <RadioGroupItem value="RAW_MATERIAL" id="type-rm" className="text-primary" />
                        <Label htmlFor="type-rm" className="cursor-pointer font-medium">{ITEM_TYPE_LABELS['RAW_MATERIAL']}</Label>
                      </div>
                      <div className={cn(
                        "flex items-center space-x-2 rounded-md border p-3 transition-all",
                        formState.itemType === 'FINAL_PRODUCT' ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border hover:bg-accent/50"
                      )}>
                        <RadioGroupItem value="FINAL_PRODUCT" id="type-fp" className="text-primary" />
                        <Label htmlFor="type-fp" className="cursor-pointer font-medium">{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Select Specific Item */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Select Specific Item</Label>
                    <Select 
                      value={formState.itemId} 
                      onValueChange={(val) => handleFormFieldChange('itemId', val)}
                      disabled={isLoadingItems || isSubmitting}
                    >
                      <SelectTrigger className="h-11 bg-muted/30 border-input text-foreground focus:ring-primary px-4">
                        <SelectValue placeholder={isLoadingItems ? "Syncing inventory data..." : "Search item by code or name"} />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {items.length === 0 ? (
                          <SelectItem value="empty" disabled className="text-muted-foreground">No items available in this category</SelectItem>
                        ) : (
                          items.map(item => (
                            <SelectItem key={item.item_id} value={item.item_id} className="cursor-pointer py-3">
                              <div className="flex flex-col gap-0.5">
                                <span className="font-semibold text-primary">{item.item_code}</span>
                                <span className="text-xs text-muted-foreground truncate">{item.item_name} (Avail: {item.current_quantity})</span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-warning" />
                    <CardTitle className="font-header text-lg font-semibold uppercase tracking-wider">Damage Metrics</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Quantity Lost */}
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Quantity Lost</Label>
                      <div className="flex items-center gap-3">
                        <Input 
                          type="number" 
                          min="0" 
                          step="0.001" 
                          className="h-11 bg-muted/30 border-input px-4 font-semibold text-lg"
                          value={formState.quantityLost} 
                          onChange={(e) => handleFormFieldChange('quantityLost', e.target.value)}
                          disabled={!formState.itemId || isSubmitting}
                          placeholder="0.00"
                        />
                        {previewMetrics.measurementUnit && (
                          <div className="flex h-11 min-w-[60px] items-center justify-center rounded-md border border-border bg-muted/50 px-3 text-sm font-bold text-muted-foreground uppercase">
                            {previewMetrics.measurementUnit}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Date of Damage */}
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Date of Damage</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            variant="outline" 
                            disabled={isSubmitting}
                            className="h-11 w-full justify-start bg-muted/30 border-input px-4 text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                            {formState.damageDate ? formState.damageDate : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 border-border bg-card" align="start">
                          <Calendar
                            mode="single"
                            selected={displayDateObj}
                            onSelect={handleDateSelect}
                            initialFocus
                            className="rounded-md border-0"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    <CardTitle className="font-header text-lg font-semibold uppercase tracking-wider">Context & Accountability</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Primary Reason */}
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Primary Reason</Label>
                      <Select 
                        value={formState.reason} 
                        onValueChange={(val) => handleFormFieldChange('reason', val)}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="h-11 bg-muted/30 border-input px-4">
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {REASON_OPTIONS.map(opt => (
                            <SelectItem key={opt} value={opt} className="cursor-pointer">{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Responsible Employee */}
                    <div className="space-y-3">
                      <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Responsible Employee</Label>
                      <Select 
                        value={formState.responsibleEmployeeId} 
                        onValueChange={(val) => handleFormFieldChange('responsibleEmployeeId', val)}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="h-11 bg-muted/30 border-input px-4">
                          <SelectValue placeholder="Assign responsible staff" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NONE" className="italic text-muted-foreground">-- No specific personnel --</SelectItem>
                          {employees.map(emp => (
                            <SelectItem key={emp.employee_id} value={emp.employee_id} className="cursor-pointer">
                              <span className="font-medium">{emp.employee_code}</span> - {emp.full_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-muted-foreground uppercase tracking-tight">Additional Notes</Label>
                    <Textarea 
                      value={formState.notes}
                      onChange={(e) => handleFormFieldChange('notes', e.target.value)}
                      placeholder="Enter detailed incident description or root cause analysis..."
                      disabled={isSubmitting}
                      className="min-h-[120px] bg-muted/30 border-input px-4 py-3 resize-none focus:ring-primary"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Column B: Live Impact Analysis (Right Side Sidebar) */}
            <aside className="lg:col-span-4 space-y-6 sticky top-8">
              {/* Financial Impact Preview */}
              <Card className="border-border bg-card shadow-md overflow-hidden">
                <CardHeader className="bg-secondary/20 border-b border-border py-4">
                  <CardTitle className="font-header text-sm font-bold uppercase tracking-widest text-muted-foreground">Cost Deduction Analysis</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Current Unit Value</span>
                    <span className="font-mono font-bold text-foreground">{previewMetrics.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm font-bold uppercase text-foreground">Total Financial Loss</span>
                    <Badge className={cn(
                      "text-lg px-3 py-1 font-mono",
                      previewMetrics.costImpact > 0 ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"
                    )}>
                      {previewMetrics.costImpact.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Badge>
                  </div>
                  <div className="rounded bg-muted/30 p-3 border border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground italic">
                      <Info className="h-3 w-3" />
                      Calculated based on current weighted average cost.
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Inventory Trajectory */}
              <Card className="border-border bg-card shadow-md overflow-hidden">
                <CardHeader className="bg-secondary/20 border-b border-border py-4">
                  <CardTitle className="font-header text-sm font-bold uppercase tracking-widest text-muted-foreground">Stock Level Projection</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase">Current Stock</p>
                      <p className="text-xl font-bold font-mono">{previewMetrics.currentStock}</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-xs text-muted-foreground uppercase">Projected Post</p>
                      <p className={cn(
                        "text-xl font-bold font-mono",
                        previewMetrics.showLowStockWarning ? "text-destructive" : "text-success"
                      )}>
                        {previewMetrics.projectedStock.toFixed(3)}
                      </p>
                    </div>
                  </div>

                  {previewMetrics.showLowStockWarning && (
                    <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 mt-2">
                      <ShieldAlert className="h-4 w-4" />
                      <AlertTitle className="text-xs font-bold uppercase">Low Stock Warning</AlertTitle>
                      <AlertDescription className="text-xs opacity-90">
                        This operation will trigger a critical inventory threshold alert.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              {/* Audit & System Actions */}
              <Card className="border-border bg-card shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="font-header text-sm font-bold uppercase tracking-widest text-muted-foreground">Audit & Governance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className="bg-blue-900/10 border-blue-900/30">
                    <AlertCircle className="h-4 w-4 text-primary" />
                    <AlertTitle className="text-xs font-bold uppercase text-primary">System Notice</AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed">
                      This action is <span className="text-foreground font-bold underline">irreversible</span>. Stock will be instantly deducted and a <span className="font-mono text-primary font-bold">DAMAGE</span> movement record generated.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2">
                    <Button 
                      variant="ghost" 
                      onClick={onViewList}
                      className="w-full justify-between text-xs font-semibold hover:bg-accent h-9 px-3 group"
                    >
                      <span className="flex items-center gap-2">
                        <Package className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                        View Recent Damage Records
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={onViewLogs}
                      className="w-full justify-between text-xs font-semibold hover:bg-accent h-9 px-3 group"
                    >
                      <span className="flex items-center gap-2">
                        <History className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                        Inventory Movement Logs
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
