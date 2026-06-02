'use client'

import React from 'react'
import {
  Button,
  Input,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Tabs,
  TabsList,
  TabsTrigger,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Card,
} from '@/backend/components/ui'
import { 
  Plus, 
  Search, 
  FilterX, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  CreditCard,
  Package,
  Wallet,
  ArrowUpRight,
  ChevronRight as BreadcrumbSeparator
} from 'lucide-react'
import type { MaterialPurchaseListState, MaterialPurchaseListHandlers } from '@/backend/hooks/useMaterialPurchaseList'

interface Props {
  state: MaterialPurchaseListState
  handlers: MaterialPurchaseListHandlers
}

export const MaterialPurchaseListView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header & KPI Section */}
      <section className="border-b border-border bg-card/30" data-controller-name="Header & KPI Summary">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Inventory Management</span>
                <BreadcrumbSeparator className="w-4 h-4" />
                <span className="text-foreground">Material Purchases</span>
              </nav>
              <h1 className="text-3xl font-bold font-display tracking-tight">Material Purchases</h1>
            </div>
            <Button 
              onClick={handlers.navigateToCreate} 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Purchase
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-4 border-l-4 border-l-info bg-card flex items-center gap-4">
              <div className="p-3 rounded-md bg-info/10 text-info">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Volume</p>
                <p className="text-2xl font-bold font-display">{state.kpis.totalPurchaseVolume.toLocaleString()}</p>
              </div>
            </Card>
            <Card className="p-4 border-l-4 border-l-primary bg-card flex items-center gap-4">
              <div className="p-3 rounded-md bg-primary/10 text-primary">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Spend</p>
                <p className="text-2xl font-bold font-display text-primary">
                  {state.kpis.totalSpendAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
            </Card>
            <Card className="p-4 border-l-4 border-l-destructive bg-card flex items-center gap-4">
              <div className="p-3 rounded-md bg-destructive/10 text-destructive">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Outstanding Balance</p>
                <p className="text-2xl font-bold font-display text-destructive">
                  {state.kpis.outstandingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Filter & Command Matrix */}
      <section className="bg-background border-b border-border" data-controller-name="Filter Matrix">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col gap-6">
            <Tabs value={state.viewTab} onValueChange={handlers.handleTabChange} className="w-full">
              <TabsList className="bg-muted border border-border h-11 p-1">
                <TabsTrigger value="ALL" className="px-6 data-[state=active]:bg-card">{state.tabLabels.ALL}</TabsTrigger>
                <TabsTrigger value="PENDING" className="px-6 data-[state=active]:bg-card">{state.tabLabels.PENDING}</TabsTrigger>
                <TabsTrigger value="RECENT" className="px-6 data-[state=active]:bg-card">{state.tabLabels.RECENT}</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-full md:w-64">
                <Input 
                  placeholder="Search ID or Code..." 
                  className="h-10 bg-card border-input focus:ring-1 focus:ring-ring transition-all"
                  value={state.filterForm.keyword} 
                  onChange={(e) => handlers.handleFilterFormChange('keyword', e.target.value)} 
                />
              </div>
              
              <div className="w-48">
                <Select 
                  value={state.filterForm.supplierId || 'ALL'} 
                  onValueChange={(val) => handlers.handleFilterFormChange('supplierId', val === 'ALL' ? '' : val)}
                >
                  <SelectTrigger className="h-10 bg-card border-input">
                    <SelectValue placeholder="All Suppliers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Suppliers</SelectItem>
                    {state.suppliers.map(s => (
                      <SelectItem key={s.id} value={s.id} className="rounded-none">
                        {s.name} ({s.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-48">
                <Select 
                  value={state.filterForm.paymentStatus || 'ALL'} 
                  onValueChange={(val) => handlers.handleFilterFormChange('paymentStatus', val === 'ALL' ? '' : val as any)}
                >
                  <SelectTrigger className="h-10 bg-card border-input text-foreground">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Statuses</SelectItem>
                    {Object.entries(state.statusLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Input 
                  type="date" 
                  className="h-10 w-40 bg-card border-input"
                  value={state.filterForm.startDate} 
                  onChange={(e) => handlers.handleFilterFormChange('startDate', e.target.value)} 
                />
                <span className="text-muted-foreground text-sm">—</span>
                <Input 
                  type="date" 
                  className="h-10 w-40 bg-card border-input"
                  value={state.filterForm.endDate} 
                  onChange={(e) => handlers.handleFilterFormChange('endDate', e.target.value)} 
                />
              </div>

              <div className="ml-auto flex items-center gap-2">
                <Button 
                  onClick={handlers.applyFilters}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handlers.clearFilters}
                  className="h-10 px-4 border-input hover:bg-accent hover:text-accent-foreground"
                >
                  <FilterX className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Data Matrix */}
      <section className="container mx-auto px-8 py-8" data-controller-name="Purchase Data Grid">
        <Card className="overflow-hidden border border-border shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent border-b border-border">
                  <TableHead className="w-[140px] font-semibold text-foreground py-4">Purchase ID</TableHead>
                  <TableHead className="font-semibold text-foreground">Supplier</TableHead>
                  <TableHead className="font-semibold text-foreground">Date</TableHead>
                  <TableHead className="font-semibold text-foreground text-center">Items</TableHead>
                  <TableHead className="font-semibold text-foreground text-right">Total Amount</TableHead>
                  <TableHead className="font-semibold text-foreground text-right">Paid</TableHead>
                  <TableHead className="font-semibold text-foreground text-right">Remaining</TableHead>
                  <TableHead className="font-semibold text-foreground text-center">Status</TableHead>
                  <TableHead className="font-semibold text-foreground text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.loading ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-64 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        Processing Purchase Data...
                      </div>
                    </TableCell>
                  </TableRow>
                ) : state.list.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-64 text-center text-muted-foreground">
                      No purchase records found matching the criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  state.list.map((item) => (
                    <TableRow key={item.purchaseId} className="hover:bg-muted/30 transition-colors border-b border-border/50">
                      <TableCell className="font-medium text-primary cursor-pointer hover:underline" onClick={() => handlers.navigateToDetail(item.purchaseId)}>
                        {item.purchaseCode}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{item.supplierName}</span>
                          <span className="text-[10px] text-muted-foreground tracking-tighter uppercase">{item.supplierCode}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm font-body">
                        {item.purchaseDate.split('T')[0]}
                      </TableCell>
                      <TableCell className="text-center font-body">{item.itemsCount}</TableCell>
                      <TableCell className="text-right font-medium font-body">
                        {item.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-right font-body text-success">
                        {item.paidAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-right font-bold font-body text-destructive">
                        {item.remainingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          className={`
                            px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest
                            ${item.paymentStatus === 'UNPAID' ? 'bg-destructive text-destructive-foreground' : 
                              item.paymentStatus === 'PARTIALLY_PAID' ? 'bg-warning text-warning-foreground' : 
                              'bg-success text-success-foreground'}
                          `}
                        >
                          {state.statusLabels[item.paymentStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0"
                            onClick={() => handlers.navigateToDetail(item.purchaseId)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {item.paymentStatus !== 'FULLY_PAID' && (
                            <Button 
                              size="sm" 
                              className="h-8 px-3 bg-primary text-primary-foreground hover:bg-primary/90"
                              onClick={() => handlers.openPaymentDialog(item)}
                            >
                              <CreditCard className="w-3 h-3 mr-2" />
                              Pay
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          
          <div className="border-t border-border bg-muted/20 px-6 py-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Total Records: <span className="text-foreground font-semibold">{state.total}</span>
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground uppercase">Per Page:</span>
                <Select value={state.pageSize.toString()} onValueChange={(v) => handlers.setPageSize(Number(v))}>
                  <SelectTrigger className="h-8 w-20 bg-card text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="20" className="text-xs">20</SelectItem>
                    <SelectItem value="50" className="text-xs">50</SelectItem>
                    <SelectItem value="100" className="text-xs">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  disabled={state.page <= 1} 
                  onClick={() => handlers.setPage(state.page - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm font-medium w-20 text-center">
                  Page {state.page}
                </span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  disabled={state.page * state.pageSize >= state.total} 
                  onClick={() => handlers.setPage(state.page + 1)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Record Payment Dialog */}
      <Dialog open={state.paymentDialogOpen} onOpenChange={handlers.setPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-full overflow-auto bg-card border-border p-0">
          <DialogHeader className="px-6 pt-6">
            <DialogTitle className="text-xl font-bold font-display flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-primary" />
              Record Payment
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              Processing payment for <span className="text-foreground font-semibold">{state.selectedPurchase?.purchaseCode}</span>
            </p>
          </DialogHeader>
          
          <div className="px-6 py-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-muted/40 border border-border">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Remaining Balance</p>
                <p className="text-lg font-bold text-destructive">
                  {state.selectedPurchase?.remainingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Total Purchase</p>
                <p className="text-lg font-bold">
                  {state.selectedPurchase?.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Payment Amount</label>
                <Input 
                  type="number" 
                  min="0.01"
                  step="0.01"
                  max={state.selectedPurchase?.remainingAmount}
                  placeholder="0.00"
                  className="h-10 bg-muted/20 border-input"
                  value={state.paymentForm.amount} 
                  onChange={(e) => handlers.handlePaymentFormChange('amount', e.target.value)} 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Payment Method</label>
                  <Select 
                    value={state.paymentForm.paymentMethod} 
                    onValueChange={(v) => handlers.handlePaymentFormChange('paymentMethod', v as any)}
                  >
                    <SelectTrigger className="h-10 bg-muted/20 border-input">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(state.methodLabels).map(([k, v]) => (
                        <SelectItem key={k} value={k} className="rounded-none">{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Payment Date</label>
                  <Input 
                    type="date" 
                    className="h-10 bg-muted/20 border-input"
                    value={state.paymentForm.paymentDate} 
                    onChange={(e) => handlers.handlePaymentFormChange('paymentDate', e.target.value)} 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Reference</label>
                <Input 
                  placeholder="Transaction ID, Cheque Number..."
                  className="h-10 bg-muted/20 border-input"
                  value={state.paymentForm.reference} 
                  onChange={(e) => handlers.handlePaymentFormChange('reference', e.target.value)} 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Notes</label>
                <Input 
                  placeholder="Additional information..."
                  className="h-10 bg-muted/20 border-input"
                  value={state.paymentForm.notes} 
                  onChange={(e) => handlers.handlePaymentFormChange('notes', e.target.value)} 
                />
              </div>
            </div>
          </div>

          <DialogFooter className="px-6 py-4 bg-muted/30 border-t border-border mt-2">
            <Button 
              variant="outline" 
              onClick={() => handlers.setPaymentDialogOpen(false)}
              className="h-10 px-6"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.submitPayment}
              className="h-10 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            >
              Submit Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
