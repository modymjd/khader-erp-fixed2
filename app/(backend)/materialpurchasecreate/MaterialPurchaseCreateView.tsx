'use client'

import React from 'react'
import { 
  ChevronRight, 
  Plus, 
  Trash2, 
  Info, 
  Calendar as CalendarIcon, 
  CreditCard, 
  Receipt, 
  FileText 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type { 
  MaterialPurchaseCreateState, 
  MaterialPurchaseCreateHandlers, 
  LocalPurchaseItem 
} from '@/backend/hooks/useMaterialPurchaseCreate'
import type { PaymentMethodType } from '@/backend/actions/MaterialPurchaseCreate'

interface Props {
  state: MaterialPurchaseCreateState
  handlers: MaterialPurchaseCreateHandlers
}

export const MaterialPurchaseCreateView = ({ state, handlers }: Props) => {
  const {
    supplierOptions,
    rawMaterialOptions,
    loadingOptions,
    isSubmitting,
    supplierId,
    purchaseDate,
    notes,
    items,
    paymentMethod,
    paymentDate,
    paymentReference,
    paymentNotes,
    paidAmountStr,
    derivedCalculations,
    PAYMENT_METHOD_LABELS,
    PAYMENT_STATUS_LABELS
  } = state

  if (loadingOptions) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="font-header text-lg font-semibold text-muted-foreground animate-pulse">Initializing ERP Matrix...</p>
        </div>
      </div>
    )
  }

  // Helper for Status Badges
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'FULLY_PAID': return 'bg-success text-success-foreground hover:bg-success/90'
      case 'PARTIALLY_PAID': return 'bg-warning text-warning-foreground hover:bg-warning/90'
      case 'UNPAID': return 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Header & Action Bar */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50" data-controller-name="Page Navigation">
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Purchases</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary/80">New Material Purchase</span>
            </nav>
            <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
              Create Material Purchase
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              onClick={handlers.onCancel}
              disabled={isSubmitting}
              className="h-10 px-6 font-semibold transition-all hover:bg-secondary hover:text-secondary-foreground"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.handlePostPurchase} 
              disabled={isSubmitting}
              className="h-10 px-8 font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              {isSubmitting ? 'Processing...' : 'Post Purchase'}
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-8">
        
        {/* Module A: General Information */}
        <section className="w-full" data-controller-name="Purchase Metadata">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardHeader className="border-b border-border/50 bg-muted/30 py-4">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-primary" />
                <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Purchase Details</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-muted-foreground uppercase">Purchase Code</Label>
                  <Input 
                    disabled 
                    placeholder="Auto-generated upon save" 
                    value="" 
                    className="h-10 bg-muted/50 border-dashed cursor-not-allowed opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-muted-foreground uppercase">Supplier</Label>
                  <Select value={supplierId} onValueChange={handlers.setSupplierId}>
                    <SelectTrigger className="h-10 border-input focus:ring-primary">
                      <SelectValue placeholder="Select a supplier" />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border">
                      {supplierOptions.map(opt => (
                        <SelectItem key={opt.supplier_id} value={opt.supplier_id} className="rounded-none focus:bg-accent focus:text-accent-foreground">
                          {opt.supplier_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-muted-foreground uppercase">Purchase Date</Label>
                  <div className="relative">
                    <Input 
                      type="date" 
                      value={purchaseDate} 
                      onChange={(e) => handlers.setPurchaseDate(e.target.value)} 
                      className="h-10 pl-10 focus:ring-primary"
                    />
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="md:col-span-3 space-y-2">
                  <Label className="text-xs font-bold text-muted-foreground uppercase">Notes</Label>
                  <Textarea 
                    value={notes} 
                    onChange={(e) => handlers.setNotes(e.target.value)} 
                    placeholder="Enter strategic purchase notes or terms..." 
                    className="min-h-[80px] resize-none focus:ring-primary"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Purchase Items Grid */}
        <section className="w-full" data-controller-name="Inventory Selection">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardHeader className="border-b border-border/50 bg-muted/30 flex flex-row items-center justify-between py-4">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-primary" />
                <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Raw Materials Matrix</CardTitle>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlers.handleAddItem}
                className="h-9 gap-2 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground font-bold"
              >
                <Plus className="h-4 w-4" /> Add Item
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/20">
                    <TableRow className="hover:bg-transparent border-b border-border">
                      <TableHead className="w-12 text-center text-xs font-bold uppercase py-4">#</TableHead>
                      <TableHead className="min-w-[250px] text-xs font-bold uppercase">Raw Material</TableHead>
                      <TableHead className="w-24 text-xs font-bold uppercase text-center">Unit</TableHead>
                      <TableHead className="w-32 text-xs font-bold uppercase">Quantity</TableHead>
                      <TableHead className="w-32 text-xs font-bold uppercase">Unit Price</TableHead>
                      <TableHead className="w-32 text-xs font-bold uppercase text-right">Line Total</TableHead>
                      <TableHead className="w-20 text-center text-xs font-bold uppercase">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic bg-muted/5">
                          <div className="flex flex-col items-center gap-2">
                            <Info className="h-6 w-6 opacity-20" />
                            <span>No materials added. Click "+ Add Item" to populate the matrix.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      items.map((item: LocalPurchaseItem, index) => {
                        const selectedMaterial = rawMaterialOptions.find(m => m.raw_material_id === item.rawMaterialId)
                        const unitText = selectedMaterial ? selectedMaterial.measurement_unit : '-'
                        const lineTotal = (Number(item.quantityStr || 0) * Number(item.unitPriceStr || 0)).toFixed(2)

                        return (
                          <TableRow key={item.id} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
                            <TableCell className="text-center font-mono text-xs text-muted-foreground">{index + 1}</TableCell>
                            <TableCell>
                              <Select 
                                value={item.rawMaterialId} 
                                onValueChange={(val) => handlers.handleItemChange(item.id, 'rawMaterialId', val)}
                              >
                                <SelectTrigger className="h-9 border-input focus:ring-primary w-full">
                                  <SelectValue placeholder="Select Material" />
                                </SelectTrigger>
                                <SelectContent className="rounded-none">
                                  {rawMaterialOptions.map(opt => (
                                    <SelectItem key={opt.raw_material_id} value={opt.raw_material_id} className="rounded-none">
                                      {opt.raw_material_name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant="outline" className="rounded-sm font-mono border-muted-foreground/20 text-muted-foreground">
                                {unitText}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Input 
                                type="number" 
                                min="0" 
                                step="0.001" 
                                value={item.quantityStr} 
                                onChange={(e) => handlers.handleItemChange(item.id, 'quantityStr', e.target.value)} 
                                className="h-9 px-3 font-mono text-right focus:ring-primary"
                              />
                            </TableCell>
                            <TableCell>
                              <Input 
                                type="number" 
                                min="0" 
                                step="0.01" 
                                value={item.unitPriceStr} 
                                onChange={(e) => handlers.handleItemChange(item.id, 'unitPriceStr', e.target.value)} 
                                className="h-9 px-3 font-mono text-right focus:ring-primary"
                              />
                            </TableCell>
                            <TableCell className="text-right font-mono font-bold text-primary">
                              {lineTotal}
                            </TableCell>
                            <TableCell className="text-center">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => handlers.handleRemoveItem(item.id)}
                                className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                  <TableFooter className="bg-muted/30">
                    <TableRow>
                      <TableCell colSpan={3} className="py-4 px-6">
                        <div className="flex gap-8 text-xs font-bold uppercase text-muted-foreground">
                          <div>Total Items: <span className="text-foreground font-mono">{derivedCalculations.totalItems}</span></div>
                          <div>Total Quantity: <span className="text-foreground font-mono">{derivedCalculations.totalQuantity.toFixed(3)}</span></div>
                        </div>
                      </TableCell>
                      <TableCell colSpan={4} className="text-right py-4 px-8">
                        <span className="text-xs font-bold uppercase text-muted-foreground mr-4">Grand Subtotal:</span>
                        <span className="text-xl font-header font-bold text-foreground">
                          ${derivedCalculations.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module C: Financial Settlement */}
        <section className="w-full" data-controller-name="Financial Settlement">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardHeader className="border-b border-border/50 bg-muted/30 py-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <CardTitle className="font-header text-lg font-bold uppercase tracking-wide">Payment & Settlement</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
                
                {/* Left Panel: Payment Entry */}
                <div className="p-6 space-y-6 bg-muted/5">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary/60" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Entry Details</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Payment Method</Label>
                      <Select value={paymentMethod} onValueChange={(val: PaymentMethodType) => handlers.setPaymentMethod(val)}>
                        <SelectTrigger className="h-10 border-input">
                          <SelectValue placeholder="Select Method" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethodType[]).map(key => (
                            <SelectItem key={key} value={key} className="rounded-none">
                              {PAYMENT_METHOD_LABELS[key]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Payment Date</Label>
                      <Input 
                        type="date" 
                        value={paymentDate} 
                        onChange={(e) => handlers.setPaymentDate(e.target.value)} 
                        className="h-10 focus:ring-primary"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Reference #</Label>
                      <Input 
                        value={paymentReference} 
                        onChange={(e) => handlers.setPaymentReference(e.target.value)} 
                        placeholder="Transaction ID / Cheque No / Wire Reference" 
                        className="h-10 font-mono focus:ring-primary"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label className="text-xs font-bold text-muted-foreground uppercase">Payment Notes</Label>
                      <Textarea 
                        value={paymentNotes} 
                        onChange={(e) => handlers.setPaymentNotes(e.target.value)} 
                        placeholder="Additional settlement remarks..."
                        className="min-h-[100px] resize-none focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Panel: Financial Summary */}
                <div className="p-8 flex flex-col justify-between bg-card">
                  <div className="space-y-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Receipt className="h-4 w-4 text-primary/60" />
                      <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Financial Summary</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-y-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Gross Total</span>
                        <span className="text-2xl font-mono font-medium">${derivedCalculations.subtotal.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Settlement Status</span>
                        <div className="mt-1">
                          <Badge className={`px-3 py-1 text-xs font-bold tracking-tight rounded-sm ${getStatusVariant(derivedCalculations.paymentStatus)}`}>
                            {PAYMENT_STATUS_LABELS[derivedCalculations.paymentStatus]}
                          </Badge>
                        </div>
                      </div>

                      <div className="col-span-2 space-y-3 pt-4 border-t border-border/40">
                        <Label className="text-xs font-bold text-primary uppercase">Paid Amount Input</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-muted-foreground">$</span>
                          <Input 
                            type="number" 
                            min="0" 
                            step="0.01" 
                            value={paidAmountStr} 
                            onChange={(e) => handlers.setPaidAmountStr(e.target.value)} 
                            className="h-14 pl-8 text-2xl font-mono font-bold bg-primary/5 border-primary/20 focus:ring-primary focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-destructive/5 border border-destructive/20 rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-destructive-foreground uppercase">Remaining Balance</span>
                      <span className="text-3xl font-mono font-black text-destructive-foreground">
                        ${derivedCalculations.remainingAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* 4. Bottom Action Bar (Fixed) */}
      <footer className="w-full border-t border-border bg-card py-6 mt-12 shadow-[0_-4px_10px_rgba(0,0,0,0.3)]">
        <div className="container mx-auto px-8 flex justify-end items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={handlers.onCancel}
            disabled={isSubmitting}
            className="h-11 px-8 font-semibold text-muted-foreground hover:bg-muted"
          >
            Discard Draft
          </Button>
          <Button 
            onClick={handlers.handlePostPurchase} 
            disabled={isSubmitting}
            className="h-11 px-12 font-black uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-all active:scale-95"
          >
            {isSubmitting ? 'Confirming Transaction...' : 'Post Purchase to Ledger'}
          </Button>
        </div>
      </footer>
    </div>
  )
}
