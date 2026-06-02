'use client'

import React from 'react';
import { 
  TrendingUp, 
  Plus, 
  Download, 
  FilterX, 
  CreditCard, 
  Receipt, 
  FileText, 
  Calendar, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  BadgeDollarSign, 
  Wallet,
  Clock,
  Search
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  type RevenueListState, 
  type RevenueListHandlers, 
  REVENUE_SOURCE_TYPE_LABELS, 
  PAYMENT_METHOD_LABELS, 
  PAYMENT_STATUS_LABELS 
} from '@/backend/hooks/useRevenueList';
import type { RevenueSourceTypeEnum, PaymentStatusEnum } from '@/backend/actions/RevenueList';

interface Props {
  state: RevenueListState;
  handlers: RevenueListHandlers;
}

export const RevenueListView = ({ state, handlers }: Props) => {
  const {
    loading,
    list,
    total,
    summary,
    filters,
    localKeyword
  } = state;

  const {
    handleFilterChange,
    handleClearFilters,
    handlePageChange,
    handlePageSizeChange,
    formatCurrency,
    formatDate,
    handleNavigateToAddManual,
    handleNavigateToOrderDetail,
    handleKeywordChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleExport
  } = handlers;

  // Semantic Status Mapping conforming to contrast rules
  const getStatusBadge = (status: PaymentStatusEnum) => {
    switch (status) {
      case 'FULLY_PAID':
        return <Badge className="bg-primary text-primary-foreground hover:bg-primary border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">Fully Paid</Badge>;
      case 'PARTIALLY_PAID':
        return <Badge className="bg-accent text-accent-foreground hover:bg-accent border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">Partial</Badge>;
      case 'UNPAID':
        return <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">Unpaid</Badge>;
      default:
        return <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">{status}</Badge>;
    }
  };

  const getSourceIcon = (type: RevenueSourceTypeEnum) => {
    return type === 'ORDER_PAYMENT' ? <Receipt className="w-4 h-4 text-primary" /> : <FileText className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* SECTION: Page Header */}
      <section className="w-full border-b bg-card" data-controller-name="Revenue Header Section">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold tracking-tight font-header text-foreground md:text-3xl">
                Revenue Ledger
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Last system reconciliation: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={handleExport}
                className="h-10 border-input bg-card hover:bg-accent hover:text-accent-foreground transition-all"
              >
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button 
                onClick={handleNavigateToAddManual} 
                className="h-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Record Revenue
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Financial Analytics */}
      <section className="w-full bg-muted/20" data-controller-name="Revenue KPI Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border bg-card shadow-xs overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Net Revenue</p>
                    <h2 className="text-2xl font-bold font-header text-primary tabular-nums">
                      {formatCurrency(summary.total_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BadgeDollarSign className="h-6 w-6" />
                  </div>
                </div>
                <div className="h-1 w-full bg-primary/20" />
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-xs overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Order Collections</p>
                    <h2 className="text-2xl font-bold font-header text-foreground tabular-nums">
                      {formatCurrency(summary.order_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </div>
                <div className="h-1 w-full bg-accent" />
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-xs overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Manual Inflow</p>
                    <h2 className="text-2xl font-bold font-header text-foreground tabular-nums">
                      {formatCurrency(summary.manual_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <Wallet className="h-6 w-6" />
                  </div>
                </div>
                <div className="h-1 w-full bg-secondary" />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: Filter Bar */}
      <section className="w-full bg-card border-y border-border" data-controller-name="Filter Management Bar">
        <div className="container mx-auto px-8 py-5">
          <div className="flex flex-wrap items-end gap-4">
            {/* Search Input - Clean design, no internal icons per constraints */}
            <div className="flex-grow min-w-[280px] space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1">Search Database</label>
              <Input 
                className="h-10 bg-muted/30 border-input focus:bg-card transition-colors px-3" 
                placeholder="Code, reference, or description..." 
                value={localKeyword} 
                onChange={e => handleKeywordChange(e.target.value)} 
                onCompositionStart={handleCompositionStart} 
                onCompositionEnd={e => handleCompositionEnd(e.currentTarget.value)} 
              />
            </div>

            {/* Date Range Group */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1">Reporting Period</label>
              <div className="flex items-center gap-2">
                <Input 
                  type="date" 
                  className="w-36 h-10 bg-muted/30 border-input px-3" 
                  value={filters.startDate} 
                  onChange={e => handleFilterChange('startDate', e.target.value)} 
                />
                <span className="text-muted-foreground font-medium">—</span>
                <Input 
                  type="date" 
                  className="w-36 h-10 bg-muted/30 border-input px-3" 
                  value={filters.endDate} 
                  onChange={e => handleFilterChange('endDate', e.target.value)} 
                />
              </div>
            </div>

            {/* Selectors */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1">Revenue Stream</label>
              <Select value={filters.sourceType} onValueChange={val => handleFilterChange('sourceType', val as any)}>
                <SelectTrigger className="w-[180px] h-10 bg-muted/30 border-input">
                  <SelectValue placeholder="All Streams" />
                </SelectTrigger>
                <SelectContent className="rounded-sm">
                  <SelectItem value="ALL" className="rounded-sm">All Streams</SelectItem>
                  <SelectItem value="ORDER_PAYMENT" className="rounded-sm">{REVENUE_SOURCE_TYPE_LABELS['ORDER_PAYMENT']}</SelectItem>
                  <SelectItem value="MANUAL_REVENUE" className="rounded-sm">{REVENUE_SOURCE_TYPE_LABELS['MANUAL_REVENUE']}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1">Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={val => handleFilterChange('paymentStatus', val as any)}>
                <SelectTrigger className="w-[160px] h-10 bg-muted/30 border-input">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="rounded-sm">
                  <SelectItem value="ALL" className="rounded-sm">All Status</SelectItem>
                  <SelectItem value="FULLY_PAID" className="rounded-sm">Fully Paid</SelectItem>
                  <SelectItem value="PARTIALLY_PAID" className="rounded-sm">Partially Paid</SelectItem>
                  <SelectItem value="UNPAID" className="rounded-sm">Unpaid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center pb-0.5">
              <Button 
                variant="ghost" 
                onClick={handleClearFilters} 
                className="h-10 text-muted-foreground hover:text-foreground hover:bg-secondary px-4 transition-colors"
              >
                <FilterX className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Main Data Table */}
      <section className="w-full" data-controller-name="Revenue Transaction Grid">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border shadow-md overflow-hidden bg-card">
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/40 border-b">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[110px] py-4 text-[11px] font-bold uppercase tracking-wider">Date</TableHead>
                    <TableHead className="w-[140px] text-[11px] font-bold uppercase tracking-wider">Transaction ID</TableHead>
                    <TableHead className="w-[160px] text-[11px] font-bold uppercase tracking-wider">Stream</TableHead>
                    <TableHead className="w-[160px] text-[11px] font-bold uppercase tracking-wider">Reference</TableHead>
                    <TableHead className="min-w-[200px] text-[11px] font-bold uppercase tracking-wider">Narration</TableHead>
                    <TableHead className="w-[130px] text-[11px] font-bold uppercase tracking-wider">Method</TableHead>
                    <TableHead className="w-[120px] text-[11px] font-bold uppercase tracking-wider">Status</TableHead>
                    <TableHead className="w-[140px] text-right pr-8 text-[11px] font-bold uppercase tracking-wider">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center gap-4 py-12">
                          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          <p className="text-sm font-medium text-muted-foreground">Synchronizing financial data...</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                          <Search className="w-12 h-12 mb-4 opacity-10" />
                          <p className="text-sm font-medium">No revenue records found for the current query.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    list.map((item) => (
                      <TableRow key={item.revenue_id} className="hover:bg-muted/30 transition-colors group">
                        <TableCell className="font-medium text-sm whitespace-nowrap">
                          {formatDate(item.revenue_date)}
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-[11px] bg-muted px-1.5 py-0.5 rounded border border-border/50 text-foreground">
                            {item.revenue_code}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getSourceIcon(item.source_type)}
                            <span className="text-xs font-semibold">{REVENUE_SOURCE_TYPE_LABELS[item.source_type]}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {item.order_id ? (
                            <Button 
                              variant="link" 
                              className="h-auto p-0 text-primary hover:text-primary/80 font-bold text-xs flex items-center gap-1 transition-all" 
                              onClick={() => handleNavigateToOrderDetail(item.order_id!)}
                            >
                              {item.source_reference}
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">{item.source_reference || '--'}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[280px] line-clamp-1 text-xs text-muted-foreground" title={item.description || ''}>
                            {item.description || <span className="opacity-30 italic">No narration provided</span>}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-xs">
                            <CreditCard className="w-3.5 h-3.5 text-muted-foreground" />
                            {item.payment_method ? PAYMENT_METHOD_LABELS[item.payment_method] : 'N/A'}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(item.payment_status)}
                        </TableCell>
                        <TableCell className="text-right font-bold text-sm tabular-nums pr-8 group-hover:text-primary transition-colors">
                          {formatCurrency(item.amount)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Layer */}
            <div className="flex flex-col md:flex-row items-center justify-between px-8 py-4 bg-muted/10 border-t border-border gap-4" data-controller-name="Pagination Footer">
              <div className="text-xs font-medium text-muted-foreground">
                Showing <span className="text-foreground">{(filters.page - 1) * filters.pageSize + (list.length > 0 ? 1 : 0)}</span> — <span className="text-foreground">{Math.min(filters.page * filters.pageSize, total)}</span> of <span className="text-foreground">{total}</span> ledger entries
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold uppercase text-muted-foreground tracking-tighter">Rows</span>
                  <Select value={filters.pageSize.toString()} onValueChange={handlePageSizeChange}>
                    <SelectTrigger className="w-[70px] h-8 bg-card border-border text-xs">
                      <SelectValue placeholder="20" />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm">
                      <SelectItem value="20" className="rounded-sm">20</SelectItem>
                      <SelectItem value="50" className="rounded-sm">50</SelectItem>
                      <SelectItem value="100" className="rounded-sm">100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center gap-1.5">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 border-border hover:bg-accent" 
                    disabled={filters.page <= 1} 
                    onClick={() => handlePageChange(filters.page - 1)}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center justify-center min-w-[32px] h-8 bg-primary text-primary-foreground text-xs font-bold rounded-sm shadow-sm">
                    {filters.page}
                  </div>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 border-border hover:bg-accent" 
                    disabled={filters.page * filters.pageSize >= total} 
                    onClick={() => handlePageChange(filters.page + 1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
