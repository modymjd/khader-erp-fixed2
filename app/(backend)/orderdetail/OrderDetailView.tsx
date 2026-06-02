'use client'

import React from 'react'
import { 
  ChevronRight, 
  Printer, 
  FileText, 
  Edit3, 
  ArrowRightCircle, 
  XCircle, 
  Plus, 
  ExternalLink,
  User,
  Clock,
  Wallet,
  Calendar,
  Package,
  ArrowLeftRight,
  Info
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { OrderDetailState, OrderDetailHandlers } from '@/backend/hooks/useOrderDetail'

interface Props {
  state: OrderDetailState
  handlers: OrderDetailHandlers
}

export const OrderDetailView = ({ state, handlers }: Props) => {
  const { 
    orderData, 
    loading, 
    error, 
    isInvoiceDialogOpen, 
    statusConfirmDialog, 
    nextLinearStatus, 
    canCancel, 
    totalQuantity,
    ORDER_STATUS_MAP,
    ORDER_PAYMENT_STATUS_MAP,
    PAYMENT_METHOD_MAP,
    RETURN_TYPE_MAP,
    RETURN_STATUS_MAP,
    STATUS_SEQUENCE
  } = state;

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading industrial data...</p>
        </div>
      </div>
    );
  }

  if (error || !orderData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background px-4">
        <Card className="max-w-md border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6 text-center">
            <XCircle className="mx-auto mb-4 h-12 w-12 text-destructive" />
            <h3 className="mb-2 text-lg font-semibold text-destructive">Data Error</h3>
            <p className="text-sm text-destructive-foreground">{error || 'No operational data available for this order'}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Helper for Status Badge Colors
  const getStatusVariant = (status: string) => {
    switch(status) {
      case 'COMPLETED': case 'DELIVERED': case 'READY': return 'bg-success text-success-foreground'
      case 'PENDING': return 'bg-warning text-warning-foreground'
      case 'DRAFT': case 'IN_PRODUCTION': return 'bg-info text-info-foreground'
      case 'CANCELLED': case 'RETURNED': return 'bg-destructive text-destructive-foreground'
      default: return 'bg-primary text-primary-foreground'
    }
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      
      {/* 1. Global Command Bar (Sticky) */}
      <section 
        data-controller-name="Global Command Bar"
        className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
      >
        <div className="container mx-auto px-8 py-4 flex items-center justify-between">
          <div className="space-y-1">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              <span>Orders</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary">Order Details</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="font-header text-2xl font-bold tracking-tight">{orderData.orderCode}</h1>
              <Badge className={cn("rounded-sm px-2 py-0.5", getStatusVariant(orderData.status))}>
                {ORDER_STATUS_MAP[orderData.status]}
              </Badge>
              <Badge variant="secondary" className="rounded-sm border-border bg-secondary text-secondary-foreground">
                {ORDER_PAYMENT_STATUS_MAP[orderData.paymentStatus]}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
              disabled={!['DRAFT', 'PENDING'].includes(orderData.status)}
              onClick={handlers.handleEditOrder}
            >
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Order
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={handlers.handlePrint}
            >
              <Printer className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
            <Button 
              variant="default" 
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handlers.handlePreviewInvoice}
            >
              <FileText className="mr-2 h-4 w-4" />
              {orderData.invoiceSnapshot ? "Preview Invoice" : "Generate Invoice"}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Strategic Context Layout */}
      <section data-controller-name="Operational Context" className="w-full">
        <div className="container mx-auto px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            
            {/* Block A: Entity Snapshot */}
            <Card className="bg-card shadow-sm border-border overflow-hidden flex flex-col">
              <CardHeader className="border-b bg-muted/30 py-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  Customer & Identity Snapshot
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1">
                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Client Name</p>
                    <p className="text-sm font-semibold truncate line-clamp-1">{orderData.customer.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{orderData.customer.customerCode}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Account Status</p>
                    <Badge variant="outline" className="text-[10px] uppercase">{orderData.customer.status}</Badge>
                  </div>
                  <Separator className="col-span-2" />
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Order Chronology</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span>Placed: {orderData.orderDate.split('T')[0]}</span>
                    </div>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Expected Delivery</p>
                    <div className="flex items-center justify-end gap-2 text-sm font-semibold text-info">
                      <Clock className="h-3 w-3" />
                      <span>{orderData.deliveryDate ? orderData.deliveryDate.split('T')[0] : 'TBD'}</span>
                    </div>
                  </div>
                  <div className="col-span-2 pt-2">
                    <div className="flex items-center justify-between rounded-md border border-dashed border-muted-foreground/30 p-2 bg-muted/20">
                      <span className="text-xs text-muted-foreground">Invoice Mapping</span>
                      <span className="text-xs font-mono font-bold text-primary">{orderData.invoiceNumber || 'PENDING ASSIGNMENT'}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Block B: Workflow & State Engine */}
            <Card className="bg-card shadow-sm border-border overflow-hidden flex flex-col">
              <CardHeader className="border-b bg-muted/30 py-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <ArrowLeftRight className="h-4 w-4 text-primary" />
                  Lifecycle State Engine
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex flex-wrap items-center gap-1.5 mb-8">
                  {STATUS_SEQUENCE.map((statusStep, idx) => {
                    const isCurrent = statusStep === orderData.status;
                    const isTerminal = ['CANCELLED', 'RETURNED'].includes(orderData.status);
                    return (
                      <React.Fragment key={statusStep}>
                        <div className={cn(
                          "px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase transition-colors border",
                          isCurrent ? "bg-primary border-primary text-primary-foreground ring-2 ring-primary/20" : "bg-muted/50 border-border text-muted-foreground"
                        )}>
                          {ORDER_STATUS_MAP[statusStep]}
                        </div>
                        {idx < STATUS_SEQUENCE.length - 1 && (
                          <ChevronRight className="h-3 w-3 text-muted-foreground/40" />
                        )}
                      </React.Fragment>
                    )
                  })}
                  {['CANCELLED', 'RETURNED'].includes(orderData.status) && (
                    <>
                      <ChevronRight className="h-3 w-3 text-muted-foreground/40" />
                      <div className="px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase bg-destructive border-destructive text-destructive-foreground">
                        {ORDER_STATUS_MAP[orderData.status]}
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3 justify-end">
                  {canCancel && (
                    <Button 
                      variant="destructive" 
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90 px-6"
                      onClick={() => handlers.setStatusConfirmDialog({ open: true, nextStatus: 'CANCELLED' })}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Abort Transaction
                    </Button>
                  )}
                  {nextLinearStatus && (
                    <Button 
                      className="bg-success text-success-foreground hover:bg-success/90 px-6 shadow-lg shadow-success/10"
                      onClick={() => handlers.setStatusConfirmDialog({ open: true, nextStatus: nextLinearStatus })}
                    >
                      Advance to {ORDER_STATUS_MAP[nextLinearStatus]}
                      <ArrowRightCircle className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Core Data Layout */}
      <section data-controller-name="Core Logistics Matrix" className="w-full">
        <div className="container mx-auto px-8 py-6">
          <div className="grid grid-cols-10 gap-6">
            
            {/* Left Column (70%) */}
            <div className="col-span-10 lg:col-span-7 space-y-6">
              
              {/* Module 1: Order Items Matrix */}
              <Card className="shadow-sm border-border bg-card">
                <CardHeader className="py-4 border-b flex flex-row items-center justify-between">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Package className="h-4 w-4 text-primary" />
                    Bill of Materials (BOM)
                  </CardTitle>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    ITEMS COUNT: {orderData.items.length}
                  </Badge>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[120px] font-bold py-3">CATALOG #</TableHead>
                        <TableHead className="font-bold">DESCRIPTION</TableHead>
                        <TableHead className="text-right font-bold">UNIT PRICE</TableHead>
                        <TableHead className="text-right font-bold">QTY</TableHead>
                        <TableHead className="text-right font-bold">DISC.</TableHead>
                        <TableHead className="text-right font-bold">TAX</TableHead>
                        <TableHead className="text-right font-bold">EXT. TOTAL</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orderData.items.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="h-24 text-center text-muted-foreground italic">
                            No product records associated with this order.
                          </TableCell>
                        </TableRow>
                      ) : (
                        orderData.items.map((item) => (
                          <TableRow key={item.id} className="group hover:bg-accent/5 transition-colors border-b">
                            <TableCell className="font-mono text-xs font-semibold">{item.productCode}</TableCell>
                            <TableCell className="text-sm line-clamp-2 max-w-[200px]">{item.productName}</TableCell>
                            <TableCell className="text-right font-mono text-xs">${item.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                            <TableCell className="text-right font-mono text-xs font-bold text-primary">{item.quantity.toLocaleString(undefined, { minimumFractionDigits: 3 })}</TableCell>
                            <TableCell className="text-right font-mono text-xs text-destructive">-${item.discountAmount.toFixed(2)}</TableCell>
                            <TableCell className="text-right font-mono text-xs text-muted-foreground">${item.taxAmount.toFixed(2)}</TableCell>
                            <TableCell className="text-right font-mono text-sm font-bold">${item.lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                    {orderData.items.length > 0 && (
                      <TableFooter className="bg-muted/10 border-t-2">
                        <TableRow>
                          <TableCell colSpan={3} className="text-xs uppercase font-bold text-muted-foreground">Cumulative Aggregates</TableCell>
                          <TableCell className="text-right font-mono font-black text-primary underline underline-offset-4">
                            {totalQuantity.toLocaleString(undefined, { minimumFractionDigits: 3 })}
                          </TableCell>
                          <TableCell colSpan={3} className="text-right" />
                        </TableRow>
                      </TableFooter>
                    )}
                  </Table>
                </CardContent>
              </Card>

              {/* Module 2: Transaction Ledger */}
              <Card className="shadow-sm border-border bg-card">
                <Tabs defaultValue="payments" className="w-full">
                  <CardHeader className="py-2 border-b bg-muted/30">
                    <TabsList className="bg-transparent h-10 gap-4">
                      <TabsTrigger 
                        value="payments" 
                        className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-4 text-xs font-bold uppercase tracking-widest"
                      >
                        Payment Stream
                      </TabsTrigger>
                      <TabsTrigger 
                        value="returns" 
                        className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-4 text-xs font-bold uppercase tracking-widest"
                      >
                        Returns & Adjustments
                      </TabsTrigger>
                    </TabsList>
                  </CardHeader>
                  <CardContent className="p-0">
                    <TabsContent value="payments" className="m-0">
                      <div className="p-4 flex justify-end bg-muted/10 border-b">
                        <Button 
                          size="sm"
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground hover:bg-accent border"
                          disabled={orderData.remainingAmount <= 0}
                          onClick={handlers.handleRegisterPayment}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Register Payment
                        </Button>
                      </div>
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/5">
                            <TableHead className="py-2 text-[10px] uppercase font-bold">TRANSACTION ID</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">POSTED DATE</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">INSTRUMENT</TableHead>
                            <TableHead className="py-2 text-right text-[10px] uppercase font-bold">AMOUNT</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">REF/MEMO</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {orderData.payments.length === 0 ? (
                            <TableRow><TableCell colSpan={5} className="h-16 text-center text-xs text-muted-foreground">No financial movements recorded.</TableCell></TableRow>
                          ) : (
                            orderData.payments.map((p) => (
                              <TableRow key={p.id} className="text-xs">
                                <TableCell className="font-mono font-semibold">{p.paymentCode}</TableCell>
                                <TableCell>{p.paymentDate.split('T')[0]}</TableCell>
                                <TableCell><Badge variant="outline" className="text-[9px]">{PAYMENT_METHOD_MAP[p.paymentMethod]}</Badge></TableCell>
                                <TableCell className="text-right font-bold text-success">${p.allocatedAmount.toFixed(2)}</TableCell>
                                <TableCell className="text-muted-foreground italic truncate max-w-[150px]">{p.reference || '-'}</TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </TabsContent>
                    <TabsContent value="returns" className="m-0">
                      <div className="p-4 flex justify-end bg-muted/10 border-b">
                        <Button 
                          size="sm"
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground hover:bg-accent border"
                          disabled={!['DELIVERED', 'COMPLETED', 'RETURNED'].includes(orderData.status)}
                          onClick={handlers.handleInitiateReturn}
                        >
                          <ArrowLeftRight className="mr-2 h-4 w-4" />
                          Initiate Return Auth
                        </Button>
                      </div>
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/5">
                            <TableHead className="py-2 text-[10px] uppercase font-bold">RMA #</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">INITIATED</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">TYPE</TableHead>
                            <TableHead className="py-2 text-right text-[10px] uppercase font-bold">DEBIT IMPACT</TableHead>
                            <TableHead className="py-2 text-[10px] uppercase font-bold">STATUS</TableHead>
                            <TableHead className="py-2 text-right text-[10px] uppercase font-bold">LINK</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {orderData.returns.length === 0 ? (
                            <TableRow><TableCell colSpan={6} className="h-16 text-center text-xs text-muted-foreground">No return authorizations found.</TableCell></TableRow>
                          ) : (
                            orderData.returns.map((r) => (
                              <TableRow key={r.id} className="text-xs">
                                <TableCell className="font-mono font-semibold">{r.returnCode}</TableCell>
                                <TableCell>{r.returnDate.split('T')[0]}</TableCell>
                                <TableCell>{RETURN_TYPE_MAP[r.type]}</TableCell>
                                <TableCell className="text-right font-bold text-destructive">-${r.financialImpact.toFixed(2)}</TableCell>
                                <TableCell>
                                  <Badge className={cn("text-[9px]", r.status === 'PROCESSED' ? 'bg-success' : 'bg-muted')}>
                                    {RETURN_STATUS_MAP[r.status]}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handlers.handleViewReturn(r.id)}>
                                    <ExternalLink className="h-3 w-3" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </TabsContent>
                  </CardContent>
                </Tabs>
              </Card>
            </div>

            {/* Right Column (30%) */}
            <div className="col-span-10 lg:col-span-3 space-y-6">
              
              {/* Module 3: Financial Command Center */}
              <Card className="shadow-lg border-border bg-card border-t-4 border-t-primary overflow-hidden">
                <CardHeader className="py-3 border-b bg-muted/20">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-primary" />
                    Settlement Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Subtotal (Net)</span>
                      <span className="font-mono">${orderData.subtotalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-destructive">
                      <span>Applied Discounts</span>
                      <span className="font-mono">-${orderData.discountAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Taxation (VAT/GST)</span>
                      <span className="font-mono">${orderData.taxAmount.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-baseline pt-1">
                      <span className="text-sm font-bold">Total Liability</span>
                      <span className="text-xl font-black font-header">${orderData.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <div className="rounded-md bg-muted/50 p-3 space-y-2 border">
                      <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase">
                        <span>Paid to Date</span>
                        <span className="text-success">${orderData.paidAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold">Remaining Balance</span>
                        <span className={cn(
                          "text-lg font-mono font-black",
                          orderData.remainingAmount > 0 ? "text-warning" : "text-success"
                        )}>
                          ${orderData.remainingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                    
                    {orderData.remainingAmount > 0 && (
                      <Button 
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
                        onClick={handlers.handleRegisterPayment}
                      >
                        Clear Balance Outstanding
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Module 4: Internal Documentation */}
              <Card className="shadow-sm border-border bg-card">
                <CardHeader className="py-3 border-b bg-muted/20">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Info className="h-4 w-4 text-info" />
                    Internal Records
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-xs leading-relaxed text-muted-foreground italic">
                    {orderData.notes || 'No internal annotations or specific instructions provided for this transaction sequence.'}
                  </p>
                </CardContent>
              </Card>

              {/* Module 5: System Audit Snapshot */}
              <Card className="shadow-sm border-border bg-muted/20">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] uppercase font-black text-muted-foreground">Originator</p>
                      <p className="text-xs font-bold">{orderData.audit.createdByName || 'Automated System'}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>CREATED: {new Date(orderData.audit.createdAt).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>LAST REVISION: {new Date(orderData.audit.updatedAt).toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Hidden Dialogs */}
      
      {/* 1. Status Change Confirmation */}
      <Dialog 
        open={statusConfirmDialog.open} 
        onOpenChange={(open) => !open && handlers.setStatusConfirmDialog({ open: false, nextStatus: null })}
      >
        <DialogContent className="bg-card border-border shadow-2xl sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-warning">
              <Info className="h-5 w-5" />
              Workflow Authorization Required
            </DialogTitle>
            <DialogDescription className="pt-2 text-muted-foreground">
              This action will transition order <span className="text-foreground font-bold">{orderData.orderCode}</span> to status: 
              <Badge className="ml-2 bg-primary text-primary-foreground">
                {statusConfirmDialog.nextStatus ? ORDER_STATUS_MAP[statusConfirmDialog.nextStatus] : ''}
              </Badge>
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-xs text-muted-foreground border-y my-2 italic">
            Note: This action is irreversible for terminal states and will be logged in the system audit trail.
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="bg-secondary text-secondary-foreground" onClick={() => handlers.setStatusConfirmDialog({ open: false, nextStatus: null })}>
              Abort
            </Button>
            <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={handlers.handleAdvanceStatus}>
              Confirm Transition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 2. Invoice Preview */}
      <Dialog open={isInvoiceDialogOpen} onOpenChange={handlers.setIsInvoiceDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto bg-card border-border">
          <DialogHeader className="border-b pb-4">
            <div className="flex items-center justify-between pr-8">
              <DialogTitle className="text-xl font-bold flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Commercial Invoice Snapshot
              </DialogTitle>
              <Badge variant="outline" className="font-mono uppercase">{orderData.orderCode}</Badge>
            </div>
          </DialogHeader>
          
          {orderData.invoiceSnapshot ? (
            <div className="space-y-8 py-6 font-body">
              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h3 className="text-[10px] uppercase font-black text-primary border-b pb-1">Billed To</h3>
                  <div className="space-y-1">
                    <p className="text-lg font-bold">{orderData.invoiceSnapshot.customer.name}</p>
                    {orderData.invoiceSnapshot.customer.phone && <p className="text-sm text-muted-foreground">T: {orderData.invoiceSnapshot.customer.phone}</p>}
                    {orderData.invoiceSnapshot.customer.address && <p className="text-sm text-muted-foreground whitespace-pre-line">{orderData.invoiceSnapshot.customer.address}</p>}
                  </div>
                </div>
                <div className="space-y-4 text-right">
                  <h3 className="text-[10px] uppercase font-black text-primary border-b pb-1">Issuer Details</h3>
                  <p className="text-sm font-semibold">Industrial Logistics Corp.</p>
                  <p className="text-xs text-muted-foreground">Generated Date: {new Date().toLocaleDateString()}</p>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="text-xs font-bold py-2">PRODUCT/SERVICE</TableHead>
                      <TableHead className="text-xs font-bold py-2 text-right">QTY</TableHead>
                      <TableHead className="text-xs font-bold py-2 text-right">PRICE</TableHead>
                      <TableHead className="text-xs font-bold py-2 text-right">LINE TOTAL</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orderData.invoiceSnapshot.items.map((it, idx) => (
                      <TableRow key={idx} className="border-b">
                        <TableCell className="text-xs font-medium py-3">{it.productName}</TableCell>
                        <TableCell className="text-xs text-right font-mono">{it.quantity}</TableCell>
                        <TableCell className="text-xs text-right font-mono">${it.unitPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-xs text-right font-mono font-bold">${it.lineTotal.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex justify-end">
                <div className="w-64 space-y-2 p-4 bg-muted/20 rounded-md border">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">SUBTOTAL</span>
                    <span className="font-mono">${orderData.invoiceSnapshot.totals.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-destructive">
                    <span>DISCOUNT</span>
                    <span className="font-mono">-${orderData.invoiceSnapshot.totals.discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">TAXATION</span>
                    <span className="font-mono">${orderData.invoiceSnapshot.totals.tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm font-black">
                    <span>GRAND TOTAL</span>
                    <span className="font-mono">${orderData.invoiceSnapshot.totals.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {orderData.invoiceSnapshot.notes && (
                <div className="p-4 bg-muted/10 border-l-4 border-info rounded-r-md">
                  <h3 className="text-[10px] uppercase font-black text-info mb-1">Invoice Notes</h3>
                  <p className="text-xs italic text-muted-foreground">{orderData.invoiceSnapshot.notes}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="py-12 text-center text-muted-foreground italic border-2 border-dashed rounded-lg my-6">
              Critical Error: Invoice data stream corrupted or non-existent.
            </div>
          )}
          
          <DialogFooter className="border-t pt-4">
            <Button variant="secondary" className="bg-secondary text-secondary-foreground" onClick={() => handlers.setIsInvoiceDialogOpen(false)}>
              Close Review
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={handlers.handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print Document
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
