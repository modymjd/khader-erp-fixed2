'use client'

import React from 'react'
import type { ReturnType, ReturnStatus } from '@/backend/actions/ReturnList'
import type { ReturnListState, ReturnListHandlers } from '@/backend/hooks/useReturnList'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileEdit,
  FileText,
  FilterX,
  Plus,
  Search,
  LayoutDashboard,
  Box,
  TrendingUp,
} from 'lucide-react'

interface Props {
  state: ReturnListState
  handlers: ReturnListHandlers
}

export const ReturnListView = ({ state, handlers }: Props) => {
  // Helper to map status to semantic colors
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return 'bg-info text-info-foreground'
      case 'PROCESSED':
        return 'bg-success text-success-foreground'
      case 'CANCELLED':
        return 'bg-destructive text-destructive-foreground'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Section 1: Page Header & KPI Summary */}
      <section className="border-b border-border bg-card" data-controller-name="Header and Quick Metrics">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Identity & Breadcrumb */}
            <div className="space-y-1">
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <span>Inventory</span>
                <span className="h-1 w-1 rounded-full bg-border" />
                <span className="text-primary">Returns</span>
              </nav>
              <h1 className="font-header text-3xl font-bold tracking-tight">Returns Management</h1>
            </div>

            {/* Quick KPI Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Card className="flex items-center gap-4 px-4 py-3 border-border bg-muted/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-info/10 text-info">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Pending Drafts</p>
                  <p className="text-lg font-bold font-display">{state.pendingDrafts}</p>
                </div>
              </Card>
              <Card className="flex items-center gap-4 px-4 py-3 border-border bg-muted/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-success/10 text-success">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Financial Impact</p>
                  <p className="text-lg font-bold font-display">${state.processedImpact.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>
              </Card>
              <Card className="flex items-center gap-4 px-4 py-3 border-border bg-muted/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Box className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Total Volume</p>
                  <p className="text-lg font-bold font-display">{state.totalVolume}</p>
                </div>
              </Card>
            </div>

            {/* Primary Action */}
            <div className="flex-shrink-0">
              <Select onValueChange={handlers.handleCreateReturn}>
                <SelectTrigger className="w-[180px] h-11 bg-primary text-primary-foreground border-none hover:bg-primary/90 transition-colors">
                  <Plus className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Create Return" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  <SelectItem value="CUSTOMER_RETURN" className="rounded-sm">Customer Return</SelectItem>
                  <SelectItem value="SUPPLIER_RETURN" className="rounded-sm">Supplier Return</SelectItem>
                  <SelectItem value="INTERNAL_RETURN" className="rounded-sm">Internal Return</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Command & Filter Interface */}
      <section className="bg-background" data-controller-name="Filter and Search Controls">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-wrap items-center gap-3 bg-card p-4 rounded-lg border border-border shadow-xs">
            {/* Search Module */}
            <div className="flex-1 min-w-[280px]">
              <Input
                className="h-10 border-input bg-muted/20 focus:ring-primary"
                placeholder="Search Return ID, Source Reference..."
                value={state.localKeyword}
                onChange={handlers.handleSearchChange}
                onCompositionStart={handlers.handleCompositionStart}
                onCompositionEnd={handlers.handleCompositionEnd}
              />
            </div>

            {/* Filter Module */}
            <div className="w-[180px] flex-shrink-0">
              <Select
                value={state.filters.type || ''}
                onValueChange={(val) => handlers.handleFilterChange('type', val as ReturnType)}
              >
                <SelectTrigger className="h-10 bg-muted/20 border-input">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  {Object.entries(state.TYPE_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="rounded-sm">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[180px] flex-shrink-0">
              <Select
                value={state.filters.status || ''}
                onValueChange={(val) => handlers.handleFilterChange('status', val as ReturnStatus)}
              >
                <SelectTrigger className="h-10 bg-muted/20 border-input">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  {Object.entries(state.STATUS_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="rounded-sm">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[160px] flex-shrink-0">
              <Input
                type="date"
                className="h-10 bg-muted/20 border-input cursor-pointer"
                value={state.filters.startDate || ''}
                onChange={(e) => handlers.handleFilterChange('startDate', e.target.value)}
              />
            </div>

            <div className="w-[160px] flex-shrink-0">
              <Input
                type="date"
                className="h-10 bg-muted/20 border-input cursor-pointer"
                value={state.filters.endDate || ''}
                onChange={(e) => handlers.handleFilterChange('endDate', e.target.value)}
              />
            </div>

            {/* Utilities */}
            <div className="flex items-center gap-2 ml-auto">
              <Button 
                variant="outline" 
                size="icon"
                className="h-10 w-10 border-border hover:bg-accent hover:text-accent-foreground"
                onClick={handlers.handleClearFilters}
                title="Clear Filters"
              >
                <FilterX className="h-4 w-4" />
              </Button>
              <Button variant="secondary" className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Data Matrix */}
      <section className="flex-1 overflow-hidden" data-controller-name="Main Data Table">
        <div className="container mx-auto px-8 pb-8">
          <Card className="border border-border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="border-b border-border hover:bg-transparent">
                    <TableHead className="w-[140px] font-bold text-foreground">Return ID</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground">Type</TableHead>
                    <TableHead className="w-[160px] font-bold text-foreground">Source Ref</TableHead>
                    <TableHead className="min-w-[200px] font-bold text-foreground">Items & Quantity</TableHead>
                    <TableHead className="w-[150px] font-bold text-foreground text-right">Financial Impact</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground">Return Date</TableHead>
                    <TableHead className="w-[130px] font-bold text-foreground">Status</TableHead>
                    <TableHead className="w-[120px] text-right font-bold text-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.loading ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                          <p className="text-muted-foreground animate-pulse">Synchronizing records...</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                          <LayoutDashboard className="h-12 w-12 opacity-20" />
                          <p>No return records found matching your criteria.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((item) => (
                      <TableRow key={item.returndoc_id} className="border-b border-border/50 hover:bg-muted/30 transition-colors group">
                        <TableCell className="font-medium text-primary py-4">
                          {item.returndoc_returnCode}
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-medium">{state.TYPE_LABELS[item.returndoc_type]}</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-xs font-mono text-muted-foreground">{item.returndoc_sourceReference}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-medium line-clamp-1">{item.returndoc_itemsDescription}</span>
                            <span className="text-xs text-muted-foreground">Qty: {item.returndoc_totalQuantity} items</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-display font-semibold">
                          ${item.returndoc_financialImpact.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {new Date(item.returndoc_returnDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge className={`${getStatusVariant(item.returndoc_status)} border-none px-2.5 py-0.5 rounded-sm text-[10px] uppercase font-bold tracking-wider`}>
                            {state.STATUS_LABELS[item.returndoc_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                              onClick={() => handlers.handleViewDetail(item.returndoc_id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {item.returndoc_status === 'DRAFT' && (
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-warning hover:bg-warning/10"
                                onClick={() => handlers.handleViewDetail(item.returndoc_id)}
                              >
                                <FileEdit className="h-4 w-4" />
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
          </Card>
        </div>
      </section>

      {/* Section 4: Pagination & Footer */}
      <section className="bg-card border-t border-border mt-auto" data-controller-name="Table Pagination">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-foreground">{state.list.length}</span> of <span className="font-bold text-foreground">{state.total}</span> records
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
                <Select
                  value={state.pageSize.toString()}
                  onValueChange={handlers.handlePageSizeChange}
                >
                  <SelectTrigger className="w-[100px] h-9 bg-muted/20 border-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="10" className="rounded-sm text-sm">10 / page</SelectItem>
                    <SelectItem value="20" className="rounded-sm text-sm">20 / page</SelectItem>
                    <SelectItem value="50" className="rounded-sm text-sm">50 / page</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 border-border"
                  disabled={state.page <= 1}
                  onClick={() => handlers.handlePageChange(state.page - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="flex items-center justify-center min-w-[100px] text-sm font-medium">
                  Page {state.page} <span className="mx-2 text-muted-foreground">/</span> {state.totalPages || 1}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 border-border"
                  disabled={state.page >= state.totalPages}
                  onClick={() => handlers.handlePageChange(state.page + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
