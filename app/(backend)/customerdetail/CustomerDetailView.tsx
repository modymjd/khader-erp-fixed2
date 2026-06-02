'use client'

import React from 'react'
import { 
  ChevronLeft, 
  CreditCard, 
  Edit3, 
  History, 
  FileText, 
  Wallet, 
  ArrowLeftRight, 
  Calendar,
  ChevronRight
} from 'lucide-react'
import type {
  CustomerStatus,
  CustomerPaymentStatus,
  OrderStatus,
  OrderPaymentStatus,
  PaymentMethod,
  ReturnStatus,
} from '@/backend/actions/CustomerDetail'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { CustomerDetailState, CustomerDetailHandlers } from '@/backend/hooks/useCustomerDetail'

interface Props {
  state: CustomerDetailState
  handlers: CustomerDetailHandlers
}

// Semantic Color Mapping for Industrial Theme
const STATUS_VARIANTS: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ACTIVE: "default",
  INACTIVE: "secondary",
  FULLY_PAID: "default",
  PARTIALLY_PAID: "outline",
  UNPAID: "destructive",
  COMPLETED: "default",
  CANCELLED: "destructive",
  PROCESSED: "default",
  DRAFT: "outline",
}

const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = { ACTIVE: 'Active', INACTIVE: 'Inactive' }
const CUSTOMER_PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = { FULLY_PAID: 'Fully Paid', PARTIALLY_PAID: 'Partially Paid', UNPAID: 'Unpaid' }
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = { DRAFT: 'Draft', PENDING: 'Pending', CONFIRMED: 'Confirmed', IN_PRODUCTION: 'In Production', READY: 'Ready', DELIVERED: 'Delivered', COMPLETED: 'Completed', CANCELLED: 'Cancelled', RETURNED: 'Returned' }
const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = { UNPAID: 'Unpaid', PARTIALLY_PAID: 'Partially Paid', FULLY_PAID: 'Fully Paid' }
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = { CASH: 'Cash', BANK_TRANSFER: 'Bank Transfer', CARD: 'Card', CHEQUE: 'Cheque', MOBILE_WALLET: 'Mobile Wallet', OTHER: 'Other' }
const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = { DRAFT: 'Draft', PROCESSED: 'Processed', CANCELLED: 'Cancelled' }

export const CustomerDetailView = ({ state, handlers }: Props) => {
  if (!state.customerId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <h2 className="text-2xl font-display font-bold text-foreground">Invalid Context</h2>
        <p className="text-muted-foreground">No customer ID specified. Please access this page from the customer list.</p>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Module */}
      <section data-controller-name="Context Actions" className="border-b border-border bg-card">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              {/* Breadcrumb - Static */}
              <nav className="flex items-center text-sm text-muted-foreground font-medium">
                <span>Customers</span>
                <ChevronRight className="w-4 h-4 mx-2" />
                <span className="text-primary">Customer Detail</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-display font-bold tracking-tight">
                  {state.profile?.name || "Loading..."}
                </h1>
                <span className="px-2 py-1 bg-muted rounded text-xs font-mono text-muted-foreground border border-border">
                  {state.profile?.customerCode}
                </span>
                {state.profile && (
                  <>
                    <Badge variant={STATUS_VARIANTS[state.profile.status] || "default"}>
                      {CUSTOMER_STATUS_LABELS[state.profile.status]}
                    </Badge>
                    <Badge variant={STATUS_VARIANTS[state.profile.paymentStatus] || "default"}>
                      {CUSTOMER_PAYMENT_STATUS_LABELS[state.profile.paymentStatus]}
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="h-10 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                onClick={handlers.handleEditCustomer}
                disabled={state.profileLoading}
              >
                <Edit3 className="w-4 h-4 mr-2" /> Edit Customer
              </Button>
              <Button 
                className="h-10 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handlers.handleRegisterPayment}
                disabled={state.profileLoading}
              >
                <CreditCard className="w-4 h-4 mr-2" /> Register Payment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Top Dashboard Grid */}
      <section data-controller-name="Customer Insights" className="bg-background">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Profile Info */}
            <Card className="lg:col-span-4 bg-card border-border overflow-hidden">
              <CardHeader className="border-b border-border bg-muted/50 py-4">
                <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground flex items-center">
                  <FileText className="w-4 h-4 mr-2" /> Customer Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {state.profileLoading ? (
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-y-3">
                    <InfoRow label="Category" value={state.profile?.category} />
                    <InfoRow label="Phone" value={state.profile?.phone} />
                    <InfoRow label="Email" value={state.profile?.email} />
                    <InfoRow label="Address" value={state.profile?.address} />
                    <InfoRow label="Registered" value={state.profile ? handlers.formatDate(state.profile.registrationDate) : null} />
                    <div className="pt-2 border-t border-border mt-2">
                      <p className="text-xs text-muted-foreground mb-1 uppercase tracking-tighter">Notes</p>
                      <p className="text-sm italic text-foreground/80 line-clamp-3">{state.profile?.notes || 'No internal notes'}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Financial Metrics */}
            <Card className="lg:col-span-4 bg-card border-border">
              <CardHeader className="border-b border-border bg-muted/50 py-4">
                <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground flex items-center">
                  <Wallet className="w-4 h-4 mr-2" /> Financial Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <MetricBlock label="Purchased Qty" value={state.profile?.totalPurchasedQuantity.toFixed(3)} />
                    <MetricBlock label="Sales Value" value={state.profile?.totalSalesValue.toFixed(2)} prefix="$" />
                  </div>
                  <div className="pt-6 border-t border-border">
                    <div className="flex justify-between items-end">
                      <MetricBlock label="Remaining Balance" value={state.profile?.remainingBalance.toFixed(2)} prefix="$" highlight />
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-tighter">Paid Total</p>
                        <p className="text-lg font-bold text-success">${state.profile?.totalPaid.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Debt Aging */}
            <Card className="lg:col-span-4 bg-card border-border">
              <CardHeader className="border-b border-border bg-muted/50 py-4">
                <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground flex items-center">
                  <History className="w-4 h-4 mr-2" /> Debt Aging Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {state.aging ? (
                  <div className="space-y-4">
                    <AgingRow label="Current" value={state.aging.notOverdue} color="text-success" />
                    <AgingRow label="1-30 Days" value={state.aging.overdue1To30} color="text-warning" />
                    <AgingRow label="31-60 Days" value={state.aging.overdue31To60} color="text-destructive" />
                    <AgingRow label="60+ Days" value={state.aging.overdue60Plus} color="text-destructive font-bold" />
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden flex mt-6">
                      <div className="h-full bg-success" style={{ width: `${(state.aging.notOverdue / (state.profile?.remainingBalance || 1)) * 100}%` }} />
                      <div className="h-full bg-warning" style={{ width: `${(state.aging.overdue1To30 / (state.profile?.remainingBalance || 1)) * 100}%` }} />
                      <div className="h-full bg-destructive" style={{ width: `${((state.aging.overdue31To60 + state.aging.overdue60Plus) / (state.profile?.remainingBalance || 1)) * 100}%` }} />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground italic">No aging data available</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Relational Data Matrices */}
      <section data-controller-name="Relational Data Matrix" className="container mx-auto px-8 pb-12">
        <Tabs value={state.activeTab} onValueChange={handlers.setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-muted/30 h-12 p-1 border border-border">
            <TabsTrigger value="orders" className="text-sm font-header data-[state=active]:bg-card data-[state=active]:text-primary border-transparent">
              <FileText className="w-4 h-4 mr-2" /> Order Lifecycle
            </TabsTrigger>
            <TabsTrigger value="payments" className="text-sm font-header data-[state=active]:bg-card data-[state=active]:text-primary border-transparent">
              <CreditCard className="w-4 h-4 mr-2" /> Payment Ledger
            </TabsTrigger>
            <TabsTrigger value="returns" className="text-sm font-header data-[state=active]:bg-card data-[state=active]:text-primary border-transparent">
              <ArrowLeftRight className="w-4 h-4 mr-2" /> Return History
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Orders */}
          <TabsContent value="orders" className="mt-0 focus-visible:ring-0">
            <Card className="border-border bg-card">
              <div className="p-4 border-b border-border flex flex-wrap items-center gap-4 bg-muted/20">
                <Select value={state.orderFilter} onValueChange={(val: 'OPEN' | 'ALL') => handlers.setOrderFilter(val)}>
                  <SelectTrigger className="w-[180px] h-9 bg-background">
                    <SelectValue placeholder="Status Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="OPEN">Open Orders</SelectItem>
                    <SelectItem value="ALL">All Orders History</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <TableContent 
                isLoading={state.ordersLoading} 
                isEmpty={state.ordersData.length === 0} 
                emptyMsg="No orders found for this customer."
              >
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Code</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Order Date</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Total</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Paid</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Balance</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Status</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.ordersData.map(order => (
                      <TableRow key={order.id} className="hover:bg-muted/30 border-border">
                        <TableCell className="font-mono text-sm">{order.orderCode}</TableCell>
                        <TableCell className="text-sm">{handlers.formatDate(order.orderDate)}</TableCell>
                        <TableCell className="text-sm font-medium">${order.totalAmount.toFixed(2)}</TableCell>
                        <TableCell className="text-sm text-success">${order.paidAmount.toFixed(2)}</TableCell>
                        <TableCell className="text-sm text-destructive font-medium">${order.remainingAmount.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant={STATUS_VARIANTS[order.status] || "outline"} className="text-[10px] uppercase">
                            {ORDER_STATUS_LABELS[order.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 px-2 hover:bg-primary hover:text-primary-foreground" 
                            onClick={() => handlers.handleViewOrderDetail(order.id)}
                          >
                            View Detail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContent>
              <PaginationFooter 
                page={state.orderPage} 
                pageSize={state.ordersPageSize} 
                total={state.ordersTotal} 
                onPageChange={handlers.setOrderPage} 
              />
            </Card>
          </TabsContent>

          {/* Tab 2: Payments */}
          <TabsContent value="payments" className="mt-0 focus-visible:ring-0">
            <Card className="border-border bg-card">
              <div className="p-4 border-b border-border flex flex-wrap items-center gap-4 bg-muted/20">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="date" 
                    className="w-[160px] h-9 bg-background"
                    value={state.paymentStartDate} 
                    onChange={(e) => handlers.setPaymentStartDate(e.target.value)} 
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input 
                    type="date" 
                    className="w-[160px] h-9 bg-background"
                    value={state.paymentEndDate} 
                    onChange={(e) => handlers.setPaymentEndDate(e.target.value)} 
                  />
                </div>
              </div>
              <TableContent 
                isLoading={state.paymentsLoading} 
                isEmpty={state.paymentsData.length === 0} 
                emptyMsg="No payments recorded in this range."
              >
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Code</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Date</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Amount</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Method</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Ref ID</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.paymentsData.map(payment => (
                      <TableRow key={payment.id} className="hover:bg-muted/30 border-border">
                        <TableCell className="font-mono text-sm">{payment.paymentCode}</TableCell>
                        <TableCell className="text-sm">{handlers.formatDate(payment.paymentDate)}</TableCell>
                        <TableCell className="text-sm font-bold text-success">${payment.amount.toFixed(2)}</TableCell>
                        <TableCell className="text-sm">
                          <span className="px-2 py-0.5 rounded bg-muted text-xs border border-border">
                            {PAYMENT_METHOD_LABELS[payment.paymentMethod]}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{payment.reference || '-'}</TableCell>
                        <TableCell className="text-sm max-w-[200px] truncate">{payment.notes || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContent>
              <PaginationFooter 
                page={state.paymentPage} 
                pageSize={state.paymentsPageSize} 
                total={state.paymentsTotal} 
                onPageChange={handlers.setPaymentPage} 
              />
            </Card>
          </TabsContent>

          {/* Tab 3: Returns */}
          <TabsContent value="returns" className="mt-0 focus-visible:ring-0">
            <Card className="border-border bg-card">
              <div className="p-4 border-b border-border flex flex-wrap items-center gap-4 bg-muted/20">
                <Select 
                  value={state.returnStatusFilter} 
                  onValueChange={(val: ReturnStatus | 'ALL') => handlers.setReturnStatusFilter(val)}
                >
                  <SelectTrigger className="w-[180px] h-9 bg-background">
                    <SelectValue placeholder="Status Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Return Statuses</SelectItem>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="PROCESSED">Processed</SelectItem>
                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <TableContent 
                isLoading={state.returnsLoading} 
                isEmpty={state.returnsData.length === 0} 
                emptyMsg="No return records found."
              >
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Code</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Date</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Order Ref</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Impact</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Reason</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground">Status</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-muted-foreground text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.returnsData.map(ret => (
                      <TableRow key={ret.id} className="hover:bg-muted/30 border-border">
                        <TableCell className="font-mono text-sm">{ret.returnCode}</TableCell>
                        <TableCell className="text-sm">{handlers.formatDate(ret.returnDate)}</TableCell>
                        <TableCell className="text-sm font-mono text-muted-foreground">{ret.orderCode || '-'}</TableCell>
                        <TableCell className="text-sm font-medium text-destructive">-${ret.financialImpact.toFixed(2)}</TableCell>
                        <TableCell className="text-sm truncate max-w-[150px]">{ret.reason}</TableCell>
                        <TableCell>
                          <Badge variant={STATUS_VARIANTS[ret.status] || "outline"} className="text-[10px] uppercase">
                            {RETURN_STATUS_LABELS[ret.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 px-2 hover:bg-primary hover:text-primary-foreground" 
                            onClick={() => handlers.handleViewReturnDetail(ret.id)}
                          >
                            View Detail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContent>
              <PaginationFooter 
                page={state.returnPage} 
                pageSize={state.returnsPageSize} 
                total={state.returnsTotal} 
                onPageChange={handlers.setReturnPage} 
              />
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  )
}

// Internal Helper Components
const InfoRow = ({ label, value }: { label: string, value: string | null | undefined }) => (
  <div className="flex justify-between items-start text-sm py-1 border-b border-border/50 last:border-0">
    <span className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest mt-0.5">{label}</span>
    <span className="text-foreground text-right font-medium">{value || '-'}</span>
  </div>
)

const MetricBlock = ({ label, value, prefix = "", highlight = false }: { label: string, value: string | undefined, prefix?: string, highlight?: boolean }) => (
  <div className="flex flex-col">
    <span className="text-xs text-muted-foreground mb-1 uppercase tracking-tighter">{label}</span>
    <span className={`text-2xl font-display font-bold ${highlight ? 'text-primary' : 'text-foreground'}`}>
      {prefix}{value}
    </span>
  </div>
)

const AgingRow = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="flex justify-between items-center py-1">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className={`text-sm font-mono ${color}`}>${value.toFixed(2)}</span>
  </div>
)

const TableContent = ({ isLoading, isEmpty, emptyMsg, children }: { isLoading: boolean, isEmpty: boolean, emptyMsg: string, children: React.ReactNode }) => {
  if (isLoading) return <div className="py-20 text-center text-muted-foreground animate-pulse">Loading data matrix...</div>
  if (isEmpty) return <div className="py-20 text-center text-muted-foreground italic">{emptyMsg}</div>
  return <div className="overflow-x-auto">{children}</div>
}

const PaginationFooter = ({ page, pageSize, total, onPageChange }: { page: number, pageSize: number, total: number, onPageChange: (fn: (p: number) => number) => void }) => {
  const totalPages = Math.ceil(total / pageSize) || 1
  return (
    <div className="p-4 border-t border-border flex items-center justify-between bg-muted/10">
      <p className="text-xs text-muted-foreground">
        Showing Page <span className="font-bold text-foreground">{page}</span> of <span className="font-bold text-foreground">{totalPages}</span>
      </p>
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="h-8 bg-background border-border hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
          disabled={page <= 1} 
          onClick={() => onPageChange(p => p - 1)}
        >
          Previous
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="h-8 bg-background border-border hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
          disabled={page >= totalPages} 
          onClick={() => onPageChange(p => p + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
