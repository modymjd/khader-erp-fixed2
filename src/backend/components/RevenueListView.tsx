'use client';

import React from 'react';
import { TrendingUp, Plus, Download, FilterX, CreditCard, Receipt, FileText, Calendar, ExternalLink, ChevronLeft, ChevronRight, BadgeDollarSign, Wallet, Clock, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { type RevenueListState, type RevenueListHandlers, REVENUE_SOURCE_TYPE_LABELS, PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from '@/backend/hooks/useRevenueList';
import type { RevenueSourceTypeEnum, PaymentStatusEnum } from '@/backend/actions/RevenueList';
interface Props {
  state: RevenueListState;
  handlers: RevenueListHandlers;
}
export const RevenueListView = ({
  state,
  handlers
}: Props) => {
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
        return <Badge className="bg-primary text-primary-foreground hover:bg-primary border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5" data-api-unique-id='revenuelistview-r3e7315b09cdd4feb-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Fully Paid</Badge>;
      case 'PARTIALLY_PAID':
        return <Badge className="bg-accent text-accent-foreground hover:bg-accent border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5" data-api-unique-id='revenuelistview-ra6281b11e2c82edf-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Partial</Badge>;
      case 'UNPAID':
        return <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5" data-api-unique-id='revenuelistview-rded3b40d0221c195-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Unpaid</Badge>;
      default:
        return <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary border-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5" data-api-unique-id='revenuelistview-ra7400c7cab212f33-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{status}</Badge>;
    }
  };
  const getSourceIcon = (type: RevenueSourceTypeEnum) => {
    return type === 'ORDER_PAYMENT' ? <Receipt className="w-4 h-4 text-primary" data-api-unique-id='revenuelistview-r18caa2f49c866fa9-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' /> : <FileText className="w-4 h-4 text-muted-foreground" data-api-unique-id='revenuelistview-r97e43dc63af0eeea-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />;
  };
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='revenuelistview-r1dc029b5b0d383ad-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
      {/* SECTION: Page Header */}
      <section className="w-full border-b bg-card" data-controller-name="Revenue Header Section" data-api-unique-id='revenuelistview-r077b4d7b9d8073bf-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='revenuelistview-r28db092e616c2a43-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='revenuelistview-rcde5fbba5e93696b-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
            <div className="space-y-1.5" data-api-unique-id='revenuelistview-r4f21c10d39ff287a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <h1 className="text-2xl font-bold tracking-tight font-header text-foreground md:text-3xl" data-api-unique-id='revenuelistview-r136b2f9ab86a0d5c-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                Revenue Ledger
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground" data-api-unique-id='revenuelistview-ra925f6661cea1b67-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <Clock className="w-4 h-4" data-api-unique-id='revenuelistview-re110d0e2c6082724-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                <span data-api-unique-id='revenuelistview-rc236135405e40ee7-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Last system reconciliation: {new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='revenuelistview-r47cdcc000a979fc4-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <Button variant="outline" onClick={handleExport} className="h-10 border-input bg-card hover:bg-accent hover:text-accent-foreground transition-all" data-api-unique-id='revenuelistview-r2ecd0f39ce2aaa55-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <Download className="w-4 h-4 mr-2" data-api-unique-id='revenuelistview-r51635e92335bcada-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                Export CSV
              </Button>
              <Button onClick={handleNavigateToAddManual} className="h-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" data-api-unique-id='revenuelistview-r6712ffc2ba8c770a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <Plus className="w-4 h-4 mr-2" data-api-unique-id='revenuelistview-r0df5eecac6569300-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                Record Revenue
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Financial Analytics */}
      <section className="w-full bg-muted/20" data-controller-name="Revenue KPI Metrics" data-api-unique-id='revenuelistview-r4e9acba739b6a99a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='revenuelistview-rcbd415520b424e7c-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='revenuelistview-rdd0102ebcd7e4c63-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
            <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='revenuelistview-r71655b72cd934baa-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <CardContent className="p-0" data-api-unique-id='revenuelistview-r74f687d1bcd38974-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <div className="p-6 flex items-center justify-between" data-api-unique-id='revenuelistview-r11002b8e6885c17f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <div className="space-y-1" data-api-unique-id='revenuelistview-rae20f3f68322eb47-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='revenuelistview-re3141301f53e596a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Total Net Revenue</p>
                    <h2 className="text-2xl font-bold font-header text-primary tabular-nums" data-api-unique-id='revenuelistview-r122ce241bac16c87-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      {formatCurrency(summary.total_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary" data-api-unique-id='revenuelistview-r97615524709afd0f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <BadgeDollarSign className="h-6 w-6" data-api-unique-id='revenuelistview-ra74db131ee3b88d7-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                  </div>
                </div>
                <div className="h-1 w-full bg-primary/20" data-api-unique-id='revenuelistview-rc31dd82dbb6bef7c-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='revenuelistview-re86b088c5b44b51f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <CardContent className="p-0" data-api-unique-id='revenuelistview-rac1501b54abf1065-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <div className="p-6 flex items-center justify-between" data-api-unique-id='revenuelistview-r4aabb5fa916eb312-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <div className="space-y-1" data-api-unique-id='revenuelistview-rd68fa50aee78ec4e-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='revenuelistview-r6af57b4fac39a79f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Order Collections</p>
                    <h2 className="text-2xl font-bold font-header text-foreground tabular-nums" data-api-unique-id='revenuelistview-r19ceb7cf9841511a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      {formatCurrency(summary.order_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground" data-api-unique-id='revenuelistview-r9d1eef4c09d112c2-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <TrendingUp className="h-6 w-6" data-api-unique-id='revenuelistview-r75f7f20d586dca0f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                  </div>
                </div>
                <div className="h-1 w-full bg-accent" data-api-unique-id='revenuelistview-ra233316052c6381e-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='revenuelistview-r598ff3abae5735f1-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <CardContent className="p-0" data-api-unique-id='revenuelistview-rba8c9233d9e5d3ab-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <div className="p-6 flex items-center justify-between" data-api-unique-id='revenuelistview-rf78ec9a890a1ecc6-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <div className="space-y-1" data-api-unique-id='revenuelistview-rbdd046d9c5b8c566-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='revenuelistview-r8cc5a1d70903219a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Manual Inflow</p>
                    <h2 className="text-2xl font-bold font-header text-foreground tabular-nums" data-api-unique-id='revenuelistview-r168cfe25ea5f4287-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      {formatCurrency(summary.manual_revenue)}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-secondary-foreground" data-api-unique-id='revenuelistview-r4b6191504a59b1a6-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <Wallet className="h-6 w-6" data-api-unique-id='revenuelistview-r21672aa1d09e2a1f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                  </div>
                </div>
                <div className="h-1 w-full bg-secondary" data-api-unique-id='revenuelistview-rd9cc5c760e67ef4a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: Filter Bar */}
      <section className="w-full bg-card border-y border-border" data-controller-name="Filter Management Bar" data-api-unique-id='revenuelistview-r3530ea73db0b3c9d-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='revenuelistview-r45c320b5d67a9746-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
          <div className="flex flex-wrap items-end gap-4" data-api-unique-id='revenuelistview-rd1ed6a56001d9794-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
            {/* Search Input - Clean design, no internal icons per constraints */}
            <div className="flex-grow min-w-[280px] space-y-1.5" data-api-unique-id='revenuelistview-r1e6e24891cfb384f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1" data-api-unique-id='revenuelistview-r8ee46592b8760e17-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Search Database</label>
              <Input className="h-10 bg-muted/30 border-input focus:bg-card transition-colors px-3" placeholder="Code, reference, or description..." value={localKeyword} onChange={e => handleKeywordChange(e.target.value)} onCompositionStart={handleCompositionStart} onCompositionEnd={e => handleCompositionEnd(e.currentTarget.value)} data-api-unique-id='revenuelistview-rd4807edef321843d-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
            </div>

            {/* Date Range Group */}
            <div className="space-y-1.5" data-api-unique-id='revenuelistview-r395a90c8b4e7ca6d-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1" data-api-unique-id='revenuelistview-r1fb0e11ce82a26c7-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Reporting Period</label>
              <div className="flex items-center gap-2" data-api-unique-id='revenuelistview-rdbeefe2e44d06a54-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <Input type="date" className="w-36 h-10 bg-muted/30 border-input px-3" value={filters.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='revenuelistview-r9dd9b73d38c5f790-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                <span className="text-muted-foreground font-medium" data-api-unique-id='revenuelistview-r42e0641af4db2696-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>—</span>
                <Input type="date" className="w-36 h-10 bg-muted/30 border-input px-3" value={filters.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='revenuelistview-rfb6bc33fd64337a2-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
              </div>
            </div>

            {/* Selectors */}
            <div className="space-y-1.5" data-api-unique-id='revenuelistview-ra83da98a35af36c9-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1" data-api-unique-id='revenuelistview-rdd3ec73fc25f95ae-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Revenue Stream</label>
              <Select value={filters.sourceType} onValueChange={val => handleFilterChange('sourceType', val as any)} data-api-unique-id='revenuelistview-rd124d2072104f092-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <SelectTrigger className="w-[180px] h-10 bg-muted/30 border-input" data-api-unique-id='revenuelistview-r1b29412f5669f3d5-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <SelectValue placeholder="All Streams" data-api-unique-id='revenuelistview-r74d25210865171f4-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                </SelectTrigger>
                <SelectContent className="rounded-sm" data-api-unique-id='revenuelistview-r80bb30d9c27234b6-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='revenuelistview-r938823c986d4a020-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>All Streams</SelectItem>
                  <SelectItem value="ORDER_PAYMENT" className="rounded-sm" data-api-unique-id='revenuelistview-r61ae1f24df9d979b-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{REVENUE_SOURCE_TYPE_LABELS['ORDER_PAYMENT']}</SelectItem>
                  <SelectItem value="MANUAL_REVENUE" className="rounded-sm" data-api-unique-id='revenuelistview-r524192030b7fde7f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{REVENUE_SOURCE_TYPE_LABELS['MANUAL_REVENUE']}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5" data-api-unique-id='revenuelistview-r9f45707d9cd21242-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider ml-1" data-api-unique-id='revenuelistview-r9c992fbba6fb9055-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={val => handleFilterChange('paymentStatus', val as any)} data-api-unique-id='revenuelistview-r56e752686c96df04-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <SelectTrigger className="w-[160px] h-10 bg-muted/30 border-input" data-api-unique-id='revenuelistview-r3b0e7bba43d6238a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <SelectValue placeholder="All Status" data-api-unique-id='revenuelistview-r3a92fd4fd9dcd3a1-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                </SelectTrigger>
                <SelectContent className="rounded-sm" data-api-unique-id='revenuelistview-r638ed3207d86bb97-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='revenuelistview-r6710f3c3632af2e4-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>All Status</SelectItem>
                  <SelectItem value="FULLY_PAID" className="rounded-sm" data-api-unique-id='revenuelistview-r830378b88ff8e32f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Fully Paid</SelectItem>
                  <SelectItem value="PARTIALLY_PAID" className="rounded-sm" data-api-unique-id='revenuelistview-r454fd428a35beb78-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Partially Paid</SelectItem>
                  <SelectItem value="UNPAID" className="rounded-sm" data-api-unique-id='revenuelistview-r044bc9c85255b960-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Unpaid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center pb-0.5" data-api-unique-id='revenuelistview-re3a86f1eedf8422e-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <Button variant="ghost" onClick={handleClearFilters} className="h-10 text-muted-foreground hover:text-foreground hover:bg-secondary px-4 transition-colors" data-api-unique-id='revenuelistview-r46266678ed562689-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <FilterX className="w-4 h-4 mr-2" data-api-unique-id='revenuelistview-r143ba89046cb2018-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Main Data Table */}
      <section className="w-full" data-controller-name="Revenue Transaction Grid" data-api-unique-id='revenuelistview-r5b99380a1973687f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='revenuelistview-r5e9650c07d786e58-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
          <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='revenuelistview-rd64ffe6c545edf07-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
            <div className="w-full overflow-x-auto" data-api-unique-id='revenuelistview-rcb8b979e81edceec-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <Table data-api-unique-id='revenuelistview-rdd37be1173a696be-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <TableHeader className="bg-muted/40 border-b" data-api-unique-id='revenuelistview-rf0a8168d4fae182f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <TableRow className="hover:bg-transparent" data-api-unique-id='revenuelistview-r1276fb3771a49315-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <TableHead className="w-[110px] py-4 text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-rfeb6e9dc8fd84d53-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Date</TableHead>
                    <TableHead className="w-[140px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r5715fe1536d94bed-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Transaction ID</TableHead>
                    <TableHead className="w-[160px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r746fcda72ceaea3a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Stream</TableHead>
                    <TableHead className="w-[160px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-rceee304b81e962e6-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Reference</TableHead>
                    <TableHead className="min-w-[200px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r78326ce0306d3e60-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Narration</TableHead>
                    <TableHead className="w-[130px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r3df28fa58b4ace39-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Method</TableHead>
                    <TableHead className="w-[120px] text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r908d283b375c9550-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Status</TableHead>
                    <TableHead className="w-[140px] text-right pr-8 text-[11px] font-bold uppercase tracking-wider" data-api-unique-id='revenuelistview-r079eca6571e3a993-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='revenuelistview-r060045d998077885-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  {loading ? <TableRow data-api-unique-id='revenuelistview-r2215a1fa3853bbba-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      <TableCell colSpan={8} className="h-64 text-center" data-api-unique-id='revenuelistview-r413f949446e32c0e-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                        <div className="flex flex-col items-center justify-center gap-4 py-12" data-api-unique-id='revenuelistview-raaa0f8e5d22a6178-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" data-api-unique-id='revenuelistview-r5b1c9e7097c08d54-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                          <p className="text-sm font-medium text-muted-foreground" data-api-unique-id='revenuelistview-r71c9327445575642-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Synchronizing financial data...</p>
                        </div>
                      </TableCell>
                    </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='revenuelistview-r0f600c2e666a58e0-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      <TableCell colSpan={8} className="h-64 text-center" data-api-unique-id='revenuelistview-rfe607fde680932f1-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground" data-api-unique-id='revenuelistview-rd9b77daae5f9df06-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                          <Search className="w-12 h-12 mb-4 opacity-10" data-api-unique-id='revenuelistview-r327d21b73246da6f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                          <p className="text-sm font-medium" data-api-unique-id='revenuelistview-rd5092796137b2c47-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>No revenue records found for the current query.</p>
                        </div>
                      </TableCell>
                    </TableRow> : list.map((item, index) => <TableRow key={item.revenue_id} className="hover:bg-muted/30 transition-colors group" data-api-unique-id='revenuelistview-r8bdb8a71e8e5a84d-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                        <TableCell className="font-medium text-sm whitespace-nowrap" data-api-unique-id='revenuelistview-r1c92177e08c69785-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          {formatDate(item.revenue_date)}
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-r96a3ecd0285be226-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          <span className="font-mono text-[11px] bg-muted px-1.5 py-0.5 rounded border border-border/50 text-foreground" data-api-unique-id='revenuelistview-r3371a4d937942b41-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-revenue_code`} data-api-map-var-name='item'>
                            {item.revenue_code}
                          </span>
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-rc0d27de731c6c492-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2" data-api-unique-id='revenuelistview-rfa21fae7b5c787f6-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                            {getSourceIcon(item.source_type)}
                            <span className="text-xs font-semibold" data-api-unique-id='revenuelistview-r3b8b0548af33d884-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>{REVENUE_SOURCE_TYPE_LABELS[item.source_type]}</span>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-r8e68abd71273e8c7-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          {item.order_id ? <Button variant="link" className="h-auto p-0 text-primary hover:text-primary/80 font-bold text-xs flex items-center gap-1 transition-all" onClick={() => handleNavigateToOrderDetail(item.order_id!)} data-api-unique-id='revenuelistview-r3eeb420dccc36da7-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-source_reference`} data-api-map-var-name='item'>
                              {item.source_reference}
                              <ExternalLink className="w-3 h-3" data-api-unique-id='revenuelistview-r8b16064b7639a342-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1' />
                            </Button> : <span className="text-xs text-muted-foreground italic" data-api-unique-id='revenuelistview-r60ffe1964c3f9f69-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>{item.source_reference || '--'}</span>}
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-r7a08d11f1fd43ae0-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          <div className="max-w-[280px] line-clamp-1 text-xs text-muted-foreground" title={item.description || ''} data-api-unique-id='revenuelistview-rda0791d84965e4ae-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                            {item.description || <span className="opacity-30 italic" data-api-unique-id='revenuelistview-r743e64bfc18eb14a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>No narration provided</span>}
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-r31f6a1b372d7f312-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2 text-xs" data-api-unique-id='revenuelistview-r46ef1fa77dc5f592-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                            <CreditCard className="w-3.5 h-3.5 text-muted-foreground" data-api-unique-id='revenuelistview-r0af158959c7affc2-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1' />
                            {item.payment_method ? PAYMENT_METHOD_LABELS[item.payment_method] : 'N/A'}
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id='revenuelistview-r0c8c459f687730a2-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          {getStatusBadge(item.payment_status)}
                        </TableCell>
                        <TableCell className="text-right font-bold text-sm tabular-nums pr-8 group-hover:text-primary transition-colors" data-api-unique-id='revenuelistview-rc1f87abe3eb0a6ba-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' data-api-in-loop='1'>
                          {formatCurrency(item.amount)}
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Layer */}
            <div className="flex flex-col md:flex-row items-center justify-between px-8 py-4 bg-muted/10 border-t border-border gap-4" data-controller-name="Pagination Footer" data-api-unique-id='revenuelistview-r1efeb19895022753-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
              <div className="text-xs font-medium text-muted-foreground" data-api-unique-id='revenuelistview-re2d519c16d0de20c-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                Showing <span className="text-foreground" data-api-unique-id='revenuelistview-rda192622451a5c2e-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{(filters.page - 1) * filters.pageSize + (list.length > 0 ? 1 : 0)}</span> — <span className="text-foreground" data-api-unique-id='revenuelistview-rb56cf11a54f53e5b-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{Math.min(filters.page * filters.pageSize, total)}</span> of <span className="text-foreground" data-api-unique-id='revenuelistview-r69148e39b5dbb270-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>{total}</span> ledger entries
              </div>
              
              <div className="flex items-center gap-6" data-api-unique-id='revenuelistview-r51f5eea54a23660f-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                <div className="flex items-center gap-3" data-api-unique-id='revenuelistview-r9cf95ab8a1fc42ba-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <span className="text-[11px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='revenuelistview-racc3fd6ee453b87b-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>Rows</span>
                  <Select value={filters.pageSize.toString()} onValueChange={handlePageSizeChange} data-api-unique-id='revenuelistview-rd5e90c80ebb37dd9-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <SelectTrigger className="w-[70px] h-8 bg-card border-border text-xs" data-api-unique-id='revenuelistview-rd967a57a2a8c5f81-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      <SelectValue placeholder="20" data-api-unique-id='revenuelistview-r58a8f27a19eaf81c-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='revenuelistview-r2d3e38e800d81c84-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                      <SelectItem value="20" className="rounded-sm" data-api-unique-id='revenuelistview-r757cef76069b2bc4-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>20</SelectItem>
                      <SelectItem value="50" className="rounded-sm" data-api-unique-id='revenuelistview-r1931e717db4d41ea-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>50</SelectItem>
                      <SelectItem value="100" className="rounded-sm" data-api-unique-id='revenuelistview-rd734a58deaf0429a-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center gap-1.5" data-api-unique-id='revenuelistview-ref97fba5825b86af-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                  <Button variant="outline" size="icon" className="h-8 w-8 border-border hover:bg-accent" disabled={filters.page <= 1} onClick={() => handlePageChange(filters.page - 1)} data-api-unique-id='revenuelistview-r9edb6df53295f625-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <ChevronLeft className="w-4 h-4" data-api-unique-id='revenuelistview-reae7ee677a6d9ecd-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                  </Button>
                  <div className="flex items-center justify-center min-w-[32px] h-8 bg-primary text-primary-foreground text-xs font-bold rounded-sm shadow-sm" data-api-unique-id='revenuelistview-r90824cc761989b8d-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    {filters.page}
                  </div>
                  <Button variant="outline" size="icon" className="h-8 w-8 border-border hover:bg-accent" disabled={filters.page * filters.pageSize >= total} onClick={() => handlePageChange(filters.page + 1)} data-api-unique-id='revenuelistview-r37544e42fd17ef74-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView'>
                    <ChevronRight className="w-4 h-4" data-api-unique-id='revenuelistview-r0887cd9e588aeea3-s1856058408' data-api-unique-page-name='src/backend/components/RevenueListView' />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;
};