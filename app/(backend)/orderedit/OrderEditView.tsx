'use client'

import React from 'react'
import { 
  ChevronLeft, 
  Save, 
  X, 
  Plus, 
  Trash2, 
  AlertCircle, 
  Info,
  Calendar,
  User,
  CreditCard,
  FileText
} from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import type { OrderEditState, OrderEditHandlers } from '@/backend/hooks/useOrderEdit'

interface Props {
  state: OrderEditState
  handlers: OrderEditHandlers
}

export const OrderEditView = ({ state, handlers }: Props) => {
  const { 
    loading, 
    saving, 
    orderData, 
    customers, 
    products, 
    formState, 
    isEditable, 
    selectedCustomer, 
    financialTotals,
    orderStatusLabels,
    paymentStatusLabels
  } = state;

  const {
    handleFormChange,
    handleItemChange,
    handleAddItem,
    handleRemoveItem,
    handleSave,
    handleCancel
  } = handlers;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-body animate-pulse">Loading order data...</p>
        </div>
      </div>
    );
  }

  if (!orderData || !formState) {
    return (
      <div className="container mx-auto px-8 py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Order data could not be loaded. Please try again or contact support.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen font-body text-foreground">
      {/* 1. Page Header Area */}
      <section data-controller-name="Order Header Navigation" className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col gap-4">
            {/* Breadcrumb - Static */}
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Order List</span>
              <span>/</span>
              <span className="text-foreground">Edit Order {orderData.order_code}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleCancel}
                  className="rounded-full hover:bg-secondary hover:text-secondary-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-header font-bold flex items-center gap-3">
                    Edit Sales Order
                    <span className="text-primary font-mono text-xl">#{orderData.order_code}</span>
                  </h1>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="outline" className="bg-info text-info-foreground border-none">
                      {orderStatusLabels[orderData.status]}
                    </Badge>
                    <Badge variant="outline" className="bg-secondary text-secondary-foreground border-border">
                      {paymentStatusLabels[orderData.payment_status]}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button 
                  variant="secondary" 
                  onClick={handleCancel} 
                  className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
                <Button 
                  variant="default" 
                  onClick={handleSave} 
                  disabled={!isEditable || saving}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                >
                  {saving ? (
                    <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Warning Banner */}
      {!isEditable && (
        <section data-controller-name="Read Only Notice" className="bg-warning/10 border-b border-warning/20">
          <div className="container mx-auto px-8 py-3">
            <Alert className="bg-transparent border-none p-0 text-warning-foreground">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertTitle className="text-warning font-bold">Read-Only Mode</AlertTitle>
              <AlertDescription className="text-warning/90">
                This order is currently in <strong>{orderStatusLabels[orderData.status]}</strong> status. 
                Changes are disabled for historical integrity.
              </AlertDescription>
            </Alert>
          </div>
        </section>
      )}

      <div className="container mx-auto px-8 py-8 flex flex-col gap-8">
        
        {/* Module A: Order Information & Customer Context */}
        <section data-controller-name="Order Information Module">
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border py-4">
              <CardTitle className="text-lg font-header flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Order Context
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" /> Customer
                  </label>
                  <Select 
                    value={formState.customer_id} 
                    onValueChange={(val) => handleFormChange('customer_id', val)}
                    disabled={!isEditable}
                  >
                    <SelectTrigger className="bg-background border-input focus:ring-primary h-10 px-3">
                      <SelectValue placeholder="Select Customer" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md">
                      {customers.map(c => (
                        <SelectItem key={c.customer_id} value={c.customer_id} className="focus:bg-accent focus:text-accent-foreground cursor-pointer">
                          {c.customer_code} - {c.customer_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Order Date
                  </label>
                  <Input 
                    type="date" 
                    value={formState.order_date} 
                    onChange={(e) => handleFormChange('order_date', e.target.value)} 
                    disabled={!isEditable} 
                    className="bg-background border-input focus:ring-primary h-10 px-3"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Delivery Date
                  </label>
                  <Input 
                    type="date" 
                    value={formState.delivery_date || ''} 
                    onChange={(e) => handleFormChange('delivery_date', e.target.value)} 
                    disabled={!isEditable} 
                    className="bg-background border-input focus:ring-primary h-10 px-3"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-muted-foreground flex items-center gap-1">
                    <FileText className="h-3 w-3" /> Invoice Number
                  </label>
                  <Input 
                    type="text" 
                    placeholder="Enter INV #"
                    value={formState.invoice_number || ''} 
                    onChange={(e) => handleFormChange('invoice_number', e.target.value)} 
                    disabled={!isEditable} 
                    className="bg-background border-input focus:ring-primary h-10 px-3"
                  />
                </div>
              </div>

              {/* Customer Quick Info Panel */}
              <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Customer Balance</span>
                  <span className={`text-lg font-mono font-bold ${selectedCustomer && selectedCustomer.remaining_balance > 0 ? 'text-destructive' : 'text-success'}`}>
                    {selectedCustomer?.remaining_balance?.toLocaleString() ?? '0.00'}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Customer Category</span>
                  <Badge variant="secondary" className="w-fit bg-slate-800 text-slate-300">
                    {selectedCustomer?.category ?? 'UNASSIGNED'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Line Items Matrix */}
        <section data-controller-name="Order Items Table">
          <Card className="border-border bg-card overflow-hidden">
            <CardHeader className="border-b border-border flex flex-row items-center justify-between py-4">
              <CardTitle className="text-lg font-header flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Line Items
              </CardTitle>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleAddItem} 
                disabled={!isEditable}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Product
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-[30%]">Product</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                    <TableHead className="w-[100px] text-right">Qty</TableHead>
                    <TableHead className="w-[140px] text-right">Unit Price</TableHead>
                    <TableHead className="w-[120px] text-right">Discount</TableHead>
                    <TableHead className="w-[120px] text-right">Tax</TableHead>
                    <TableHead className="text-right">Line Total</TableHead>
                    <TableHead className="w-[80px] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {formState.items.map((item, index) => {
                    const selectedProduct = products.find(p => p.product_id === item.product_id);
                    const lineTotal = (item.quantity * item.unit_price) - item.discount_amount + item.tax_amount;

                    return (
                      <TableRow key={index} className="border-border hover:bg-muted/20 transition-colors">
                        <TableCell className="py-3">
                          <Select 
                            value={item.product_id} 
                            onValueChange={(val) => handleItemChange(index, 'product_id', val)}
                            disabled={!isEditable}
                          >
                            <SelectTrigger className="bg-background h-9 px-3">
                              <SelectValue placeholder="Search product..." />
                            </SelectTrigger>
                            <SelectContent className="bg-popover rounded-md">
                              {products.map(p => (
                                <SelectItem key={p.product_id} value={p.product_id} className="focus:bg-accent">
                                  {p.product_code} - {p.product_name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-right font-mono text-muted-foreground text-sm">
                          {selectedProduct ? selectedProduct.stock_quantity.toLocaleString() : '-'}
                        </TableCell>
                        <TableCell className="py-3">
                          <Input 
                            type="number" 
                            min="1"
                            value={item.quantity} 
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            disabled={!isEditable}
                            className="bg-background text-right h-9 px-2"
                          />
                        </TableCell>
                        <TableCell className="py-3">
                          <Input 
                            type="number" 
                            min="0"
                            step="0.01"
                            value={item.unit_price} 
                            onChange={(e) => handleItemChange(index, 'unit_price', e.target.value)}
                            disabled={!isEditable}
                            className="bg-background text-right h-9 px-2"
                          />
                        </TableCell>
                        <TableCell className="py-3">
                          <Input 
                            type="number" 
                            min="0"
                            step="0.01"
                            value={item.discount_amount} 
                            onChange={(e) => handleItemChange(index, 'discount_amount', e.target.value)}
                            disabled={!isEditable}
                            className="bg-background text-right h-9 px-2 text-warning-foreground"
                          />
                        </TableCell>
                        <TableCell className="py-3">
                          <Input 
                            type="number" 
                            min="0"
                            step="0.01"
                            value={item.tax_amount} 
                            onChange={(e) => handleItemChange(index, 'tax_amount', e.target.value)}
                            disabled={!isEditable}
                            className="bg-background text-right h-9 px-2"
                          />
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold py-3 px-4">
                          {lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-center py-3">
                          <Button 
                            variant="destructive" 
                            size="icon" 
                            onClick={() => handleRemoveItem(index)}
                            disabled={!isEditable}
                            className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {formState.items.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={8} className="h-24 text-center text-muted-foreground font-body italic bg-muted/5">
                        No items added to this order. Click "Add Product" to begin.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* Module C: Summary, Financials & Notes */}
        <section data-controller-name="Order Summarization" className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
          
          {/* Notes Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border bg-card">
              <CardHeader className="py-4">
                <CardTitle className="text-sm font-header text-muted-foreground uppercase tracking-widest">Order Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Order Notes (Customer Facing)</label>
                  <Textarea 
                    placeholder="Terms or delivery instructions to be printed on invoice..."
                    value={formState.notes || ''}
                    onChange={(e) => handleFormChange('notes', e.target.value)}
                    disabled={!isEditable}
                    className="min-h-[100px] bg-background border-input focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-1">
                    Internal Memo <Badge variant="outline" className="text-[10px] py-0 px-1 border-muted">Staff Only</Badge>
                  </label>
                  <Textarea 
                    placeholder="Confidential factory notes, shipping overrides..."
                    value={formState.internal_memo || ''}
                    onChange={(e) => handleFormChange('internal_memo', e.target.value)}
                    disabled={!isEditable}
                    className="min-h-[100px] bg-muted/30 border-input focus:ring-primary"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Financials Column */}
          <div className="lg:col-span-1">
            <Card className="border-primary/20 bg-card border shadow-md h-full">
              <CardHeader className="border-b border-border bg-muted/20 py-4">
                <CardTitle className="text-lg font-header flex items-center gap-2">
                  Financial Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Subtotal Amount</span>
                    <span className="font-mono">{financialTotals.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Total Discount</span>
                    <span className="font-mono text-warning">-{financialTotals.discount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Total Tax</span>
                    <span className="font-mono">{financialTotals.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  
                  <Separator className="bg-border" />
                  
                  <div className="flex justify-between items-center py-2">
                    <span className="font-bold text-lg">Grand Total</span>
                    <span className="text-2xl font-mono font-bold text-primary">
                      {financialTotals.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border mt-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Paid Amount</span>
                      <span className="font-mono text-success">{financialTotals.paid.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 px-4 rounded-md bg-destructive/10 border border-destructive/20">
                      <span className="font-bold text-destructive">Remaining Balance</span>
                      <span className="font-mono font-bold text-destructive">
                        {financialTotals.remaining.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button 
                    variant="default" 
                    className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={handleSave}
                    disabled={!isEditable || saving}
                  >
                    {saving ? 'Processing...' : 'Confirm & Save Order'}
                  </Button>
                  <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-tighter">
                    Last modified on {new Date().toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
