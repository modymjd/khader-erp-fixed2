'use client'

import React from 'react'
import { 
  Users, 
  Wallet, 
  AlertCircle, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit3, 
  CreditCard, 
  ShoppingCart, 
  ChevronLeft, 
  ChevronRight,
  FilterX
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { CustomerListState, CustomerListHandlers } from '@/backend/hooks/useCustomerList'

interface Props {
  state: CustomerListState
  handlers: CustomerListHandlers
}

export const CustomerListView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Section 1: Page Header & Financial Insights */}
      <section className="w-full bg-card/50 border-b border-border" data-controller-name="Customer Financial Overview">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground">
                Customer Management
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Manage your client portfolio and monitor outstanding liabilities. Total records: <span className="text-primary font-semibold">{state.total}</span>
              </p>
            </div>
            <Button 
              onClick={handlers.navigateToCreate}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm px-6 h-11"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create New Customer
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Active Customers</CardTitle>
                <Users className="h-4 w-4 text-info" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold">
                  {(state.metrics?.total_active_customers ?? 0).toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Outstanding Debt</CardTitle>
                <Wallet className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-warning">
                  ${(state.metrics?.total_outstanding_debt ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Unpaid Accounts</CardTitle>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-header font-bold text-destructive">
                  {(state.metrics?.unpaid_accounts_count ?? 0).toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 2: Command & Filter Toolbar */}
      <section className="w-full border-b border-border bg-background" data-controller-name="Customer Filter Management">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-grow min-w-[280px] max-w-md">
              <Input 
                placeholder="Search by ID, Name, or Phone..." 
                value={state.inputForm.keyword}
                onChange={(e) => handlers.handleFormFieldChange('keyword', e.target.value)}
                className="h-10 bg-muted/50 border-input focus:ring-primary px-4"
              />
            </div>

            <div className="w-[180px] flex-shrink-0">
              <Select 
                value={state.inputForm.category} 
                onValueChange={(val) => handlers.handleFormFieldChange('category', val)}
              >
                <SelectTrigger className="h-10 bg-muted/50">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  <SelectItem value="ALL">All Categories</SelectItem>
                  {state.availableCategories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[180px] flex-shrink-0">
              <Select 
                value={state.inputForm.paymentStatus} 
                onValueChange={(val) => handlers.handleFormFieldChange('paymentStatus', val)}
              >
                <SelectTrigger className="h-10 bg-muted/50">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  <SelectItem value="FULLY_PAID">{state.PAYMENT_STATUS_LABELS.FULLY_PAID}</SelectItem>
                  <SelectItem value="PARTIALLY_PAID">{state.PAYMENT_STATUS_LABELS.PARTIALLY_PAID}</SelectItem>
                  <SelectItem value="UNPAID">{state.PAYMENT_STATUS_LABELS.UNPAID}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Input 
                type="number"
                placeholder="Min Debt" 
                value={state.inputForm.minDebt}
                onChange={(e) => handlers.handleFormFieldChange('minDebt', e.target.value)}
                className="h-10 w-28 bg-muted/50"
              />
              <span className="text-muted-foreground text-xs font-bold px-1">TO</span>
              <Input 
                type="number"
                placeholder="Max Debt" 
                value={state.inputForm.maxDebt}
                onChange={(e) => handlers.handleFormFieldChange('maxDebt', e.target.value)}
                className="h-10 w-28 bg-muted/50"
              />
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <Button onClick={handlers.handleApplyFilters} className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90">
                <Filter className="mr-2 h-4 w-4" />
                Apply
              </Button>
              <Button variant="outline" onClick={handlers.handleClearFilters} className="h-10 px-4 border-input hover:bg-accent hover:text-accent-foreground">
                <FilterX className="mr-2 h-4 w-4" />
                Clear
              </Button>
              <Separator orientation="vertical" className="h-6 mx-1" />
              <Button variant="secondary" onClick={handlers.handleExportData} className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-accent">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Primary Data Matrix */}
      <section className="w-full" data-controller-name="Customer Data Inventory">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="w-[120px] font-semibold text-foreground py-4 px-6">ID</TableHead>
                    <TableHead className="min-w-[200px] font-semibold text-foreground py-4 px-6">Customer Details</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6">Category</TableHead>
                    <TableHead className="text-right font-semibold text-foreground py-4 px-6">Purchased Qty</TableHead>
                    <TableHead className="text-right font-semibold text-foreground py-4 px-6">Total Debt</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 px-6">Payment Status</TableHead>
                    <TableHead className="text-right font-semibold text-foreground py-4 px-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.loading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-48 text-center text-muted-foreground italic">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          Loading customer records...
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center py-12">
                          <div className="bg-muted rounded-full p-4 mb-4">
                            <Search className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <h3 className="text-lg font-header font-semibold text-foreground">No records found</h3>
                          <p className="text-muted-foreground max-w-xs mx-auto mb-6">
                            We couldn't find any customers matching your current filter criteria.
                          </p>
                          <Button variant="outline" onClick={handlers.handleClearFilters} className="px-8">
                            Reset Filters
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map(item => (
                      <TableRow key={item.customer_id} className="hover:bg-accent/40 border-b border-border transition-colors group">
                        <TableCell className="font-mono text-xs font-medium py-4 px-6">{item.customer_code}</TableCell>
                        <TableCell className="py-4 px-6">
                          <div className="flex flex-col">
                            <span className="font-bold text-foreground leading-none mb-1 group-hover:text-primary transition-colors">
                              {item.customer_name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {item.customer_phone || 'No phone record'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          {item.customer_category ? (
                            <Badge variant="outline" className="bg-muted/50 border-border text-xs">
                              {item.customer_category}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground text-sm">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right font-mono py-4 px-6">
                          {item.total_purchased_quantity.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono py-4 px-6 font-semibold">
                          <span className={item.total_debt > 0 ? "text-warning" : "text-success"}>
                            ${item.total_debt.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </span>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <Badge 
                            variant="secondary" 
                            className={`
                              px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider
                              ${item.payment_status === 'FULLY_PAID' ? 'bg-success text-success-foreground' : ''}
                              ${item.payment_status === 'PARTIALLY_PAID' ? 'bg-warning text-warning-foreground' : ''}
                              ${item.payment_status === 'UNPAID' ? 'bg-destructive text-destructive-foreground' : ''}
                            `}
                          >
                            {state.PAYMENT_STATUS_LABELS[item.payment_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-4 px-6">
                          <div className="flex items-center justify-end gap-1">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-primary hover:text-primary-foreground"
                              onClick={() => handlers.navigateToDetail(item.customer_id)}
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-info hover:text-info-foreground"
                              onClick={() => handlers.navigateToEdit(item.customer_id)}
                              title="Edit Record"
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-warning hover:text-warning-foreground"
                              onClick={() => handlers.navigateToPayment(item.customer_id)}
                              title="Register Payment"
                            >
                              <CreditCard className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-success hover:text-success-foreground"
                              onClick={() => handlers.navigateToOrder(item.customer_id)}
                              title="Create Order"
                            >
                              <ShoppingCart className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* Section 4: Pagination & View Controls */}
      <footer className="w-full bg-card/30 border-t border-border mt-auto" data-controller-name="Customer List Pagination">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-sm text-muted-foreground order-2 sm:order-1">
              Showing <span className="font-semibold text-foreground">{state.startEntry}</span> to <span className="font-semibold text-foreground">{state.endEntry}</span> of <span className="font-semibold text-foreground">{state.total}</span> entries
            </div>

            <div className="flex flex-wrap items-center gap-6 order-1 sm:order-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Rows per page:</span>
                <Select 
                  value={state.pageSize.toString()} 
                  onValueChange={handlers.handlePageSizeChange}
                >
                  <SelectTrigger className="h-9 w-[80px] bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center border border-border rounded-md overflow-hidden bg-background">
                <Button 
                  variant="ghost" 
                  className="h-9 w-10 px-0 rounded-none border-r border-border hover:bg-accent disabled:opacity-30"
                  disabled={state.page === 1 || state.loading} 
                  onClick={handlers.handlePrevPage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="px-4 text-sm font-bold min-w-[80px] text-center">
                  {state.page}
                </div>
                <Button 
                  variant="ghost" 
                  className="h-9 w-10 px-0 rounded-none border-l border-border hover:bg-accent disabled:opacity-30"
                  disabled={state.endEntry >= state.total || state.loading} 
                  onClick={handlers.handleNextPage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
