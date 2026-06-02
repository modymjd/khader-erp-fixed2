'use client';

import React from 'react';
import type { RawMaterialListState, RawMaterialListHandlers, ColumnKey } from '@/backend/hooks/useRawMaterialList';
import { Package, Plus, History, Search, Filter, Download, Columns, Eye, Edit3, ShoppingCart, ChevronLeft, ChevronRight, RefreshCw, AlertTriangle, Layers, Users, DollarSign, MoreHorizontal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
interface Props {
  state: RawMaterialListState;
  handlers: RawMaterialListHandlers;
}
export const RawMaterialListView = ({
  state,
  handlers
}: Props) => {
  const currentTimestamp = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='rawmateriallistview-r5622aed6249d5f5f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Header Console" data-api-unique-id='rawmateriallistview-r11b079b1869f318e-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='rawmateriallistview-rea3bcb634fb97f60-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='rawmateriallistview-r25e77fc26f8dc3d4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
            <div className="flex items-center gap-4" data-api-unique-id='rawmateriallistview-r21e8640e1bb1390d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary" data-api-unique-id='rawmateriallistview-r295c61eb551ded20-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <Package className="h-6 w-6" data-api-unique-id='rawmateriallistview-r6ebeb48899314674-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
              </div>
              <div className="space-y-1" data-api-unique-id='rawmateriallistview-r6edd47199ece1afd-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <h1 className="text-2xl font-header font-bold tracking-tight" data-api-unique-id='rawmateriallistview-rda123f3afcb860ea-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>Raw Materials Matrix</h1>
                <div className="flex items-center gap-2 text-xs text-muted-foreground" data-api-unique-id='rawmateriallistview-rd0c1c59b1c1f69e7-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  <span className="flex items-center gap-1.5 rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground" data-api-unique-id='rawmateriallistview-r94dfe64b2d2c9276-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <RefreshCw className="h-3 w-3 animate-spin-slow" data-api-unique-id='rawmateriallistview-r57d1f0ade28d5924-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    Sync: {currentTimestamp}
                  </span>
                  <Separator orientation="vertical" className="h-3" data-api-unique-id='rawmateriallistview-r2290d0096447781f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                  <span data-api-unique-id='rawmateriallistview-ref87a0616d356a82-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>ERP Inventory Governance System</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='rawmateriallistview-r9f7286813b7bfa32-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
              <Button variant="outline" className="h-10 border-border bg-background hover:bg-accent hover:text-accent-foreground" onClick={handlers.navigateToPurchaseRecord} data-api-unique-id='rawmateriallistview-r21918e34e4e63743-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <History className="mr-2 h-4 w-4" data-api-unique-id='rawmateriallistview-r38bb4b07cb1fa09c-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                Purchase History
              </Button>
              <Button variant="default" className="h-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/20" onClick={handlers.navigateToCreate} data-api-unique-id='rawmateriallistview-r39b8d92186fd2c25-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <Plus className="mr-2 h-4 w-4" data-api-unique-id='rawmateriallistview-r32797357f16f8b44-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                Add Material
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Insight Section */}
      <section className="w-full bg-background" data-controller-name="Inventory Analytics" data-api-unique-id='rawmateriallistview-r18e6adccd10e41f1-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='rawmateriallistview-r1d38b75c22d341b8-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-api-unique-id='rawmateriallistview-r452c69e1b5613b28-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
            {[{
            label: 'Total Distinct Items',
            val: state.kpiData?.total_materials_count,
            icon: Layers,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
          }, {
            label: 'Gross Inventory Value',
            val: state.kpiData ? `$${state.kpiData.total_inventory_value.toLocaleString(undefined, {
              minimumFractionDigits: 2
            })}` : '-',
            icon: DollarSign,
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10'
          }, {
            label: 'Low Stock Critical',
            val: state.kpiData?.low_stock_items_count,
            icon: AlertTriangle,
            color: 'text-amber-500',
            bg: 'bg-amber-500/10'
          }, {
            label: 'Supply Partners',
            val: state.kpiData?.active_suppliers_count,
            icon: Users,
            color: 'text-indigo-500',
            bg: 'bg-indigo-500/10'
          }].map((kpi, index) => <Card key={index} className="border-border bg-card shadow-xs transition-all hover:shadow-md" data-api-unique-id='rawmateriallistview-rdabf795cbedb8af0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                <CardContent className="p-5" data-api-unique-id='rawmateriallistview-r233f90e81339cd16-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                  <div className="flex items-center justify-between" data-api-unique-id='rawmateriallistview-r56a7252fb59a70cd-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground" data-api-unique-id='rawmateriallistview-rcc3447b70af99ad0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='kpi'>{kpi.label}</p>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-md ${kpi.bg} ${kpi.color}`} data-api-unique-id='rawmateriallistview-r6f0b1982a0fae410-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                      <kpi.icon className="h-4 w-4" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='kpi' data-api-unique-id='rawmateriallistview-r46433ab6796eaade-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1' />
                    </div>
                  </div>
                  <div className="mt-3" data-api-unique-id='rawmateriallistview-rf4c087c28a2e9782-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                    <h3 className="text-2xl font-header font-bold text-foreground" data-api-unique-id='rawmateriallistview-r0bee5e56eb50e85a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                      {kpi.val ?? '-'}
                    </h3>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* 3. Filter and Table Section */}
      <section className="w-full bg-background" data-controller-name="Material Data Grid" data-api-unique-id='rawmateriallistview-rad30efef8e9020b0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='rawmateriallistview-r9d489f69df625ef4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
          <Card className="overflow-hidden border-border bg-card shadow-sm" data-api-unique-id='rawmateriallistview-rf86bc1b88ab84039-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
            {/* Toolbar */}
            <div className="border-b border-border bg-muted/20 p-4" data-api-unique-id='rawmateriallistview-r4499b73e62120994-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
              <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id='rawmateriallistview-red48360a8e7a44f1-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <div className="flex flex-wrap items-center gap-2" data-api-unique-id='rawmateriallistview-rf6f30ab23072dd62-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  <div className="relative w-72" data-api-unique-id='rawmateriallistview-r221caa62fb0a2edb-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <Input placeholder="Search by code or name..." className="h-9 px-3 bg-background border-input focus:ring-1 focus:ring-primary" value={state.searchInput} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} onKeyDown={handlers.handleSearchKeyDown} onBlur={handlers.handleSearchBlur} data-api-unique-id='rawmateriallistview-r5f2bbc0e88ad251a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                  </div>
                  
                  <Select value={state.filters.filter_materialType || 'ALL'} onValueChange={v => handlers.handleFilterChange('filter_materialType', v === 'ALL' ? undefined : v)} data-api-unique-id='rawmateriallistview-r797d5f04761a07e9-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <SelectTrigger className="h-9 w-[160px] bg-background border-input" data-api-unique-id='rawmateriallistview-r0f91268fa6a45fec-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectValue placeholder="All Types" data-api-unique-id='rawmateriallistview-r7b1c03ed3d27f810-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='rawmateriallistview-r0cac3ad47e732064-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-r6c28f28d546297bb-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>All Types</SelectItem>
                      {state.filterOptions.material_types.map((t, index) => <SelectItem key={t} value={t} data-api-unique-id='rawmateriallistview-rc8602b012a95feb9-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  <Select value={state.filters.filter_supplierId || 'ALL'} onValueChange={v => handlers.handleFilterChange('filter_supplierId', v === 'ALL' ? undefined : v)} data-api-unique-id='rawmateriallistview-r9d6345ba0461d00c-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <SelectTrigger className="h-9 w-[180px] bg-background border-input" data-api-unique-id='rawmateriallistview-r07274e90f0fd11d5-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectValue placeholder="All Suppliers" data-api-unique-id='rawmateriallistview-r5a390a25b40d9df4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='rawmateriallistview-r37bd854e6fc5aa02-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-rc74d72385d5a90af-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>All Suppliers</SelectItem>
                      {state.filterOptions.suppliers.map((s, index) => <SelectItem key={s.supplier_id} value={s.supplier_id} data-api-unique-id='rawmateriallistview-rb09267a56759a1a9-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{s.supplier_name}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  <Select value={state.filters.filter_stockStatus || 'ALL'} onValueChange={v => handlers.handleFilterChange('filter_stockStatus', v === 'ALL' ? undefined : v as any)} data-api-unique-id='rawmateriallistview-r1d69e65fe8c86049-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <SelectTrigger className="h-9 w-[150px] bg-background border-input" data-api-unique-id='rawmateriallistview-r4beaaab774cd4450-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectValue placeholder="Stock Status" data-api-unique-id='rawmateriallistview-ree87d1605a354c7b-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='rawmateriallistview-rdbc801a38d3fdef6-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-r32edae6fe6b27886-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>All Status</SelectItem>
                      <SelectItem value="NORMAL" data-api-unique-id='rawmateriallistview-r371371607c769e1d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.STOCK_STATUS_LABELS['NORMAL']}</SelectItem>
                      <SelectItem value="LOW_STOCK" data-api-unique-id='rawmateriallistview-r9cf75d9df3e7fa78-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.STOCK_STATUS_LABELS['LOW_STOCK']}</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="ghost" className="h-9 px-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground" onClick={handlers.clearFilters} data-api-unique-id='rawmateriallistview-r23715da866ef88e3-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    Reset
                  </Button>
                </div>

                <div className="flex items-center gap-2" data-api-unique-id='rawmateriallistview-r9d7baf04a8eb8afe-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  <DropdownMenu data-api-unique-id='rawmateriallistview-r4c6c3eccda673164-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <DropdownMenuTrigger asChild data-api-unique-id='rawmateriallistview-rd5c3b1510abadca4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <Button variant="outline" size="sm" className="h-9 bg-background" data-api-unique-id='rawmateriallistview-rb72eea1eec2f794b-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                        <Columns className="mr-2 h-4 w-4" data-api-unique-id='rawmateriallistview-rbcc126aafc08ab5d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                        View
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[180px]" data-api-unique-id='rawmateriallistview-rfc7759c30cba44f0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      {(Object.keys(state.COLUMN_LABELS) as ColumnKey[]).map((key, index) => <DropdownMenuCheckboxItem key={key} checked={state.visibleColumns[key]} onCheckedChange={() => handlers.toggleColumn(key)} data-api-unique-id='rawmateriallistview-r66a4788b4451ae2f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                          {state.COLUMN_LABELS[key]}
                        </DropdownMenuCheckboxItem>)}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button variant="outline" size="sm" className="h-9 bg-background" onClick={handlers.handleExport} data-api-unique-id='rawmateriallistview-rccb99f843d7c9ee7-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <Download className="mr-2 h-4 w-4" data-api-unique-id='rawmateriallistview-r8b6044f54b3ce3cb-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    CSV
                  </Button>
                </div>
              </div>
            </div>

            {/* Table Area */}
            <div className="relative overflow-x-auto" data-api-unique-id='rawmateriallistview-r5dd56dad3d1ebec0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
              <Table data-api-unique-id='rawmateriallistview-r933406cb3d0168ba-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <TableHeader className="bg-muted/30" data-api-unique-id='rawmateriallistview-ra04da80b2ae06e41-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  <TableRow className="border-b border-border hover:bg-transparent" data-api-unique-id='rawmateriallistview-r6f69fba501a36afa-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    {state.visibleColumns.code && <TableHead className="py-3 text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-r0a19fea89f19beb5-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.code}</TableHead>}
                    {state.visibleColumns.type && <TableHead className="py-3 text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-rd8ad9f7f495a3583-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.type}</TableHead>}
                    {state.visibleColumns.supplier && <TableHead className="py-3 text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-rbedf77ea583439e5-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.supplier}</TableHead>}
                    {state.visibleColumns.price && <TableHead className="py-3 text-right text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-r0a4cb0e9b8cfe1ed-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.price}</TableHead>}
                    {state.visibleColumns.stock && <TableHead className="py-3 text-right text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-r84349690a52f95bd-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.stock}</TableHead>}
                    {state.visibleColumns.threshold && <TableHead className="py-3 text-right text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-r899d7d4113c81177-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.threshold}</TableHead>}
                    {state.visibleColumns.value && <TableHead className="py-3 text-right text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-r303d613a0f62f7d4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.value}</TableHead>}
                    {state.visibleColumns.status && <TableHead className="py-3 text-center text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-rb2ae3f40acc01ecb-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.COLUMN_LABELS.status}</TableHead>}
                    {state.visibleColumns.actions && <TableHead className="py-3 text-right text-xs font-bold uppercase tracking-wider" data-api-unique-id='rawmateriallistview-rbb0dcabd628f3056-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>Action</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='rawmateriallistview-re124fd8eac3beb4f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  {state.isLoading ? <TableRow data-api-unique-id='rawmateriallistview-r406cbe12ae5beb6f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <TableCell colSpan={9} className="h-64 text-center" data-api-unique-id='rawmateriallistview-r79f02f15ccf5acdc-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground" data-api-unique-id='rawmateriallistview-r046e6470c741230a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                          <RefreshCw className="h-8 w-8 animate-spin" data-api-unique-id='rawmateriallistview-r89a1370a6c6a27b7-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                          <p className="font-medium" data-api-unique-id='rawmateriallistview-ra4095bfb1552db29-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>Acquiring live inventory data...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.listData.length === 0 ? <TableRow data-api-unique-id='rawmateriallistview-r1437ebdf805a5c30-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <TableCell colSpan={9} className="h-64 text-center" data-api-unique-id='rawmateriallistview-r98a7b23085d8849f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground" data-api-unique-id='rawmateriallistview-r51c44ff091865cce-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                          <Search className="h-10 w-10 opacity-20" data-api-unique-id='rawmateriallistview-r8e1b72e6d2a91c39-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                          <p data-api-unique-id='rawmateriallistview-r3fc09d3990286621-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>No material assets match your criteria</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.listData.map((item, index) => <TableRow key={item.rawmaterial_id} className="group border-b border-border transition-colors hover:bg-muted/30" data-api-unique-id='rawmateriallistview-r3057e986f5697460-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                        {state.visibleColumns.code && <TableCell className="py-3" data-api-unique-id='rawmateriallistview-rcdde7b5f45a50cb3-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            <div className="flex flex-col gap-0.5" data-api-unique-id='rawmateriallistview-r325cbf5c947d1b0d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                              <span className="font-semibold leading-tight line-clamp-1" data-api-unique-id='rawmateriallistview-rfff1140b4d62c75f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.rawmaterial_name}</span>
                              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-tight" data-api-unique-id='rawmateriallistview-rf924cf617aed7db1-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.rawmaterial_materialCode}</span>
                            </div>
                          </TableCell>}
                        {state.visibleColumns.type && <TableCell className="py-3 text-sm text-muted-foreground" data-api-unique-id='rawmateriallistview-r5a8372c1602fea12-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.rawmaterial_materialType}</TableCell>}
                        {state.visibleColumns.supplier && <TableCell className="py-3 text-sm text-muted-foreground" data-api-unique-id='rawmateriallistview-re7d2a73cff1ef84a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.supplier?.supplier_name || '-'}</TableCell>}
                        {state.visibleColumns.price && <TableCell className="py-3 text-right font-mono text-sm" data-api-unique-id='rawmateriallistview-r24c1fb6945e0a7b0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            ${item.rawmaterial_unitPrice.toFixed(2)}
                          </TableCell>}
                        {state.visibleColumns.stock && <TableCell className="py-3 text-right font-mono text-sm" data-api-unique-id='rawmateriallistview-r9927446c38954a53-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            <span className="font-bold text-foreground" data-api-unique-id='rawmateriallistview-rfc9b0d15d745e523-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.rawmaterial_quantity.toFixed(3)}</span>
                            <span className="ml-1 text-[10px] text-muted-foreground uppercase" data-api-unique-id='rawmateriallistview-r35963d910ed59da8-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>{item.rawmaterial_measurementUnit}</span>
                          </TableCell>}
                        {state.visibleColumns.threshold && <TableCell className="py-3 text-right font-mono text-xs text-muted-foreground" data-api-unique-id='rawmateriallistview-r098941e0ec36613e-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            {item.rawmaterial_lowStockThreshold.toFixed(3)}
                          </TableCell>}
                        {state.visibleColumns.value && <TableCell className="py-3 text-right font-mono font-bold text-sm text-primary" data-api-unique-id='rawmateriallistview-r4bbe22c609f5c9bc-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            ${item.rawmaterial_totalValue.toFixed(2)}
                          </TableCell>}
                        {state.visibleColumns.status && <TableCell className="py-3 text-center" data-api-unique-id='rawmateriallistview-rb390960a8a51de8f-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            <Badge className={`
                                rounded-full border-none px-2 py-0 text-[10px] font-bold uppercase
                                ${item.rawmaterial_stockStatus === 'LOW_STOCK' ? "bg-destructive text-destructive-foreground hover:bg-destructive" : "bg-emerald-500 text-white hover:bg-emerald-600"}
                              `} data-api-unique-id='rawmateriallistview-r62440aa20e27effe-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                              {state.STOCK_STATUS_LABELS[item.rawmaterial_stockStatus]}
                            </Badge>
                          </TableCell>}
                        {state.visibleColumns.actions && <TableCell className="py-3 text-right" data-api-unique-id='rawmateriallistview-r90261b4a0fb7edfa-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                            <div className="flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100" data-api-unique-id='rawmateriallistview-r4acff7d00223ebfb-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-accent-foreground" onClick={() => handlers.navigateToDetail(item.rawmaterial_id)} data-api-unique-id='rawmateriallistview-ra0bb36db6350e96a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                                <Eye className="h-4 w-4" data-api-unique-id='rawmateriallistview-r3e27e61ecebe8a2c-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1' />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-primary" onClick={() => handlers.navigateToEdit(item.rawmaterial_id)} data-api-unique-id='rawmateriallistview-r2e7f2fd0ad00fa22-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                                <Edit3 className="h-4 w-4" data-api-unique-id='rawmateriallistview-rd1761bf51e98964d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1' />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-emerald-500" onClick={() => handlers.navigateToPurchaseMaterial(item.rawmaterial_id)} data-api-unique-id='rawmateriallistview-r74b4e3258de37540-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1'>
                                <ShoppingCart className="h-4 w-4" data-api-unique-id='rawmateriallistview-r166423f6379f3491-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' data-api-in-loop='1' />
                              </Button>
                            </div>
                          </TableCell>}
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Footer */}
            <div className="bg-muted/20 border-t border-border p-4" data-controller-name="Pagination Footer" data-api-unique-id='rawmateriallistview-refbfe587c654235c-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='rawmateriallistview-r45d45b1bc93ca076-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                <div className="text-xs text-muted-foreground" data-api-unique-id='rawmateriallistview-r0a30093b47bb8025-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  Showing <span className="font-semibold text-foreground" data-api-unique-id='rawmateriallistview-r3e38cca22d3a60ec-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.totalCount === 0 ? 0 : (state.filters.page! - 1) * state.filters.page_size! + 1}</span> to <span className="font-semibold text-foreground" data-api-unique-id='rawmateriallistview-ra7a16658ffc52114-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{Math.min(state.filters.page! * state.filters.page_size!, state.totalCount)}</span> of <span className="font-semibold text-foreground" data-api-unique-id='rawmateriallistview-r52d2dd72b5db9ee4-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>{state.totalCount}</span> materials
                </div>
                
                <div className="flex items-center gap-4" data-api-unique-id='rawmateriallistview-r819f1953150dbc13-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                  <div className="flex items-center gap-2" data-api-unique-id='rawmateriallistview-r6d522c092a5d7784-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground" data-api-unique-id='rawmateriallistview-rd28942109e0e2fe0-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>Limit:</span>
                    <Select value={state.filters.page_size?.toString()} onValueChange={v => handlers.handleFilterChange('page_size', parseInt(v, 10))} data-api-unique-id='rawmateriallistview-rd87fec3bcbe8b532-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <SelectTrigger className="h-8 w-[70px] bg-background text-xs" data-api-unique-id='rawmateriallistview-rb9d867fa1ae59258-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                        <SelectValue data-api-unique-id='rawmateriallistview-r7852a080ddd48c4b-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm" data-api-unique-id='rawmateriallistview-rc7c0507d97500c8d-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                        <SelectItem value="10" data-api-unique-id='rawmateriallistview-rfdcc1c4041e24c9a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>10</SelectItem>
                        <SelectItem value="20" data-api-unique-id='rawmateriallistview-rf8d390adda55de75-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>20</SelectItem>
                        <SelectItem value="50" data-api-unique-id='rawmateriallistview-r060016e0b5d4a035-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center gap-1" data-api-unique-id='rawmateriallistview-r19ec44eb99ef40e1-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-background" disabled={state.filters.page === 1} onClick={() => handlers.handleFilterChange('page', state.filters.page! - 1)} data-api-unique-id='rawmateriallistview-r2b491be7ff2a26f6-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <ChevronLeft className="h-4 w-4" data-api-unique-id='rawmateriallistview-r99b4edb1a2a2360a-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    </Button>
                    <div className="flex h-8 min-w-[32px] items-center justify-center rounded-md border border-border bg-background px-2 text-xs font-bold" data-api-unique-id='rawmateriallistview-r5c52ff777ccce1cf-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      {state.filters.page}
                    </div>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-background" disabled={state.filters.page! * state.filters.page_size! >= state.totalCount} onClick={() => handlers.handleFilterChange('page', state.filters.page! + 1)} data-api-unique-id='rawmateriallistview-rfdbbae32d9e8dff1-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView'>
                      <ChevronRight className="h-4 w-4" data-api-unique-id='rawmateriallistview-rb1098361457ff316-s3897697833' data-api-unique-page-name='src/backend/components/RawMaterialListView' />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;
};