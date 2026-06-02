'use client'

import React from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  Download, 
  Filter, 
  Calendar, 
  Package, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  BarChart3,
  CreditCard,
  PieChart
} from 'lucide-react'
import type { SalesReportsState, SalesReportsHandlers } from '@/backend/hooks/useSalesReports'
import type { RevenueSourceType, OrderStatus, OrderPaymentStatus } from '@/backend/actions/SalesReports'

// UI Components
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"

// ===== 枚举映射 =====
const REVENUE_SOURCE_LABELS: Record<RevenueSourceType, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue',
};

const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid',
};

interface Props {
  state: SalesReportsState
  handlers: SalesReportsHandlers
}

export const SalesReportsView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Module */}
      <section className="border-b bg-card/50" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight font-display text-foreground leading-tight">Sales Reports</h1>
              <p className="text-muted-foreground text-sm mt-1">Monitor revenue streams, order conversions, and customer performance.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                onClick={handlers.navigateToProfitLoss}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10"
              >
                <FileText className="mr-2 h-4 w-4" />
                Profit & Loss Report
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-10 border-border" disabled>
                    <Download className="mr-2 h-4 w-4" />
                    Export Options
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover border-border">
                  <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                  <DropdownMenuItem>Export as CSV</DropdownMenuItem>
                  <DropdownMenuItem>Export as Excel</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Report Configuration Panel */}
      <section className="bg-background" data-controller-name="Report Configuration">
        <div className="container mx-auto px-8 py-6">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardContent className="p-5">
              <div className="flex flex-wrap items-end gap-6">
                <div className="flex flex-col gap-2 min-w-[180px]">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Start Date</Label>
                  <Input 
                    type="date" 
                    value={state.filterStart} 
                    onChange={(e) => handlers.setFilterStart(e.target.value)} 
                    className="bg-background border-input h-10 px-3"
                  />
                </div>
                <div className="flex flex-col gap-2 min-w-[180px]">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">End Date</Label>
                  <Input 
                    type="date" 
                    value={state.filterEnd} 
                    onChange={(e) => handlers.setFilterEnd(e.target.value)} 
                    className="bg-background border-input h-10 px-3"
                  />
                </div>
                
                <div className="flex items-center h-10 gap-3 px-2 border-l border-border ml-2">
                  <Switch 
                    id="comparison-toggle"
                    checked={state.enableComparison} 
                    onCheckedChange={(val) => handlers.setEnableComparison(val)} 
                  />
                  <Label htmlFor="comparison-toggle" className="text-sm font-medium cursor-pointer">Compare Period</Label>
                </div>

                {state.enableComparison && (
                  <>
                    <div className="flex flex-col gap-2 min-w-[180px]">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Comp. Start</Label>
                      <Input 
                        type="date" 
                        value={state.filterCompStart} 
                        onChange={(e) => handlers.setFilterCompStart(e.target.value)} 
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="flex flex-col gap-2 min-w-[180px]">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Comp. End</Label>
                      <Input 
                        type="date" 
                        value={state.filterCompEnd} 
                        onChange={(e) => handlers.setFilterCompEnd(e.target.value)} 
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                  </>
                )}

                <Button 
                  onClick={handlers.handleApplyFilters}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 ml-auto px-6"
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. Executive Summary Dashboard */}
      <section className="bg-background" data-controller-name="Executive Summary">
        <div className="container mx-auto px-8 py-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* KPI Card 1: Total Revenue */}
            <Card className="border-border bg-card flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase text-muted-foreground line-clamp-1">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                {state.loadingSummary ? <Skeleton className="h-10 w-32" /> : (
                  <div className="flex flex-col gap-1">
                    <span className="text-3xl font-bold font-display">
                      ${state.summary?.total_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    {state.summary?.total_revenue_growth !== null && state.summary?.total_revenue_growth !== undefined && (
                      <div className={`flex items-center text-sm font-medium ${state.summary.total_revenue_growth >= 0 ? 'text-success' : 'text-destructive'}`}>
                        {state.summary.total_revenue_growth >= 0 ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                        {Math.abs(state.summary.total_revenue_growth)}% vs Prev
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* KPI Card 2: Revenue Composition */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase text-muted-foreground line-clamp-1">Composition</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {state.loadingSummary ? <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /></div> : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Payments</span>
                      <span className="text-sm font-semibold">${state.summary?.revenue_composition.order_payments.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Manual</span>
                      <span className="text-sm font-semibold">${state.summary?.revenue_composition.manual_revenue.toFixed(2)}</span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* KPI Card 3: Order Conversion Summary */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase text-muted-foreground line-clamp-1">Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                {state.loadingSummary ? <Skeleton className="h-12 w-full" /> : (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-xl font-bold font-display">{state.summary?.order_conversion.converted_orders}</span>
                      <span className="text-[10px] uppercase text-success font-semibold tracking-tighter">Converted</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-bold font-display text-muted-foreground">{state.summary?.order_conversion.lost_orders}</span>
                      <span className="text-[10px] uppercase text-destructive font-semibold tracking-tighter">Lost</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* KPI Card 4: Payment Status Distribution */}
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase text-muted-foreground line-clamp-1">Payment Health</CardTitle>
              </CardHeader>
              <CardContent className="pt-1">
                {state.loadingSummary ? <Skeleton className="h-10 w-full" /> : (
                  <div className="space-y-2">
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden flex">
                      <div 
                        className="h-full bg-success" 
                        style={{ width: `${(state.summary?.payment_distribution.fully_paid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%` }}
                      />
                      <div 
                        className="h-full bg-warning" 
                        style={{ width: `${(state.summary?.payment_distribution.partially_paid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%` }}
                      />
                      <div 
                        className="h-full bg-destructive" 
                        style={{ width: `${(state.summary?.payment_distribution.unpaid_amount || 0) / (state.summary?.total_revenue || 1) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                      <span>Paid: ${state.summary?.payment_distribution.fully_paid_amount.toFixed(0)}</span>
                      <span>Unpaid: ${state.summary?.payment_distribution.unpaid_amount.toFixed(0)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Temporal Analysis Module */}
      <section className="bg-background" data-controller-name="Temporal Analysis">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-4">
              <div className="space-y-1">
                <CardTitle className="text-lg font-bold font-display">Revenue Timeline</CardTitle>
                <CardDescription>Daily revenue performance across the selected timeframe.</CardDescription>
              </div>
              <BarChart3 className="text-muted-foreground h-5 w-5" />
            </CardHeader>
            <CardContent className="p-6">
              {state.loadingSummary ? (
                <div className="h-64 flex items-center justify-center border border-dashed rounded-lg">
                  <span className="text-muted-foreground animate-pulse">Processing analytical data...</span>
                </div>
              ) : state.timeline ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Current Period List */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-primary text-primary-foreground hover:bg-primary">Current Period</Badge>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto border rounded-md border-border bg-muted/20">
                        {state.timeline.current_period.length > 0 ? (
                          <Table>
                            <TableHeader className="bg-muted sticky top-0 z-10">
                              <TableRow className="hover:bg-transparent border-border">
                                <TableHead className="text-xs font-bold uppercase py-2">Date</TableHead>
                                <TableHead className="text-xs font-bold uppercase py-2 text-right">Revenue</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {state.timeline.current_period.map((point) => (
                                <TableRow key={point.date} className="border-border hover:bg-muted/40 transition-colors">
                                  <TableCell className="py-2 text-sm font-medium">{point.date}</TableCell>
                                  <TableCell className="py-2 text-sm text-right font-mono">${point.revenue.toFixed(2)}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        ) : (
                          <div className="p-8 text-center text-muted-foreground text-sm">No revenue data available.</div>
                        )}
                      </div>
                    </div>

                    {/* Comparison Period List */}
                    {state.actualParams.hasComparison && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="border-border text-muted-foreground">Comparison Period</Badge>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto border rounded-md border-border bg-muted/20">
                          {state.timeline.comparison_period.length > 0 ? (
                            <Table>
                              <TableHeader className="bg-muted sticky top-0 z-10">
                                <TableRow className="hover:bg-transparent border-border">
                                  <TableHead className="text-xs font-bold uppercase py-2">Date</TableHead>
                                  <TableHead className="text-xs font-bold uppercase py-2 text-right">Revenue</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {state.timeline.comparison_period.map((point) => (
                                  <TableRow key={point.date} className="border-border hover:bg-muted/40 transition-colors">
                                    <TableCell className="py-2 text-sm font-medium text-muted-foreground">{point.date}</TableCell>
                                    <TableCell className="py-2 text-sm text-right font-mono text-muted-foreground">${point.revenue.toFixed(2)}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          ) : (
                            <div className="p-8 text-center text-muted-foreground text-sm">No comparison data available.</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="h-48 flex items-center justify-center border border-dashed rounded-lg">
                  <span className="text-muted-foreground italic">Configuration required to generate timeline.</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Detailed Segmentation Matrix */}
      <section className="bg-background pb-12" data-controller-name="Detailed Segmentation">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
            
            {/* Column 1: Performance by Product */}
            <Card className="border-border bg-card shadow-lg flex flex-col h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-display">Revenue by Product</CardTitle>
                    <CardDescription className="text-xs">Top performing items by net revenue.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1">
                {state.loadingProducts ? (
                  <div className="p-8 space-y-4"><Skeleton className="h-8 w-full" /><Skeleton className="h-32 w-full" /></div>
                ) : (
                  <div className="relative overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow className="border-border hover:bg-transparent">
                          <TableHead className="text-xs font-bold uppercase py-3 whitespace-nowrap">Code</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3">Product Name</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3 text-right">Qty</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3 text-right">Revenue</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.productsData?.list.length ? (
                          state.productsData.list.map((product) => (
                            <TableRow key={product.product_id} className="border-border group hover:bg-muted/30">
                              <TableCell className="py-3 text-xs font-mono text-muted-foreground">{product.product_code}</TableCell>
                              <TableCell className="py-3">
                                <button 
                                  onClick={() => handlers.navigateToProductDetail(product.product_id)}
                                  className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                                >
                                  {product.product_name}
                                </button>
                              </TableCell>
                              <TableCell className="py-3 text-right font-medium">{product.total_qty_sold}</TableCell>
                              <TableCell className="py-3 text-right font-bold text-success">${product.total_net_revenue.toFixed(2)}</TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow><TableCell colSpan={4} className="h-40 text-center text-muted-foreground">No records found.</TableCell></TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
              {state.productsData && state.productsData.total > state.PAGE_SIZE && (
                <div className="p-4 border-t border-border flex items-center justify-between bg-muted/20">
                  <span className="text-xs text-muted-foreground">Page {state.productPage}</span>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 px-2"
                      disabled={state.productPage === 1}
                      onClick={() => handlers.handleProductPageChange(state.productPage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 px-2"
                      disabled={state.productPage * state.PAGE_SIZE >= state.productsData.total}
                      onClick={() => handlers.handleProductPageChange(state.productPage + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            {/* Column 2: Performance by Customer */}
            <Card className="border-border bg-card shadow-lg flex flex-col h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-info/10 rounded-md">
                    <Users className="h-5 w-5 text-info" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-display">Revenue by Customer</CardTitle>
                    <CardDescription className="text-xs">Client engagement and outstanding balances.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1">
                {state.loadingCustomers ? (
                  <div className="p-8 space-y-4"><Skeleton className="h-8 w-full" /><Skeleton className="h-32 w-full" /></div>
                ) : (
                  <div className="relative overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow className="border-border hover:bg-transparent">
                          <TableHead className="text-xs font-bold uppercase py-3">Client</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3 text-right">Orders</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3 text-right">Paid</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-3 text-right">Balance</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.customersData?.list.length ? (
                          state.customersData.list.map((customer) => (
                            <TableRow key={customer.customer_id} className="border-border hover:bg-muted/30 group">
                              <TableCell className="py-3">
                                <div className="flex flex-col">
                                  <button 
                                    onClick={() => handlers.navigateToCustomerDetail(customer.customer_id)}
                                    className="text-sm font-semibold text-foreground hover:text-primary transition-colors text-left"
                                  >
                                    {customer.customer_name}
                                  </button>
                                  <span className="text-[10px] text-muted-foreground uppercase font-mono">{customer.customer_code}</span>
                                </div>
                              </TableCell>
                              <TableCell className="py-3 text-right font-medium">{customer.total_orders}</TableCell>
                              <TableCell className="py-3 text-right font-semibold text-success">${customer.paid_revenue.toFixed(2)}</TableCell>
                              <TableCell className="py-3 text-right">
                                <span className={`text-sm font-bold ${customer.outstanding_balance > 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                                  ${customer.outstanding_balance.toFixed(2)}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow><TableCell colSpan={4} className="h-40 text-center text-muted-foreground">No customer data found.</TableCell></TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
              {state.customersData && state.customersData.total > state.PAGE_SIZE && (
                <div className="p-4 border-t border-border flex items-center justify-between bg-muted/20">
                  <span className="text-xs text-muted-foreground">Page {state.customerPage}</span>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 px-2"
                      disabled={state.customerPage === 1}
                      onClick={() => handlers.handleCustomerPageChange(state.customerPage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 px-2"
                      disabled={state.customerPage * state.PAGE_SIZE >= state.customersData.total}
                      onClick={() => handlers.handleCustomerPageChange(state.customerPage + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>

          </div>
        </div>
      </section>
    </div>
  )
}
