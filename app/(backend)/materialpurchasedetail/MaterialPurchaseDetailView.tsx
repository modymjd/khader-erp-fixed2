'use client'

import React from 'react'
import { 
  Printer, 
  Wallet, 
  ArrowRight, 
  ChevronRight, 
  History, 
  Package, 
  User, 
  Info, 
  FileText, 
  Activity 
} from 'lucide-react'
import type { PaymentMethod } from '@/backend/actions/MaterialPurchaseDetail'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { 
  type MaterialPurchaseDetailState, 
  type MaterialPurchaseDetailHandlers,
  PAYMENT_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  SUPPLIER_STATUS_LABELS
} from '@/backend/hooks/useMaterialPurchaseDetail'

interface Props {
  state: MaterialPurchaseDetailState;
  handlers: MaterialPurchaseDetailHandlers;
}

/**
 * MaterialPurchaseDetailView
 * 
 * Optimized for Industrial Dark ERP Design. 
 * Follows strict layout discipline, semantic contrast, and industrial typography.
 */
export const MaterialPurchaseDetailView = ({ state, handlers }: Props) => {
  const { loading, submitting, data, isPaymentModalOpen, paymentForm } = state;

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="font-body text-sm text-muted-foreground animate-pulse">Loading purchase details...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="font-header text-2xl font-bold text-foreground">Purchase Not Found</h2>
          <p className="font-body text-muted-foreground mt-2">The requested material purchase record could not be loaded or does not exist.</p>
        </div>
      </div>
    );
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'FULLY_PAID': return 'bg-success text-success-foreground hover:bg-success/90';
      case 'PARTIALLY_PAID': return 'bg-warning text-warning-foreground hover:bg-warning/90';
      default: return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
    }
  };

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Global Page Header */}
      <section data-controller-name="Page Navigation Header" className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <nav className="flex items-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-wider">
                <span>Material Purchases</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">Detail</span>
              </nav>
              <div className="flex items-center gap-4">
                <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
                  {data.purchase_code}
                </h1>
                <Badge className={`${getStatusVariant(data.payment_status)} px-3 py-1 font-semibold`}>
                  {PAYMENT_STATUS_LABELS[data.payment_status]}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                size="sm"
                className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                onClick={handlers.handlePrint}
              >
                <Printer className="mr-2 h-4 w-4" />
                Print / Export PDF
              </Button>
              <Button 
                size="sm"
                disabled={data.payment_status === 'FULLY_PAID'}
                onClick={() => handlers.setIsPaymentModalOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
              >
                <Wallet className="mr-2 h-4 w-4" />
                Register Payment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Financial KPI Ribbon */}
      <section data-controller-name="Financial KPI Summary" className="w-full bg-muted/30 border-b border-border">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-border border shadow-xs">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Value</p>
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-foreground">
                  {data.total_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border border shadow-xs">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount Paid</p>
                  <div className="h-2 w-2 rounded-full bg-success" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-success">
                  {data.paid_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
            <Card className={`bg-card border shadow-xs ${data.remaining_amount > 0 ? 'border-warning/50' : 'border-border'}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Remaining Balance</p>
                  {data.remaining_amount > 0 && <span className="h-2 w-2 rounded-full bg-warning animate-pulse" />}
                </div>
                <p className={`mt-2 font-display text-2xl font-bold ${data.remaining_amount > 0 ? 'text-warning' : 'text-foreground'}`}>
                  {data.remaining_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border border shadow-xs">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Supplier Global Owed</p>
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-foreground">
                  {data.supplier.outstanding_balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Workings & Context Grid */}
      <section data-controller-name="Transaction Management Console" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Core Data */}
            <div className="lg:col-span-8 space-y-8">
              {/* Module A: Material Matrix */}
              <Card className="bg-card border-border overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 bg-muted/20 pb-4 border-b border-border px-6">
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg font-semibold">Material Lines</CardTitle>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
                    Items: {data.items.length}
                  </Badge>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/10">
                      <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="w-[120px] px-6 py-4 font-semibold text-muted-foreground">Code</TableHead>
                        <TableHead className="px-6 py-4 font-semibold text-muted-foreground">Description</TableHead>
                        <TableHead className="text-right px-6 py-4 font-semibold text-muted-foreground">Qty</TableHead>
                        <TableHead className="text-right px-6 py-4 font-semibold text-muted-foreground">Unit Price</TableHead>
                        <TableHead className="text-right px-6 py-4 font-semibold text-muted-foreground">Subtotal</TableHead>
                        <TableHead className="text-center px-6 py-4 font-semibold text-muted-foreground">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.items.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No materials received</TableCell>
                        </TableRow>
                      ) : (
                        data.items.map((item) => (
                          <TableRow key={item.item_id} className="border-b border-border/50 hover:bg-muted/5 group">
                            <TableCell className="px-6 py-4 font-mono text-xs">{item.material_code}</TableCell>
                            <TableCell className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-foreground">{item.material_name}</span>
                                <span className="text-[10px] text-muted-foreground uppercase">{item.measurement_unit}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right px-6 py-4 font-mono font-medium">{item.quantity.toFixed(3)}</TableCell>
                            <TableCell className="text-right px-6 py-4 font-mono">{item.unit_price.toFixed(2)}</TableCell>
                            <TableCell className="text-right px-6 py-4 font-mono font-semibold text-primary">{item.line_total.toFixed(2)}</TableCell>
                            <TableCell className="text-center px-6 py-4">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground"
                                onClick={() => handlers.handleNavigateToStockAudit(item.raw_material_id)}
                              >
                                <Activity className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Module B: Payment History */}
              <Card className="bg-card border-border overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-3 bg-muted/20 pb-4 border-b border-border px-6">
                  <History className="h-5 w-5 text-info" />
                  <CardTitle className="font-header text-lg font-semibold">Payment Allocations</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/10">
                      <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="px-6 py-4 font-semibold text-muted-foreground">Reference No.</TableHead>
                        <TableHead className="px-6 py-4 font-semibold text-muted-foreground">Date</TableHead>
                        <TableHead className="px-6 py-4 font-semibold text-muted-foreground">Method</TableHead>
                        <TableHead className="text-right px-6 py-4 font-semibold text-muted-foreground">Amount</TableHead>
                        <TableHead className="px-6 py-4 font-semibold text-muted-foreground">Operator</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.payments.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center text-muted-foreground italic">No payment records found.</TableCell>
                        </TableRow>
                      ) : (
                        data.payments.map((payment) => (
                          <TableRow key={payment.payment_id} className="border-b border-border/50 hover:bg-muted/5">
                            <TableCell className="px-6 py-4 font-mono text-xs">
                              <div className="flex flex-col">
                                <span className="font-semibold">{payment.payment_code}</span>
                                <span className="text-[10px] text-muted-foreground">{payment.reference || 'No Reference'}</span>
                              </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 text-sm">{new Date(payment.payment_date).toLocaleDateString()}</TableCell>
                            <TableCell className="px-6 py-4">
                              <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-tighter">
                                {PAYMENT_METHOD_LABELS[payment.payment_method]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right px-6 py-4 font-mono font-semibold text-success">
                              {payment.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell className="px-6 py-4 text-xs text-muted-foreground">{payment.created_by_name || '-'}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Sidebar Meta */}
            <div className="lg:col-span-4 space-y-6">
              {/* Module C: Supplier Profile Card */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4 px-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Supplier Profile</CardTitle>
                  </div>
                  <Button 
                    variant="link" 
                    size="sm"
                    className="p-0 h-auto text-primary text-xs flex items-center gap-1"
                    onClick={() => handlers.handleNavigateToSupplierProfile(data.supplier.supplier_id)}
                  >
                    View Details <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-xs text-muted-foreground">Supplier Name</span>
                      <span className="text-sm font-semibold text-foreground text-right">{data.supplier.supplier_name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">Code</span>
                      <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded">{data.supplier.supplier_code}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">Contact</span>
                      <span className="text-xs text-foreground">{data.supplier.supplier_phone || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs text-muted-foreground">Status</span>
                      <Badge className={data.supplier.supplier_status === 'ACTIVE' ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}>
                        {SUPPLIER_STATUS_LABELS[data.supplier.supplier_status]}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Module D: Execution Meta */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="flex flex-row items-center gap-2 border-b border-border pb-4 px-6">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Execution Details</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Purchase Date</p>
                      <p className="text-xs font-medium text-foreground">{new Date(data.purchase_date).toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Registered By</p>
                      <p className="text-xs font-medium text-foreground">{data.created_by_name || 'System'}</p>
                    </div>
                  </div>
                  <Separator className="bg-border" />
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">System Entry</p>
                    <p className="text-[11px] text-foreground/80">{new Date(data.created_at).toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Last Update</p>
                    <p className="text-[11px] text-foreground/80">{new Date(data.updated_at).toLocaleString()}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Module E: Remarks */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="flex flex-row items-center gap-2 border-b border-border pb-4 px-6">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Purchase Remarks</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-muted/30 p-4 rounded-md border border-border/50">
                    <p className="text-xs leading-relaxed text-muted-foreground italic">
                      {data.notes || 'No remarks provided for this purchase order.'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Module F: System Audit Links */}
              <div className="space-y-3 pt-4">
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-xs border-dashed hover:border-primary hover:text-primary transition-colors"
                  onClick={handlers.handleNavigateToGlobalAudit}
                >
                  <Activity className="mr-2 h-4 w-4" />
                  Full Inventory Audit Trail
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Register Payment Modal */}
      <Dialog open={isPaymentModalOpen} onOpenChange={handlers.setIsPaymentModalOpen}>
        <DialogContent className="max-w-md bg-card border-border sm:rounded-lg overflow-auto max-h-[90vh]">
          <DialogHeader className="border-b border-border pb-4">
            <DialogTitle className="font-header text-xl font-bold flex items-center gap-2">
              <Wallet className="h-5 w-5 text-primary" />
              Register Supplier Payment
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-5 py-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Amount to Pay</Label>
                <span className="text-[10px] text-warning font-semibold">Max: {data.remaining_amount.toFixed(2)}</span>
              </div>
              <Input 
                type="number" 
                className="bg-muted/50 border-input font-mono focus:ring-primary h-10 px-4"
                value={paymentForm.amount} 
                onChange={(e) => handlers.handleFormChange('amount', parseFloat(e.target.value) || 0)} 
                placeholder="0.00"
                max={data.remaining_amount}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Payment Method</Label>
              <Select 
                value={paymentForm.paymentMethod} 
                onValueChange={(val) => handlers.handleFormChange('paymentMethod', val as PaymentMethod)}
              >
                <SelectTrigger className="bg-muted/50 border-input h-10 px-4 rounded-md">
                  <SelectValue placeholder="Select Method" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border rounded-md shadow-md">
                  {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                    <SelectItem key={method} value={method} className="text-sm focus:bg-accent focus:text-accent-foreground rounded-md">
                      {PAYMENT_METHOD_LABELS[method]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Payment Date</Label>
                <Input 
                  type="date" 
                  className="bg-muted/50 border-input h-10 px-4"
                  value={paymentForm.paymentDate} 
                  onChange={(e) => handlers.handleFormChange('paymentDate', e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Reference</Label>
                <Input 
                  className="bg-muted/50 border-input h-10 px-4"
                  value={paymentForm.reference} 
                  onChange={(e) => handlers.handleFormChange('reference', e.target.value)} 
                  placeholder="TXN ID"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Notes</Label>
              <Textarea 
                className="bg-muted/50 border-input min-h-[80px] px-4 py-2"
                value={paymentForm.notes} 
                onChange={(e) => handlers.handleFormChange('notes', e.target.value)} 
                placeholder="Additional details..."
              />
            </div>
          </div>

          <DialogFooter className="border-t border-border pt-4 gap-2">
            <Button 
              variant="outline" 
              className="text-muted-foreground hover:bg-muted"
              onClick={() => handlers.setIsPaymentModalOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[120px]"
              onClick={handlers.handleRegisterPayment} 
              disabled={submitting || paymentForm.amount <= 0 || paymentForm.amount > data.remaining_amount}
            >
              {submitting ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
