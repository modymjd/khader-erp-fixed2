'use client'

import React from 'react'
import { 
  LayoutDashboard, 
  PlusCircle, 
  Search, 
  Trash2, 
  Edit3, 
  Lock, 
  ChevronLeft, 
  ChevronRight, 
  FilterX, 
  Wallet, 
  Zap, 
  UserCircle,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription 
} from '@/components/ui/dialog'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type { ExpenseListState, ExpenseListHandlers } from '@/backend/hooks/useExpenseList'

interface Props {
  state: ExpenseListState
  handlers: ExpenseListHandlers
}

export const ExpenseListView = ({ state, handlers }: Props) => {
  const { 
    filters, 
    data, 
    summary, 
    total, 
    page, 
    pageSize, 
    totalPages, 
    loading, 
    deleteConfirmId, 
    deleting,
    categoryLabels,
    sourceTypeLabels,
    paymentMethodLabels 
  } = state;

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Section: Header & Summary Widgets */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Header and Summary Bar">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">Expense Operations</h1>
              <p className="text-sm text-muted-foreground">Manage and track financial outlays across all system modules.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={handlers.handleGoToAnalytics}
                className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border h-9"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button 
                variant="default" 
                size="sm" 
                onClick={handlers.handleGoToCreate}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-9"
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Manual Expense
              </Button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border bg-muted/30">
              <CardContent className="flex items-center p-4">
                <div className="mr-4 rounded-md bg-info/20 p-2 text-info">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Aggregated</p>
                  <p className="text-xl font-bold font-header text-foreground">
                    {summary.total_aggregated.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-muted/30">
              <CardContent className="flex items-center p-4">
                <div className="mr-4 rounded-md bg-warning/20 p-2 text-warning">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">System-Generated</p>
                  <p className="text-xl font-bold font-header text-foreground">
                    {summary.total_system_generated.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-muted/30">
              <CardContent className="flex items-center p-4">
                <div className="mr-4 rounded-md bg-success/20 p-2 text-success">
                  <UserCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Manual Expenses</p>
                  <p className="text-xl font-bold font-header text-foreground">
                    {summary.total_manual.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section: Filter Control Panel */}
      <section className="w-full bg-background border-b border-border" data-controller-name="Expense Filter Panel">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1.5 shrink-0">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">Start Date</label>
              <Input 
                type="date" 
                value={filters.startDate} 
                onChange={(e) => handlers.handleFilterChange('startDate', e.target.value)} 
                className="w-40 h-9 bg-card border-input px-3"
              />
            </div>
            <div className="space-y-1.5 shrink-0">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">End Date</label>
              <Input 
                type="date" 
                value={filters.endDate} 
                onChange={(e) => handlers.handleFilterChange('endDate', e.target.value)} 
                className="w-40 h-9 bg-card border-input px-3"
              />
            </div>
            
            <div className="space-y-1.5 shrink-0">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">Category</label>
              <Select 
                value={filters.category || 'ALL'} 
                onValueChange={(val) => handlers.handleFilterChange('category', val === 'ALL' ? '' : val)}
              >
                <SelectTrigger className="w-48 h-9 bg-card border-input">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border rounded-none">
                  <SelectItem value="ALL" className="rounded-none">All Categories</SelectItem>
                  <SelectItem value="RAW_MATERIAL" className="rounded-none">{categoryLabels.RAW_MATERIAL}</SelectItem>
                  <SelectItem value="PAYROLL" className="rounded-none">{categoryLabels.PAYROLL}</SelectItem>
                  <SelectItem value="EXTERNAL" className="rounded-none">{categoryLabels.EXTERNAL}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 shrink-0">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">Source</label>
              <Select 
                value={filters.sourceType || 'ALL'} 
                onValueChange={(val) => handlers.handleFilterChange('sourceType', val === 'ALL' ? '' : val)}
              >
                <SelectTrigger className="w-48 h-9 bg-card border-input">
                  <SelectValue placeholder="All Sources" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border rounded-none">
                  <SelectItem value="ALL" className="rounded-none">All Sources</SelectItem>
                  <SelectItem value="MANUAL" className="rounded-none">{sourceTypeLabels.MANUAL}</SelectItem>
                  <SelectItem value="MATERIAL_PURCHASE" className="rounded-none">{sourceTypeLabels.MATERIAL_PURCHASE}</SelectItem>
                  <SelectItem value="SALARY_PAYMENT" className="rounded-none">{sourceTypeLabels.SALARY_PAYMENT}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 flex-1 min-w-[240px]">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">Keyword Search</label>
              <Input 
                type="text" 
                value={filters.keyword} 
                onChange={(e) => handlers.handleFilterChange('keyword', e.target.value)} 
                placeholder="Search sub-categories..."
                className="h-9 bg-card border-input px-3"
              />
            </div>

            <div className="flex gap-2 h-9">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlers.handleClearFilters}
                className="h-9 px-3 text-muted-foreground border-input hover:bg-accent hover:text-accent-foreground"
              >
                <FilterX className="mr-2 h-4 w-4" />
                Clear
              </Button>
              <Button 
                variant="default" 
                size="sm" 
                onClick={handlers.handleApplyFilters}
                className="h-9 px-4 bg-primary text-primary-foreground"
              >
                <Search className="mr-2 h-4 w-4" />
                Apply
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Data Grid */}
      <section className="w-full" data-controller-name="Expense Data Grid">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="border-b border-border hover:bg-transparent">
                    <TableHead className="w-[120px] text-[11px] font-bold uppercase text-muted-foreground">Date</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground">Category</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground">Sub-category</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground">Description</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground text-right">Amount</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground">Source</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-muted-foreground">Method</TableHead>
                    <TableHead className="w-[120px] text-[11px] font-bold uppercase text-muted-foreground text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-48 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          <span>Loading financial records...</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-48 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <AlertCircle className="h-8 w-8 opacity-20" />
                          <span>No expense records match your criteria.</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((item) => (
                      <TableRow key={item.expense_id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                        <TableCell className="font-medium whitespace-nowrap">
                          {item.expense_date.substring(0, 10)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="rounded-none font-medium border-border bg-muted/40 text-foreground">
                            {categoryLabels[item.expense_category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[150px] truncate font-medium">
                          {item.expense_subCategory || '-'}
                        </TableCell>
                        <TableCell className="max-w-[250px] truncate text-muted-foreground text-xs">
                          {item.expense_description}
                        </TableCell>
                        <TableCell className="text-right font-header font-bold text-foreground">
                          {item.expense_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>
                          <span className="text-xs text-muted-foreground">
                            {sourceTypeLabels[item.expense_sourceType]}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs">
                          {item.expense_paymentMethod ? paymentMethodLabels[item.expense_paymentMethod] : '-'}
                        </TableCell>
                        <TableCell className="text-center">
                          {item.expense_sourceType === 'MANUAL' ? (
                            <div className="flex items-center justify-center gap-1">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                                onClick={() => handlers.handleGoToEdit(item.expense_id)}
                              >
                                <Edit3 className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handlers.setDeleteConfirmId(item.expense_id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center text-muted-foreground/40" title="System Locked">
                              <Lock className="h-4 w-4" />
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between border-t border-border bg-muted/20 px-6 py-4">
              <div className="text-xs text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{total === 0 ? 0 : (page - 1) * pageSize + 1}</span> to <span className="font-semibold text-foreground">{Math.min(page * pageSize, total)}</span> of <span className="font-semibold text-foreground">{total}</span> records
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => handlers.handlePageChange(Math.max(1, page - 1))} 
                  disabled={page === 1 || loading}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex items-center px-3 h-8 bg-card border border-border text-xs font-medium">
                  Page {page} / {totalPages}
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => handlers.handlePageChange(Math.min(totalPages, page + 1))} 
                  disabled={page >= totalPages || loading}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirmId} onOpenChange={(open) => !open && handlers.setDeleteConfirmId(null)}>
        <DialogContent className="max-w-md bg-popover border-border p-6 rounded-lg">
          <DialogHeader>
            <DialogTitle className="font-header text-xl font-bold flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-destructive" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2">
              This will permanently remove the manual expense record from the system. This action is irreversible.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 p-3 bg-destructive/10 border border-destructive/20 rounded text-destructive text-xs">
            <strong>Warning:</strong> Ensure all related financial reconciliations are completed before deleting.
          </div>
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => handlers.setDeleteConfirmId(null)} 
              disabled={deleting}
              className="border-input hover:bg-accent text-foreground"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handlers.confirmDelete} 
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? (
                <span className="flex items-center gap-2">
                  <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing...
                </span>
              ) : 'Confirm Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
