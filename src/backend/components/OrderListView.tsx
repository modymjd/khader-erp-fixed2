'use client';

import React from 'react';
import { Plus, Download, Search, RotateCcw, Eye, FileEdit, CreditCard, Printer, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CheckCircle2, AlertCircle, MoreHorizontal, LayoutGrid, TrendingUp, Wallet, CalendarDays } from 'lucide-react';
import type { OrderStatus, OrderPaymentStatus } from '@/backend/actions/OrderList';
import type { OrderListState, OrderListHandlers } from '@/backend/hooks/useOrderList';
import { Button, Input, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Checkbox, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Dialog, DialogContent, DialogHeader, DialogTitle, Badge, Card, Separator } from '@/backend/components/ui';
interface Props {
  state: OrderListState;
  handlers: OrderListHandlers;
}
export const OrderListView = ({
  state,
  handlers
}: Props) => {
  const {
    filters,
    customers,
    data,
    totalCount,
    metrics,
    isLoading,
    page,
    pageSize,
    sortBy,
    sortOrder,
    selectedIds,
    isPrintDialogOpen,
    printSnapshots,
    isPrinting,
    totalPages,
    ORDER_STATUS_LABELS,
    PAYMENT_STATUS_LABELS
  } = state;

  // Status Style Mapping
  const getOrderStatusVariant = (status: OrderStatus) => {
    switch (status) {
      case 'COMPLETED':
      case 'DELIVERED':
        return 'bg-primary text-primary-foreground';
      case 'DRAFT':
        return 'bg-muted text-muted-foreground';
      case 'PENDING':
      case 'IN_PRODUCTION':
      case 'READY':
        return 'bg-accent text-accent-foreground';
      case 'CANCELLED':
      case 'RETURNED':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };
  const getPaymentStatusVariant = (status: OrderPaymentStatus) => {
    switch (status) {
      case 'FULLY_PAID':
        return 'bg-primary text-primary-foreground';
      case 'PARTIALLY_PAID':
        return 'bg-accent text-accent-foreground';
      case 'UNPAID':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };
  const _labels = [{
    key: 'order_code',
    label: 'Order ID'
  }, {
    key: 'customer_name',
    label: 'Customer'
  }, {
    key: 'order_date',
    label: 'Date'
  }, {
    key: 'order_totalAmount',
    label: 'Total',
    align: 'right'
  }, {
    key: 'order_paidAmount',
    label: 'Paid',
    align: 'right'
  }, {
    key: 'order_remainingAmount',
    label: 'Remaining',
    align: 'right'
  }, {
    key: 'order_status',
    label: 'Status'
  }, {
    key: 'order_paymentStatus',
    label: 'Payment'
  }];
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='orderlistview-rbed1e20293c16559-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
      {/* Page Header */}
      <section data-controller-name="Order Dashboard Header" className="bg-card border-b border-border shadow-sm" data-api-unique-id='orderlistview-r52c65691bfa9b02d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='orderlistview-r9cb81786747d8af6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='orderlistview-r9961bbb65ffda187-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <div className="space-y-1" data-api-unique-id='orderlistview-rdc510203cade5f85-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="flex items-center gap-2 text-muted-foreground mb-1" data-api-unique-id='orderlistview-r2d4cbac7566491e1-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <LayoutGrid className="w-4 h-4" data-api-unique-id='orderlistview-r34dc6e90150481ac-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                <span className="text-xs font-medium uppercase tracking-wider" data-api-unique-id='orderlistview-r8621da6eee3adc61-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>ERP / Sales Pipeline</span>
              </div>
              <h1 className="text-2xl font-bold font-header tracking-tight text-foreground md:text-3xl" data-api-unique-id='orderlistview-r51a687c1f2f0d2ff-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                Order Management
              </h1>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='orderlistview-rd8b1bc78a72308d9-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <Button variant="secondary" className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border" data-api-unique-id='orderlistview-rbf99b4a1adb5b344-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Download className="mr-2 h-4 w-4" data-api-unique-id='orderlistview-r8d840768c7f3568c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                Export Ledger
              </Button>
              <Button onClick={handlers.onNavigateToCreate} className="h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm" data-api-unique-id='orderlistview-re298e9b51a0747a8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Plus className="mr-2 h-4 w-4" data-api-unique-id='orderlistview-r1631e65ddf13463d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                Create New Order
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Ribbon */}
      <section data-controller-name="Sales KPI Metrics" className="bg-background pt-8" data-api-unique-id='orderlistview-rc6dca2dc69c919d8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
        <div className="container mx-auto px-8" data-api-unique-id='orderlistview-r6fcdf9be14a10793-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='orderlistview-r0c8aa56325e10092-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <Card className="p-5 border border-border bg-card hover:border-primary/50 transition-colors flex items-center gap-5" data-api-unique-id='orderlistview-r3b81c5516bbfdcd6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center" data-api-unique-id='orderlistview-r0d63d93df44ccad4-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <LayoutGrid className="w-6 h-6 text-primary" data-api-unique-id='orderlistview-r1ba90736f50810ed-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
              </div>
              <div data-api-unique-id='orderlistview-r8745bd537e6fef59-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='orderlistview-r5882eda5bb201a42-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Active Orders</p>
                <div className="flex items-baseline gap-2" data-api-unique-id='orderlistview-rc99b727b8042e45c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <span className="text-2xl font-bold font-header" data-api-unique-id='orderlistview-rf50228d2e966af4e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>{metrics.totalOrders}</span>
                  <span className="text-[10px] text-muted-foreground" data-api-unique-id='orderlistview-r307673ddef83e391-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Active Units</span>
                </div>
              </div>
            </Card>
            <Card className="p-5 border border-border bg-card hover:border-primary/50 transition-colors flex items-center gap-5" data-api-unique-id='orderlistview-r67afa5d2329da58f-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center" data-api-unique-id='orderlistview-r1404fe09b3758dbc-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <TrendingUp className="w-6 h-6 text-accent-foreground" data-api-unique-id='orderlistview-r5880a335adca5d6a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
              </div>
              <div data-api-unique-id='orderlistview-rc8a1805e65879a4b-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='orderlistview-r364bbb23a16ade27-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Total Value</p>
                <div className="flex items-baseline gap-2" data-api-unique-id='orderlistview-r2172eb22c90910f1-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <span className="text-2xl font-bold font-header" data-api-unique-id='orderlistview-r66f69c554d7e03e6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    {metrics.totalValue.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                  </span>
                  <span className="text-[10px] text-muted-foreground" data-api-unique-id='orderlistview-r602f137b88c3eca7-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>USD</span>
                </div>
              </div>
            </Card>
            <Card className="p-5 border border-border bg-card hover:border-destructive/30 transition-colors flex items-center gap-5" data-api-unique-id='orderlistview-r1e84149daabcd8b0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center" data-api-unique-id='orderlistview-rc5e361edd2ff1dd6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Wallet className="w-6 h-6 text-destructive" data-api-unique-id='orderlistview-r2f0f0ddedb8d4cae-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
              </div>
              <div data-api-unique-id='orderlistview-r3c62b92eafa2eda9-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='orderlistview-rffc3f4eacd607717-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Pending Receivables</p>
                <div className="flex items-baseline gap-2" data-api-unique-id='orderlistview-r837a8f6123a21b36-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <span className="text-2xl font-bold font-header" data-api-unique-id='orderlistview-r00fc5fe92c3f87de-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    {metrics.totalRemaining.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                  </span>
                  <span className="text-[10px] text-muted-foreground" data-api-unique-id='orderlistview-r496095cfc65d5fba-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>USD</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Advanced Filter Panel */}
      <section data-controller-name="Advanced Search Filter" className="bg-background" data-api-unique-id='orderlistview-r9bfc2b4e31894339-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='orderlistview-r429173bedfb72704-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
          <Card className="border border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='orderlistview-reeb000f2258d55ac-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <div className="p-6" data-api-unique-id='orderlistview-rffb5e84d9dde3747-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="flex flex-wrap items-end gap-4" data-api-unique-id='orderlistview-r775a07558b29dbeb-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <div className="flex-1 min-w-[280px]" data-api-unique-id='orderlistview-r25ea040cbdf31519-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1.5 block" data-api-unique-id='orderlistview-rdbd4d4963758971c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Keyword Search</label>
                  <Input className="h-9 px-3 text-sm focus:ring-1 focus:ring-primary border-border" value={filters.keyword} onChange={e => handlers.onFilterChange('keyword', e.target.value)} placeholder="Search Order ID, Customer..." data-api-unique-id='orderlistview-rcdbf6f9222191081-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </div>

                <div className="w-[200px] flex-shrink-0" data-api-unique-id='orderlistview-rf995c115b4b726af-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1.5 block" data-api-unique-id='orderlistview-rbfa27d09d703b361-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Customer Account</label>
                  <Select value={filters.customer_id || "ALL"} onValueChange={val => handlers.onFilterChange('customer_id', val === 'ALL' ? '' : val)} data-api-unique-id='orderlistview-rf38e5e64befa4f39-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <SelectTrigger className="h-9 border-border bg-background" data-api-unique-id='orderlistview-r8f8f5d990801de41-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <SelectValue placeholder="Select Account" data-api-unique-id='orderlistview-r96aad3dafdda40b4-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                    </SelectTrigger>
                    <SelectContent className="border-border shadow-md" data-api-unique-id='orderlistview-rff66fd9c581659f0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <SelectItem value="ALL" data-api-unique-id='orderlistview-rc39f7937f756b8dd-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>All Customers</SelectItem>
                      {customers.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} data-api-unique-id='orderlistview-r57dbf02980efeee9-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_name`} data-api-map-var-name='c'>{c.customer_name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[160px] flex-shrink-0" data-api-unique-id='orderlistview-r11595d726a6cacc0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1.5 block flex items-center gap-1" data-api-unique-id='orderlistview-r6e66486e6b8d746f-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <CalendarDays className="w-3 h-3" data-api-unique-id='orderlistview-rc2b4b702befd44c0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' /> Start Date
                  </label>
                  <Input type="date" className="h-9 px-3 text-sm border-border" value={filters.start_date} onChange={e => handlers.onFilterChange('start_date', e.target.value)} data-api-unique-id='orderlistview-r626d4a99e51bd2bb-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </div>

                <div className="w-[160px] flex-shrink-0" data-api-unique-id='orderlistview-r2e2efc0619900cf7-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground mb-1.5 block flex items-center gap-1" data-api-unique-id='orderlistview-r643f13365459d3b2-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <CalendarDays className="w-3 h-3" data-api-unique-id='orderlistview-r88a308c2937a1eaa-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' /> End Date
                  </label>
                  <Input type="date" className="h-9 px-3 text-sm border-border" value={filters.end_date} onChange={e => handlers.onFilterChange('end_date', e.target.value)} data-api-unique-id='orderlistview-r413302514f1d5554-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </div>

                <div className="flex items-center gap-2" data-api-unique-id='orderlistview-rf15d0babfc437565-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <Button variant="outline" onClick={handlers.onClearFilters} className="h-9 px-4 border-border hover:bg-muted text-muted-foreground" data-api-unique-id='orderlistview-rf88ce4aaf0466a9d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <RotateCcw className="w-4 h-4 mr-2" data-api-unique-id='orderlistview-r17a6e5d3a8466d02-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                    Reset
                  </Button>
                  <Button onClick={handlers.onApplyFilters} className="h-9 px-5 bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='orderlistview-rf144375d88aa7c6a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <Search className="w-4 h-4 mr-2" data-api-unique-id='orderlistview-rfc6aacef96d440bc-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='orderlistview-ref89a57c0766a45c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <div className="space-y-3" data-api-unique-id='orderlistview-r82a40d2222777a1e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground block" data-api-unique-id='orderlistview-rea9b2d5715e66a56-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Order Lifecycle Status</label>
                  <div className="flex flex-wrap gap-4" data-api-unique-id='orderlistview-re5b858a5b1ae2279-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((status, index) => <label key={status} className="flex items-center gap-2 cursor-pointer group" data-api-unique-id='orderlistview-rf94c3db46c1d69df-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <Checkbox className="h-4 w-4 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary" checked={filters.order_statuses.includes(status)} onCheckedChange={checked => handlers.onToggleOrderStatus(status, !!checked)} data-api-unique-id='orderlistview-rd036624900c46e2e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                        <span className="text-xs font-medium text-secondary-foreground group-hover:text-primary transition-colors" data-api-unique-id='orderlistview-rc62054263cff85e2-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          {ORDER_STATUS_LABELS[status]}
                        </span>
                      </label>)}
                  </div>
                </div>

                <div className="space-y-3" data-api-unique-id='orderlistview-rd75cc5bc91ee9200-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <label className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground block" data-api-unique-id='orderlistview-rfdd5527d6ccfaba8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Financial Status</label>
                  <div className="flex flex-wrap gap-4" data-api-unique-id='orderlistview-rdf6a790ad1f57c91-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    {(Object.keys(PAYMENT_STATUS_LABELS) as OrderPaymentStatus[]).map((status, index) => <label key={status} className="flex items-center gap-2 cursor-pointer group" data-api-unique-id='orderlistview-rd8d329656e1aebd5-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <Checkbox className="h-4 w-4 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary" checked={filters.payment_statuses.includes(status)} onCheckedChange={checked => handlers.onTogglePaymentStatus(status, !!checked)} data-api-unique-id='orderlistview-rcd0a8fcd5644f067-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                        <span className="text-xs font-medium text-secondary-foreground group-hover:text-primary transition-colors" data-api-unique-id='orderlistview-r0c3e5b073cad5674-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          {PAYMENT_STATUS_LABELS[status]}
                        </span>
                      </label>)}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Main Data Matrix Section */}
      <section data-controller-name="Order Data Matrix" className="bg-background pb-12" data-api-unique-id='orderlistview-r77ce0910dd964b1a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
        <div className="container mx-auto px-8" data-api-unique-id='orderlistview-r3d165d2cffb0fe9b-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
          {selectedIds.length > 0 && <div className="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between animate-in slide-in-from-top-2 duration-300" data-api-unique-id='orderlistview-r18f9380bd4cddf73-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="flex items-center gap-3" data-api-unique-id='orderlistview-r36d5d01e5d872a95-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <div className="bg-primary text-primary-foreground px-2 py-0.5 rounded text-[10px] font-bold" data-api-unique-id='orderlistview-r6f380fa984758000-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  {selectedIds.length} SELECTED
                </div>
                <span className="text-xs text-muted-foreground font-medium" data-api-unique-id='orderlistview-r6ea1c3be83c6f5c0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Bulk processing enabled for selected ledger entries.</span>
              </div>
              <Button size="sm" disabled={isPrinting} onClick={() => handlers.onPrintInvoices(selectedIds)} className="bg-primary text-primary-foreground hover:bg-primary/90 h-8" data-api-unique-id='orderlistview-rf1d6019e433d471c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Printer className="mr-2 h-3.5 w-3.5" data-api-unique-id='orderlistview-r2bc98eeba73aa8f2-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                Batch Print Invoices
              </Button>
            </div>}

          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm" data-api-unique-id='orderlistview-r1a323f3388e0d54f-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <Table data-api-unique-id='orderlistview-r766d6a1b0e097fbd-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <TableHeader className="bg-muted/50" data-api-unique-id='orderlistview-rf965fcaf962fdd94-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <TableRow className="hover:bg-transparent border-border" data-api-unique-id='orderlistview-r311fd5115e9687ac-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <TableHead className="w-12 px-4" data-api-unique-id='orderlistview-r7b6bab3ae7c6b734-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <Checkbox checked={data.length > 0 && selectedIds.length === data.length} onCheckedChange={checked => handlers.onSelectAll(!!checked)} className="border-border" data-api-unique-id='orderlistview-r448e8aa990882c58-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                  </TableHead>
                  {_labels.map((col, index) => <TableHead key={col.key} className={`h-11 cursor-pointer transition-colors hover:bg-muted text-[10px] font-bold uppercase tracking-widest text-muted-foreground ${col.align === 'right' ? 'text-right' : ''}`} onClick={() => handlers.onSort(col.key as any)} data-api-unique-id='orderlistview-r5110784e88f74b25-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                      <div className={`flex items-center gap-1.5 ${col.align === 'right' ? 'justify-end' : ''}`} data-api-unique-id='orderlistview-r2d981dd216aeca6e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' data-api-bind-info={`_labels-${index}-label`} data-api-map-var-name='col'>
                        {col.label}
                        <div className="w-3 h-3 text-muted-foreground/30" data-api-unique-id='orderlistview-rab23b5a0a6c47438-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          {sortBy === col.key && (sortOrder === 'asc' ? <ChevronLeft className="rotate-90" data-api-unique-id='orderlistview-r530ebf9bda5e09c8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' /> : <ChevronRight className="rotate-90" data-api-unique-id='orderlistview-r3d9829dc6bfbe68a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />)}
                        </div>
                      </div>
                    </TableHead>)}
                  <TableHead className="text-right px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='orderlistview-reb5ea66eb609433e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody data-api-unique-id='orderlistview-r540fe16f8a4772ea-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                {isLoading ? <TableRow data-api-unique-id='orderlistview-r6565a793511ea98f-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <TableCell colSpan={10} className="h-80 text-center" data-api-unique-id='orderlistview-r177ad9d5fd30ea62-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <div className="flex flex-col items-center gap-4" data-api-unique-id='orderlistview-r51eca2e8599b4d70-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                        <div className="h-10 w-10 animate-spin border-2 border-primary border-t-transparent rounded-full" data-api-unique-id='orderlistview-rd63364fdd000606d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                        <span className="text-sm font-medium text-muted-foreground tracking-tight" data-api-unique-id='orderlistview-r2af24631bdf4dfa8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Syncing Production Database...</span>
                      </div>
                    </TableCell>
                  </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='orderlistview-r0efbca7564243238-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <TableCell colSpan={10} className="h-80 text-center" data-api-unique-id='orderlistview-r438c48f5b89f5eea-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <div className="flex flex-col items-center gap-3 opacity-40" data-api-unique-id='orderlistview-ra54a3674cb557382-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                        <AlertCircle className="h-14 w-14" data-api-unique-id='orderlistview-r6681d9eaedc1db78-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                        <span className="text-lg font-bold" data-api-unique-id='orderlistview-r2f839b478c57681d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>No Data Points</span>
                        <p className="text-xs max-w-[200px] mx-auto" data-api-unique-id='orderlistview-radc31284dee0b4f8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>No records match the current filter matrix. Adjust parameters and try again.</p>
                      </div>
                    </TableCell>
                  </TableRow> : data.map((item, index) => <TableRow key={item.order_id} className="border-border hover:bg-muted/30 group transition-colors" data-api-unique-id='orderlistview-r9dbc49c02493fa58-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                      <TableCell className="px-4" data-api-unique-id='orderlistview-r82ec1bfb91cdb3b0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <Checkbox checked={selectedIds.includes(item.order_id)} onCheckedChange={checked => handlers.onSelectRow(item.order_id, !!checked)} className="border-border" data-api-unique-id='orderlistview-r87cd6877f0fd2f7c-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                      </TableCell>
                      <TableCell className="font-mono text-[11px] font-bold tracking-tighter" data-api-unique-id='orderlistview-r2deb0b706e24ebe7-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <button onClick={() => handlers.onNavigateToDetail(item.order_id)} className="text-primary hover:underline underline-offset-4 decoration-primary/30" data-api-unique-id='orderlistview-r4c6471609717b7e7-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-order_code`} data-api-map-var-name='item'>
                          {item.order_code}
                        </button>
                      </TableCell>
                      <TableCell className="max-w-[160px] truncate font-semibold text-sm text-secondary-foreground" data-api-unique-id='orderlistview-r72fadfb0d58c427d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-customer_name`} data-api-map-var-name='item'>
                        {item.customer_name}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground font-medium tabular-nums" data-api-unique-id='orderlistview-r7d5971ec86122fd6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        {item.order_date.substring(0, 10)}
                      </TableCell>
                      <TableCell className="text-right font-bold text-sm tabular-nums" data-api-unique-id='orderlistview-r23c4f5034530e263-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        {item.order_totalAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell className="text-right text-xs font-bold tabular-nums text-primary/80" data-api-unique-id='orderlistview-rfa56795d4664b6c6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        {item.order_paidAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell className={`text-right text-xs font-bold tabular-nums ${item.order_remainingAmount > 0 ? 'text-destructive' : 'text-muted-foreground/60'}`} data-api-unique-id='orderlistview-rbea268f6488974cc-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        {item.order_remainingAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell data-api-unique-id='orderlistview-rb07a6fb2aff1a997-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <Badge className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border-none shadow-none ${getOrderStatusVariant(item.order_status)}`} data-api-unique-id='orderlistview-r22ed50df1a0cd389-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          {ORDER_STATUS_LABELS[item.order_status]}
                        </Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='orderlistview-rca1b3b9868a383fe-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <Badge className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border-none shadow-none ${getPaymentStatusVariant(item.order_paymentStatus)}`} data-api-unique-id='orderlistview-r541d532240aa84d6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          {PAYMENT_STATUS_LABELS[item.order_paymentStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-4" data-api-unique-id='orderlistview-rd69d881d730f3411-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                        <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='orderlistview-r85a5b70b07caa3fd-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.onNavigateToDetail(item.order_id)} data-api-unique-id='orderlistview-r653af0a04c590ffc-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                            <Eye className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r22150546d0d3e304-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                          </Button>
                          {(item.order_status === 'DRAFT' || item.order_status === 'PENDING') && <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.onNavigateToEdit(item.order_id)} data-api-unique-id='orderlistview-rc985951b1e224f5e-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                              <FileEdit className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r97477f298bb1514a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                            </Button>}
                          {(item.order_paymentStatus === 'UNPAID' || item.order_paymentStatus === 'PARTIALLY_PAID') && <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.onNavigateToPayment(item.order_id)} data-api-unique-id='orderlistview-r4db1e3e1dcd2f585-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                              <CreditCard className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r8e633d9356dbc4f9-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                            </Button>}
                          <Button variant="ghost" size="icon" disabled={isPrinting} className="h-7 w-7 hover:bg-primary hover:text-primary-foreground" onClick={() => handlers.onPrintInvoices([item.order_id])} data-api-unique-id='orderlistview-r532561f0e3f03a5d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                            <Printer className="h-3.5 w-3.5" data-api-unique-id='orderlistview-rc7eab3c9e6c26f30-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between px-6 py-4 bg-muted/20 border-t border-border" data-api-unique-id='orderlistview-r2ddc2015ae4ac0f5-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <div className="flex items-center gap-8" data-api-unique-id='orderlistview-rb9620613134cfbe0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='orderlistview-rf6168f2d358977e0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  Showing <span className="text-foreground" data-api-unique-id='orderlistview-r57e27ccd38e2e17d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>{(page - 1) * pageSize + (data.length > 0 ? 1 : 0)} - {Math.min(page * pageSize, totalCount)}</span> / {totalCount}
                </span>
                <div className="flex items-center gap-2" data-api-unique-id='orderlistview-rcd96f65a88cbd0c3-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='orderlistview-rf0678f64fe702f08-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>Rows:</span>
                  <Select value={pageSize.toString()} onValueChange={val => handlers.onPageSizeChange(Number(val))} data-api-unique-id='orderlistview-r824c06657c914c4a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                    <SelectTrigger className="h-7 w-16 bg-background border-border text-[10px] font-bold focus:ring-0" data-api-unique-id='orderlistview-r1bce6aa82547b7b1-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <SelectValue data-api-unique-id='orderlistview-r4b98ae59f56a76aa-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                    </SelectTrigger>
                    <SelectContent className="min-w-[60px] border-border" data-api-unique-id='orderlistview-ra50e2fd1f33d3462-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                      <SelectItem value="20" data-api-unique-id='orderlistview-re951807f29a5e432-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>20</SelectItem>
                      <SelectItem value="50" data-api-unique-id='orderlistview-r793f407e0ba01479-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>50</SelectItem>
                      <SelectItem value="100" data-api-unique-id='orderlistview-r70fc312b0dce0f97-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5" data-api-unique-id='orderlistview-r75ebff2396816c64-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Button variant="outline" size="icon" className="h-8 w-8 border-border" disabled={page <= 1} onClick={() => handlers.onPageChange(1)} data-api-unique-id='orderlistview-rf3fd0736fd1521fa-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <ChevronsLeft className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r88b5abcf76bb85af-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 border-border" disabled={page <= 1} onClick={() => handlers.onPageChange(page - 1)} data-api-unique-id='orderlistview-rd26bde94f1294b72-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <ChevronLeft className="h-3.5 w-3.5" data-api-unique-id='orderlistview-refa2195f7a17ec40-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </Button>
                <div className="px-3 h-8 flex items-center bg-background border border-border rounded-md text-[10px] font-bold tracking-widest tabular-nums uppercase" data-api-unique-id='orderlistview-r184bdfba1b30625d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  Page {page} of {totalPages}
                </div>
                <Button variant="outline" size="icon" className="h-8 w-8 border-border" disabled={page >= totalPages} onClick={() => handlers.onPageChange(page + 1)} data-api-unique-id='orderlistview-ra4413d835b443ca2-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <ChevronRight className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r50bc285ebc4dd244-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 border-border" disabled={page >= totalPages} onClick={() => handlers.onPageChange(totalPages)} data-api-unique-id='orderlistview-r2ca1990b771ff5f8-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                  <ChevronsRight className="h-3.5 w-3.5" data-api-unique-id='orderlistview-r7683bed8527d599b-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Invoice Snapshot Dialog */}
      <Dialog open={isPrintDialogOpen} onOpenChange={handlers.onSetPrintDialogOpen} data-api-unique-id='orderlistview-rb7940f4b8a7e5f5d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
        <DialogContent className="max-w-4xl max-h-[85vh] p-0 flex flex-col border-border bg-card shadow-2xl overflow-hidden" data-api-unique-id='orderlistview-ra255bdd3f02b128f-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
          <DialogHeader className="p-6 border-b border-border bg-muted/30" data-api-unique-id='orderlistview-rf13ab7ca68bdf79d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <div className="flex items-center justify-between" data-api-unique-id='orderlistview-r29aac4fc13606de9-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <DialogTitle className="text-lg font-header font-bold flex items-center gap-3" data-api-unique-id='orderlistview-r494f6f03c151d374-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <Printer className="w-5 h-5 text-primary" data-api-unique-id='orderlistview-r7338caf75efbb233-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                Invoice Ledger Snapshot Preview
              </DialogTitle>
            </div>
          </DialogHeader>
          
          <div className="flex-1 overflow-auto p-8 space-y-6 bg-background" data-api-unique-id='orderlistview-r02fd0cdcb10bbef0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            {printSnapshots.length === 0 ? <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-4" data-api-unique-id='orderlistview-r587dc8ceda1e39e6-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
                <AlertCircle className="w-12 h-12 stroke-[1px]" data-api-unique-id='orderlistview-r95ef883927e499da-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
                <p className="text-sm font-medium" data-api-unique-id='orderlistview-r92d78889b59e72f0-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>No order snapshots loaded for rendering.</p>
              </div> : printSnapshots.map((snap, index) => <Card key={snap.order_id} className="border border-border rounded-lg bg-card overflow-hidden shadow-sm" data-api-unique-id='orderlistview-rca0b7ac946d52282-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                  <div className="px-5 py-3 border-b border-border bg-muted/20 flex items-center justify-between" data-api-unique-id='orderlistview-r239dcb185f1bd53a-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest" data-api-unique-id='orderlistview-rd6e98f98ac764000-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1' data-api-bind-info={`printSnapshots-${index}-order_code`} data-api-map-var-name='snap'>Document: {snap.order_code}</span>
                    <Badge variant="outline" className="text-[9px] border-border text-muted-foreground" data-api-unique-id='orderlistview-r0b662386900a81b2-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>SYSTEM_GENERATED</Badge>
                  </div>
                  <div className="p-6 font-mono text-[11px] leading-relaxed text-secondary-foreground bg-[#0a0f1d] text-blue-100" data-api-unique-id='orderlistview-rc17d7bffa0600a4d-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                    <pre className="whitespace-pre-wrap overflow-x-auto" data-api-unique-id='orderlistview-r0e131c819b34d1ac-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' data-api-in-loop='1'>
                      {JSON.stringify(snap.invoice_snapshot ?? {}, null, 2)}
                    </pre>
                  </div>
                </Card>)}
          </div>

          <div className="p-5 border-t border-border bg-muted/20 flex items-center justify-end gap-3" data-api-unique-id='orderlistview-rce5587776894fcef-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
            <Button variant="outline" onClick={() => handlers.onSetPrintDialogOpen(false)} className="h-10 px-6 border-border hover:bg-muted font-bold text-[11px] uppercase tracking-widest" data-api-unique-id='orderlistview-r60c11b5ddfa33540-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              Abort Operation
            </Button>
            <Button onClick={handlers.onPrintBrowser} className="h-10 px-8 bg-primary text-primary-foreground font-bold text-[11px] uppercase tracking-widest shadow-lg shadow-primary/20" data-api-unique-id='orderlistview-r6956dcac8bb8a26b-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView'>
              <CheckCircle2 className="mr-2 h-4 w-4" data-api-unique-id='orderlistview-rd54c525ab451a499-s1349218370' data-api-unique-page-name='src/backend/components/OrderListView' />
              Commit & Print Ledger
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>;
};