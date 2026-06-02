'use client'

import React from 'react'
import { 
  Plus, 
  Search, 
  RotateCcw, 
  Download, 
  Settings2, 
  ChevronLeft, 
  ChevronRight, 
  Package, 
  AlertTriangle, 
  DollarSign, 
  Activity,
  ChevronRight as BreadcrumbSeparator,
  Eye,
  Edit3
} from 'lucide-react'
import type { FinalProductStatus, StockLevelFilter } from '@/backend/actions/FinalProductList'
import type { FinalProductListState, FinalProductListHandlers } from '@/backend/hooks/useFinalProductList'

// Shadcn UI components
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
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from '@/components/ui/table'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'

interface Props {
  state: FinalProductListState
  handlers: FinalProductListHandlers
}

export const FinalProductListView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Module */}
      <section className="w-full border-b border-border bg-muted/30" data-controller-name="Header & Actions">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
                <span>Inventory</span>
                <BreadcrumbSeparator className="w-3 h-3" />
                <span className="text-foreground">Final Products</span>
              </nav>
              <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">
                Final Products Management
              </h1>
            </div>
            <Button 
              onClick={handlers.handleCreate} 
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 h-10 px-6 font-semibold shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Product
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Quick Insights / KPI Dashboard Module */}
      <section className="w-full" data-controller-name="Inventory KPI Insights">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard 
              title="Inventory Health" 
              value={state.kpis?.kpi_totalActive ?? 0}
              subtext={`Active products`}
              icon={<Package className="w-5 h-5 text-primary" />}
              loading={state.isLoadingKpis}
            />
            <KPICard 
              title="Discontinued" 
              value={state.kpis?.kpi_totalDiscontinued ?? 0}
              subtext="Inactive SKUs"
              icon={<Activity className="w-5 h-5 text-muted-foreground" />}
              loading={state.isLoadingKpis}
            />
            <KPICard 
              title="Stock Alerts" 
              value={state.kpis?.kpi_lowStockCount ?? 0}
              subtext="Below threshold"
              icon={<AlertTriangle className="w-5 h-5 text-warning" />}
              variant="warning"
              loading={state.isLoadingKpis}
            />
            <KPICard 
              title="Financial Valuation" 
              value={`$${(state.kpis?.kpi_totalFinancialValue ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              subtext="Current inventory value"
              icon={<DollarSign className="w-5 h-5 text-success" />}
              variant="success"
              loading={state.isLoadingKpis}
            />
          </div>
        </div>
      </section>

      {/* 3. Control & Filter Toolbar Module */}
      <section className="w-full border-y border-border bg-card/50" data-controller-name="Search & Filtering Controls">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Global Search */}
            <div className="flex-1 min-w-[280px]">
              <Input 
                value={state.keyword}
                onChange={handlers.handleKeywordChange}
                onCompositionStart={handlers.handleCompositionStart}
                onCompositionEnd={handlers.handleCompositionEnd}
                placeholder="Search code or name..."
                className="h-10 bg-background border-input focus:ring-2 focus:ring-primary w-full"
              />
            </div>

            {/* Selectors */}
            <div className="flex flex-wrap items-center gap-3">
              <Select value={state.category} onValueChange={handlers.handleCategoryChange}>
                <SelectTrigger className="w-[180px] h-10 bg-background rounded-md">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  <SelectItem value="__ALL__">All Categories</SelectItem>
                  {state.categoryOptions.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={state.status} onValueChange={(val) => handlers.handleStatusChange(val as any)}>
                <SelectTrigger className="w-[180px] h-10 bg-background rounded-md">
                  <SelectValue placeholder="Commercial Status" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  <SelectItem value="__ALL__">All Statuses</SelectItem>
                  {(Object.keys(state.STATUS_LABELS) as Array<keyof typeof state.STATUS_LABELS>).map(key => (
                    <SelectItem key={key} value={key}>{state.STATUS_LABELS[key]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={state.stockLevel} onValueChange={(val) => handlers.handleStockLevelChange(val as StockLevelFilter)}>
                <SelectTrigger className="w-[180px] h-10 bg-background rounded-md">
                  <SelectValue placeholder="Stock Level" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  {(Object.keys(state.STOCK_FILTER_LABELS) as StockLevelFilter[]).map(key => (
                    <SelectItem key={key} value={key}>{state.STOCK_FILTER_LABELS[key]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Separator orientation="vertical" className="h-8 mx-1 hidden lg:block" />

              <div className="flex items-center gap-2">
                <Button 
                  onClick={handlers.handleReset} 
                  variant="outline" 
                  size="icon" 
                  className="h-10 w-10 border-input hover:bg-accent hover:text-accent-foreground"
                  title="Reset Filters"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="secondary" className="h-10 flex items-center gap-2 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80" disabled>
                  <Download className="w-4 h-4" />
                  Export
                </Button>
                <Button variant="secondary" className="h-10 flex items-center gap-2 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80" disabled>
                  <Settings2 className="w-4 h-4" />
                  Columns
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Data Matrix Module */}
      <section className="w-full" data-controller-name="Final Products Data Matrix">
        <div className="container mx-auto px-8 py-8">
          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[140px] font-bold text-xs uppercase tracking-wider py-4">ID / Code</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4">Product Name</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4">Category</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4 text-right">Unit Price | Total Value</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4 text-right">Qty | Threshold</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4 text-center">Stock Health</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider py-4 text-center">Status</TableHead>
                  <TableHead className="w-[120px] font-bold text-xs uppercase tracking-wider py-4 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.isLoadingList ? (
                  Array.from({ length: 5 }).map((_, idx) => (
                    <TableRow key={idx}>
                      <TableCell colSpan={8} className="py-8"><Skeleton className="h-6 w-full opacity-20" /></TableCell>
                    </TableRow>
                  ))
                ) : state.list.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      No products found matching the criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  state.list.map((item) => (
                    <TableRow key={item.finalproduct_id} className="group hover:bg-muted/30 transition-colors border-border">
                      <TableCell className="font-mono text-xs font-semibold text-primary">{item.finalproduct_productCode}</TableCell>
                      <TableCell className="font-medium max-w-[240px] truncate">{item.finalproduct_name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal text-[10px] uppercase border-border bg-muted/20">
                          {item.finalproduct_category || 'Uncategorized'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        <span className="text-foreground">${item.finalproduct_unitPrice.toFixed(2)}</span>
                        <span className="text-muted-foreground mx-1">/</span>
                        <span className="text-foreground font-bold">${item.finalproduct_totalValue.toFixed(2)}</span>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        <span className={item.finalproduct_quantity <= item.finalproduct_lowStockThreshold ? "text-destructive font-bold" : "text-foreground"}>
                          {item.finalproduct_quantity.toFixed(3)}
                        </span>
                        <span className="text-muted-foreground mx-1">/</span>
                        <span className="text-muted-foreground text-xs">{item.finalproduct_lowStockThreshold.toFixed(3)}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          className={`
                            ${item.finalproduct_stockHealth === 'NORMAL' ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}
                            text-[10px] px-2 py-0 h-5 font-bold border-none
                          `}
                        >
                          {state.STOCK_LEVEL_LABELS[item.finalproduct_stockHealth]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          className={`
                            ${item.finalproduct_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                            text-[10px] px-2 py-0 h-5 font-bold border-none
                          `}
                        >
                          {state.STATUS_LABELS[item.finalproduct_status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            onClick={() => handlers.handleView(item.finalproduct_id)} 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            onClick={() => handlers.handleEdit(item.finalproduct_id)} 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent"
                          >
                            <Edit3 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* 5. Pagination & Footer Module */}
      <section className="w-full border-t border-border bg-muted/10" data-controller-name="Pagination & Navigation">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{state.startRecord}</span> to <span className="font-medium text-foreground">{state.endRecord}</span> of <span className="font-medium text-foreground">{state.total}</span> products
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground whitespace-nowrap">Rows per page</span>
                <Select value={state.pageSize.toString()} onValueChange={handlers.handlePageSizeChange}>
                  <SelectTrigger className="w-[80px] h-8 text-xs bg-background rounded-md">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  onClick={() => handlers.setPage((prev) => Math.max(1, prev - 1))}
                  disabled={state.page <= 1 || state.isLoadingList}
                  variant="outline"
                  size="sm"
                  className="h-8 px-2 border-border"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Prev
                </Button>
                
                <div className="flex items-center justify-center min-w-[100px] text-xs font-semibold bg-muted h-8 rounded-md px-3 border border-border">
                  Page {state.page} / {state.totalPages}
                </div>
                
                <Button 
                  onClick={() => handlers.setPage((prev) => Math.min(state.totalPages, prev + 1))}
                  disabled={state.page >= state.totalPages || state.isLoadingList}
                  variant="outline"
                  size="sm"
                  className="h-8 px-2 border-border"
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
 * KPI Card Sub-component for clarity and reuse
 */
const KPICard = ({ 
  title, 
  value, 
  subtext, 
  icon, 
  variant = 'default',
  loading = false
}: { 
  title: string; 
  value: string | number; 
  subtext: string; 
  icon: React.ReactNode; 
  variant?: 'default' | 'warning' | 'success';
  loading?: boolean;
}) => (
  <Card className="border-border bg-card shadow-sm hover:border-primary/30 transition-all">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-6 pt-6">
      <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground line-clamp-2 min-h-[32px]">
        {title}
      </CardTitle>
      <div className="p-2 bg-muted rounded-md group-hover:bg-primary/10 transition-colors">
        {icon}
      </div>
    </CardHeader>
    <CardContent className="px-6 pb-6">
      {loading ? (
        <Skeleton className="h-9 w-24 mb-1 opacity-20" />
      ) : (
        <div className={`text-3xl font-bold font-display tracking-tight ${variant === 'warning' ? 'text-warning' : variant === 'success' ? 'text-success' : 'text-foreground'}`}>
          {value}
        </div>
      )}
      <p className="text-[10px] text-muted-foreground mt-1 uppercase font-medium">
        {subtext}
      </p>
    </CardContent>
  </Card>
)

export default FinalProductListView
