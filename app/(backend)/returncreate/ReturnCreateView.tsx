'use client'

import React from 'react'
import { 
  Button, 
  Input, 
  Textarea, 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/backend/components/ui'
import { 
  ArrowLeft, 
  Save, 
  Search, 
  Trash2, 
  ChevronRight, 
  FileText, 
  AlertCircle, 
  Box, 
  TrendingUp,
  RefreshCcw,
  Plus
} from 'lucide-react'
import type { ReturnCreateState, ReturnCreateHandlers } from '@/backend/hooks/useReturnCreate'
import type { ReturnType, ReturnReasonCategory } from '@/backend/actions/ReturnCreate'

interface Props {
  state: ReturnCreateState
  handlers: ReturnCreateHandlers
}

export const ReturnCreateView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground pb-20">
      {/* 1. Page Header Section (Sticky) */}
      <section className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col gap-2">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-medium">
              <span>Returns List</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground">Create Return</span>
            </nav>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-display font-bold tracking-tight">Initialize Return Document</h1>
                <Badge variant="outline" className="bg-info/10 text-info border-info/20 px-3 py-0.5 rounded-sm font-semibold">
                  DRAFT
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={handlers.handleCancel} 
                  disabled={state.isSubmitting}
                  className="h-9 px-4 gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Cancel & Return
                </Button>
                <Button 
                  variant="default" 
                  size="sm"
                  onClick={handlers.handleSaveDraft} 
                  disabled={state.isSubmitting}
                  className="h-9 px-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                >
                  <Save className="w-4 h-4" />
                  Save as Draft
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-6">
        {/* Module A: Document Configuration Parameters */}
        <section data-controller-name="Return Context Parameters">
          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="border-b bg-muted/30 py-4 px-6">
              <div className="flex items-center gap-2 text-primary">
                <FileText className="w-5 h-5" />
                <CardTitle className="text-lg font-header uppercase tracking-tight">Return Context</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
                {/* Return Type */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Return Type</label>
                  <Select 
                    value={state.returnType} 
                    onValueChange={(val) => handlers.setReturnType(val as ReturnType)}
                    disabled={state.isTypeLocked}
                  >
                    <SelectTrigger className="h-10 bg-background border-input ring-offset-background focus:ring-2 focus:ring-ring">
                      <SelectValue placeholder="Select Return Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(state.RETURN_TYPE_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="rounded-sm cursor-pointer">{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Source Document - Conditional */}
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase">
                      {state.returnType === 'CUSTOMER_RETURN' ? 'Sales Order' : 'Material Purchase'}
                    </label>
                    <div className="flex gap-2">
                      <Input 
                        value={state.sourceId} 
                        readOnly 
                        placeholder={state.returnType === 'CUSTOMER_RETURN' ? "Select order..." : "Select purchase..."}
                        className="h-10 bg-muted/50 cursor-default px-3" 
                      />
                      {!state.isSourceLocked && (
                        <Dialog 
                          open={state.returnType === 'CUSTOMER_RETURN' ? state.isOrderDialogOpen : state.isPurchaseDialogOpen} 
                          onOpenChange={state.returnType === 'CUSTOMER_RETURN' ? handlers.setIsOrderDialogOpen : handlers.setIsPurchaseDialogOpen}
                        >
                          <DialogTrigger asChild>
                            <Button variant="secondary" className="h-10 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                              <Search className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl bg-card border-border h-[600px] flex flex-col p-0">
                            <DialogHeader className="p-6 border-b">
                              <DialogTitle className="font-header text-xl uppercase">
                                Search {state.returnType === 'CUSTOMER_RETURN' ? 'Sales Orders' : 'Material Purchases'}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="p-6 flex-1 overflow-auto">
                              <div className="flex gap-2 mb-6">
                                <Input 
                                  placeholder="Search by code..." 
                                  value={state.returnType === 'CUSTOMER_RETURN' ? state.orderSearchQuery : state.purchaseSearchQuery} 
                                  onChange={(e) => state.returnType === 'CUSTOMER_RETURN' ? handlers.setOrderSearchQuery(e.target.value) : handlers.setPurchaseSearchQuery(e.target.value)} 
                                  className="h-10"
                                />
                                <Button 
                                  onClick={state.returnType === 'CUSTOMER_RETURN' ? handlers.handleSearchOrders : handlers.handleSearchPurchases} 
                                  disabled={state.isOrderSearchLoading || state.isPurchaseSearchLoading}
                                  className="bg-primary hover:bg-primary/90"
                                >
                                  Search
                                </Button>
                              </div>
                              <Table>
                                <TableHeader className="bg-muted/50">
                                  <TableRow>
                                    <TableHead className="text-xs uppercase font-bold">Code</TableHead>
                                    <TableHead className="text-xs uppercase font-bold">{state.returnType === 'CUSTOMER_RETURN' ? 'Customer' : 'Supplier'}</TableHead>
                                    <TableHead className="text-xs uppercase font-bold text-right">Action</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {(state.returnType === 'CUSTOMER_RETURN' ? state.orderSearchResults : state.purchaseSearchResults).map((item: any) => (
                                    <TableRow key={item.order_id || item.purchase_id} className="hover:bg-accent/5">
                                      <TableCell className="font-mono text-sm">{item.order_code || item.purchase_code}</TableCell>
                                      <TableCell className="text-sm">{item.customer_name || item.supplier_name}</TableCell>
                                      <TableCell className="text-right">
                                        <Button 
                                          size="sm" 
                                          variant="ghost"
                                          className="text-primary hover:bg-primary/10"
                                          onClick={() => {
                                            if (state.returnType === 'CUSTOMER_RETURN') {
                                              handlers.setIsOrderDialogOpen(false);
                                              handlers.fetchOrderContext(item.order_id);
                                            } else {
                                              handlers.setIsPurchaseDialogOpen(false);
                                              handlers.fetchPurchaseContext(item.purchase_id);
                                            }
                                          }}
                                        >Select</Button>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>
                )}

                {/* Return Date */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Return Date</label>
                  <Input 
                    type="date" 
                    value={state.returnDate} 
                    onChange={(e) => handlers.setReturnDate(e.target.value)} 
                    className="h-10 px-3"
                  />
                </div>

                {/* Entity Preview Block */}
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && (
                  <div className="flex flex-col justify-end">
                    <div className="bg-muted/50 border border-border/50 rounded-md p-3 flex flex-col justify-center h-10">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[10px] uppercase font-black text-muted-foreground whitespace-nowrap">Entity Data</span>
                        <div className="flex items-center gap-2 overflow-hidden">
                          <span className="text-xs font-bold truncate">{state.contextLoading ? 'Syncing...' : state.entityName || '--'}</span>
                          <Badge variant="outline" className="text-[10px] px-1 py-0 h-4 border-primary/20 bg-primary/5 text-primary">
                            BAL: {state.entityBalance.toLocaleString()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Return Line Items Matrix */}
        <section data-controller-name="Return Line Items Matrix">
          <Card className="border-border bg-card shadow-xs overflow-hidden">
            <CardHeader className="border-b bg-muted/30 py-4 px-6 flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2 text-primary">
                <Box className="w-5 h-5" />
                <CardTitle className="text-lg font-header uppercase tracking-tight">Item Processing</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 gap-2 border-primary/30 text-primary hover:bg-primary/5"
                    onClick={handlers.handleFetchRemaining} 
                    disabled={!state.sourceId || state.contextLoading}
                  >
                    <RefreshCcw className="w-3.5 h-3.5" />
                    Fetch Source Items
                  </Button>
                )}
                {state.returnType === 'INTERNAL_RETURN' && (
                   <Dialog open={state.isInventoryDialogOpen} onOpenChange={handlers.setIsInventoryDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="h-8 gap-2 border-primary/30 text-primary">
                        <Plus className="w-3.5 h-3.5" />
                        Search Inventory
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl bg-card border-border h-[600px] flex flex-col p-0">
                      <DialogHeader className="p-6 border-b">
                        <DialogTitle className="font-header uppercase">Select Inventory Item</DialogTitle>
                      </DialogHeader>
                      <div className="p-6 overflow-auto">
                        <div className="flex gap-2 mb-4">
                          <Input 
                            placeholder="Filter by name..." 
                            value={state.inventorySearchQuery} 
                            onChange={(e) => handlers.setInventorySearchQuery(e.target.value)} 
                            className="h-10"
                          />
                          <Button onClick={handlers.handleSearchInventory} disabled={state.isInventorySearchLoading}>Search</Button>
                        </div>
                        <Table>
                          <TableHeader className="bg-muted/50">
                            <TableRow>
                              <TableHead className="text-xs uppercase font-bold">Type</TableHead>
                              <TableHead className="text-xs uppercase font-bold">Name</TableHead>
                              <TableHead className="text-xs uppercase font-bold">In-Stock</TableHead>
                              <TableHead className="text-xs uppercase font-bold text-right">Action</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {state.inventorySearchResults.map(item => (
                              <TableRow key={item.item_id}>
                                <TableCell><Badge variant="outline" className="text-[10px]">{state.ITEM_TYPE_LABELS[item.item_type]}</Badge></TableCell>
                                <TableCell className="text-sm font-medium">{item.item_name}</TableCell>
                                <TableCell className="text-sm font-mono">{item.current_quantity.toFixed(3)}</TableCell>
                                <TableCell className="text-right">
                                  <Button size="sm" variant="ghost" className="text-primary" onClick={() => handlers.handleAddInternalItem(item)}>Add</Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 text-destructive hover:bg-destructive/10 hover:text-destructive-foreground"
                  onClick={handlers.handleClearMatrix}
                >
                  Clear All
                </Button>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/20">
                  <TableRow className="hover:bg-transparent border-b">
                    <TableHead className="text-xs font-bold uppercase py-4 pl-6">Item Identity</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-right">Orig/Curr Qty</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-right">Max Allowed</TableHead>
                    <TableHead className="text-xs font-bold uppercase w-32">Return Qty</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-right">Unit Price</TableHead>
                    <TableHead className="text-xs font-bold uppercase min-w-[140px]">Reason Category</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-right">Impact</TableHead>
                    <TableHead className="text-xs font-bold uppercase text-right pr-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.matrixItems.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-32 text-center text-muted-foreground italic bg-muted/5">
                        No return items staged in matrix.
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.matrixItems.map(item => {
                      const isOverLimit = item.return_quantity > item.max_returnable_quantity;
                      return (
                        <TableRow key={item.ui_id} className="group hover:bg-muted/10">
                          <TableCell className="pl-6">
                            <div className="flex flex-col">
                              <span className="font-bold text-sm tracking-tight">{item.item_name}</span>
                              <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {item.ui_id.split('-')[0]}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm">{item.original_quantity.toFixed(3)}</TableCell>
                          <TableCell className="text-right font-mono text-sm font-semibold text-muted-foreground">{item.max_returnable_quantity.toFixed(3)}</TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              className={`h-9 font-mono text-center px-2 ${isOverLimit ? 'border-destructive text-destructive focus:ring-destructive' : 'border-input'}`}
                              value={item.return_quantity || ''}
                              onChange={(e) => handlers.updateMatrixItem(item.ui_id, 'return_quantity', parseFloat(e.target.value) || 0)}
                            />
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm">{item.unit_price.toFixed(2)}</TableCell>
                          <TableCell>
                            <Select 
                              value={item.return_reason} 
                              onValueChange={(val) => handlers.updateMatrixItem(item.ui_id, 'return_reason', val as ReturnReasonCategory)}
                            >
                              <SelectTrigger className="h-9 text-xs">
                                <SelectValue placeholder="Reason" />
                              </SelectTrigger>
                              <SelectContent>
                                {Object.entries(state.REASON_LABELS).map(([key, label]) => (
                                  <SelectItem key={key} value={key} className="rounded-sm text-xs">{label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm font-bold text-primary">
                            {(item.return_quantity * item.unit_price).toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive transition-colors"
                              onClick={() => handlers.removeMatrixItem(item.ui_id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  )}
                </TableBody>
              </Table>
            </div>
            {state.matrixItems.length > 0 && (
              <div className="bg-muted/10 border-t py-3 px-6 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="bg-muted px-2 py-0.5 rounded border border-border/50 text-foreground">{state.matrixItems.length}</span>
                  Line Items in Processing
                </div>
                {state.matrixItems.some(i => i.return_quantity > i.max_returnable_quantity) && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-destructive animate-pulse">
                    <AlertCircle className="w-4 h-4" />
                    VALIDATION ERROR: SOME QUANTITIES EXCEED LIMIT
                  </div>
                )}
              </div>
            )}
          </Card>
        </section>

        {/* Module C: Impact Analysis & Remarks */}
        <section data-controller-name="Impact Analysis & Remarks" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Remarks */}
          <div className="space-y-6">
            <Card className="border-border bg-card shadow-xs">
              <CardHeader className="border-b bg-muted/30 py-4 px-6">
                <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Remarks & Justification</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase flex items-center justify-between">
                    Global Return Reason
                    <span className="text-destructive">REQUIRED</span>
                  </label>
                  <Textarea 
                    placeholder="Enter formal justification for this document entry..." 
                    value={state.globalReason}
                    onChange={(e) => handlers.setGlobalReason(e.target.value)}
                    className="min-h-[100px] resize-none bg-background px-3 py-3"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase">Internal Notes (Private Audit Log)</label>
                  <Textarea 
                    placeholder="Additional context for internal review only..." 
                    value={state.internalNotes}
                    onChange={(e) => handlers.setInternalNotes(e.target.value)}
                    className="min-h-[80px] resize-none bg-background px-3 py-3"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Impact Preview */}
          <Card className="border-border bg-card shadow-xs overflow-hidden border-l-4 border-l-primary">
            <CardHeader className="border-b bg-muted/30 py-4 px-6 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Projected Impact Preview</CardTitle>
              <TrendingUp className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent className="p-0">
              {/* Alert Banner */}
              <div className="bg-warning/10 border-b border-warning/20 p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-warning shrink-0" />
                <p className="text-xs text-warning leading-relaxed font-medium">
                  <span className="font-black">SYSTEM NOTICE:</span> Draft mode active. No inventory stocks or financial ledgers will be modified until this document is officially <span className="underline">POSTED</span> to the ledger.
                </p>
              </div>

              {/* Financial Impact Block */}
              <div className="p-6 border-b bg-muted/5">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total Return Value</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-display font-bold tabular-nums text-foreground">{state.totalFinancialImpact.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    <span className="text-sm font-bold text-muted-foreground uppercase">USD</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-success"></div>
                    <span className="text-xs text-muted-foreground">
                      {state.returnType === 'CUSTOMER_RETURN' && 'Credit entry: Pending customer refund / balance reduction.'}
                      {state.returnType === 'SUPPLIER_RETURN' && 'Debit entry: Pending supplier credit / balance reduction.'}
                      {state.returnType === 'INTERNAL_RETURN' && 'Expense entry: Internal damage cost impact.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Inventory Effect Block */}
              <div className="p-6">
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4">Inventory Movement Preview</span>
                {state.projectedMovements.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 opacity-30">
                    <Box className="w-8 h-8 mb-2" />
                    <p className="text-xs italic">No movements calculated.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {state.projectedMovements.map((move) => (
                      <div key={move.ui_id} className="flex items-center justify-between p-3 rounded-sm border bg-background group hover:border-primary/50 transition-colors">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold truncate max-w-[200px]">{move.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">Target: {move.target}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant="secondary" 
                            className={`px-2 py-0 text-[10px] font-bold ${move.direction === 'IN' ? 'bg-success/10 text-success border-success/20' : 'bg-destructive/10 text-destructive border-destructive/20'}`}
                          >
                            {move.direction}
                          </Badge>
                          <span className="font-mono text-sm font-bold">{move.quantity.toFixed(3)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
