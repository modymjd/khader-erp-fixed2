'use client';

import React from 'react';
import { LayoutDashboard, PlusCircle, Search, Trash2, Edit3, Lock, ChevronLeft, ChevronRight, FilterX, Wallet, Zap, UserCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import type { ExpenseListState, ExpenseListHandlers } from '@/backend/hooks/useExpenseList';
interface Props {
  state: ExpenseListState;
  handlers: ExpenseListHandlers;
}
export const ExpenseListView = ({
  state,
  handlers
}: Props) => {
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
  return <div className="min-h-screen bg-background font-body text-foreground pb-12" data-api-unique-id='expenselistview-rdf47a226d2bfeb80-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
      {/* Header & Stats Section */}
      <section className="w-full bg-card border-b border-border" data-controller-name="Financial Overview" data-api-unique-id='expenselistview-r465a0147db08b7fe-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='expenselistview-rce35298f3621d96e-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-api-unique-id='expenselistview-r5a4d685a868611d3-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <div className="space-y-1" data-api-unique-id='expenselistview-r44f97d351fc424a6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <h1 className="font-header text-3xl font-bold tracking-tight text-foreground" data-api-unique-id='expenselistview-r502d880ed9a9e2e0-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Expense Operations</h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='expenselistview-rb5acf28a6b95a335-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                Unified ledger for tracking automated system procurements and manual administrative outlays.
              </p>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='expenselistview-r4982696951161221-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <Button variant="outline" size="sm" onClick={handlers.handleGoToAnalytics} className="h-10 px-4 border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground" data-api-unique-id='expenselistview-rc1bce06ccc4b09d9-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <LayoutDashboard className="mr-2 h-4 w-4" data-api-unique-id='expenselistview-rddbf192cac1a9db3-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                Analytics
              </Button>
              <Button variant="default" size="sm" onClick={handlers.handleGoToCreate} className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='expenselistview-r0a19972c6f3fe7a2-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <PlusCircle className="mr-2 h-4 w-4" data-api-unique-id='expenselistview-r3f5bb2c9bdec2725-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                New Expense
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8" data-api-unique-id='expenselistview-r41b0c60f375211d6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <Card className="shadow-xs border-border overflow-hidden" data-api-unique-id='expenselistview-re65695055287c707-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <CardContent className="p-6 flex items-center gap-4" data-api-unique-id='expenselistview-r51d7b285a2067359-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary" data-api-unique-id='expenselistview-r1e4f2fc95f681b27-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <Wallet className="h-6 w-6" data-api-unique-id='expenselistview-rb5c481c0447cc002-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                </div>
                <div data-api-unique-id='expenselistview-rc2908a65aeeab1e6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-rd60657bcc84d2639-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Total Aggregated</p>
                  <p className="text-2xl font-bold font-header" data-api-unique-id='expenselistview-ra2ba6e7d3034644c-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    {summary.total_aggregated.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xs border-border overflow-hidden" data-api-unique-id='expenselistview-r3f98967b2cdc28ac-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <CardContent className="p-6 flex items-center gap-4" data-api-unique-id='expenselistview-r9dcef781394be31d-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2" data-api-unique-id='expenselistview-r95375b7ea7d247d5-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <Zap className="h-6 w-6" data-api-unique-id='expenselistview-r922c1dffde0e5f46-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                </div>
                <div data-api-unique-id='expenselistview-r383db4c4ca1fb37c-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r352b2951fd889f98-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>System-Generated</p>
                  <p className="text-2xl font-bold font-header" data-api-unique-id='expenselistview-r5857a0202e2b8a6a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    {summary.total_system_generated.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xs border-border overflow-hidden" data-api-unique-id='expenselistview-r4f10085c5b042ed9-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <CardContent className="p-6 flex items-center gap-4" data-api-unique-id='expenselistview-r120f53898f65d2c5-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center text-chart-1" data-api-unique-id='expenselistview-rdca7da37443cc043-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <UserCircle className="h-6 w-6" data-api-unique-id='expenselistview-r7c55aafab9efdcf7-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                </div>
                <div data-api-unique-id='expenselistview-r9a1a55f392e3ee52-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-rb7d75e568057b21e-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Manual Records</p>
                  <p className="text-2xl font-bold font-header" data-api-unique-id='expenselistview-r609d84016f8a01dc-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    {summary.total_manual.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Control Panel Section */}
      <section className="w-full bg-background mt-6" data-controller-name="Data Filters" data-api-unique-id='expenselistview-r416803c60f2db690-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
        <div className="container mx-auto px-8" data-api-unique-id='expenselistview-r1073fc13f70b0ab6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
          <div className="bg-card border border-border rounded-lg p-5" data-api-unique-id='expenselistview-r0f6cd5bd969c092d-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <div className="flex flex-wrap items-end gap-4" data-api-unique-id='expenselistview-rdc00d75bc7177e7b-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <div className="flex flex-col gap-1.5 shrink-0" data-api-unique-id='expenselistview-r045064714e5ebaee-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='expenselistview-r02adc4c9c85296f1-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Period Start</label>
                <Input type="date" value={filters.startDate} onChange={e => handlers.handleFilterChange('startDate', e.target.value)} className="w-[160px] h-9 bg-background border-input px-3" data-api-unique-id='expenselistview-r2fb2bdbadc24cdd9-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
              </div>

              <div className="flex flex-col gap-1.5 shrink-0" data-api-unique-id='expenselistview-ra0f85f2813c78b64-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='expenselistview-r430252319aba52d0-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Period End</label>
                <Input type="date" value={filters.endDate} onChange={e => handlers.handleFilterChange('endDate', e.target.value)} className="w-[160px] h-9 bg-background border-input px-3" data-api-unique-id='expenselistview-rf6dd87ad6a513ba5-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
              </div>

              <div className="flex flex-col gap-1.5 shrink-0" data-api-unique-id='expenselistview-r59d1280eb772c585-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='expenselistview-rb37f8da3dadf71ed-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Category</label>
                <Select value={filters.category || 'ALL'} onValueChange={val => handlers.handleFilterChange('category', val === 'ALL' ? '' : val)} data-api-unique-id='expenselistview-re4fb353aa3a24a98-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <SelectTrigger className="w-[180px] h-9 bg-background border-input" data-api-unique-id='expenselistview-r86a762196caa4425-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    <SelectValue placeholder="All Categories" data-api-unique-id='expenselistview-r43bbf4aa75f9dade-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  </SelectTrigger>
                  <SelectContent className="border-border rounded-md" data-api-unique-id='expenselistview-re26fa60268cb3929-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='expenselistview-rbce7957a9e296d5b-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>All Categories</SelectItem>
                    <SelectItem value="RAW_MATERIAL" className="rounded-sm" data-api-unique-id='expenselistview-r52ba5d4c4ca6cca2-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{categoryLabels.RAW_MATERIAL}</SelectItem>
                    <SelectItem value="PAYROLL" className="rounded-sm" data-api-unique-id='expenselistview-rf8fcc6d610ffd0df-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{categoryLabels.PAYROLL}</SelectItem>
                    <SelectItem value="EXTERNAL" className="rounded-sm" data-api-unique-id='expenselistview-r3123ac679dcd2f5d-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{categoryLabels.EXTERNAL}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5 shrink-0" data-api-unique-id='expenselistview-r3af05ab326dbc792-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='expenselistview-ra71540d42ab2c7be-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Source Type</label>
                <Select value={filters.sourceType || 'ALL'} onValueChange={val => handlers.handleFilterChange('sourceType', val === 'ALL' ? '' : val)} data-api-unique-id='expenselistview-r81e0a16217675070-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <SelectTrigger className="w-[180px] h-9 bg-background border-input" data-api-unique-id='expenselistview-r0e1ed0cc071e0690-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    <SelectValue placeholder="All Sources" data-api-unique-id='expenselistview-r7bd021b2639187f2-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  </SelectTrigger>
                  <SelectContent className="border-border rounded-md" data-api-unique-id='expenselistview-rd575bf022e41ba81-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    <SelectItem value="ALL" className="rounded-sm" data-api-unique-id='expenselistview-r93470b28207c81d9-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>All Sources</SelectItem>
                    <SelectItem value="MANUAL" className="rounded-sm" data-api-unique-id='expenselistview-r28e85dd280a1b085-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{sourceTypeLabels.MANUAL}</SelectItem>
                    <SelectItem value="MATERIAL_PURCHASE" className="rounded-sm" data-api-unique-id='expenselistview-r12ce46bfa1cd17da-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{sourceTypeLabels.MATERIAL_PURCHASE}</SelectItem>
                    <SelectItem value="SALARY_PAYMENT" className="rounded-sm" data-api-unique-id='expenselistview-r7e40e0684262b954-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{sourceTypeLabels.SALARY_PAYMENT}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]" data-api-unique-id='expenselistview-r0250aa56a896b7cc-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='expenselistview-r53bc90b2f6f94a39-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Search Keywords</label>
                <Input type="text" value={filters.keyword} onChange={e => handlers.handleFilterChange('keyword', e.target.value)} placeholder="Sub-category or description..." className="h-9 bg-background border-input px-3 w-full" data-api-unique-id='expenselistview-r3c46dd101f74aa51-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
              </div>

              <div className="flex items-center gap-2 h-9" data-api-unique-id='expenselistview-refab675018480bde-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <Button variant="outline" size="sm" onClick={handlers.handleClearFilters} className="h-9 px-3 border-input text-muted-foreground hover:bg-accent hover:text-accent-foreground" data-api-unique-id='expenselistview-rec19080fb611e7ee-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <FilterX className="h-4 w-4 mr-2" data-api-unique-id='expenselistview-rfce1375bf5087bc6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  Clear
                </Button>
                <Button variant="default" size="sm" onClick={handlers.handleApplyFilters} className="h-9 px-4 bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='expenselistview-rb9388fcf082404b6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <Search className="h-4 w-4 mr-2" data-api-unique-id='expenselistview-r0374aecc02c265aa-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Records Table Section */}
      <section className="w-full mt-6" data-controller-name="Expense Ledger" data-api-unique-id='expenselistview-r5cda135783df4118-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
        <div className="container mx-auto px-8" data-api-unique-id='expenselistview-rb72dd96bd6479bc3-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
          <Card className="border-border shadow-sm overflow-hidden bg-card" data-api-unique-id='expenselistview-r4fe675365ee0b47e-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <div className="w-full overflow-x-auto" data-api-unique-id='expenselistview-rdb4fcf1b660c47cd-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <Table data-api-unique-id='expenselistview-rb6e028723f213b68-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <TableHeader className="bg-muted/30" data-api-unique-id='expenselistview-rf659ea0077e8895b-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <TableRow className="border-b border-border hover:bg-transparent" data-api-unique-id='expenselistview-ra97f0ddb4684521f-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                    <TableHead className="w-[120px] py-4 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r5216f72dd66325ad-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Date</TableHead>
                    <TableHead className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r5aaf17b20ab413b0-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Category</TableHead>
                    <TableHead className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r8394f17ad4abebe8-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Sub-category</TableHead>
                    <TableHead className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r7cc1b7674529107a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Description</TableHead>
                    <TableHead className="text-right text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r6415d57d3c6615db-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Amount</TableHead>
                    <TableHead className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r0a33936951b6c609-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Source</TableHead>
                    <TableHead className="text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-rbf8f82143e1079f8-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Method</TableHead>
                    <TableHead className="w-[100px] text-center text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground" data-api-unique-id='expenselistview-r6f4770dafaad18f8-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='expenselistview-r8f52a139fabaa462-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  {loading ? <TableRow data-api-unique-id='expenselistview-r2d7ce538cf38e4b4-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                      <TableCell colSpan={8} className="h-64 text-center" data-api-unique-id='expenselistview-rb496b4f7d4d6a24f-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                        <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='expenselistview-r5e24e08fa06a1b01-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" data-api-unique-id='expenselistview-rcde74a420e74e062-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                          <p className="text-sm text-muted-foreground font-medium" data-api-unique-id='expenselistview-r16bed5dbc2aa425e-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Synchronizing financial records...</p>
                        </div>
                      </TableCell>
                    </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='expenselistview-r4a3fc1d325aff34a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                      <TableCell colSpan={8} className="h-64 text-center" data-api-unique-id='expenselistview-r452ce22c1c367ed0-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                        <div className="flex flex-col items-center justify-center gap-2 opacity-50" data-api-unique-id='expenselistview-rcf9e13d75d6aec83-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                          <AlertCircle className="h-10 w-10 text-muted-foreground" data-api-unique-id='expenselistview-r2f336dbfb738ee1b-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                          <p className="text-sm font-medium" data-api-unique-id='expenselistview-r6c503af8a0d85cf7-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>No matching expense records found.</p>
                        </div>
                      </TableCell>
                    </TableRow> : data.map((item, index) => <TableRow key={item.expense_id} className="group border-b border-border/50 hover:bg-accent/30 transition-colors" data-api-unique-id='expenselistview-rdcefee905b430b39-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                        <TableCell className="py-4 font-medium tabular-nums text-sm" data-api-unique-id='expenselistview-r2d0b3f73158b1222-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          {item.expense_date.substring(0, 10)}
                        </TableCell>
                        <TableCell data-api-unique-id='expenselistview-r117b8136088eccb4-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground border-transparent font-semibold uppercase text-[10px] px-2 py-0" data-api-unique-id='expenselistview-r1c947ddb3a7a4de2-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                            {categoryLabels[item.expense_category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[140px]" data-api-unique-id='expenselistview-r556029b3b1d6968a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          <div className="truncate text-sm font-medium" title={item.expense_subCategory || '-'} data-api-unique-id='expenselistview-rb3a7c03f1ec9b952-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                            {item.expense_subCategory || '-'}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[220px]" data-api-unique-id='expenselistview-r53363bbe741e4e1c-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          <div className="line-clamp-1 text-xs text-muted-foreground" title={item.expense_description} data-api-unique-id='expenselistview-rcfbe13512deddbbb-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-expense_description`} data-api-map-var-name='item'>
                            {item.expense_description}
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-header font-bold tabular-nums text-foreground" data-api-unique-id='expenselistview-r352794ebbe6268aa-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          {item.expense_amount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell data-api-unique-id='expenselistview-r24dd79e66ca5b9d2-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          <span className="text-[11px] font-medium text-muted-foreground" data-api-unique-id='expenselistview-r26a76b7c7a68849b-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                            {sourceTypeLabels[item.expense_sourceType]}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs font-medium" data-api-unique-id='expenselistview-re3ae3bb80d3e9908-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          {item.expense_paymentMethod ? paymentMethodLabels[item.expense_paymentMethod] : <span className="text-muted-foreground/30" data-api-unique-id='expenselistview-r3c31176b9dbb8607-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>—</span>}
                        </TableCell>
                        <TableCell className="text-center" data-api-unique-id='expenselistview-r35c39bf23869a0cd-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                          <div className="flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='expenselistview-r0b88d9933d8146cc-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                            {item.expense_sourceType === 'MANUAL' ? <>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10" onClick={() => handlers.handleGoToEdit(item.expense_id)} data-api-unique-id='expenselistview-r5ef4f4a8f6c55b3f-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                                  <Edit3 className="h-4 w-4" data-api-unique-id='expenselistview-r2e53e124734dd0f5-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1' />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => handlers.setDeleteConfirmId(item.expense_id)} data-api-unique-id='expenselistview-r98c54eb011e3fbb6-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                                  <Trash2 className="h-4 w-4" data-api-unique-id='expenselistview-r417436e4e794ce51-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1' />
                                </Button>
                              </> : <div className="h-8 w-8 flex items-center justify-center text-muted-foreground/40 cursor-not-allowed" title="System Locked" data-api-unique-id='expenselistview-r357979cf7d8a498d-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1'>
                                <Lock className="h-4 w-4" data-api-unique-id='expenselistview-r9777af29ce3b9f8f-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' data-api-in-loop='1' />
                              </div>}
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-muted/20 border-t border-border" data-api-unique-id='expenselistview-rca71b7d00020f169-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <div className="text-xs text-muted-foreground font-medium" data-api-unique-id='expenselistview-radedd6d9a902c7ef-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                Records <span className="text-foreground" data-api-unique-id='expenselistview-ra01e5a3819bfcecd-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{total === 0 ? 0 : (page - 1) * pageSize + 1}</span> – <span className="text-foreground" data-api-unique-id='expenselistview-r9adef86bb948ddd7-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{Math.min(page * pageSize, total)}</span> of <span className="text-foreground" data-api-unique-id='expenselistview-rf5f4583cb80c0472-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>{total}</span>
              </div>
              <div className="flex items-center gap-3" data-api-unique-id='expenselistview-r8b8726d252092bbc-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                <Button variant="outline" size="sm" className="h-8 px-2 border-border bg-card" onClick={() => handlers.handlePageChange(Math.max(1, page - 1))} disabled={page === 1 || loading} data-api-unique-id='expenselistview-r675f0645463b30bd-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <ChevronLeft className="h-4 w-4 mr-1" data-api-unique-id='expenselistview-ra6882f4c4dfcf85a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  Prev
                </Button>
                <div className="text-xs font-bold tabular-nums min-w-[80px] text-center bg-background border border-border h-8 flex items-center justify-center rounded-md" data-api-unique-id='expenselistview-r2a65cc258e9bf0e4-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  {page} / {totalPages}
                </div>
                <Button variant="outline" size="sm" className="h-8 px-2 border-border bg-card" onClick={() => handlers.handlePageChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages || loading} data-api-unique-id='expenselistview-r3a9edfaf98dc1c77-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" data-api-unique-id='expenselistview-r2ae5b1cd6ed9e4aa-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Global Deletion Confirmation */}
      <Dialog open={!!deleteConfirmId} onOpenChange={open => !open && handlers.setDeleteConfirmId(null)} data-api-unique-id='expenselistview-r9c858ccccee31102-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
        <DialogContent className="max-w-md bg-popover border-border p-0 overflow-hidden rounded-lg" data-api-unique-id='expenselistview-r2f9bbd6f08aa8d81-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
          <div className="p-6" data-api-unique-id='expenselistview-r668930d46f0e5c05-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <DialogHeader data-api-unique-id='expenselistview-r0c8a9b53f6e54e2a-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <DialogTitle className="font-header text-xl font-bold text-foreground" data-api-unique-id='expenselistview-r892f9468de43e162-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Confirm Deletion</DialogTitle>
              <DialogDescription className="text-muted-foreground text-sm pt-2" data-api-unique-id='expenselistview-rba2905a65ad49751-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                This will permanently purge this manual expense record from the ledger. This operation is irreversible and may affect reconciliation reports.
              </DialogDescription>
            </DialogHeader>
            
            <Alert variant="destructive" className="mt-6 border-destructive/20 bg-destructive/5 rounded-md" data-api-unique-id='expenselistview-r0fe551aabb3f44ea-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              <Trash2 className="h-4 w-4" data-api-unique-id='expenselistview-raf592e8879ab6ed8-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
              <AlertTitle className="text-[13px] font-bold" data-api-unique-id='expenselistview-radf12acfbeea1023-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>Irreversible Action</AlertTitle>
              <AlertDescription className="text-xs opacity-90" data-api-unique-id='expenselistview-rc60af8825c7ad740-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                Are you sure you want to proceed with this deletion?
              </AlertDescription>
            </Alert>
          </div>
          
          <DialogFooter className="bg-muted/30 px-6 py-4 flex items-center gap-2 border-t border-border" data-api-unique-id='expenselistview-r06c83673c8314342-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
            <Button variant="outline" onClick={() => handlers.setDeleteConfirmId(null)} disabled={deleting} className="border-input hover:bg-accent text-foreground" data-api-unique-id='expenselistview-rcf71dffef4789df9-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handlers.confirmDelete} disabled={deleting} className="bg-destructive text-destructive-foreground hover:bg-destructive/90" data-api-unique-id='expenselistview-rafd500366c60d70d-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
              {deleting ? <span className="flex items-center gap-2" data-api-unique-id='expenselistview-r940ed99b33de43dd-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView'>
                  <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" data-api-unique-id='expenselistview-r71e0efb6458c1bf3-s877954785' data-api-unique-page-name='src/backend/components/ExpenseListView' />
                  Processing
                </span> : 'Confirm Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};