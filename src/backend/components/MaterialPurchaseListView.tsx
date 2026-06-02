'use client';

import React from 'react';
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Tabs, TabsList, TabsTrigger, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, Card } from '@/backend/components/ui';
import { Plus, Search, FilterX, ChevronLeft, ChevronRight, Eye, CreditCard, Package, Wallet, ArrowUpRight, ChevronRight as BreadcrumbSeparator, Calendar, Building2, ReceiptText } from 'lucide-react';
import type { MaterialPurchaseListState, MaterialPurchaseListHandlers } from '@/backend/hooks/useMaterialPurchaseList';
interface Props {
  state: MaterialPurchaseListState;
  handlers: MaterialPurchaseListHandlers;
}
export const MaterialPurchaseListView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body antialiased" data-api-unique-id='materialpurchaselistview-ra84f5675d20b690a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
      {/* 1️⃣ Navigation & Top Metrics Section */}
      <section className="bg-white border-b border-border shadow-xs" data-controller-name="Purchase Overview Header" data-api-unique-id='materialpurchaselistview-rb2eddb9a35bfaee3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='materialpurchaselistview-r5efc5cf95a596f93-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10" data-api-unique-id='materialpurchaselistview-r09040fbf803ff9fd-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <div className="space-y-2" data-api-unique-id='materialpurchaselistview-rf34db0a0be7025c0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchaselistview-r5627079412b0ecab-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <span data-api-unique-id='materialpurchaselistview-r768a3088e158d641-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Inventory Control</span>
                <BreadcrumbSeparator className="w-3 h-3" data-api-unique-id='materialpurchaselistview-r3a94f442ff02a4a3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                <span className="text-primary/80" data-api-unique-id='materialpurchaselistview-r1bbef2cca94dd6ea-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Procurement</span>
              </nav>
              <h1 className="text-4xl font-bold font-header tracking-tight text-foreground" data-api-unique-id='materialpurchaselistview-r3fee4d3b4c732ea9-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                Material Purchases
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='materialpurchaselistview-r2555ba4bf19e24e6-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                Monitor and manage incoming material logistics, supplier invoices, and outstanding payment obligations.
              </p>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='materialpurchaselistview-r56de7e20bdb5618b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <Button onClick={handlers.navigateToCreate} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md h-11 px-6 font-semibold" data-api-unique-id='materialpurchaselistview-rd1f0321c159233c3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Plus className="w-5 h-5 mr-2" data-api-unique-id='materialpurchaselistview-r30f243ccea1ad6b1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                New Purchase Order
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='materialpurchaselistview-re6b986199833570b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <Card className="relative overflow-hidden border border-border bg-card p-6 transition-all hover:shadow-md" data-api-unique-id='materialpurchaselistview-r4088c691db55049c-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="flex justify-between items-start" data-api-unique-id='materialpurchaselistview-r37b6b715546ef344-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <div className="space-y-1" data-api-unique-id='materialpurchaselistview-r68830ac7327aea65-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='materialpurchaselistview-r550379b02855038f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Total Procurement Volume</p>
                  <p className="text-3xl font-bold font-header tabular-nums" data-api-unique-id='materialpurchaselistview-r4ef633f18dbfcd1e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    {state.kpis.totalPurchaseVolume.toLocaleString()}
                  </p>
                </div>
                <div className="bg-accent/50 p-2.5 rounded-md text-accent-foreground" data-api-unique-id='materialpurchaselistview-r8422c7c8978946e8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <Package className="w-6 h-6" data-api-unique-id='materialpurchaselistview-rdcb91b8ea6bb67ac-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-full bg-accent" data-api-unique-id='materialpurchaselistview-ra7193e96640514c3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
            </Card>

            <Card className="relative overflow-hidden border border-border bg-card p-6 transition-all hover:shadow-md" data-api-unique-id='materialpurchaselistview-r163717c9c48cb0af-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="flex justify-between items-start" data-api-unique-id='materialpurchaselistview-ra6fe6c8a796e788d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <div className="space-y-1" data-api-unique-id='materialpurchaselistview-rac671575c36c8a8a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='materialpurchaselistview-r4069ab20649f753a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Aggregate Spend</p>
                  <p className="text-3xl font-bold font-header text-primary tabular-nums" data-api-unique-id='materialpurchaselistview-re65d95e5eb45c4c1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    {state.kpis.totalSpendAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </p>
                </div>
                <div className="bg-primary/10 p-2.5 rounded-md text-primary" data-api-unique-id='materialpurchaselistview-rb8ab40dba860f2d4-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <Wallet className="w-6 h-6" data-api-unique-id='materialpurchaselistview-ra02aedff345a923d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-full bg-primary" data-api-unique-id='materialpurchaselistview-r36e14f44196ce197-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
            </Card>

            <Card className="relative overflow-hidden border border-border bg-card p-6 transition-all hover:shadow-md" data-api-unique-id='materialpurchaselistview-r1ef6249ed4c7c9e0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="flex justify-between items-start" data-api-unique-id='materialpurchaselistview-rae03fd1879361750-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <div className="space-y-1" data-api-unique-id='materialpurchaselistview-r121a6d1c1b49ec32-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='materialpurchaselistview-rb37cf0f2f8e5d127-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Liability Balance</p>
                  <p className="text-3xl font-bold font-header text-destructive tabular-nums" data-api-unique-id='materialpurchaselistview-rd3a789602614c922-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    {state.kpis.outstandingBalance.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </p>
                </div>
                <div className="bg-destructive/10 p-2.5 rounded-md text-destructive" data-api-unique-id='materialpurchaselistview-rb6db5bb8ce9e13d0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <ArrowUpRight className="w-6 h-6" data-api-unique-id='materialpurchaselistview-rc95434a2d1b9cff7-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-full bg-destructive" data-api-unique-id='materialpurchaselistview-rb83823b0128459e5-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
            </Card>
          </div>
        </div>
      </section>

      {/* 2️⃣ Filter & Control Matrix Section */}
      <section className="bg-muted/30 border-b border-border" data-controller-name="Purchase Filtering Console" data-api-unique-id='materialpurchaselistview-rae30fb41eecdaa6f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='materialpurchaselistview-r74e6bed25cefb025-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
          <div className="flex flex-col gap-6" data-api-unique-id='materialpurchaselistview-r6c8e35a392850d65-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <Tabs value={state.viewTab} onValueChange={handlers.handleTabChange} className="w-full" data-api-unique-id='materialpurchaselistview-r463e6c8fb54d0371-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <TabsList className="bg-secondary/50 border border-border h-12 p-1 gap-1" data-api-unique-id='materialpurchaselistview-r31f8eb5c06b6ca2a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                {Object.entries(state.tabLabels).map(([key, label], index) => <TabsTrigger key={key} value={key} className="px-8 h-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary font-semibold text-xs uppercase tracking-wider" data-api-unique-id='materialpurchaselistview-r9252cad73df9c05f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                    {label}
                  </TabsTrigger>)}
              </TabsList>
            </Tabs>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='materialpurchaselistview-rb0a72125e79bc922-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="w-full md:w-72 shrink-0" data-api-unique-id='materialpurchaselistview-rba1a08a9c5b9b3b0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Input placeholder="Purchase ID or Supplier Code..." className="h-10 px-4 bg-white border-input ring-offset-background focus-visible:ring-1 focus-visible:ring-primary" value={state.filterForm.keyword} onChange={e => handlers.handleFilterFormChange('keyword', e.target.value)} data-api-unique-id='materialpurchaselistview-r0e88e6394fd809f0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>
              
              <div className="w-48 shrink-0" data-api-unique-id='materialpurchaselistview-r0aa496457774c988-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Select value={state.filterForm.supplierId || 'ALL'} onValueChange={val => handlers.handleFilterFormChange('supplierId', val === 'ALL' ? '' : val)} data-api-unique-id='materialpurchaselistview-r6f94fa56d788d096-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <SelectTrigger className="h-10 bg-white border-input shadow-none" data-api-unique-id='materialpurchaselistview-r21b4bde218e5e286-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <div className="flex items-center gap-2 truncate" data-api-unique-id='materialpurchaselistview-r4f0daf1f7f1c2bec-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      <Building2 className="w-4 h-4 text-muted-foreground shrink-0" data-api-unique-id='materialpurchaselistview-r5c2b6c908b08e0a8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                      <SelectValue placeholder="Suppliers" data-api-unique-id='materialpurchaselistview-r1020146776a660d1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-md shadow-lg" data-api-unique-id='materialpurchaselistview-r930ac9d079e6c7d9-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <SelectItem value="ALL" className="rounded-md" data-api-unique-id='materialpurchaselistview-rf872f2d6be2f1fb8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>All Suppliers</SelectItem>
                    {state.suppliers.map((s, index) => <SelectItem key={s.id} value={s.id} className="rounded-md" data-api-unique-id='materialpurchaselistview-rc6dc33961c880759-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        {s.name}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-44 shrink-0" data-api-unique-id='materialpurchaselistview-r3b4463842a998659-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Select value={state.filterForm.paymentStatus || 'ALL'} onValueChange={val => handlers.handleFilterFormChange('paymentStatus', val === 'ALL' ? '' : val as any)} data-api-unique-id='materialpurchaselistview-rf1b10350a59de15f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <SelectTrigger className="h-10 bg-white border-input shadow-none" data-api-unique-id='materialpurchaselistview-rabbb7a47f4896cdd-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <div className="flex items-center gap-2 truncate" data-api-unique-id='materialpurchaselistview-r2bd7282b2563a9cb-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      <ReceiptText className="w-4 h-4 text-muted-foreground shrink-0" data-api-unique-id='materialpurchaselistview-rb5ac8c3e0daad9c2-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                      <SelectValue placeholder="Status" data-api-unique-id='materialpurchaselistview-r2af9790a25eaf423-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-md shadow-lg" data-api-unique-id='materialpurchaselistview-r1fa4f9884d2fd821-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <SelectItem value="ALL" className="rounded-md" data-api-unique-id='materialpurchaselistview-re55aad0cada305a0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Status: All</SelectItem>
                    {Object.entries(state.statusLabels).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-md" data-api-unique-id='materialpurchaselistview-rc81acf1309e79123-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>{label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2 shrink-0" data-api-unique-id='materialpurchaselistview-r633a6cc19ceba5ef-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Input type="date" className="h-10 w-40 bg-white border-input px-3" value={state.filterForm.startDate} onChange={e => handlers.handleFilterFormChange('startDate', e.target.value)} data-api-unique-id='materialpurchaselistview-rb29dd83e26f74f42-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                <span className="text-muted-foreground font-bold" data-api-unique-id='materialpurchaselistview-rd174b6e6f515d43a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>/</span>
                <Input type="date" className="h-10 w-40 bg-white border-input px-3" value={state.filterForm.endDate} onChange={e => handlers.handleFilterFormChange('endDate', e.target.value)} data-api-unique-id='materialpurchaselistview-r813388d3b23e26ce-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>

              <div className="ml-auto flex items-center gap-2" data-api-unique-id='materialpurchaselistview-ra017b06c08cdbfc3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Button onClick={handlers.applyFilters} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-bold" data-api-unique-id='materialpurchaselistview-rf8ed40a7ff097e89-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <Search className="w-4 h-4 mr-2" data-api-unique-id='materialpurchaselistview-r18a9945510e2668b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                  Apply
                </Button>
                <Button variant="outline" onClick={handlers.clearFilters} className="h-10 px-4 border-input hover:bg-accent hover:text-accent-foreground text-muted-foreground" data-api-unique-id='materialpurchaselistview-r850a2d7e884aadb8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <FilterX className="w-4 h-4" data-api-unique-id='materialpurchaselistview-r7c5259b02e637984-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Data Matrix Section */}
      <section className="container mx-auto px-8 py-8" data-controller-name="Material Transactions Table" data-api-unique-id='materialpurchaselistview-r15e8702b0d016365-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
        <Card className="border border-border shadow-sm overflow-hidden bg-white" data-api-unique-id='materialpurchaselistview-rc5e1d95eb1d78eed-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
          <div className="w-full overflow-x-auto" data-api-unique-id='materialpurchaselistview-r5acfdf05dd3a1a27-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <Table data-api-unique-id='materialpurchaselistview-r2c714a97ca0d1bc6-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <TableHeader className="bg-muted/40" data-api-unique-id='materialpurchaselistview-rea547ce8cd443aa3-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id='materialpurchaselistview-r463787890baadca1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <TableHead className="w-[140px] font-bold text-foreground h-14 px-6" data-api-unique-id='materialpurchaselistview-r66db7b71818fb901-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Purchase ID</TableHead>
                  <TableHead className="font-bold text-foreground h-14" data-api-unique-id='materialpurchaselistview-r8f0441c0e7a09c8a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Supplier Partner</TableHead>
                  <TableHead className="font-bold text-foreground h-14" data-api-unique-id='materialpurchaselistview-r35c31710712769dd-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Date</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-center" data-api-unique-id='materialpurchaselistview-r661cdd24d2d5f14a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>SKUs</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-right" data-api-unique-id='materialpurchaselistview-re4c6b43cffeb0c4f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Total Amount</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-right" data-api-unique-id='materialpurchaselistview-r3577a369d0adbd3e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Paid</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-right" data-api-unique-id='materialpurchaselistview-r445627c233b8058b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Balance</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-center" data-api-unique-id='materialpurchaselistview-rf938c474c7efa94d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Status</TableHead>
                  <TableHead className="font-bold text-foreground h-14 text-right pr-6" data-api-unique-id='materialpurchaselistview-r3f8edde0b098775a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Management</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='materialpurchaselistview-r44037323bceda91f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                {state.loading ? <TableRow data-api-unique-id='materialpurchaselistview-rdb27b1c06102a166-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <TableCell colSpan={9} className="h-96 text-center" data-api-unique-id='materialpurchaselistview-rc7be2240154c7e1f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      <div className="flex flex-col items-center justify-center gap-4" data-api-unique-id='materialpurchaselistview-r941aff6c2a88e394-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='materialpurchaselistview-ra6c25d27d056fb95-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                        <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchaselistview-r50174012f2059a16-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Retrieving Records...</span>
                      </div>
                    </TableCell>
                  </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id='materialpurchaselistview-rbdb7b67d1e60c041-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <TableCell colSpan={9} className="h-96 text-center" data-api-unique-id='materialpurchaselistview-radc8ed543af6885b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      <div className="flex flex-col items-center justify-center opacity-40 py-10" data-api-unique-id='materialpurchaselistview-r3a95476b4262449a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                        <Package className="w-12 h-12 mb-2" data-api-unique-id='materialpurchaselistview-r27033966756632c1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                        <p className="text-lg font-medium text-muted-foreground" data-api-unique-id='materialpurchaselistview-r8990b713e1eb0162-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>No matching purchase records found</p>
                        <p className="text-sm" data-api-unique-id='materialpurchaselistview-r89452df43a5b836e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Try adjusting your search or filter parameters</p>
                      </div>
                    </TableCell>
                  </TableRow> : state.list.map((item, index) => <TableRow key={item.purchaseId} className="group hover:bg-muted/20 transition-all border-b border-border/50" data-api-unique-id='materialpurchaselistview-r40cdc71f00570225-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                      <TableCell className="px-6 py-5 font-bold text-primary tracking-tight" data-api-unique-id='materialpurchaselistview-r1be385183770bf90-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        <span className="cursor-pointer hover:underline underline-offset-4 decoration-2" onClick={() => handlers.navigateToDetail(item.purchaseId)} data-api-unique-id='materialpurchaselistview-r772c32ce394d1411-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                          {item.purchaseCode}
                        </span>
                      </TableCell>
                      <TableCell data-api-unique-id='materialpurchaselistview-ra8232a046b790af8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        <div className="flex flex-col" data-api-unique-id='materialpurchaselistview-r3b18ad15efc9f040-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                          <span className="font-bold text-sm text-foreground leading-none mb-1" data-api-unique-id='materialpurchaselistview-r0f928210f13adcc6-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>{item.supplierName}</span>
                          <span className="text-[10px] text-muted-foreground font-mono tracking-tighter uppercase" data-api-unique-id='materialpurchaselistview-rf8334708950d0640-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>{item.supplierCode}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm tabular-nums" data-api-unique-id='materialpurchaselistview-re0d03ec8905ce7fe-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        {item.purchaseDate.split('T')[0]}
                      </TableCell>
                      <TableCell className="text-center font-bold tabular-nums text-foreground/80" data-api-unique-id='materialpurchaselistview-rd81a63c7cdc2f46e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>{item.itemsCount}</TableCell>
                      <TableCell className="text-right font-bold tabular-nums" data-api-unique-id='materialpurchaselistview-r2b201fc8f5e69987-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        {item.totalAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums text-emerald-600" data-api-unique-id='materialpurchaselistview-r4546c7a948f0cec4-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        {item.paidAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell className="text-right font-bold tabular-nums text-destructive" data-api-unique-id='materialpurchaselistview-r930fd8d0a4bfec9e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        {item.remainingAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                      </TableCell>
                      <TableCell className="text-center" data-api-unique-id='materialpurchaselistview-re28e572f4448472a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        <Badge className={`
                            px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.1em] border shadow-none
                            ${item.paymentStatus === 'UNPAID' ? 'bg-destructive text-destructive-foreground border-destructive' : item.paymentStatus === 'PARTIALLY_PAID' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}
                          `} data-api-unique-id='materialpurchaselistview-r9879b54aee0ce12e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                          {state.statusLabels[item.paymentStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6" data-api-unique-id='materialpurchaselistview-r396937cfb79f2bbe-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='materialpurchaselistview-r08b6043749a22364-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                          <Button variant="secondary" size="sm" className="h-8 w-8 p-0 border border-border bg-white hover:bg-muted" onClick={() => handlers.navigateToDetail(item.purchaseId)} data-api-unique-id='materialpurchaselistview-r5207bfe51e8d94e2-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                            <Eye className="w-4 h-4 text-foreground" data-api-unique-id='materialpurchaselistview-r9d55fcd1519ed6eb-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1' />
                          </Button>
                          {item.paymentStatus !== 'FULLY_PAID' && <Button size="sm" className="h-8 px-3 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold" onClick={() => handlers.openPaymentDialog(item)} data-api-unique-id='materialpurchaselistview-ra4484b20d0f9d553-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>
                              <CreditCard className="w-3 h-3 mr-2" data-api-unique-id='materialpurchaselistview-r8f448e59a2c0cc91-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1' />
                              PAY
                            </Button>}
                        </div>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </div>
          
          <div className="border-t border-border bg-muted/20 px-8 py-5 flex items-center justify-between" data-api-unique-id='materialpurchaselistview-r050b3b65d7a5c51d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='materialpurchaselistview-r1849cb837fe81336-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              Total Managed Records: <span className="text-foreground ml-1" data-api-unique-id='materialpurchaselistview-r96bffdb01ebf5235-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>{state.total}</span>
            </span>
            <div className="flex items-center gap-6" data-api-unique-id='materialpurchaselistview-rceb310578e0f093e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="flex items-center gap-3" data-api-unique-id='materialpurchaselistview-r1082ccacd3fe8c7e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='materialpurchaselistview-r5a1a31aad7d81a99-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Rows per page:</span>
                <Select value={state.pageSize.toString()} onValueChange={v => handlers.setPageSize(Number(v))} data-api-unique-id='materialpurchaselistview-rd3579448819aae3d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <SelectTrigger className="h-8 w-20 bg-white text-xs font-bold border-input" data-api-unique-id='materialpurchaselistview-rc6e44b4b80764878-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <SelectValue data-api-unique-id='materialpurchaselistview-r3843803c9c69c937-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='materialpurchaselistview-rf400710144909f25-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <SelectItem value="20" className="text-xs" data-api-unique-id='materialpurchaselistview-r074bcd861c58fe4a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>20</SelectItem>
                    <SelectItem value="50" className="text-xs" data-api-unique-id='materialpurchaselistview-r3809c6a2f1cc1d47-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>50</SelectItem>
                    <SelectItem value="100" className="text-xs" data-api-unique-id='materialpurchaselistview-r1edec3203ab1c975-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-1" data-api-unique-id='materialpurchaselistview-r030cfdd9c0c08a4e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-white border-input hover:bg-muted" disabled={state.page <= 1} onClick={() => handlers.setPage(state.page - 1)} data-api-unique-id='materialpurchaselistview-r295a36169e1fcb99-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='materialpurchaselistview-r223c4cd763f593a5-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </Button>
                <div className="min-w-[100px] text-center" data-api-unique-id='materialpurchaselistview-r308464a3cfe98092-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <span className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='materialpurchaselistview-r15e083e9358d1dd6-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Page</span>
                  <span className="text-sm font-bold mx-2" data-api-unique-id='materialpurchaselistview-rd61cd8d3b181be7a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>{state.page}</span>
                </div>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-white border-input hover:bg-muted" disabled={state.page * state.pageSize >= state.total} onClick={() => handlers.setPage(state.page + 1)} data-api-unique-id='materialpurchaselistview-r3db5259039a5a7a9-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='materialpurchaselistview-r670d4e9da408f664-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 4️⃣ Record Payment Modal */}
      <Dialog open={state.paymentDialogOpen} onOpenChange={handlers.setPaymentDialogOpen} data-api-unique-id='materialpurchaselistview-r61162fd7bde78038-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
        <DialogContent className="sm:max-w-[540px] p-0 overflow-hidden bg-white border-border shadow-2xl rounded-lg" data-api-unique-id='materialpurchaselistview-r93b8148d4ef63498-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
          <DialogHeader className="bg-primary/5 px-8 py-6 border-b border-border/50" data-api-unique-id='materialpurchaselistview-rdc3434df9cf0a7c2-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <div className="flex items-center gap-3" data-api-unique-id='materialpurchaselistview-r85fbac6649bc7bf0-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="p-2 bg-primary/10 rounded-lg text-primary" data-api-unique-id='materialpurchaselistview-rd9031b4d9e766c19-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <CreditCard className="w-6 h-6" data-api-unique-id='materialpurchaselistview-rf95c3e64b6c4b4cd-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>
              <div className="space-y-0.5 text-left" data-api-unique-id='materialpurchaselistview-r0f247ea359b364ad-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <DialogTitle className="text-2xl font-bold font-header tracking-tight" data-api-unique-id='materialpurchaselistview-r058aa924545e1bce-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Record Disbursement</DialogTitle>
                <p className="text-sm text-muted-foreground font-medium" data-api-unique-id='materialpurchaselistview-rd20cf4c4c4959176-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  Authorizing payment for invoice <span className="text-primary font-bold" data-api-unique-id='materialpurchaselistview-r1a58787c80e37c36-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>{state.selectedPurchase?.purchaseCode}</span>
                </p>
              </div>
            </div>
          </DialogHeader>
          
          <div className="px-8 py-8 space-y-8 overflow-y-auto max-h-[70vh]" data-api-unique-id='materialpurchaselistview-rf4a2da393921299c-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <div className="grid grid-cols-2 gap-4" data-api-unique-id='materialpurchaselistview-r31d7d6401fe5c190-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/10 space-y-1" data-api-unique-id='materialpurchaselistview-r7d847849435d5720-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <p className="text-[10px] text-destructive font-bold uppercase tracking-[0.1em]" data-api-unique-id='materialpurchaselistview-r52e8a394793b62b1-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Remaining Balance</p>
                <p className="text-2xl font-bold font-header tabular-nums" data-api-unique-id='materialpurchaselistview-rb04ca737ec006bed-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  {state.selectedPurchase?.remainingAmount.toLocaleString(undefined, {
                  minimumFractionDigits: 2
                })}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30 border border-border space-y-1" data-api-unique-id='materialpurchaselistview-r828a0c97f5197137-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.1em]" data-api-unique-id='materialpurchaselistview-r078fdf5ac585bbad-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Original Amount</p>
                <p className="text-2xl font-bold font-header tabular-nums text-foreground/70" data-api-unique-id='materialpurchaselistview-ra8bfcb22d2f71ea8-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  {state.selectedPurchase?.totalAmount.toLocaleString(undefined, {
                  minimumFractionDigits: 2
                })}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6" data-api-unique-id='materialpurchaselistview-r9aa4fec41a963748-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              <div className="space-y-2" data-api-unique-id='materialpurchaselistview-r9075e0a7afb1d5de-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between" data-api-unique-id='materialpurchaselistview-rab91ac8f96719a04-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  Payment Amount
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded uppercase" data-api-unique-id='materialpurchaselistview-r41a556d806d10a4f-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Required</span>
                </label>
                <Input type="number" min="0.01" step="0.01" max={state.selectedPurchase?.remainingAmount} placeholder="0.00" className="h-12 bg-muted/10 border-input text-lg font-bold tabular-nums" value={state.paymentForm.amount} onChange={e => handlers.handlePaymentFormChange('amount', e.target.value)} data-api-unique-id='materialpurchaselistview-r4e04dd9ae31ccacf-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>

              <div className="grid grid-cols-2 gap-4" data-api-unique-id='materialpurchaselistview-ra5ff7e7e7564fa6c-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <div className="space-y-2" data-api-unique-id='materialpurchaselistview-rbbbbbce92d049375-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='materialpurchaselistview-r2dc2b9a3662880cd-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Disbursement Method</label>
                  <Select value={state.paymentForm.paymentMethod} onValueChange={v => handlers.handlePaymentFormChange('paymentMethod', v as any)} data-api-unique-id='materialpurchaselistview-rf0af60fb4283dabc-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <SelectTrigger className="h-11 bg-muted/10 border-input shadow-none" data-api-unique-id='materialpurchaselistview-r771cb5a026b3151c-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      <SelectValue placeholder="Select Method" data-api-unique-id='materialpurchaselistview-r11880d247c9dce1a-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='materialpurchaselistview-r5dc2611a5428d981-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                      {Object.entries(state.methodLabels).map(([k, v], index) => <SelectItem key={k} value={k} className="rounded-md font-medium" data-api-unique-id='materialpurchaselistview-r828640e132389d28-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' data-api-in-loop='1'>{v}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2" data-api-unique-id='materialpurchaselistview-r870b6124e5d77149-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='materialpurchaselistview-rf828865c65fbe4ce-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Execution Date</label>
                  <div className="relative" data-api-unique-id='materialpurchaselistview-re7ebdaef7455944e-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                    <Input type="date" className="h-11 bg-muted/10 border-input px-3" value={state.paymentForm.paymentDate} onChange={e => handlers.handlePaymentFormChange('paymentDate', e.target.value)} data-api-unique-id='materialpurchaselistview-rabe71ef7c60f405c-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
                  </div>
                </div>
              </div>

              <div className="space-y-2" data-api-unique-id='materialpurchaselistview-rfc9515b98983ace7-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='materialpurchaselistview-r2d08523c09c7cc22-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Reference / Transaction ID</label>
                <Input placeholder="e.g. Bank Transfer ID, Cheque Number..." className="h-11 bg-muted/10 border-input font-medium" value={state.paymentForm.reference} onChange={e => handlers.handlePaymentFormChange('reference', e.target.value)} data-api-unique-id='materialpurchaselistview-re09547199dd6775b-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>

              <div className="space-y-2" data-api-unique-id='materialpurchaselistview-rf4f4e2cf3d23937d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='materialpurchaselistview-re544648874c724cf-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>Internal Notation</label>
                <Input placeholder="Additional processing notes..." className="h-11 bg-muted/10 border-input font-medium" value={state.paymentForm.notes} onChange={e => handlers.handlePaymentFormChange('notes', e.target.value)} data-api-unique-id='materialpurchaselistview-r3284646c503a23e9-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView' />
              </div>
            </div>
          </div>

          <DialogFooter className="px-8 py-6 bg-muted/30 border-t border-border flex items-center gap-3" data-api-unique-id='materialpurchaselistview-r552e470ec0697100-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
            <Button variant="ghost" onClick={() => handlers.setPaymentDialogOpen(false)} className="h-11 px-8 font-bold text-muted-foreground hover:text-foreground" data-api-unique-id='materialpurchaselistview-r1756d1a4b9f1c86d-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              Discard
            </Button>
            <Button onClick={handlers.submitPayment} className="h-11 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-lg" data-api-unique-id='materialpurchaselistview-r80a6343a945e1747-s1423552111' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView'>
              Confirm Disbursement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};