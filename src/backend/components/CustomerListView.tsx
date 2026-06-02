'use client';

import React from 'react';
import { Users, Wallet, AlertCircle, Plus, Search, Filter, Download, Eye, Edit3, CreditCard, ShoppingCart, ChevronLeft, ChevronRight, FilterX, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { CustomerListState, CustomerListHandlers } from '@/backend/hooks/useCustomerList';
interface Props {
  state: CustomerListState;
  handlers: CustomerListHandlers;
}
export const CustomerListView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground flex flex-col" data-api-unique-id='customerlistview-r71309002bd4c5736-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
      {/* SECTION 1: Header & Financial Insights */}
      <section className="w-full bg-card/50 border-b border-border" data-controller-name="Customer Portfolio Overview" data-api-unique-id='customerlistview-r82305075ad57a9d4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='customerlistview-r9b6770d9ac1c34a0-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8" data-api-unique-id='customerlistview-ra922df284e00de61-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
            <div className="space-y-1" data-api-unique-id='customerlistview-r27d65b4e4a4ebc6a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='customerlistview-r3addd187410ddafd-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                Customer Management
              </h1>
              <p className="text-muted-foreground text-sm flex items-center gap-2" data-api-unique-id='customerlistview-raf9ed9917cc32ba2-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                Manage client portfolio and monitor liabilities. 
                <Badge variant="secondary" className="font-mono bg-accent text-accent-foreground px-2 py-0" data-api-unique-id='customerlistview-rbba4a95a6c3b072b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  Total Records: {state.total}
                </Badge>
              </p>
            </div>
            <Button onClick={handlers.navigateToCreate} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm h-11 px-6 font-semibold shrink-0" data-api-unique-id='customerlistview-r0dc76bb1c78c8eab-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Plus className="mr-2 h-4 w-4" data-api-unique-id='customerlistview-rb6f413c16a3ea2a6-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
              Create New Customer
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='customerlistview-r62b0e008d749becc-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
            <Card className="border-border shadow-xs bg-card h-full flex flex-col justify-between" data-api-unique-id='customerlistview-r8900d49af2e9f41f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0" data-api-unique-id='customerlistview-rd6da66dd1baa208b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <CardTitle className="text-xs font-header font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerlistview-rd34509183007bfe8-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Active Customers</CardTitle>
                <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='customerlistview-r1374d2c3a6e1901b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <Users className="h-4 w-4 text-primary" data-api-unique-id='customerlistview-r24226a98d27848a8-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </div>
              </CardHeader>
              <CardContent className="pt-0" data-api-unique-id='customerlistview-rb51a839161864bf5-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <div className="text-3xl font-header font-bold tracking-tight" data-api-unique-id='customerlistview-re8ba2bb84ba037e5-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  {(state.metrics?.total_active_customers ?? 0).toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs bg-card h-full flex flex-col justify-between" data-api-unique-id='customerlistview-rff03fe96a081c44c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0" data-api-unique-id='customerlistview-r973c5f23d98fdde5-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <CardTitle className="text-xs font-header font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerlistview-ra81589fb87d5a535-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Total Outstanding Debt</CardTitle>
                <div className="p-2 bg-orange-100 rounded-md" data-api-unique-id='customerlistview-re522579c3df20f59-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <Wallet className="h-4 w-4 text-orange-600" data-api-unique-id='customerlistview-r5c664b8266beda44-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </div>
              </CardHeader>
              <CardContent className="pt-0" data-api-unique-id='customerlistview-re059b5b955c2146c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <div className="text-3xl font-header font-bold tracking-tight text-orange-600" data-api-unique-id='customerlistview-r4143380886d4aea9-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  ${(state.metrics?.total_outstanding_debt ?? 0).toLocaleString(undefined, {
                  minimumFractionDigits: 2
                })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs bg-card h-full flex flex-col justify-between" data-api-unique-id='customerlistview-rc54530a1812a640b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0" data-api-unique-id='customerlistview-r1b1871346ea57f8f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <CardTitle className="text-xs font-header font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerlistview-r15640bb3e7be6621-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Unpaid Accounts</CardTitle>
                <div className="p-2 bg-destructive/10 rounded-md" data-api-unique-id='customerlistview-r6b678eb74ac210d4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <AlertCircle className="h-4 w-4 text-destructive" data-api-unique-id='customerlistview-rd26366ae8cc18305-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </div>
              </CardHeader>
              <CardContent className="pt-0" data-api-unique-id='customerlistview-r7ed787719567b00a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <div className="text-3xl font-header font-bold tracking-tight text-destructive" data-api-unique-id='customerlistview-r58869e64d28b4bd9-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  {(state.metrics?.unpaid_accounts_count ?? 0).toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION 2: Control Toolbar */}
      <section className="w-full bg-background border-b border-border sticky top-0 z-10" data-controller-name="Registry Filter Controls" data-api-unique-id='customerlistview-rda78dcb92c598f06-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='customerlistview-r876c127e2a500261-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
          <div className="flex flex-wrap items-center gap-3" data-api-unique-id='customerlistview-re0d57945bc400790-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
            <div className="flex-grow min-w-[240px] max-w-sm" data-api-unique-id='customerlistview-raa0f847839b0488f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <div className="relative group" data-api-unique-id='customerlistview-r2d275635b6570c3d-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" data-api-unique-id='customerlistview-r8fc1fb652c5ea5aa-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                <Input placeholder="Search by ID, Name, or Phone..." value={state.inputForm.keyword} onChange={e => handlers.handleFormFieldChange('keyword', e.target.value)} className="h-10 pl-10 pr-4 bg-muted/30 border-input focus:ring-1 focus:ring-primary focus:bg-background transition-all" data-api-unique-id='customerlistview-r71d38b2e79e8da88-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
              </div>
            </div>

            <div className="w-[180px] flex-shrink-0" data-api-unique-id='customerlistview-r85fe1399a9107733-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Select value={state.inputForm.category} onValueChange={val => handlers.handleFormFieldChange('category', val)} data-api-unique-id='customerlistview-r01bffbc81245e33a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <SelectTrigger className="h-10 bg-muted/30 border-input" data-api-unique-id='customerlistview-rc37b1a22832cdcb7-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <SelectValue placeholder="All Categories" data-api-unique-id='customerlistview-r0df68c7e3886826b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </SelectTrigger>
                <SelectContent className="rounded-sm" data-api-unique-id='customerlistview-r01e2ee81ae6c9c45-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <SelectItem value="ALL" data-api-unique-id='customerlistview-ra198182df0203469-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>All Categories</SelectItem>
                  {state.availableCategories.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='customerlistview-r64af00ebecae83ad-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[180px] flex-shrink-0" data-api-unique-id='customerlistview-r304316be8f523675-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Select value={state.inputForm.paymentStatus} onValueChange={val => handlers.handleFormFieldChange('paymentStatus', val)} data-api-unique-id='customerlistview-r1408719e67274e8e-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <SelectTrigger className="h-10 bg-muted/30 border-input" data-api-unique-id='customerlistview-rdc322b8edb8ad57d-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <SelectValue placeholder="Payment Status" data-api-unique-id='customerlistview-r1d88e704f465d63a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </SelectTrigger>
                <SelectContent className="rounded-sm" data-api-unique-id='customerlistview-r9c15566dead1c859-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <SelectItem value="ALL" data-api-unique-id='customerlistview-r88a1fe5fef769eca-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>All Statuses</SelectItem>
                  <SelectItem value="FULLY_PAID" data-api-unique-id='customerlistview-rd42e5629ce164434-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.PAYMENT_STATUS_LABELS.FULLY_PAID}</SelectItem>
                  <SelectItem value="PARTIALLY_PAID" data-api-unique-id='customerlistview-rf55092bb2095016e-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.PAYMENT_STATUS_LABELS.PARTIALLY_PAID}</SelectItem>
                  <SelectItem value="UNPAID" data-api-unique-id='customerlistview-r513ea0c4761b9d23-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.PAYMENT_STATUS_LABELS.UNPAID}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0" data-api-unique-id='customerlistview-r52090944fa20b5c4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Input type="number" placeholder="Min Debt" value={state.inputForm.minDebt} onChange={e => handlers.handleFormFieldChange('minDebt', e.target.value)} className="h-10 w-28 bg-muted/30 px-3" data-api-unique-id='customerlistview-r107cffab498903a0-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
              <span className="text-[10px] font-bold text-muted-foreground/60" data-api-unique-id='customerlistview-r139c38bed178accf-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>TO</span>
              <Input type="number" placeholder="Max Debt" value={state.inputForm.maxDebt} onChange={e => handlers.handleFormFieldChange('maxDebt', e.target.value)} className="h-10 w-28 bg-muted/30 px-3" data-api-unique-id='customerlistview-r5fc39393495e1a21-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
            </div>

            <div className="flex items-center gap-2 ml-auto" data-api-unique-id='customerlistview-r08f1c8413fb61b88-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Button onClick={handlers.handleApplyFilters} className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-all active:scale-95" data-api-unique-id='customerlistview-r0e4ee8d4c2d37eac-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <Filter className="mr-2 h-4 w-4" data-api-unique-id='customerlistview-ra651c22009d89b48-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                Apply
              </Button>
              <Button variant="outline" onClick={handlers.handleClearFilters} className="h-10 px-4 border-input hover:bg-accent hover:text-accent-foreground text-muted-foreground" data-api-unique-id='customerlistview-r228b06283e9f2750-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <FilterX className="mr-2 h-4 w-4" data-api-unique-id='customerlistview-r4742986bc5ce9ecb-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                Clear
              </Button>
              <Separator orientation="vertical" className="h-6 mx-2" data-api-unique-id='customerlistview-r7f12b98c47b7c581-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
              <Button variant="secondary" onClick={handlers.handleExportData} className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border" data-api-unique-id='customerlistview-r9d1523deaa44ce4b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <Download className="mr-2 h-4 w-4" data-api-unique-id='customerlistview-r7f6fe0b48d5a1ca4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                Export
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Main Data Registry */}
      <section className="w-full flex-grow" data-controller-name="Customer Inventory Table" data-api-unique-id='customerlistview-r1bc68a62e5599c8f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='customerlistview-r57b8e0931fd7477f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
          <Card className="border-border shadow-sm overflow-hidden bg-card" data-api-unique-id='customerlistview-re6bc528be629d786-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
            <div className="overflow-x-auto" data-api-unique-id='customerlistview-rd3343b1787a91791-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <Table data-api-unique-id='customerlistview-rd615dec5a94171cb-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <TableHeader className="bg-muted/40" data-api-unique-id='customerlistview-rdd65697d3f7362ca-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <TableRow className="border-b border-border hover:bg-transparent" data-api-unique-id='customerlistview-r1c90325110bff4e0-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                    <TableHead className="w-[140px] font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-r1644e9ec16453521-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Internal Code</TableHead>
                    <TableHead className="min-w-[240px] font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-r18a350d9cab54fd8-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Customer Profile</TableHead>
                    <TableHead className="font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-ra8b0a89195bc6ea5-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Segment</TableHead>
                    <TableHead className="text-right font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-rb2a4010ee0b6e2a4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Qty. Total</TableHead>
                    <TableHead className="text-right font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-r957399bfcc35686d-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Total Debt</TableHead>
                    <TableHead className="font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-r63acec060140fa06-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Account Status</TableHead>
                    <TableHead className="text-right font-header font-bold text-foreground py-4 px-6 uppercase tracking-wider text-xs" data-api-unique-id='customerlistview-r5ef6499f71ac6b92-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Control</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='customerlistview-r581c8b664d1b0e98-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  {state.loading ? <TableRow data-api-unique-id='customerlistview-r92e0172eed3e35b1-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                      <TableCell colSpan={7} className="h-64 text-center" data-api-unique-id='customerlistview-r6b674a7bcacd609c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                        <div className="flex flex-col items-center justify-center gap-3 py-12 text-muted-foreground" data-api-unique-id='customerlistview-rba18299eb67d07b7-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                          <Loader2 className="h-8 w-8 animate-spin text-primary" data-api-unique-id='customerlistview-r8490b3d1c005ad88-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                          <p className="text-sm font-medium" data-api-unique-id='customerlistview-r1c0d66d6de702d8e-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Synchronizing customer records...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id='customerlistview-rbcbf2a4f4a26a8cd-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                      <TableCell colSpan={7} className="h-80 text-center" data-api-unique-id='customerlistview-r6b35421878206daa-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                        <div className="flex flex-col items-center justify-center py-16" data-api-unique-id='customerlistview-rea74e689b0b38818-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                          <div className="bg-muted p-6 rounded-full mb-4" data-api-unique-id='customerlistview-r5938c61169f0cf31-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                            <Search className="h-10 w-10 text-muted-foreground/50" data-api-unique-id='customerlistview-rd44e66f3237bb9ba-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                          </div>
                          <h3 className="text-lg font-header font-bold text-foreground mb-1" data-api-unique-id='customerlistview-r02e590449eff9c4f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>No Customers Found</h3>
                          <p className="text-muted-foreground text-sm max-w-[320px] mb-6" data-api-unique-id='customerlistview-r5e65dde22e747b8a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                            Adjust your filters or keyword to find the specific customer profile you're looking for.
                          </p>
                          <Button variant="outline" onClick={handlers.handleClearFilters} className="px-8 border-primary/20 hover:border-primary hover:text-primary" data-api-unique-id='customerlistview-rdcc37b4d6587e334-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                            Reset All Filters
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.customer_id} className="border-b border-border hover:bg-accent/30 transition-colors group" data-api-unique-id='customerlistview-r80ac42a6f26544ff-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                        <TableCell className="font-mono text-[11px] font-semibold py-4 px-6 text-muted-foreground" data-api-unique-id='customerlistview-rec2e94bece5a8b86-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          {item.customer_code}
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='customerlistview-re194901e81564197-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          <div className="flex flex-col" data-api-unique-id='customerlistview-rbe305b5d937f1aa7-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                            <span className="font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1" data-api-unique-id='customerlistview-r58de460fed9e59e6-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              {item.customer_name}
                            </span>
                            <span className="text-xs text-muted-foreground font-mono mt-0.5" data-api-unique-id='customerlistview-rc7c6d501565a11cb-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              {item.customer_phone || 'N/A'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='customerlistview-r9ae73c09f1597e4c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          {item.customer_category ? <Badge variant="outline" className="font-semibold text-[10px] bg-muted/20 border-border" data-api-unique-id='customerlistview-r26091338c7a91242-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              {item.customer_category}
                            </Badge> : <span className="text-muted-foreground/40 text-xs italic" data-api-unique-id='customerlistview-re50e1f1db45f136a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>—</span>}
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm py-4 px-6 text-foreground font-medium" data-api-unique-id='customerlistview-r70b044eb155d57e0-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          {item.total_purchased_quantity.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm py-4 px-6 font-bold" data-api-unique-id='customerlistview-ra2ff7192121cbef4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          <span className={item.total_debt > 0 ? "text-orange-600" : "text-emerald-600"} data-api-unique-id='customerlistview-r260783da0b3be7fb-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                            ${item.total_debt.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                          </span>
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id='customerlistview-r965cb418a825cf8b-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          <Badge variant="secondary" className={`
                              px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-tighter
                              ${item.payment_status === 'FULLY_PAID' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : ''}
                              ${item.payment_status === 'PARTIALLY_PAID' ? 'bg-orange-100 text-orange-700 border-orange-200' : ''}
                              ${item.payment_status === 'UNPAID' ? 'bg-rose-100 text-rose-700 border-rose-200' : ''}
                            `} data-api-unique-id='customerlistview-r908ecb1c4dc5e0ad-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                            {state.PAYMENT_STATUS_LABELS[item.payment_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-4 px-6" data-api-unique-id='customerlistview-r0dfd313042dd75b1-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                          <div className="flex items-center justify-end gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity" data-api-unique-id='customerlistview-r42bf57ab7dc61a33-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary hover:text-primary-foreground transition-all" onClick={() => handlers.navigateToDetail(item.customer_id)} data-api-unique-id='customerlistview-rf5b208a6ffc5c3c2-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              <Eye className="h-3.5 w-3.5" data-api-unique-id='customerlistview-r3a6c22f717dcf3ae-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1' />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-600 hover:text-white transition-all" onClick={() => handlers.navigateToEdit(item.customer_id)} data-api-unique-id='customerlistview-rd2f24712514cb2b1-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              <Edit3 className="h-3.5 w-3.5" data-api-unique-id='customerlistview-r7a358c5e3292a727-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1' />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-orange-600 hover:text-white transition-all" onClick={() => handlers.navigateToPayment(item.customer_id)} data-api-unique-id='customerlistview-r037855b2dca5046a-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              <CreditCard className="h-3.5 w-3.5" data-api-unique-id='customerlistview-rd7719e03ca870c24-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1' />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-600 hover:text-white transition-all" onClick={() => handlers.navigateToOrder(item.customer_id)} data-api-unique-id='customerlistview-rbc5171e51c73b7cd-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1'>
                              <ShoppingCart className="h-3.5 w-3.5" data-api-unique-id='customerlistview-r27151c26bef903bd-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' data-api-in-loop='1' />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* SECTION 4: Pagination & Footer */}
      <footer className="w-full bg-card border-t border-border mt-auto" data-controller-name="Registry Pagination Navigation" data-api-unique-id='customerlistview-r999f43f0a9344875-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='customerlistview-r9060da187b3142c1-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6" data-api-unique-id='customerlistview-rb326a6aa386c590c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
            <div className="text-sm text-muted-foreground order-2 sm:order-1 flex items-center gap-2" data-api-unique-id='customerlistview-ra6c368f305ef2177-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              Showing 
              <span className="font-bold text-foreground px-1.5 py-0.5 bg-muted rounded" data-api-unique-id='customerlistview-rbc0d6e6e4668e127-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.startEntry}</span> 
              to 
              <span className="font-bold text-foreground px-1.5 py-0.5 bg-muted rounded" data-api-unique-id='customerlistview-r20f8d13a2e627c90-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.endEntry}</span> 
              of <span className="font-bold text-primary" data-api-unique-id='customerlistview-r0377269ddd9a766f-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>{state.total}</span> entries
            </div>

            <div className="flex flex-wrap items-center gap-8 order-1 sm:order-2" data-api-unique-id='customerlistview-r5396e043bfae002e-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
              <div className="flex items-center gap-3" data-api-unique-id='customerlistview-r048c8319223b0804-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerlistview-r8993e5f7eb80e3fd-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>Page Density:</span>
                <Select value={state.pageSize.toString()} onValueChange={handlers.handlePageSizeChange} data-api-unique-id='customerlistview-r7bf8012c85bc06f9-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <SelectTrigger className="h-9 w-[80px] bg-background border-input" data-api-unique-id='customerlistview-r236a0c30966652e0-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                    <SelectValue data-api-unique-id='customerlistview-r2ab4ec0db9fe6437-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm" data-api-unique-id='customerlistview-rf87b3db483714d73-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                    <SelectItem value="10" data-api-unique-id='customerlistview-r1f5632a12c00f9b3-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>10</SelectItem>
                    <SelectItem value="20" data-api-unique-id='customerlistview-r0d9457b416d03557-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>20</SelectItem>
                    <SelectItem value="50" data-api-unique-id='customerlistview-r4161e543bfc320fe-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center border border-border rounded overflow-hidden bg-background" data-api-unique-id='customerlistview-ra1eeac21b2441a1c-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                <Button variant="ghost" className="h-9 w-10 px-0 rounded-none border-r border-border hover:bg-muted disabled:opacity-30 transition-colors" disabled={state.page === 1 || state.loading} onClick={handlers.handlePrevPage} data-api-unique-id='customerlistview-rc3310f927b6956e4-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <ChevronLeft className="h-4 w-4" data-api-unique-id='customerlistview-rec642fba50df7964-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </Button>
                <div className="px-5 text-sm font-bold min-w-[70px] text-center text-primary tabular-nums" data-api-unique-id='customerlistview-r66ff3a7bebfc2484-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  {state.page}
                </div>
                <Button variant="ghost" className="h-9 w-10 px-0 rounded-none border-l border-border hover:bg-muted disabled:opacity-30 transition-colors" disabled={state.endEntry >= state.total || state.loading} onClick={handlers.handleNextPage} data-api-unique-id='customerlistview-r9ba88d206c1e57cf-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView'>
                  <ChevronRight className="h-4 w-4" data-api-unique-id='customerlistview-rcfd66f5ca72c7ee1-s276458076' data-api-unique-page-name='src/backend/components/CustomerListView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>;
};