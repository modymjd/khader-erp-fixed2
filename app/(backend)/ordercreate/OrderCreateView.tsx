'use client'

import React from 'react'
import { 
  Save, 
  Send, 
  X, 
  Plus, 
  Trash2, 
  ChevronRight, 
  CreditCard, 
  Receipt, 
  Package, 
  Info,
  CalendarDays
} from 'lucide-react'
import type { PaymentMethod } from '@/backend/actions/OrderCreate'
import type { OrderCreateState, OrderCreateHandlers } from '@/backend/hooks/useOrderCreate'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from "@/components/ui/table"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Props {
  state: OrderCreateState
  handlers: OrderCreateHandlers
}

/**
 * Industrial Dark ERP - Order Create View
 * Built for high density, technical precision, and rapid data entry.
 */
export const OrderCreateView = ({ state, handlers }: Props) => {
  if (state.isInitializing) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-muted-foreground animate-pulse font-body">
        <Info className="mr-2 h-5 w-5" />
        Initializing Industrial Control Systems...
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background font-body text-foreground pb-20">
      {/* 🟢 Sticky Global Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md" data-controller-name="Global Order Toolbar">
        <div className="container mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex flex-col">
            {/* Breadcrumbs - No hover as per constraints */}
            <nav className="flex items-center text-xs text-muted-foreground mb-0.5">
              <span>Orders</span>
              <ChevronRight className="h-3 w-3 mx-1" />
              <span>Create New Order</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold font-header tracking-tight">Create Sales Order</h1>
              <Badge variant="secondary" className="bg-info text-info-foreground hover:bg-info/90 px-2 py-0 h-5 text-[10px] uppercase font-bold tracking-widest border-none">
                DRAFT
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handlers.handleCancel} 
              disabled={state.isSaving}
              className="h-9 border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <X className="mr-2 h-4 w-4" /> Cancel
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handlers.handleSave(false)} 
              disabled={state.isSaving}
              className="h-9 border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <Save className="mr-2 h-4 w-4" /> Save Draft
            </Button>
            <Button 
              variant="default" 
              size="sm"
              onClick={() => handlers.handleSave(true)} 
              disabled={state.isSaving}
              className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs"
            >
              <Send className="mr-2 h-4 w-4" /> Submit Order
            </Button>
          </div>
        </div>
      </header>

      {/* 🟢 Main Content Area */}
      <div className="container mx-auto px-8 py-8 space-y-8">
        
        {/* 1️⃣ Master Data Section */}
        <section data-controller-name="Customer & Order Header">
          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="border-b bg-muted/30 py-4">
              <CardTitle className="text-sm font-semibold font-header uppercase tracking-wider flex items-center gap-2">
                <Receipt className="h-4 w-4 text-primary" />
                Customer & Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Customer */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Customer Entity</Label>
                  <Select value={state.customerId} onValueChange={handlers.setCustomerId}>
                    <SelectTrigger className="h-10 bg-muted/50 border-input focus:ring-ring">
                      <SelectValue placeholder="Identify Customer..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border">
                      {state.customerOptions.map(c => (
                        <SelectItem key={c.customer_id} value={c.customer_id} className="rounded-md">
                          {c.customer_name} <span className="ml-2 text-[10px] opacity-50">[{c.customer_code}]</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Order Date */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Placement Date</Label>
                  <Input 
                    type="date" 
                    className="h-10 px-3 bg-muted/50 border-input focus:ring-ring"
                    value={state.orderDate} 
                    onChange={e => handlers.setOrderDate(e.target.value)} 
                  />
                </div>

                {/* Delivery Date */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Delivery Commitment</Label>
                  <Input 
                    type="date" 
                    className="h-10 px-3 bg-muted/50 border-input focus:ring-ring"
                    value={state.deliveryDate} 
                    onChange={e => handlers.setDeliveryDate(e.target.value)} 
                  />
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <Label className="text-xs font-medium text-muted-foreground">Logistics & Order Notes</Label>
                <Textarea 
                  className="min-h-[80px] px-3 py-2 bg-muted/50 border-input focus:ring-ring resize-none"
                  value={state.notes} 
                  onChange={e => handlers.setNotes(e.target.value)} 
                  placeholder="Enter specific handling instructions or internal notes..."
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2️⃣ Product Lines Matrix */}
        <section data-controller-name="Product Line Items">
          <Card className="border-border bg-card shadow-xs">
            <CardHeader className="border-b bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold font-header uppercase tracking-wider flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                Product Line Matrix
              </CardTitle>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlers.handleAddItem}
                className="h-8 text-xs font-semibold bg-secondary hover:bg-accent border-border"
              >
                <Plus className="mr-1 h-3.5 w-3.5" /> Add Row
              </Button>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table className="border-collapse">
                <TableHeader className="bg-muted/20">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground py-3 pl-6">SKU / Product Selection</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground w-[120px]">Quantity</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground w-[140px]">Unit Price</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground w-[120px]">Discount</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground w-[120px]">Tax</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-right w-[150px]">Line Total</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-center w-[80px]">Ops</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.items.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic font-body">
                        Zero line items present. Use "Add Row" to initialize order entries.
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.items.map((item) => {
                      const lineTotal = (item.quantity * item.unit_price) - item.discount_amount + item.tax_amount;
                      return (
                        <TableRow key={item.local_id} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
                          <TableCell className="pl-6 py-2">
                            <Select 
                              value={item.product_id} 
                              onValueChange={(val) => handlers.handleItemChange(item.local_id, 'product_id', val)}
                            >
                              <SelectTrigger className="h-9 bg-transparent border-input focus:ring-ring">
                                <SelectValue placeholder="Select SKU..." />
                              </SelectTrigger>
                              <SelectContent className="rounded-md border-border">
                                {state.productOptions.map(p => (
                                  <SelectItem key={p.product_id} value={p.product_id} className="rounded-md">
                                    <div className="flex justify-between w-full gap-4">
                                      <span>{p.product_name}</span>
                                      <span className="text-[10px] text-muted-foreground">STK: {p.available_quantity}</span>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              className="h-9 px-3 bg-transparent border-input focus:ring-ring text-sm"
                              value={item.quantity} 
                              onChange={e => handlers.handleItemChange(item.local_id, 'quantity', parseFloat(e.target.value) || 0)} 
                            />
                          </TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              className="h-9 px-3 bg-transparent border-input focus:ring-ring text-sm"
                              value={item.unit_price} 
                              onChange={e => handlers.handleItemChange(item.local_id, 'unit_price', parseFloat(e.target.value) || 0)} 
                            />
                          </TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              className="h-9 px-3 bg-transparent border-input focus:ring-ring text-sm"
                              value={item.discount_amount} 
                              onChange={e => handlers.handleItemChange(item.local_id, 'discount_amount', parseFloat(e.target.value) || 0)} 
                            />
                          </TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              className="h-9 px-3 bg-transparent border-input focus:ring-ring text-sm"
                              value={item.tax_amount} 
                              onChange={e => handlers.handleItemChange(item.local_id, 'tax_amount', parseFloat(e.target.value) || 0)} 
                            />
                          </TableCell>
                          <TableCell className="text-right font-medium pr-4">
                            {lineTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell className="text-center">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handlers.handleRemoveItem(item.local_id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* 3️⃣ Payment & Financial Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" data-controller-name="Payment & Financial Summary">
          
          {/* Left: Payment Form */}
          <Card className="lg:col-span-2 border-border bg-card shadow-xs h-fit">
            <CardHeader className="border-b bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold font-header uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-primary" />
                Initial Payment Protocol
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Label htmlFor="payment-toggle" className="text-xs font-medium cursor-pointer">Record Transaction</Label>
                <Switch 
                  id="payment-toggle"
                  checked={state.recordPayment} 
                  onCheckedChange={handlers.setRecordPayment} 
                />
              </div>
            </CardHeader>
            <CardContent className={`p-6 transition-all duration-300 ${state.recordPayment ? 'opacity-100' : 'opacity-40 pointer-events-none grayscale'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Paid Amount</Label>
                  <Input 
                    type="number" 
                    className="h-10 px-3 bg-muted/50 border-input focus:ring-ring"
                    value={state.paidAmount} 
                    onChange={e => handlers.setPaidAmount(parseFloat(e.target.value) || 0)} 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Settlement Method</Label>
                  <Select value={state.paymentMethod} onValueChange={(val: PaymentMethod) => handlers.setPaymentMethod(val)}>
                    <SelectTrigger className="h-10 bg-muted/50 border-input focus:ring-ring">
                      <SelectValue placeholder="Select Method..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border">
                      {(Object.keys(state.paymentMethodLabels) as PaymentMethod[]).map(method => (
                        <SelectItem key={method} value={method} className="rounded-md">
                          {state.paymentMethodLabels[method]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground">Reference / Transaction ID</Label>
                  <Input 
                    type="text" 
                    className="h-10 px-3 bg-muted/50 border-input focus:ring-ring"
                    placeholder="Bank reference, check number, or transfer hash..."
                    value={state.reference} 
                    onChange={e => handlers.setReference(e.target.value)} 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: Totals Sidebar */}
          <Card className="border-border bg-muted/10 shadow-xs h-fit">
            <CardHeader className="border-b bg-muted/30 py-4">
              <CardTitle className="text-sm font-semibold font-header uppercase tracking-wider flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" />
                Financial Audit
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{state.totals.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Adjustments (Disc.)</span>
                  <span className="font-medium text-destructive">-{state.totals.discount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax Aggregation</span>
                  <span className="font-medium text-foreground">{state.totals.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
              
              <Separator className="bg-border" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-base font-header font-bold text-foreground">Grand Total</span>
                  <span className="text-2xl font-header font-bold text-primary">
                    {state.totals.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4 space-y-2 border border-border/50">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                    <span className="text-muted-foreground">Paid to Date</span>
                    <span className="text-success">{state.paidAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                    <span className="text-muted-foreground">Remaining Balance</span>
                    <span className="text-foreground">{state.totals.remainingBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button 
                  className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs"
                  onClick={() => handlers.handleSave(true)}
                  disabled={state.isSaving}
                >
                  Confirm & Finalize Order
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </main>
  );
}
