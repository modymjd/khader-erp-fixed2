'use client'

import React from 'react'
import { 
  ChevronRight, 
  Search, 
  Calculator, 
  CreditCard, 
  FileText, 
  ArrowRight, 
  History,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import type { PaymentMethod } from '@/backend/actions/CustomerPaymentRegistration'
import type { CustomerPaymentRegistrationState, CustomerPaymentRegistrationHandlers } from '@/backend/hooks/useCustomerPaymentRegistration'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow, 
  TableFooter 
} from "@/components/ui/table"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface Props {
  state: CustomerPaymentRegistrationState
  handlers: CustomerPaymentRegistrationHandlers
}

export const CustomerPaymentRegistrationView = ({ state, handlers }: Props) => {
  const { 
    isLoading, isSubmitting, customerContext, allocations, form, 
    searchQuery, searchResults, isSearchLoading, hasSearched,
    totalAllocated, paymentAmountNum, unallocatedAmount, projectedRemainingDebt,
    isBalanced, tableTotals, PAYMENT_METHOD_LABELS, ORDER_STATUS_LABELS 
  } = state;

  // Loading State
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="text-muted-foreground font-body">Loading payment context...</p>
      </div>
    );
  }

  // Common Header Component
  const PageHeader = () => (
    <section className="w-full border-b border-border bg-card/50" data-controller-name="Page Header">
      <div className="container mx-auto px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-2 font-body">
              <span>Home</span>
              <ChevronRight className="w-4 h-4" />
              <span>Customers</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Register Payment</span>
            </nav>
            <h1 className="text-3xl font-bold font-header tracking-tight">Register Customer Payment</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={handlers.handleCancel} 
              disabled={isSubmitting}
              className="h-10 px-6"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.handleSubmit} 
              disabled={isSubmitting || !isBalanced || paymentAmountNum <= 0 || !customerContext}
              className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
            >
              {isSubmitting ? 'Processing...' : 'Register & Post Payment'}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );

  // State 1: Search Customer (No context loaded yet)
  if (!customerContext) {
    return (
      <div className="min-h-screen bg-background font-body">
        <PageHeader />
        <section className="w-full" data-controller-name="Customer Selection">
          <div className="container mx-auto px-8 py-8">
            <Card className="border-border shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-header flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  Select Customer for Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-3 max-w-2xl">
                  <Input 
                    value={searchQuery} 
                    onChange={(e) => handlers.setSearchQuery(e.target.value)} 
                    placeholder="Search by customer name or code..."
                    className="h-11 bg-muted/50 border-input px-4"
                  />
                  <Button 
                    onClick={handlers.handleSearchCustomers} 
                    disabled={isSearchLoading}
                    className="h-11 px-8 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {isSearchLoading ? 'Searching...' : 'Search'}
                  </Button>
                </div>
                
                {hasSearched && searchResults.length === 0 && (
                  <div className="flex items-center gap-2 text-warning font-medium p-4 bg-warning/10 rounded-md">
                    <AlertCircle className="w-5 h-5" />
                    No customers found. Please try a different search term.
                  </div>
                )}

                {searchResults.length > 0 && (
                  <div className="rounded-md border border-border overflow-hidden">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="w-[150px] font-semibold">Code</TableHead>
                          <TableHead className="font-semibold">Name</TableHead>
                          <TableHead className="font-semibold">Contact</TableHead>
                          <TableHead className="text-right font-semibold">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {searchResults.map((cust) => (
                          <TableRow key={cust.customer_id} className="hover:bg-accent/30 transition-colors">
                            <TableCell className="font-medium font-body">{cust.customer_code}</TableCell>
                            <TableCell className="font-header">{cust.customer_name}</TableCell>
                            <TableCell className="text-muted-foreground">{cust.contact_info || 'N/A'}</TableCell>
                            <TableCell className="text-right">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => handlers.handleSelectCustomer(cust.customer_id)}
                                className="text-primary hover:text-primary-foreground hover:bg-primary gap-2"
                              >
                                Select <ArrowRight className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  // State 2: Main Registration Form
  return (
    <div className="min-h-screen bg-background font-body pb-12">
      <PageHeader />

      {/* Module A: Customer Context & Financial Summary */}
      <section className="w-full" data-controller-name="Financial Context">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Customer Details */}
            <Card className="lg:col-span-1 border-border shadow-sm">
              <CardHeader className="bg-muted/30 py-4 border-b">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Customer Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">CUSTOMER NAME</label>
                  <p className="text-lg font-bold font-header text-foreground">{customerContext.customer.customer_name}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">CODE</label>
                    <p className="font-medium">{customerContext.customer.customer_code}</p>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">CONTACT</label>
                    <p className="font-medium truncate">{customerContext.customer.primary_contact || 'N/A'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Dashboard */}
            <Card className="lg:col-span-2 border-border shadow-sm overflow-hidden">
              <CardHeader className="bg-muted/30 py-4 border-b">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Calculator className="w-4 h-4" /> Financial Impact Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-3 h-full divide-y md:divide-y-0 md:divide-x divide-border">
                  <div className="p-6 flex flex-col justify-center">
                    <span className="text-xs font-semibold text-muted-foreground mb-2">BALANCE BEFORE</span>
                    <span className="text-2xl font-bold font-header text-warning">
                      ${customerContext.customer.current_total_debt.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col justify-center bg-primary/5">
                    <span className="text-xs font-semibold text-primary mb-2 uppercase">Payment Amount</span>
                    <span className="text-2xl font-bold font-header text-primary">
                      ${paymentAmountNum.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <span className="text-xs font-semibold text-muted-foreground mb-2">PROJECTED BALANCE</span>
                    <span className="text-2xl font-bold font-header text-success">
                      ${projectedRemainingDebt.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Module B: Payment Details Form */}
      <section className="w-full" data-controller-name="Payment Form">
        <div className="container mx-auto px-8 pb-8">
          <Card className="border-border shadow-sm">
            <CardHeader className="border-b border-border py-4 bg-muted/20">
              <CardTitle className="text-lg font-header flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Transaction Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Payment Amount</label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={form.payment_amount} 
                      onChange={(e) => handlers.handleFormChange('payment_amount', e.target.value)} 
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      className="h-10 pl-4 pr-4 bg-muted/20 border-input font-bold text-primary focus:ring-2"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Payment Method</label>
                  <Select 
                    value={form.payment_method} 
                    onValueChange={(val) => handlers.handleFormChange('payment_method', val as PaymentMethod)}
                  >
                    <SelectTrigger className="h-10 bg-muted/20 border-input">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="rounded-md">
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Payment Date</label>
                  <Input 
                    type="date" 
                    value={form.payment_date} 
                    onChange={(e) => handlers.handleFormChange('payment_date', e.target.value)} 
                    className="h-10 bg-muted/20 border-input px-4"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Reference / Receipt No.</label>
                  <Input 
                    type="text" 
                    value={form.reference} 
                    onChange={(e) => handlers.handleFormChange('reference', e.target.value)} 
                    placeholder="Ref #0000"
                    className="h-10 bg-muted/20 border-input px-4"
                  />
                </div>

                <div className="md:col-span-2 lg:col-span-4 space-y-2">
                  <label className="text-sm font-semibold text-foreground">Internal Notes</label>
                  <Textarea 
                    value={form.notes} 
                    onChange={(e) => handlers.handleFormChange('notes', e.target.value)} 
                    placeholder="Add internal remarks about this transaction..."
                    className="min-h-[80px] bg-muted/20 border-input p-4 resize-none"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Module C: Order Allocation Matrix */}
      <section className="w-full" data-controller-name="Allocation Matrix">
        <div className="container mx-auto px-8">
          <Card className="border-border shadow-sm">
            <CardHeader className="border-b border-border py-4 bg-muted/20 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-header flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Open Order Allocation
              </CardTitle>
              <Button 
                variant="outline"
                size="sm"
                onClick={handlers.handleAutoAllocate} 
                disabled={paymentAmountNum <= 0 || customerContext.open_orders.length === 0}
                className="h-8 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground gap-2 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" /> Auto-Allocate
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {/* Allocation Stats Bar */}
              <div className="bg-muted/10 p-4 border-b border-border grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Payment</span>
                  <span className="text-lg font-bold">${paymentAmountNum.toFixed(2)}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Allocated Amount</span>
                  <span className="text-lg font-bold text-primary">${totalAllocated.toFixed(2)}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Unallocated Remaining</span>
                  <span className={`text-lg font-bold ${unallocatedAmount !== 0 ? 'text-destructive' : 'text-success'}`}>
                    ${unallocatedAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {customerContext.open_orders.length === 0 ? (
                <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
                  <AlertCircle className="w-12 h-12 text-muted-foreground/30" />
                  <p className="text-muted-foreground font-body">No open orders available for allocation.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="font-semibold whitespace-nowrap">Order Code</TableHead>
                        <TableHead className="font-semibold whitespace-nowrap">Date</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold text-right">Total</TableHead>
                        <TableHead className="font-semibold text-right">Paid</TableHead>
                        <TableHead className="font-semibold text-right text-primary">Balance</TableHead>
                        <TableHead className="font-semibold w-[180px]">Allocation</TableHead>
                        <TableHead className="font-semibold text-right">New Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customerContext.open_orders.map((order) => {
                        const allocVal = parseFloat(allocations[order.order_id]) || 0;
                        const newRem = Math.max(0, order.remaining_amount - allocVal);
                        
                        return (
                          <TableRow key={order.order_id} className="hover:bg-accent/20">
                            <TableCell>
                              <Button 
                                variant="link" 
                                onClick={() => handlers.navigateToOrderDetail(order.order_id)}
                                className="h-auto p-0 font-bold text-primary hover:underline"
                              >
                                {order.order_code}
                              </Button>
                            </TableCell>
                            <TableCell className="text-muted-foreground tabular-nums">
                              {order.order_date.substring(0, 10)}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="font-medium bg-muted/40">
                                {ORDER_STATUS_LABELS[order.order_status]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right tabular-nums font-medium">
                              {order.total_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground">
                              {order.paid_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell className="text-right tabular-nums font-bold text-primary bg-primary/5">
                              {order.remaining_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell>
                              <Input 
                                type="number"
                                min="0"
                                max={order.remaining_amount}
                                step="0.01"
                                value={allocations[order.order_id] ?? ''}
                                onChange={(e) => handlers.handleAllocationChange(order.order_id, e.target.value, order.remaining_amount)}
                                className="h-9 px-3 bg-card border-input font-bold text-right"
                              />
                            </TableCell>
                            <TableCell className="text-right tabular-nums font-bold">
                              {newRem.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                    <TableFooter className="bg-muted/80">
                      <TableRow className="hover:bg-muted/80">
                        <TableCell colSpan={3} className="font-bold text-foreground">TOTALS</TableCell>
                        <TableCell className="text-right tabular-nums font-bold">
                          {tableTotals.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold">
                          {tableTotals.paid.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-primary">
                          {tableTotals.remaining.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-primary">
                          {totalAllocated.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold">
                          {(tableTotals.remaining - totalAllocated).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
