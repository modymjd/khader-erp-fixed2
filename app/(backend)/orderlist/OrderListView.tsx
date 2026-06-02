'use client'

import React from 'react';
import { 
  Plus, 
  Download, 
  Search, 
  RotateCcw, 
  Eye, 
  FileEdit, 
  CreditCard, 
  Printer,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  MoreHorizontal
} from 'lucide-react';
import type { OrderStatus, OrderPaymentStatus } from '@/backend/actions/OrderList';
import type { OrderListState, OrderListHandlers } from '@/backend/hooks/useOrderList';
import {
  Button,
  Input,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Checkbox,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Badge,
  Card,
  Separator
} from '@/backend/components/ui';

interface Props {
  state: OrderListState;
  handlers: OrderListHandlers;
}

export const OrderListView = ({ state, handlers }: Props) => {
  const {
    filters,
    customers,
    data,
    totalCount,
    metrics,
    isLoading,
    page,
    pageSize,
    sortBy,
    sortOrder,
    selectedIds,
    isPrintDialogOpen,
    printSnapshots,
    isPrinting,
    totalPages,
    ORDER_STATUS_LABELS,
    PAYMENT_STATUS_LABELS
  } = state;

  // Helper for Status Badges
  const getOrderStatusVariant = (status: OrderStatus) => {
    switch (status) {
      case 'COMPLETED': case 'DELIVERED': return 'bg-success text-success-foreground hover:bg-success/90 border-transparent';
      case 'DRAFT': return 'bg-info text-info-foreground hover:bg-info/90 border-transparent';
      case 'PENDING': case 'IN_PRODUCTION': case 'READY': return 'bg-warning text-warning-foreground hover:bg-warning/90 border-transparent';
      case 'CANCELLED': case 'RETURNED': return 'bg-destructive text-destructive-foreground hover:bg-destructive/90 border-transparent';
      default: return 'bg-secondary text-secondary-foreground border-transparent';
    }
  };

  const getPaymentStatusVariant = (status: OrderPaymentStatus) => {
    switch (status) {
      case 'FULLY_PAID': return 'bg-success text-success-foreground border-transparent';
      case 'PARTIALLY_PAID': return 'bg-warning text-warning-foreground border-transparent';
      case 'UNPAID': return 'bg-destructive text-destructive-foreground border-transparent';
      default: return 'bg-muted text-muted-foreground border-transparent';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section data-controller-name="Header Action Bar" className="border-b bg-card">
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-header tracking-tight text-foreground">
              Sales Orders
            </h1>
            <p className="text-muted-foreground text-sm mt-1">Manage industrial sales pipelines and customer invoices</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              className="h-10 border-border hover:bg-accent hover:text-accent-foreground"
            >
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
            <Button 
              onClick={handlers.onNavigateToCreate}
              className="h-10 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Order
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Filter Matrix Section */}
      <section data-controller-name="Advanced Search Filter" className="bg-background">
        <div className="container mx-auto px-8 py-8">
          <Card className="p-6 border-border shadow-md bg-card">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-[240px]">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  Keyword Search
                </label>
                <Input
                  className="h-10 bg-background border-input px-3 focus:ring-1 focus:ring-primary"
                  value={filters.keyword}
                  onChange={(e) => handlers.onFilterChange('keyword', e.target.value)}
                  placeholder="Order ID / Customer Name..."
                />
              </div>

              <div className="w-[200px] flex-shrink-0">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  Customer
                </label>
                <Select
                  value={filters.customer_id || "ALL"}
                  onValueChange={(val) => handlers.onFilterChange('customer_id', val === 'ALL' ? '' : val)}
                >
                  <SelectTrigger className="h-10 bg-background border-input">
                    <SelectValue placeholder="All Customers" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border">
                    <SelectItem value="ALL" className="rounded-md">All Customers</SelectItem>
                    {customers.map((c) => (
                      <SelectItem key={c.customer_id} value={c.customer_id} className="rounded-md">
                        {c.customer_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[180px] flex-shrink-0">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  Start Date
                </label>
                <Input
                  type="date"
                  className="h-10 bg-background border-input px-3"
                  value={filters.start_date}
                  onChange={(e) => handlers.onFilterChange('start_date', e.target.value)}
                />
              </div>

              <div className="w-[180px] flex-shrink-0">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  End Date
                </label>
                <Input
                  type="date"
                  className="h-10 bg-background border-input px-3"
                  value={filters.end_date}
                  onChange={(e) => handlers.onFilterChange('end_date', e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 h-10">
                <Button 
                  variant="secondary" 
                  onClick={handlers.onClearFilters}
                  className="h-10 border border-border"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Clear
                </Button>
                <Button 
                  onClick={handlers.onApplyFilters}
                  className="h-10 bg-primary text-primary-foreground"
                >
                  <Search className="mr-2 h-4 w-4" />
                  Apply Search
                </Button>
              </div>
            </div>

            <Separator className="my-6 bg-border" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
                  Order Status
                </label>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((status) => (
                    <label key={status} className="flex items-center space-x-2 cursor-pointer group">
                      <Checkbox
                        className="border-input data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        checked={filters.order_statuses.includes(status)}
                        onCheckedChange={(checked) => handlers.onToggleOrderStatus(status, !!checked)}
                      />
                      <span className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                        {ORDER_STATUS_LABELS[status]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
                  Payment Status
                </label>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {(Object.keys(PAYMENT_STATUS_LABELS) as OrderPaymentStatus[]).map((status) => (
                    <label key={status} className="flex items-center space-x-2 cursor-pointer group">
                      <Checkbox
                        className="border-input data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        checked={filters.payment_statuses.includes(status)}
                        onCheckedChange={(checked) => handlers.onTogglePaymentStatus(status, !!checked)}
                      />
                      <span className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                        {PAYMENT_STATUS_LABELS[status]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 3. Metrics Ribbon Section */}
      <section data-controller-name="Metrics Summary" className="bg-background">
        <div className="container mx-auto px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-5 border-l-4 border-l-primary bg-card flex flex-col justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Orders</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-header text-foreground">{metrics.totalOrders}</span>
                <span className="text-xs text-muted-foreground">Entries</span>
              </div>
            </Card>
            <Card className="p-5 border-l-4 border-l-success bg-card flex flex-col justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Revenue Forecast</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-header text-foreground">{metrics.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span className="text-xs text-muted-foreground">USD</span>
              </div>
            </Card>
            <Card className="p-5 border-l-4 border-l-destructive bg-card flex flex-col justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Unpaid Balance</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-header text-foreground">{metrics.totalRemaining.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span className="text-xs text-muted-foreground">USD</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Data Table Section */}
      <section data-controller-name="Order Data Matrix" className="bg-background pb-12">
        <div className="container mx-auto px-8">
          {selectedIds.length > 0 && (
            <div className="mb-4 p-4 bg-muted/50 border border-primary/20 rounded-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="px-2 py-1 text-xs font-bold">
                  {selectedIds.length} SELECTED
                </Badge>
                <span className="text-sm text-muted-foreground">Apply actions to the selected records.</span>
              </div>
              <Button
                size="sm"
                variant="default"
                disabled={isPrinting}
                onClick={() => handlers.onPrintInvoices(selectedIds)}
                className="bg-primary hover:bg-primary/90"
              >
                <Printer className="mr-2 h-4 w-4" />
                Print Selected Invoices
              </Button>
            </div>
          )}

          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="w-12 px-4">
                    <Checkbox
                      checked={data.length > 0 && selectedIds.length === data.length}
                      onCheckedChange={(checked) => handlers.onSelectAll(!!checked)}
                      className="border-input"
                    />
                  </TableHead>
                  {[
                    { key: 'order_code', label: 'Order ID' },
                    { key: 'customer_name', label: 'Customer' },
                    { key: 'order_date', label: 'Date' },
                    { key: 'order_totalAmount', label: 'Total', align: 'right' },
                    { key: 'order_paidAmount', label: 'Paid', align: 'right' },
                    { key: 'order_remainingAmount', label: 'Remaining', align: 'right' },
                    { key: 'order_status', label: 'Status' },
                    { key: 'order_paymentStatus', label: 'Payment' },
                  ].map((col) => (
                    <TableHead 
                      key={col.key}
                      className={`cursor-pointer transition-colors hover:text-foreground text-xs font-bold uppercase tracking-wider ${col.align === 'right' ? 'text-right' : ''}`}
                      onClick={() => handlers.onSort(col.key as any)}
                    >
                      <div className={`flex items-center gap-1 ${col.align === 'right' ? 'justify-end' : ''}`}>
                        {col.label}
                        <div className="w-4 h-4 flex items-center">
                          {sortBy === col.key && (
                            sortOrder === 'asc' ? <MoreHorizontal className="h-3 w-3 rotate-90" /> : <MoreHorizontal className="h-3 w-3 -rotate-90" />
                          )}
                        </div>
                      </div>
                    </TableHead>
                  ))}
                  <TableHead className="text-right px-4 uppercase text-xs font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={11} className="h-64 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="h-8 w-8 animate-spin border-4 border-primary border-t-transparent rounded-full" />
                        <span className="text-muted-foreground font-medium">Synchronizing order database...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : data.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={11} className="h-64 text-center">
                      <div className="flex flex-col items-center gap-2 opacity-50">
                        <AlertCircle className="h-12 w-12" />
                        <span className="text-lg font-semibold tracking-tight">No records found</span>
                        <p className="text-sm">Try adjusting your filters or search keywords</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  data.map((item) => (
                    <TableRow key={item.order_id} className="border-border hover:bg-muted/20 group">
                      <TableCell className="px-4">
                        <Checkbox
                          checked={selectedIds.includes(item.order_id)}
                          onCheckedChange={(checked) => handlers.onSelectRow(item.order_id, !!checked)}
                          className="border-input"
                        />
                      </TableCell>
                      <TableCell className="font-mono text-xs font-bold">
                        <button
                          onClick={() => handlers.onNavigateToDetail(item.order_id)}
                          className="text-primary hover:underline underline-offset-4"
                        >
                          {item.order_code}
                        </button>
                      </TableCell>
                      <TableCell className="font-medium max-w-[180px] truncate">
                        {item.customer_name}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground tabular-nums">
                        {item.order_date.substring(0, 10)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {item.order_totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-success">
                        {item.order_paidAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className={`text-right tabular-nums font-semibold ${item.order_remainingAmount > 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                        {item.order_remainingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell>
                        <Badge className={`rounded-md text-[10px] font-bold px-2 py-0.5 ${getOrderStatusVariant(item.order_status)}`}>
                          {ORDER_STATUS_LABELS[item.order_status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`rounded-md text-[10px] font-bold px-2 py-0.5 ${getPaymentStatusVariant(item.order_paymentStatus)}`}>
                          {PAYMENT_STATUS_LABELS[item.order_paymentStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-4">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:bg-accent hover:text-accent-foreground"
                            onClick={() => handlers.onNavigateToDetail(item.order_id)}
                            title="View"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {(item.order_status === 'DRAFT' || item.order_status === 'PENDING') && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-info hover:text-info-foreground"
                              onClick={() => handlers.onNavigateToEdit(item.order_id)}
                              title="Edit"
                            >
                              <FileEdit className="h-4 w-4" />
                            </Button>
                          )}
                          {(item.order_paymentStatus === 'UNPAID' || item.order_paymentStatus === 'PARTIALLY_PAID') && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-warning hover:text-warning-foreground"
                              onClick={() => handlers.onNavigateToPayment(item.order_id)}
                              title="Register Payment"
                            >
                              <CreditCard className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={isPrinting}
                            className="h-8 w-8 hover:bg-primary hover:text-primary-foreground"
                            onClick={() => handlers.onPrintInvoices([item.order_id])}
                            title="Print Invoice"
                          >
                            <Printer className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination Section */}
            <div className="flex items-center justify-between px-6 py-4 bg-muted/20 border-t border-border">
              <div className="flex items-center gap-6">
                <span className="text-sm text-muted-foreground font-medium tabular-nums">
                  Showing <span className="text-foreground">{(page - 1) * pageSize + (data.length > 0 ? 1 : 0)}</span> to{' '}
                  <span className="text-foreground">{Math.min(page * pageSize, totalCount)}</span> of <span className="text-foreground">{totalCount}</span> entries
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-bold uppercase">Rows per page:</span>
                  <Select
                    value={pageSize.toString()}
                    onValueChange={(val) => handlers.onPageSizeChange(Number(val))}
                  >
                    <SelectTrigger className="h-8 w-20 bg-background border-input text-xs font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" size="icon" className="h-8 w-8"
                  disabled={page <= 1} onClick={() => handlers.onPageChange(1)}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" size="icon" className="h-8 w-8"
                  disabled={page <= 1} onClick={() => handlers.onPageChange(page - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="px-4 py-1.5 bg-background border border-border rounded-md text-xs font-bold tabular-nums">
                  Page {page} of {totalPages}
                </div>

                <Button 
                  variant="outline" size="icon" className="h-8 w-8"
                  disabled={page >= totalPages} onClick={() => handlers.onPageChange(page + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" size="icon" className="h-8 w-8"
                  disabled={page >= totalPages} onClick={() => handlers.onPageChange(totalPages)}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Print Invoice Dialog */}
      <Dialog open={isPrintDialogOpen} onOpenChange={handlers.onSetPrintDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col p-0 border-border bg-card shadow-2xl">
          <DialogHeader className="p-6 border-b border-border bg-muted/20">
            <DialogTitle className="text-xl font-header font-bold flex items-center gap-2">
              <Printer className="h-5 w-5 text-primary" />
              Invoice Preview Snapshot
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex-1 overflow-auto p-8 space-y-8 bg-background">
            {printSnapshots.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-3">
                <AlertCircle className="h-10 w-10 opacity-20" />
                <p>No snapshots available for the selected orders.</p>
              </div>
            ) : (
              printSnapshots.map((snap) => (
                <div key={snap.order_id} className="border border-border rounded-lg bg-card shadow-sm p-6 relative">
                  <Badge className="absolute top-4 right-4 bg-primary/10 text-primary border-none text-[10px] font-bold">
                    PREVIEW ONLY
                  </Badge>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
                    Invoice: <span className="text-foreground">{snap.order_code}</span>
                  </h3>
                  <div className="bg-muted/30 p-4 rounded-md font-mono text-xs leading-relaxed border border-border">
                    <pre className="whitespace-pre-wrap">
                      {JSON.stringify(snap.invoice_snapshot ?? {}, null, 2)}
                    </pre>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
            <Button 
              variant="outline" 
              onClick={() => handlers.onSetPrintDialogOpen(false)}
              className="h-11 px-6 border-border"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.onPrintBrowser}
              className="h-11 px-8 bg-primary text-primary-foreground shadow-lg shadow-primary/20"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Confirm & Print
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
