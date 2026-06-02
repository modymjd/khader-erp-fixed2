'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { LayoutDashboard, Calendar, Download, AlertTriangle, History, TrendingUp, Box, ChevronRight, ArrowUpRight, ArrowDownRight, Package, Activity, Layers } from 'lucide-react';
import type { InventoryReportsState, InventoryReportsHandlers } from '@/backend/hooks/useInventoryReports';
import type { InventoryItemType } from '@/backend/actions/InventoryReports';
interface Props {
  state: InventoryReportsState;
  handlers: InventoryReportsHandlers;
}
export const InventoryReportsView = ({
  state,
  handlers
}: Props) => {
  const renderLoading = () => <div className="flex items-center justify-center h-32 text-muted-foreground animate-pulse font-body space-x-2" data-api-unique-id='inventoryreportsview-r57dacc676d9888d8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
      <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" data-api-unique-id='inventoryreportsview-ra1b99642eea2baf5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'></div>
      <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" data-api-unique-id='inventoryreportsview-r0a90170130eea087-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'></div>
      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" data-api-unique-id='inventoryreportsview-rb59eab03e41f82cc-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'></div>
      <span className="ml-2 text-xs font-medium uppercase tracking-widest" data-api-unique-id='inventoryreportsview-r4845920ded8eaa2c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Processing industrial data...</span>
    </div>;
  const renderEmptyTable = (columns: number) => <TableRow data-api-unique-id='inventoryreportsview-rfe509e62a83da81b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
      <TableCell colSpan={columns} className="h-40 text-center" data-api-unique-id='inventoryreportsview-r4e81710917f7cc35-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
        <div className="flex flex-col items-center justify-center text-muted-foreground space-y-2" data-api-unique-id='inventoryreportsview-rdd2d6c0ebc760ad5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
          <Layers className="w-8 h-8 opacity-20" data-api-unique-id='inventoryreportsview-r8ee6bc6535691eb5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
          <p className="font-body text-sm font-medium" data-api-unique-id='inventoryreportsview-r9808f32231794722-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>No records found for current filters</p>
        </div>
      </TableCell>
    </TableRow>;
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary selection:text-primary-foreground" data-api-unique-id='inventoryreportsview-r874ff3a84600470c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
      {/* 🧭 Section: Global Context & Control Bar */}
      <section className="w-full border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50" data-controller-name="Context & Controls" data-api-unique-id='inventoryreportsview-r02f32cfe0a3caad5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='inventoryreportsview-r437c9d8b33f4b895-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6" data-api-unique-id='inventoryreportsview-r9b869ace521999c7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
            <div className="flex items-center gap-4" data-api-unique-id='inventoryreportsview-r1597fdb65812c2c9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <div className="p-2.5 bg-primary/10 rounded-lg" data-api-unique-id='inventoryreportsview-r8b05c4a463e104ca-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <LayoutDashboard className="w-6 h-6 text-primary" data-api-unique-id='inventoryreportsview-rcc40400eaddab106-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
              </div>
              <div data-api-unique-id='inventoryreportsview-rb2f3962578cc4362-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <h1 className="text-2xl font-bold font-display tracking-tight text-foreground leading-none" data-api-unique-id='inventoryreportsview-r921fbcff7025090a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  Inventory Analytics
                </h1>
                <p className="text-muted-foreground mt-1.5 text-xs font-medium uppercase tracking-wider" data-api-unique-id='inventoryreportsview-r91bbbcaa2086ec60-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  Industrial Asset Intelligence & Flow Tracking
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='inventoryreportsview-ra9a590f9d8e886fc-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              {/* Category Filter Group */}
              <div className="flex items-center p-1 bg-secondary/50 rounded-md border border-border shadow-xs" data-api-unique-id='inventoryreportsview-r1ce89363b965a235-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <Select value={state.formFields.itemType} onValueChange={val => handlers.handleFormFieldChange('itemType', val)} data-api-unique-id='inventoryreportsview-rae50fcd0e4cc60f4-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <SelectTrigger className="w-[160px] h-8 border-none bg-transparent focus:ring-0 text-xs font-semibold" data-api-unique-id='inventoryreportsview-r20e8ef519c279ea8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <SelectValue placeholder="All Categories" data-api-unique-id='inventoryreportsview-ra59a52cad6a53dd1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id='inventoryreportsview-r740da61b74f93e79-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <SelectItem value="ALL" className="text-xs" data-api-unique-id='inventoryreportsview-rb374e3d2fb1eb03d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>All Categories</SelectItem>
                    <SelectItem value="RAW_MATERIAL" className="text-xs" data-api-unique-id='inventoryreportsview-rdf262cf4b1166c61-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>{state.itemTypeLabels['RAW_MATERIAL']}</SelectItem>
                    <SelectItem value="FINAL_PRODUCT" className="text-xs" data-api-unique-id='inventoryreportsview-r56234da1a36067dd-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>{state.itemTypeLabels['FINAL_PRODUCT']}</SelectItem>
                  </SelectContent>
                </Select>
                <div className="w-px h-4 bg-border mx-1" data-api-unique-id='inventoryreportsview-r9f4b54eaf471070c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 h-7 text-[10px] font-bold px-3" onClick={handlers.handleApplyTypeFilter} data-api-unique-id='inventoryreportsview-r5e987b55d58f5b47-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  APPLY
                </Button>
              </div>

              {/* Date Filter Group */}
              <div className="flex items-center p-1 bg-secondary/50 rounded-md border border-border shadow-xs" data-api-unique-id='inventoryreportsview-r5aa3104405b52459-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="flex items-center px-2 gap-2" data-api-unique-id='inventoryreportsview-ree13143b1b618b4f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground" data-api-unique-id='inventoryreportsview-rd663d6577ebcf6dd-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  <Input type="date" className="w-[130px] h-7 border-none bg-transparent focus-visible:ring-0 text-xs px-1" value={state.formFields.startDate} onChange={e => handlers.handleFormFieldChange('startDate', e.target.value)} data-api-unique-id='inventoryreportsview-r1a6d2dc55baa85ff-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  <span className="text-muted-foreground/50 text-[10px]" data-api-unique-id='inventoryreportsview-r5e2b3b00b37cc5e9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>—</span>
                  <Input type="date" className="w-[130px] h-7 border-none bg-transparent focus-visible:ring-0 text-xs px-1" value={state.formFields.endDate} onChange={e => handlers.handleFormFieldChange('endDate', e.target.value)} data-api-unique-id='inventoryreportsview-rbda6a4801a971290-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                </div>
                <div className="w-px h-4 bg-border mx-1" data-api-unique-id='inventoryreportsview-r74b0e5fd86a09d9b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                <div className="flex gap-1" data-api-unique-id='inventoryreportsview-r146abd08a105bf93-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 h-7 text-[10px] font-bold" onClick={handlers.handleApplyDateFilter} data-api-unique-id='inventoryreportsview-r3097b28093e83e02-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    FILTER
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold hover:bg-accent hover:text-accent-foreground" onClick={handlers.handleClearFilters} data-api-unique-id='inventoryreportsview-red20b68d626056c9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    RESET
                  </Button>
                </div>
              </div>

              <Dialog open={state.isExportDialogOpen} onOpenChange={handlers.setIsExportDialogOpen} data-api-unique-id='inventoryreportsview-rb2e59e01c90b684f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <DialogTrigger asChild data-api-unique-id='inventoryreportsview-r3fb8939f831eea06-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 font-bold text-xs shadow-md shadow-primary/20 ml-2 px-5" data-api-unique-id='inventoryreportsview-r970805b22c282e23-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <Download className="w-3.5 h-3.5 mr-2" data-api-unique-id='inventoryreportsview-ra1b3e55eb17227b0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                    EXPORT REPORT
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] border-border bg-card shadow-2xl rounded-lg" data-api-unique-id='inventoryreportsview-r9f21c7c4fa53c9bb-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <DialogHeader className="space-y-3" data-api-unique-id='inventoryreportsview-r9c22ecbfcef4b505-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <DialogTitle className="font-display text-xl flex items-center gap-2" data-api-unique-id='inventoryreportsview-r2ee9b2c488b9a4d8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <Download className="w-5 h-5 text-primary" data-api-unique-id='inventoryreportsview-r44d3ef575e3eace5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                      Export Data Suite
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground text-sm" data-api-unique-id='inventoryreportsview-rc5441d4b238e1a45-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      Configure high-fidelity output for regulatory auditing and internal analysis.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4" data-api-unique-id='inventoryreportsview-re4c5119754d9e9f9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <div className="space-y-2.5" data-api-unique-id='inventoryreportsview-ref407ff62871e31e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <label className="text-xs font-bold text-foreground/80 uppercase tracking-widest" data-api-unique-id='inventoryreportsview-r42c54e0e22d66c7b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Report Format</label>
                      <Select value={state.exportFormat} onValueChange={handlers.setExportFormat} data-api-unique-id='inventoryreportsview-r48417937ccd8ac72-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <SelectTrigger className="w-full h-12 text-sm" data-api-unique-id='inventoryreportsview-r39e5e1099d34079d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                          <SelectValue placeholder="Select Format" data-api-unique-id='inventoryreportsview-r2e9352b94b8e6609-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-md" data-api-unique-id='inventoryreportsview-r4e03a3f4704bd2b8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                          <SelectItem value="CSV" data-api-unique-id='inventoryreportsview-rdba7f3801065ab37-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>CSV Spreadsheet Data (.csv)</SelectItem>
                          <SelectItem value="PDF" data-api-unique-id='inventoryreportsview-r23624f9f7b233726-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Production Grade Report (.pdf)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter className="flex gap-2 pt-4 border-t border-border mt-4" data-api-unique-id='inventoryreportsview-r378cccfb241b45f9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <DialogClose asChild data-api-unique-id='inventoryreportsview-r584fd812fbc81dac-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <Button variant="secondary" className="flex-1 h-11 text-xs font-bold uppercase tracking-wider bg-secondary text-secondary-foreground hover:bg-accent" data-api-unique-id='inventoryreportsview-rcf01cd9f20b19258-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        Discard
                      </Button>
                    </DialogClose>
                    <Button className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold uppercase tracking-wider" onClick={handlers.handleExportData} data-api-unique-id='inventoryreportsview-rd409616f9b45f6b3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      Initialize Process
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* 📊 Section: Executive KPI Intelligence */}
      <section className="w-full bg-slate-50/30" data-controller-name="Executive KPI Row" data-api-unique-id='inventoryreportsview-ra3b23803305c4824-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='inventoryreportsview-r243ec341a5e56a1d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" data-api-unique-id='inventoryreportsview-r73cee952c285a55d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
            <Card className="border-border shadow-xs hover:shadow-md transition-all duration-300 group" data-api-unique-id='inventoryreportsview-ra6f18c091cbae06b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardContent className="p-6" data-api-unique-id='inventoryreportsview-r2a4988ad1bc3298f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="flex items-start justify-between" data-api-unique-id='inventoryreportsview-rc43d8b35a746f2bd-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3" data-api-unique-id='inventoryreportsview-rf526acd7836ab583-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Inventory Capital</p>
                  <div className="p-1.5 bg-primary/5 rounded-md group-hover:bg-primary/10 transition-colors" data-api-unique-id='inventoryreportsview-r7098f1a62fddb086-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <Package className="w-4 h-4 text-primary" data-api-unique-id='inventoryreportsview-r187c3de6c28ea05a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  </div>
                </div>
                {state.isLoading || !state.kpis ? <div className="h-9 w-32 bg-muted animate-pulse rounded mt-2" data-api-unique-id='inventoryreportsview-r187e2cad113990cf-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' /> : <>
                    <div className="text-3xl font-bold font-display text-foreground tracking-tight" data-api-unique-id='inventoryreportsview-r206d9686e39bee01-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      ${state.kpis.total_inventory_value.toLocaleString()}
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-px bg-border/50 rounded-sm border border-border/50 overflow-hidden" data-api-unique-id='inventoryreportsview-r373c8c4cf4cc2e8d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <div className="bg-card p-2" data-api-unique-id='inventoryreportsview-r813c9308d7827b5a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <span className="block text-[9px] text-muted-foreground uppercase font-bold" data-api-unique-id='inventoryreportsview-r3e5ffb15a19d7f0b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Raw Mat.</span>
                        <span className="text-xs font-bold text-foreground/80" data-api-unique-id='inventoryreportsview-r8aabdda13f75dfd7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>${state.kpis.raw_material_value.toLocaleString()}</span>
                      </div>
                      <div className="bg-card p-2" data-api-unique-id='inventoryreportsview-rf404f464cdca120e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <span className="block text-[9px] text-muted-foreground uppercase font-bold" data-api-unique-id='inventoryreportsview-r28bc17999a2d1bf0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Final Prod.</span>
                        <span className="text-xs font-bold text-foreground/80" data-api-unique-id='inventoryreportsview-r1118ac1c36d8d8c0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>${state.kpis.final_product_value.toLocaleString()}</span>
                      </div>
                    </div>
                  </>}
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs hover:shadow-md transition-all duration-300" data-api-unique-id='inventoryreportsview-r91613fad9c5bddc3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardContent className="p-6" data-api-unique-id='inventoryreportsview-reb48e2273e815048-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="flex items-start justify-between" data-api-unique-id='inventoryreportsview-rf86cf32818e2d7e7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3" data-api-unique-id='inventoryreportsview-r92913d888dea43cc-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Supply Health</p>
                  <div className="p-1.5 bg-muted rounded-md" data-api-unique-id='inventoryreportsview-r46256393faf78f53-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <Activity className="w-4 h-4 text-muted-foreground" data-api-unique-id='inventoryreportsview-r82900c73fca73ecb-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  </div>
                </div>
                {state.isLoading || !state.kpis ? <div className="h-9 w-24 bg-muted animate-pulse rounded mt-2" data-api-unique-id='inventoryreportsview-r885ed5a79b680e00-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' /> : <div className="flex items-end justify-between mt-2" data-api-unique-id='inventoryreportsview-rda649a30f510ec49-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <div data-api-unique-id='inventoryreportsview-r097bd8e97456678c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <div className="text-3xl font-bold font-display leading-none" data-api-unique-id='inventoryreportsview-r7cb69123bdb129f6-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        {state.kpis.active_low_stock_count}
                      </div>
                      <p className="text-[10px] text-muted-foreground font-bold mt-2 uppercase" data-api-unique-id='inventoryreportsview-rd255d3308559cf25-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Critical Thresholds</p>
                    </div>
                    {state.kpis.active_low_stock_count > 0 ? <Badge className="bg-destructive text-destructive-foreground px-2.5 py-1 rounded-sm border-none text-[9px] font-black uppercase tracking-widest ring-4 ring-destructive/10 animate-pulse" data-api-unique-id='inventoryreportsview-r6a8d5e04c08c6c80-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        ALERT
                      </Badge> : <Badge className="bg-emerald-500 text-white px-2.5 py-1 rounded-sm border-none text-[9px] font-black uppercase tracking-widest ring-4 ring-emerald-500/10" data-api-unique-id='inventoryreportsview-r1876c2dc114deaa0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        NOMINAL
                      </Badge>}
                  </div>}
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs hover:shadow-md transition-all duration-300" data-api-unique-id='inventoryreportsview-rc31daca6d9f4b37e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardContent className="p-6" data-api-unique-id='inventoryreportsview-rcc7fadfa3e9f379d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="flex items-start justify-between" data-api-unique-id='inventoryreportsview-ra362a1bdc95a68f7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3" data-api-unique-id='inventoryreportsview-r1c67d0f61ad53f8d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Stagnation Risk</p>
                  <div className="p-1.5 bg-amber-50 rounded-md" data-api-unique-id='inventoryreportsview-r1465275a971016b2-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <AlertTriangle className="w-4 h-4 text-amber-500" data-api-unique-id='inventoryreportsview-r618cf02e9d5ac32e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  </div>
                </div>
                {state.isLoading || !state.kpis ? <div className="h-9 w-24 bg-muted animate-pulse rounded mt-2" data-api-unique-id='inventoryreportsview-rf6e09f059e4b75c1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' /> : <div className="flex items-center gap-4 mt-2" data-api-unique-id='inventoryreportsview-re7518a3abce4e165-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <div className="text-3xl font-bold font-display" data-api-unique-id='inventoryreportsview-r8648a6f4a183f99e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.kpis.aging_items_count}
                    </div>
                    <div className="flex flex-col" data-api-unique-id='inventoryreportsview-r44d125d1689a0b66-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <span className="text-[10px] font-bold text-amber-600 uppercase tracking-tighter" data-api-unique-id='inventoryreportsview-r22ee89363683e298-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>&gt; 90 Days Idle</span>
                      <span className="text-[9px] text-muted-foreground leading-none" data-api-unique-id='inventoryreportsview-rac350045b0fa2f89-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Inert Inventory</span>
                    </div>
                  </div>}
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs hover:shadow-md transition-all duration-300" data-api-unique-id='inventoryreportsview-r5e1592b6c025e946-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardContent className="p-6" data-api-unique-id='inventoryreportsview-re5cd72bedbc58152-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="flex items-start justify-between" data-api-unique-id='inventoryreportsview-r49cc8a9fe2da0189-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3" data-api-unique-id='inventoryreportsview-r50273db738b06812-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Throughput Volume</p>
                  <div className="p-1.5 bg-blue-50 rounded-md" data-api-unique-id='inventoryreportsview-r88a21afdc0df1543-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <TrendingUp className="w-4 h-4 text-blue-500" data-api-unique-id='inventoryreportsview-r579c784ee52459c5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                  </div>
                </div>
                {state.isLoading || !state.kpis ? <div className="h-9 w-24 bg-muted animate-pulse rounded mt-2" data-api-unique-id='inventoryreportsview-r8eee89632744477e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' /> : <div className="mt-2" data-api-unique-id='inventoryreportsview-rb76c0201d7404431-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <div className="text-3xl font-bold font-display flex items-baseline gap-2" data-api-unique-id='inventoryreportsview-r0d1a81a04249989e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.kpis.total_transactions}
                      <span className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='inventoryreportsview-r0f66001323d8987f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Ops</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground font-bold mt-2 uppercase tracking-tight" data-api-unique-id='inventoryreportsview-r634d3fd57c36c9a9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>System movement events</p>
                  </div>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 📉 Section: Core Data Visualization Panels */}
      <section className="w-full" data-controller-name="Core Analytics Grid" data-api-unique-id='inventoryreportsview-r32ad0d94fb26758a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='inventoryreportsview-rfbbdbdd3a28a767f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch" data-api-unique-id='inventoryreportsview-rf914a5428fc4cea4-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
            {/* Movement Flow Table */}
            <Card className="border-border flex flex-col shadow-xs overflow-hidden" data-api-unique-id='inventoryreportsview-rf449340f3b94bae3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardHeader className="flex flex-row items-center justify-between bg-slate-50/50 border-b border-border py-4 px-6" data-api-unique-id='inventoryreportsview-rfd9123bd02d869d9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="space-y-1" data-api-unique-id='inventoryreportsview-r4448e8ff45629ae7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <CardTitle className="text-sm font-bold font-header flex items-center gap-2" data-api-unique-id='inventoryreportsview-rc3dbe558cd256ba3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <Activity className="w-4 h-4 text-primary" data-api-unique-id='inventoryreportsview-rb0956356aec86a0f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                    Logistical Flow Trend
                  </CardTitle>
                  <CardDescription className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='inventoryreportsview-r4bd39dd60af6d9b6-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Historical Movement delta</CardDescription>
                </div>
                <History className="w-4 h-4 text-muted-foreground/40" data-api-unique-id='inventoryreportsview-rfd4730fe36eae9b0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
              </CardHeader>
              <CardContent className="p-0 flex-grow" data-api-unique-id='inventoryreportsview-r305b59b76e0cba1d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                {state.isLoading || !state.trends ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-r66b7fc2e057604f3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <TableHeader className="bg-slate-50/80" data-api-unique-id='inventoryreportsview-r99b1d6e31eed5719-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='inventoryreportsview-re979c7de884335f1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10" data-api-unique-id='inventoryreportsview-ra13fad0b4dc34479-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Period</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10 text-right" data-api-unique-id='inventoryreportsview-rdee6b6278aabac1d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Inbound</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10 text-right" data-api-unique-id='inventoryreportsview-r71e5ab5ca1a9827a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Outbound</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='inventoryreportsview-rba7bdf26542cf587-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.trends.length === 0 ? renderEmptyTable(3) : state.trends.map((trend, index) => <TableRow key={trend.date} className="hover:bg-primary/5 transition-colors border-border h-12" data-api-unique-id='inventoryreportsview-r62d54aa1b8fbd02a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                          <TableCell className="px-6 font-bold text-xs" data-api-unique-id='inventoryreportsview-r38c545fd0e1d186f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{trend.date}</TableCell>
                          <TableCell className="px-6 text-right" data-api-unique-id='inventoryreportsview-rf4f074bb0e98c079-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <div className="inline-flex items-center text-emerald-600 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded-sm ring-1 ring-emerald-500/20" data-api-unique-id='inventoryreportsview-rce414f42dcf60124-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              <ArrowUpRight className="w-3 h-3 mr-1" data-api-unique-id='inventoryreportsview-r5c00df149484e825-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1' />
                              {trend.inbound_volume.toLocaleString()}
                            </div>
                          </TableCell>
                          <TableCell className="px-6 text-right" data-api-unique-id='inventoryreportsview-r4932afb02eb6fde6-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <div className="inline-flex items-center text-destructive font-bold text-xs bg-destructive/5 px-2 py-0.5 rounded-sm ring-1 ring-destructive/20" data-api-unique-id='inventoryreportsview-r134379b477a72f36-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              <ArrowDownRight className="w-3 h-3 mr-1" data-api-unique-id='inventoryreportsview-rb255b34f0172d492-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1' />
                              {trend.outbound_volume.toLocaleString()}
                            </div>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>}
              </CardContent>
            </Card>

            {/* Asset Allocation Table */}
            <Card className="border-border flex flex-col shadow-xs overflow-hidden" data-api-unique-id='inventoryreportsview-rb8a2bb6f0c682d07-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardHeader className="flex flex-row items-center justify-between bg-slate-50/50 border-b border-border py-4 px-6" data-api-unique-id='inventoryreportsview-rae50d8a8963ca9cc-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="space-y-1" data-api-unique-id='inventoryreportsview-rbd4f086d7219aa07-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <CardTitle className="text-sm font-bold font-header flex items-center gap-2" data-api-unique-id='inventoryreportsview-r6e05a7aa6717eab2-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <Box className="w-4 h-4 text-primary" data-api-unique-id='inventoryreportsview-rd537c70dbfc53895-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                    Strategic Allocation
                  </CardTitle>
                  <CardDescription className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='inventoryreportsview-r75a19aeb356544d5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Asset value distribution</CardDescription>
                </div>
                <div className="p-1 bg-primary/10 rounded" data-api-unique-id='inventoryreportsview-r20c0f3693db92161-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <Layers className="w-3.5 h-3.5 text-primary" data-api-unique-id='inventoryreportsview-r536d69e51752fa61-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-grow" data-api-unique-id='inventoryreportsview-r03144e93bd368be4-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                {state.isLoading || !state.allocations ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-ra40dfff2540f3f09-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <TableHeader className="bg-slate-50/80" data-api-unique-id='inventoryreportsview-r1a9455fd0d498131-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='inventoryreportsview-rd399ea05737f3207-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10" data-api-unique-id='inventoryreportsview-r871ef763d59b5251-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Category</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10" data-api-unique-id='inventoryreportsview-rf133e77e532b1839-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Classification</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground px-6 h-10 text-right" data-api-unique-id='inventoryreportsview-rba66e21cd69aad9e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Aggregated Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='inventoryreportsview-rd7aa66f4a5581455-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.allocations.length === 0 ? renderEmptyTable(3) : state.allocations.map((alloc, index) => <TableRow key={`${alloc.item_type}-${index}`} className="hover:bg-primary/5 transition-colors border-border h-12" data-api-unique-id='inventoryreportsview-r5b5910a3b18ea30a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                          <TableCell className="px-6 font-bold text-xs leading-tight line-clamp-1" data-api-unique-id='inventoryreportsview-r98ce69800029f69d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{alloc.category_name}</TableCell>
                          <TableCell className="px-6" data-api-unique-id='inventoryreportsview-rccd8562dc33cfba9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary text-[9px] font-black uppercase tracking-tighter" data-api-unique-id='inventoryreportsview-r0ab079a336065800-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              {state.itemTypeLabels[alloc.item_type as InventoryItemType]}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-right font-display text-xs font-bold text-foreground" data-api-unique-id='inventoryreportsview-r0fb60d38ac35cdd1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            ${alloc.total_value.toLocaleString()}
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 🛠️ Section: Deep Audit Matrices */}
      <section className="w-full" data-controller-name="Actionable Data Matrices" data-api-unique-id='inventoryreportsview-r3b1751eba4951642-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='inventoryreportsview-rde3f2c190d6a3159-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
          <div className="grid grid-cols-1 gap-8" data-api-unique-id='inventoryreportsview-rf32e52b6b0a9ae9f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
            {/* Low-Stock Thresholds */}
            <Card className="border-border shadow-md overflow-hidden ring-1 ring-destructive/10" data-api-unique-id='inventoryreportsview-r93bbb8026dd3b3ee-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between bg-destructive/[0.02] border-b border-border py-5 px-8 gap-4" data-api-unique-id='inventoryreportsview-rbc6a62bf6a228b9f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="space-y-1" data-api-unique-id='inventoryreportsview-r981d0d7d0a6f2a27-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <CardTitle className="text-lg font-bold font-header text-destructive flex items-center gap-2.5" data-api-unique-id='inventoryreportsview-rce7ef3ce813ac0db-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <AlertTriangle className="w-5 h-5" data-api-unique-id='inventoryreportsview-r9b36388521d87eec-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                    Inventory Deficit Alerts
                  </CardTitle>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='inventoryreportsview-rb2ea9cee66498696-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Immediate action required for replenishment</p>
                </div>
                <div className="flex gap-2" data-api-unique-id='inventoryreportsview-r08845f4f83156998-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest border-border hover:bg-primary hover:text-primary-foreground transition-all" onClick={handlers.navigateToRawMaterials} data-api-unique-id='inventoryreportsview-rb8d7835f3aa39aea-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    RAW MATERIALS
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest border-border hover:bg-primary hover:text-primary-foreground transition-all" onClick={handlers.navigateToFinalProducts} data-api-unique-id='inventoryreportsview-r35deca2f2340ad8b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    FINAL PRODUCTS
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='inventoryreportsview-rcffdb367fdc4201e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                {state.isLoading || !state.lowStockAlerts ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-r5b5bec17c61ebf61-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <TableHeader className="bg-slate-50/50" data-api-unique-id='inventoryreportsview-r07e9c391fdaf1f75-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='inventoryreportsview-r4535cf1b47d0fefd-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-8 h-12" data-api-unique-id='inventoryreportsview-r9315fdbbcf7d9d1d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>SKU / Designation</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12" data-api-unique-id='inventoryreportsview-r82a55bb06e6b359d-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Classification</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12 text-right" data-api-unique-id='inventoryreportsview-rc9f9801347ffb491-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Available</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12 text-right" data-api-unique-id='inventoryreportsview-r482c2f3cebbad8a6-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Safety Limit</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12 text-center" data-api-unique-id='inventoryreportsview-rde171a773c8375b1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Protocol</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-8 h-12 text-right" data-api-unique-id='inventoryreportsview-r6a51861ac7c1f1e8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Log</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='inventoryreportsview-r649a0b3feb395c5b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.lowStockAlerts.length === 0 ? renderEmptyTable(6) : state.lowStockAlerts.map((alert, index) => <TableRow key={`alert-${alert.item_id}`} className="hover:bg-destructive/[0.02] border-border group h-16 transition-colors" data-api-unique-id='inventoryreportsview-rd8bc94726d42075a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                          <TableCell className="px-8" data-api-unique-id='inventoryreportsview-rd6a1f14db4a4d832-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <div className="font-black text-xs tracking-tight text-foreground uppercase" data-api-unique-id='inventoryreportsview-r16a661395c16baa2-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{alert.item_code}</div>
                            <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5" data-api-unique-id='inventoryreportsview-r125b33d9b595f42c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{alert.item_name}</div>
                          </TableCell>
                          <TableCell className="px-6" data-api-unique-id='inventoryreportsview-rf190d1fc6e481319-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <span className="text-[10px] font-bold text-muted-foreground/80 uppercase" data-api-unique-id='inventoryreportsview-r200053b60e19ce0f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{state.itemTypeLabels[alert.item_type as InventoryItemType]}</span>
                            <div className="text-[9px] text-primary font-medium tracking-wider" data-api-unique-id='inventoryreportsview-r4a5d4f3e45c6d5bb-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{alert.category || 'GENERIC'}</div>
                          </TableCell>
                          <TableCell className="px-6 text-right" data-api-unique-id='inventoryreportsview-r7c6e0de1d43586ed-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <span className="font-display font-black text-sm text-destructive" data-api-unique-id='inventoryreportsview-r7cb2c9d31980abd0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{alert.current_quantity.toLocaleString()}</span>
                          </TableCell>
                          <TableCell className="px-6 text-right text-muted-foreground font-mono text-xs" data-api-unique-id='inventoryreportsview-rf74de001f39de56a-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            {alert.threshold_limit.toLocaleString()}
                          </TableCell>
                          <TableCell className="px-6 text-center" data-api-unique-id='inventoryreportsview-r83ea44a646752a45-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <Badge className="bg-destructive/10 text-destructive border-none text-[9px] font-black px-2 py-0.5 rounded-sm uppercase tracking-tighter ring-1 ring-destructive/20" data-api-unique-id='inventoryreportsview-ra246d0a5592fa64f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              DEFICIT
                            </Badge>
                          </TableCell>
                          <TableCell className="px-8 text-right" data-api-unique-id='inventoryreportsview-rdcb484b565b119f5-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-md hover:bg-primary hover:text-white transition-all border border-transparent hover:border-primary" onClick={() => handlers.navigateToMovementLog({
                        item_id: alert.item_id,
                        item_type: alert.item_type as InventoryItemType
                      })} data-api-unique-id='inventoryreportsview-r3aa0256713b9474c-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              <History className="w-3.5 h-3.5" data-api-unique-id='inventoryreportsview-rf9cd87f2bc3ac1af-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>}
              </CardContent>
            </Card>

            {/* Inactive Inventory Identification */}
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='inventoryreportsview-r57379641d1fe69d8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
              <CardHeader className="flex flex-row items-center justify-between bg-slate-50/30 border-b border-border py-5 px-8" data-api-unique-id='inventoryreportsview-r6966353aa867ee11-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                <div className="space-y-1" data-api-unique-id='inventoryreportsview-r33cbcbe213937b4e-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                  <CardTitle className="text-lg font-bold font-header flex items-center gap-2.5 text-foreground/80" data-api-unique-id='inventoryreportsview-r0735e21fc14baf06-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <History className="w-5 h-5 text-amber-500" data-api-unique-id='inventoryreportsview-rb118d714b358c5ed-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' />
                    Aging & Inert Inventory
                  </CardTitle>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='inventoryreportsview-rcdb5f9f69952a107-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Optimizing warehouse utilization by identifying non-moving items</p>
                </div>
                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-md ring-1 ring-amber-500/20" data-api-unique-id='inventoryreportsview-r515da252827f13dc-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                   <span className="text-[10px] font-black uppercase tracking-wider" data-api-unique-id='inventoryreportsview-r8bec7178e9a1505f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Stagnation Scan Active</span>
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='inventoryreportsview-r6ca059feb901db6f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                {state.isLoading || !state.agingItems ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-re59622f8a6ade043-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                    <TableHeader className="bg-slate-50/50" data-api-unique-id='inventoryreportsview-r55fe6a5fe4e5595f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='inventoryreportsview-rbbbbf23d91d87e7f-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-8 h-12" data-api-unique-id='inventoryreportsview-rc68e94c826b0e2c7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Identification</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12" data-api-unique-id='inventoryreportsview-rf37539282108e160-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Classification</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12 text-right" data-api-unique-id='inventoryreportsview-r93dff3fbbfaaf1cb-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Current Stock</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12" data-api-unique-id='inventoryreportsview-r3b77c8bb43f36582-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Last Movement</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-6 h-12 text-center" data-api-unique-id='inventoryreportsview-rfa70271db286e9e8-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Idle Duration</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-[0.15em] text-muted-foreground px-8 h-12 text-right" data-api-unique-id='inventoryreportsview-r37fc2fa8dbf22553-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>Audit Trail</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='inventoryreportsview-rb466bbc7a9a1c174-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView'>
                      {state.agingItems.length === 0 ? renderEmptyTable(6) : state.agingItems.map((item, index) => <TableRow key={`aging-${item.item_id}`} className="hover:bg-amber-[0.01] border-border h-16 transition-colors group" data-api-unique-id='inventoryreportsview-r5c12eebd5e28b0a0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                          <TableCell className="px-8" data-api-unique-id='inventoryreportsview-r503efd09cff184ab-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <div className="font-black text-xs tracking-tight text-foreground uppercase" data-api-unique-id='inventoryreportsview-r91e260852c5b70a6-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{item.item_code}</div>
                            <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5" data-api-unique-id='inventoryreportsview-re0c286355a6a75d1-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>{item.item_name}</div>
                          </TableCell>
                          <TableCell className="px-6" data-api-unique-id='inventoryreportsview-r410c09282a16287b-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                             <Badge variant="outline" className="border-border text-[9px] font-bold text-muted-foreground/80 uppercase" data-api-unique-id='inventoryreportsview-r7fc6b36af07ceff2-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                               {state.itemTypeLabels[item.item_type as InventoryItemType]}
                             </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-right font-display text-xs font-bold" data-api-unique-id='inventoryreportsview-ra31834b4793a9e52-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            {item.current_quantity.toLocaleString()}
                          </TableCell>
                          <TableCell className="px-6 font-mono text-[10px] text-muted-foreground tracking-widest" data-api-unique-id='inventoryreportsview-r9c580f3ec226b6c7-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            {item.last_movement_date ? item.last_movement_date.split('T')[0] : 'PERMANENTLY STATIC'}
                          </TableCell>
                          <TableCell className="px-6 text-center" data-api-unique-id='inventoryreportsview-rf8f4a4b7ad3811d3-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <div className={`inline-flex items-center justify-center min-w-[60px] px-2 py-1 rounded-sm text-[10px] font-black ring-1 transition-colors ${item.days_idle > 60 ? 'bg-amber-50 text-amber-600 ring-amber-500/20' : 'bg-slate-50 text-muted-foreground ring-slate-200'}`} data-api-unique-id='inventoryreportsview-r44f142122a4ef398-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              {item.days_idle > 990 ? '999+' : item.days_idle} <span className="ml-1 opacity-60 font-medium" data-api-unique-id='inventoryreportsview-ra492aeb1e15116c9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>DYS</span>
                            </div>
                          </TableCell>
                          <TableCell className="px-8 text-right" data-api-unique-id='inventoryreportsview-rca9fb768b56d72e9-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                            <Button size="sm" variant="secondary" className="h-8 px-4 bg-white hover:bg-primary hover:text-white transition-all border border-border text-[10px] font-black uppercase tracking-wider" onClick={() => handlers.navigateToMovementLog({
                        item_id: item.item_id,
                        item_type: item.item_type as InventoryItemType
                      })} data-api-unique-id='inventoryreportsview-rab74b6c5f31e46e0-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1'>
                              VIEW DATA <ChevronRight className="w-3 h-3 ml-1" data-api-unique-id='inventoryreportsview-r0bbe13df446feafa-s4205960729' data-api-unique-page-name='src/backend/components/InventoryReportsView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>;
};