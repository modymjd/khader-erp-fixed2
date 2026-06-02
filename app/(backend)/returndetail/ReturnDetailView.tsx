'use client'

import React from 'react'
import { 
  ArrowLeft, 
  Printer, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  User, 
  Calendar, 
  Link as LinkIcon, 
  Info,
  Package,
  CircleDollarSign,
  AlertTriangle,
  History
} from 'lucide-react'

import type { ReturnDetailState, ReturnDetailHandlers } from '@/backend/hooks/useReturnDetail'
import type { ReturnType, ReturnStatus, InventoryItemType } from '@/backend/actions/ReturnDetail'

// UI Components
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableFooter, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'

// ===== Enum Mappings =====
const RETURN_TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return',
}

const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled',
}

const INVENTORY_ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product',
}

interface Props {
  state: ReturnDetailState
  handlers: ReturnDetailHandlers
}

export const ReturnDetailView = ({ state, handlers }: Props) => {
  const {
    isLoading,
    data,
    isProcessDialogOpen,
    isProcessing,
    isCancelDialogOpen,
    isCancelling,
    totalQuantity,
    isDraft
  } = state

  const {
    handleProcess,
    handleCancel,
    handleSourceNavigation,
    handleMovementLogNavigation,
    setIsProcessDialogOpen,
    setIsCancelDialogOpen,
    navigateToBack,
    handlePrint
  } = handlers

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-display text-muted-foreground animate-pulse">Loading return details...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background p-8">
        <Card className="max-w-md w-full border-dashed">
          <CardContent className="pt-12 pb-12 flex flex-col items-center text-center">
            <AlertTriangle className="w-12 h-12 text-warning mb-4" />
            <h3 className="font-header text-xl font-bold mb-2">No Document Found</h3>
            <p className="text-muted-foreground mb-6">The requested return document could not be located in the system.</p>
            <Button onClick={navigateToBack} variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Go Back to List
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Helper for Status Badges
  const getStatusBadge = (status: ReturnStatus) => {
    switch (status) {
      case 'PROCESSED':
        return <Badge className="bg-success hover:bg-success text-success-foreground border-none font-medium px-3 py-1 uppercase tracking-wider text-[10px]">Processed</Badge>
      case 'CANCELLED':
        return <Badge className="bg-destructive hover:bg-destructive text-destructive-foreground border-none font-medium px-3 py-1 uppercase tracking-wider text-[10px]">Cancelled</Badge>
      default:
        return <Badge className="bg-info hover:bg-info text-info-foreground border-none font-medium px-3 py-1 uppercase tracking-wider text-[10px]">Draft</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground pb-20 selection:bg-primary/30">
      {/* 1. Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10" data-controller-name="Return Header Section">
        <div className="container mx-auto px-8 py-4">
          {/* Breadcrumb - Static appearance as per instruction */}
          <nav className="flex items-center text-xs text-muted-foreground mb-3 font-medium uppercase tracking-widest">
            <span className="hover:text-foreground cursor-pointer transition-colors" onClick={navigateToBack}>Returns List</span>
            <span className="mx-2">/</span>
            <span className="text-foreground">Detail</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary rounded-lg border border-border">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="font-header text-2xl font-bold tracking-tight">{data.return_code}</h1>
                  {getStatusBadge(data.status)}
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-3 h-3" /> Created on {new Date(data.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlePrint}
                className="h-9 gap-2 border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Printer className="w-4 h-4" /> Export/Print
              </Button>
              {isDraft && (
                <>
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="h-9 gap-2 border border-border hover:bg-destructive hover:text-destructive-foreground transition-all"
                    disabled={isCancelling}
                    onClick={() => setIsCancelDialogOpen(true)}
                  >
                    <XCircle className="w-4 h-4" /> Cancel Draft
                  </Button>
                  <Button 
                    variant="default" 
                    size="sm"
                    className="h-9 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
                    disabled={isProcessing}
                    onClick={() => setIsProcessDialogOpen(true)}
                  >
                    <CheckCircle2 className="w-4 h-4" /> Process Return
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-8">
        {/* 2. Core Summary Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-controller-name="Document Summary Data">
          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border py-4">
              <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                <Info className="w-4 h-4 text-primary" /> General Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 gap-y-6">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Return Type</p>
                <p className="text-sm font-semibold">{RETURN_TYPE_LABELS[data.type]}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Return Date</p>
                <p className="text-sm font-semibold">{new Date(data.return_date).toLocaleDateString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Associated Party</p>
                <p className="text-sm font-semibold text-primary underline underline-offset-4 cursor-pointer">
                  {data.type === 'CUSTOMER_RETURN' && data.customer_name ? data.customer_name : ''}
                  {data.type === 'SUPPLIER_RETURN' && data.supplier_name ? data.supplier_name : ''}
                  {data.type === 'INTERNAL_RETURN' && 'Internal (Factory)'}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Source Reference</p>
                {(data.order_code || data.purchase_code) ? (
                  <button 
                    onClick={handleSourceNavigation}
                    className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    <LinkIcon className="w-3 h-3" /> {data.order_code || data.purchase_code}
                  </button>
                ) : (
                  <p className="text-sm font-semibold text-muted-foreground">N/A</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border py-4">
              <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                <CircleDollarSign className="w-4 h-4 text-primary" /> Financial & Administrative
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6 flex justify-between items-center">
                <div>
                  <p className="text-[10px] uppercase font-bold text-primary tracking-widest mb-1">Total Financial Impact</p>
                  <p className="text-2xl font-display font-bold text-primary">
                    {data.financial_impact.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">Currency</p>
                  <p className="text-sm font-bold">BASE_UNIT</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Primary Reason</p>
                  <p className="text-sm font-semibold truncate pr-4" title={data.reason}>{data.reason}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Created By</p>
                  <p className="text-sm font-semibold flex items-center gap-2">
                    <User className="w-3 h-3" /> {data.created_by_name || 'System Auto'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Itemized Return Matrix */}
        <section data-controller-name="Line Item Matrix">
          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="py-4 border-b border-border flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                <Package className="w-4 h-4 text-primary" /> Returned Items Breakdown
              </CardTitle>
              <Badge variant="secondary" className="font-mono text-[10px]">{data.items.length} LINE ITEMS</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="w-[120px] font-bold text-xs">CODE</TableHead>
                    <TableHead className="font-bold text-xs">ITEM NAME</TableHead>
                    <TableHead className="font-bold text-xs">CATEGORY</TableHead>
                    <TableHead className="font-bold text-xs">SOURCE REF</TableHead>
                    <TableHead className="text-right font-bold text-xs">QUANTITY</TableHead>
                    <TableHead className="text-right font-bold text-xs">UNIT PRICE</TableHead>
                    <TableHead className="text-right font-bold text-xs">TOTAL IMPACT</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">
                        No item records associated with this return document.
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.items.map((item) => (
                      <TableRow key={item.id} className="border-b border-border/50 hover:bg-muted/20">
                        <TableCell className="font-mono text-[11px] font-semibold">{item.item_code || 'N/A'}</TableCell>
                        <TableCell className="text-sm font-medium">{item.item_name || 'N/A'}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[9px] px-2 py-0 h-5 border-border bg-background">
                            {INVENTORY_ITEM_TYPE_LABELS[item.item_type]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{item.source_line_id || 'N/A'}</TableCell>
                        <TableCell className="text-right font-mono font-semibold">
                          {item.quantity.toFixed(3)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {item.unit_price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-primary">
                          {item.line_impact.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
                <TableFooter className="bg-muted/40 border-t-2 border-border">
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={4} className="font-bold text-xs uppercase tracking-widest">Aggregate Totals</TableCell>
                    <TableCell className="text-right font-mono font-bold text-sm">
                      {totalQuantity.toFixed(3)}
                    </TableCell>
                    <TableCell />
                    <TableCell className="text-right font-mono font-bold text-sm text-primary underline underline-offset-4 decoration-primary/30">
                      {data.financial_impact.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* 4. Impact Analysis & Documentation Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-controller-name="Impact Analysis & Remarks">
          <Card className="border-border bg-card shadow-xs flex flex-col h-full">
            <CardHeader className="bg-muted/30 border-b border-border py-4">
              <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                <History className="w-4 h-4 text-primary" /> System Impact Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6 flex-grow">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-success" /> Inventory Effect
                </h4>
                <div className="p-3 rounded border border-border bg-muted/20">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {data.type === 'CUSTOMER_RETURN' && 'Inbound Transaction: Stock levels will increase for Final Products upon processing.'}
                    {data.type === 'SUPPLIER_RETURN' && 'Outbound Transaction: Stock levels will decrease for Raw Materials upon processing.'}
                    {data.type === 'INTERNAL_RETURN' && 'Internal Transfer: Stock will be moved to specified Damaged/Waste inventory location.'}
                  </p>
                </div>
                <Button 
                  variant="link" 
                  className="px-0 h-auto text-xs text-primary font-bold hover:no-underline hover:text-primary/70"
                  onClick={handleMovementLogNavigation}
                >
                  View Related Inventory Movements →
                </Button>
              </div>

              <Separator className="bg-border" />

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-info" /> Accounting Effect
                </h4>
                <div className="p-3 rounded border border-border bg-muted/20">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {data.type === 'CUSTOMER_RETURN' && 'Credit Note Generation: Revenue and Customer Outstanding Balance will be reduced.'}
                    {data.type === 'SUPPLIER_RETURN' && 'Debit Note Generation: Expense recognition and Supplier Payable Balance will be reduced.'}
                    {data.type === 'INTERNAL_RETURN' && 'Loss Adjustment: Value will be recognized as Damaged Inventory Cost in General Ledger.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-xs flex flex-col h-full">
            <CardHeader className="bg-muted/30 border-b border-border py-4">
              <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                <FileText className="w-4 h-4 text-primary" /> Notes & Justification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6 flex-grow">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest">Detailed Reason</h4>
                <p className="text-sm font-medium leading-relaxed bg-muted/10 p-4 rounded-lg border border-border min-h-[80px]">
                  {data.reason || 'No detailed reason provided.'}
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest">Internal Remarks</h4>
                <div className="text-sm text-muted-foreground italic border-l-2 border-primary/40 pl-4 py-2">
                  {data.notes || 'No internal administrative notes recorded for this document.'}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 5. System Audit Footer */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[10px] text-muted-foreground uppercase tracking-widest font-bold border-t border-border pt-6" data-controller-name="Audit Metadata">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="text-primary">UUID:</span> {data.id}</span>
            <span className="flex items-center gap-2"><span className="text-primary">Modified:</span> {new Date(data.updated_at).toLocaleString()}</span>
          </div>
          <div className="bg-secondary px-3 py-1 rounded border border-border">
            System generated document • Verified ERP Record
          </div>
        </section>
      </div>

      {/* ===== Processing Dialog ===== */}
      <Dialog open={isProcessDialogOpen} onOpenChange={setIsProcessDialogOpen}>
        <DialogContent className="bg-card border-border sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="font-header text-xl font-bold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" /> Confirm Processing
            </DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Alert className="bg-warning/10 border-warning/20 text-warning-foreground rounded-md">
              <Info className="w-4 h-4" />
              <AlertTitle className="font-bold">Irreversible Action</AlertTitle>
              <AlertDescription className="text-xs opacity-90">
                Processing this document will update global inventory levels and financial ledgers immediately.
              </AlertDescription>
            </Alert>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Are you sure you want to finalize <span className="text-foreground font-bold">{data.return_code}</span>? Once processed, the document cannot be returned to draft status.
            </p>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => setIsProcessDialogOpen(false)} 
              disabled={isProcessing}
              className="border-border hover:bg-accent"
            >
              Keep as Draft
            </Button>
            <Button 
              onClick={handleProcess} 
              disabled={isProcessing}
              className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]"
            >
              {isProcessing ? (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing
                </div>
              ) : 'Confirm Process'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===== Cancellation Dialog ===== */}
      <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
        <DialogContent className="bg-card border-border sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="font-header text-xl font-bold text-destructive">
              Cancel Draft Document
            </DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2">
              This will mark the document as <span className="font-bold">CANCELLED</span>. This action is recorded in the audit log and the draft will be permanently closed.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-foreground/80">
              No inventory or financial balances have been affected yet. Confirming will simply terminate this draft.
            </p>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => setIsCancelDialogOpen(false)} 
              disabled={isCancelling}
              className="border-border"
            >
              Back to Safety
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleCancel} 
              disabled={isCancelling}
              className="min-w-[120px]"
            >
              {isCancelling ? 'Cancelling...' : 'Confirm Cancellation'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ReturnDetailView
