'use client'

import React from 'react'
import { 
  Plus, 
  Download, 
  Search, 
  RotateCcw, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight,
  ClipboardList,
  Activity,
  CheckCircle2,
  XCircle,
  Calendar,
  Layers
} from 'lucide-react'
import type { ProductionStatus } from '@/backend/actions/ProductionOrderList'
import type { ProductionOrderListState, ProductionOrderListHandlers } from '@/backend/hooks/useProductionOrderList'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'

const STATUS_CONFIG: Record<ProductionStatus, { label: string; color: string; icon: React.ReactNode }> = {
  PLANNED: { 
    label: 'Planned', 
    color: 'bg-secondary text-secondary-foreground', 
    icon: <ClipboardList className="w-4 h-4 mr-2" /> 
  },
  IN_PROGRESS: { 
    label: 'In Progress', 
    color: 'bg-info text-info-foreground', 
    icon: <Activity className="w-4 h-4 mr-2" /> 
  },
  COMPLETED: { 
    label: 'Completed', 
    color: 'bg-success text-success-foreground', 
    icon: <CheckCircle2 className="w-4 h-4 mr-2" /> 
  },
  CANCELLED: { 
    label: 'Cancelled', 
    color: 'bg-destructive text-destructive-foreground', 
    icon: <XCircle className="w-4 h-4 mr-2" /> 
  }
}

interface Props {
  state: ProductionOrderListState
  handlers: ProductionOrderListHandlers
}

export const ProductionOrderListView = ({ state, handlers }: Props) => {
  const {
    searchInput,
    filter,
    pagination,
    loading,
    summaryLoading,
    products,
    list,
    total,
    summary
  } = state

  const {
    setSearchInput,
    triggerSearch,
    handleFilterChange,
    resetFilters,
    handlePageChange,
    handlePageSizeChange,
    handleExport,
    navigateToCreate,
    navigateToDetail,
    navigateToEdit
  } = handlers

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section className="w-full border-b bg-card/50 backdrop-blur-sm" data-controller-name="Header Navigation">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center text-sm text-muted-foreground mb-1">
                <span>Production</span>
                <span className="mx-2">/</span>
                <span className="text-foreground font-medium">Orders</span>
              </nav>
              <h1 className="text-3xl font-bold font-header tracking-tight">Production Orders</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                onClick={handleExport}
                className="h-10 px-4 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button 
                variant="default" 
                onClick={navigateToCreate}
                className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Production Order
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Status Summary Section (KPI Panel) */}
      <section className="w-full bg-background border-b" data-controller-name="Order Metrics Summary">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full rounded-lg" />
              ))
            ) : (
              <>
                <KPICard title="PLANNED" count={summary.planned_count} volume={summary.planned_volume} icon={<ClipboardList className="w-5 h-5 text-muted-foreground" />} />
                <KPICard title="IN PROGRESS" count={summary.inProgress_count} volume={summary.inProgress_volume} icon={<Activity className="w-5 h-5 text-info" />} />
                <KPICard title="COMPLETED" count={summary.completed_count} volume={summary.completed_volume} icon={<CheckCircle2 className="w-5 h-5 text-success" />} />
                <KPICard title="CANCELLED" count={summary.cancelled_count} volume={summary.cancelled_volume} icon={<XCircle className="w-5 h-5 text-destructive" />} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3. Control & Filter Toolbar */}
      <section className="w-full bg-card/30 border-b sticky top-0 z-10" data-controller-name="Data Filters">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Input
                  className="w-64 h-10 border-input bg-background"
                  placeholder="Search by Production ID..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && triggerSearch()}
                />
                <Button variant="secondary" size="icon" className="h-10 w-10 shrink-0" onClick={triggerSearch}>
                  <Search className="w-4 h-4" />
                </Button>
              </div>

              <div className="w-48">
                <Select
                  value={filter.productId || "ALL"}
                  onValueChange={(val) => handleFilterChange('productId', val === 'ALL' ? '' : val)}
                >
                  <SelectTrigger className="h-10 bg-background">
                    <SelectValue placeholder="All Products" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Products</SelectItem>
                    {products.map(p => (
                      <SelectItem key={p.product_id} value={p.product_id}>
                        {p.product_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-40">
                <Select
                  value={filter.status || "ALL"}
                  onValueChange={(val) => handleFilterChange('status', val === 'ALL' ? '' : val as ProductionStatus)}
                >
                  <SelectTrigger className="h-10 bg-background">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Status</SelectItem>
                    {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    type="date"
                    className="h-10 bg-background w-40"
                    value={filter.startDate}
                    onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  />
                </div>
                <span className="text-muted-foreground">-</span>
                <div className="relative">
                  <Input
                    type="date"
                    className="h-10 bg-background w-40"
                    value={filter.endDate}
                    onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <Button 
              variant="ghost" 
              onClick={resetFilters}
              className="h-10 text-muted-foreground hover:text-foreground flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Filters
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Data Grid Section */}
      <section className="flex-1 w-full" data-controller-name="Production Orders Grid">
        <div className="container mx-auto px-8 py-8">
          <Card className="border rounded-lg overflow-hidden bg-card">
            {loading ? (
              <div className="p-12 space-y-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            ) : list.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                <Layers className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-lg font-medium">No records found matching your criteria</p>
                <Button variant="link" onClick={resetFilters}>Clear all filters</Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="py-4 px-6 font-semibold">Production ID</TableHead>
                      <TableHead className="py-4 px-6 font-semibold">Product Name</TableHead>
                      <TableHead className="py-4 px-6 font-semibold">Status</TableHead>
                      <TableHead className="py-4 px-6 font-semibold text-right">Planned Qty</TableHead>
                      <TableHead className="py-4 px-6 font-semibold text-right">Produced Qty</TableHead>
                      <TableHead className="py-4 px-6 font-semibold text-right text-destructive">Waste Qty</TableHead>
                      <TableHead className="py-4 px-6 font-semibold">Production Date</TableHead>
                      <TableHead className="py-4 px-6 font-semibold">Completion Date</TableHead>
                      <TableHead className="py-4 px-6 font-semibold text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {list.map((row) => (
                      <TableRow key={row.productionOrder_id} className="group border-b last:border-0 hover:bg-accent/50 transition-colors">
                        <TableCell className="py-4 px-6 font-medium text-primary hover:underline cursor-pointer" onClick={() => navigateToDetail(row.productionOrder_id)}>
                          {row.productionOrder_code}
                        </TableCell>
                        <TableCell className="py-4 px-6 max-w-[200px] truncate">{row.product_name}</TableCell>
                        <TableCell className="py-4 px-6">
                          <Badge className={`px-2 py-1 flex items-center w-fit font-medium rounded-md shadow-sm ${STATUS_CONFIG[row.productionOrder_status].color}`}>
                            {STATUS_CONFIG[row.productionOrder_status].icon}
                            {STATUS_CONFIG[row.productionOrder_status].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono">{row.productionOrder_plannedQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono font-semibold">{row.productionOrder_producedQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6 text-right font-mono text-destructive">{row.productionOrder_wasteQuantity.toLocaleString()}</TableCell>
                        <TableCell className="py-4 px-6 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="w-3.5 h-3.5" />
                            {row.productionOrder_date.split('T')[0]}
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6 whitespace-nowrap text-sm">
                          {row.productionOrder_completionDate ? (
                            <div className="flex items-center gap-2 text-success font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {row.productionOrder_completionDate.split('T')[0]}
                            </div>
                          ) : (
                            <span className="text-muted-foreground/50">—</span>
                          )}
                        </TableCell>
                        <TableCell className="py-4 px-6 text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-background">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                              <DropdownMenuItem className="cursor-pointer" onClick={() => navigateToDetail(row.productionOrder_id)}>
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer" onClick={() => navigateToEdit(row.productionOrder_id)}>
                                Edit Order
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* 5. Footer Pagination Section */}
      <section className="w-full bg-card border-t" data-controller-name="Pagination Control">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Showing <span className="text-foreground font-medium">{(pagination.page - 1) * pagination.pageSize + 1}</span> to <span className="text-foreground font-medium">{Math.min(pagination.page * pagination.pageSize, total)}</span> of <span className="text-foreground font-medium">{total}</span> records
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page:</span>
                <Select
                  value={String(pagination.pageSize)}
                  onValueChange={(val) => handlePageSizeChange(Number(val))}
                >
                  <SelectTrigger className="w-20 h-9 bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-3"
                  disabled={pagination.page <= 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Prev
                </Button>
                <div className="flex items-center justify-center min-w-[80px] text-sm font-medium">
                  Page {pagination.page} of {Math.max(1, Math.ceil(total / pagination.pageSize))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-3"
                  disabled={pagination.page >= Math.ceil(total / pagination.pageSize)}
                  onClick={() => handlePageChange(pagination.page + 1)}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/**
 * KPI Card Sub-component for consistent styling
 */
function KPICard({ title, count, volume, icon }: { title: string; count: number; volume: number; icon: React.ReactNode }) {
  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-colors shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">{title}</span>
          <div className="p-2 bg-muted/30 rounded-full">{icon}</div>
        </div>
        <div className="space-y-1">
          <div className="text-3xl font-bold font-header tracking-tight">{count.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">Orders</span></div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Planned Volume</span>
            <span className="font-mono font-medium">{volume.toLocaleString()} units</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
