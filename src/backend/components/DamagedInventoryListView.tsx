'use client';

import React from 'react';
import type { InventoryItemType } from '@/backend/actions/DamagedInventoryList';
import type { DamagedInventoryListState, DamagedInventoryListHandlers } from '@/backend/hooks/useDamagedInventoryList';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Search, Filter, Plus, Eye, Calendar, TrendingDown, Package, FileWarning, XCircle, RefreshCw, LayoutDashboard, ClipboardList } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: DamagedInventoryListState;
  handlers: DamagedInventoryListHandlers;
}
export const DamagedInventoryListView = ({
  state,
  handlers
}: Props) => {
  const {
    filterForm,
    page,
    pageSize,
    loading,
    data,
    total,
    kpis,
    employeeOptions,
    viewingRecord,
    ITEM_TYPE_LABELS
  } = state;
  const {
    handleFilterChange,
    applyFilters,
    clearFilters,
    handleRecordDamage,
    setViewingRecord,
    setPage,
    setPageSize
  } = handlers;
  return <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/10" data-api-unique-id='damagedinventorylistview-rb4881669f4908c1b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
      {/* 1. Page Header Module */}
      <section className="w-full border-b border-border bg-white" data-controller-name="Inventory Header" data-api-unique-id='damagedinventorylistview-r174fe4f6944f847f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='damagedinventorylistview-r69eaaeaf96f63a2d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='damagedinventorylistview-ra6197bd2d75475ce-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <div className="space-y-1" data-api-unique-id='damagedinventorylistview-r0d35e5ba444ca5a8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <Breadcrumb className="mb-2" data-api-unique-id='damagedinventorylistview-r78ac99b475279649-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <BreadcrumbList data-api-unique-id='damagedinventorylistview-r2da225939392c721-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <BreadcrumbItem data-api-unique-id='damagedinventorylistview-r5f7756237639bcdd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <span className="text-muted-foreground text-xs uppercase tracking-wider font-bold" data-api-unique-id='damagedinventorylistview-r26adce7a7f8213cd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Inventory</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator data-api-unique-id='damagedinventorylistview-r5b7ac20d097086fa-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  <BreadcrumbItem data-api-unique-id='damagedinventorylistview-rbd91aa32339571f1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <BreadcrumbPage className="text-primary text-xs uppercase tracking-wider font-bold" data-api-unique-id='damagedinventorylistview-r9c93217124fd4ef9-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Damaged Records</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-3xl font-display font-bold tracking-tight text-foreground flex items-center gap-3" data-api-unique-id='damagedinventorylistview-r45b51458e5175060-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <ClipboardList className="w-8 h-8 text-primary" data-api-unique-id='damagedinventorylistview-r404dc77ea0c4a719-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                Damaged Inventory
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='damagedinventorylistview-r6efe7065ff1e6a00-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                Advanced tracking and financial loss mitigation for warehouse materials and finished products.
              </p>
            </div>
            <Button onClick={handleRecordDamage} className="bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-6 shadow-sm flex-shrink-0" data-api-unique-id='damagedinventorylistview-r143e1d5e3ec222b2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <Plus className="w-4 h-4 mr-2" data-api-unique-id='damagedinventorylistview-r00c4dbf851bd6f81-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
              <span className="font-semibold" data-api-unique-id='damagedinventorylistview-rca7a7af2ba70e946-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Record Damage</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. KPI Summary Module */}
      <section className="w-full py-8 bg-slate-50/50" data-controller-name="Financial KPIs" data-api-unique-id='damagedinventorylistview-r74032ee5df3abaa1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
        <div className="container mx-auto px-8" data-api-unique-id='damagedinventorylistview-rb2b9162b827a50b4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='damagedinventorylistview-rddc67ebcb53226ce-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <Card className="border-border shadow-xs border-l-4 border-l-destructive overflow-hidden" data-api-unique-id='damagedinventorylistview-r11441ef388147082-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <CardContent className="p-6" data-api-unique-id='damagedinventorylistview-re1d69bc1e047a45b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="flex items-center justify-between" data-api-unique-id='damagedinventorylistview-r562a036ece28370e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div className="space-y-1" data-api-unique-id='damagedinventorylistview-rc9e022ae4cb8231e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em]" data-api-unique-id='damagedinventorylistview-r69b16cf73f101e7c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Cost Impact</p>
                    <h3 className="text-2xl font-display font-bold text-foreground" data-api-unique-id='damagedinventorylistview-rda43fbdae297186a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      ${kpis?.totalCostImpact?.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) || '0.00'}
                    </h3>
                  </div>
                  <div className="p-2.5 bg-destructive/10 rounded-md" data-api-unique-id='damagedinventorylistview-r5fb8db9570ebadc2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <TrendingDown className="w-5 h-5 text-destructive" data-api-unique-id='damagedinventorylistview-r4b5daa8dc6b5efc9-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs border-l-4 border-l-primary overflow-hidden" data-api-unique-id='damagedinventorylistview-r3b3a72ff42c2a15b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <CardContent className="p-6" data-api-unique-id='damagedinventorylistview-rd48de37ead6f7e1b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="flex items-center justify-between" data-api-unique-id='damagedinventorylistview-r1c0599b029d80b67-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div className="space-y-1" data-api-unique-id='damagedinventorylistview-rfc78aa5335ee9e05-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em]" data-api-unique-id='damagedinventorylistview-r145dc9526a8f2776-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Quantity Lost</p>
                    <h3 className="text-2xl font-display font-bold text-foreground" data-api-unique-id='damagedinventorylistview-r38eb89216c43b64a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      {kpis?.totalQuantityLost?.toLocaleString(undefined, {
                      minimumFractionDigits: 3,
                      maximumFractionDigits: 3
                    }) || '0.000'}
                    </h3>
                  </div>
                  <div className="p-2.5 bg-primary/10 rounded-md" data-api-unique-id='damagedinventorylistview-r75e79eb08c6669cd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <Package className="w-5 h-5 text-primary" data-api-unique-id='damagedinventorylistview-ree73b059d5beb587-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs border-l-4 border-l-amber-500 overflow-hidden" data-api-unique-id='damagedinventorylistview-r1e9dc04647dd3f1a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <CardContent className="p-6" data-api-unique-id='damagedinventorylistview-r1e6f5eb26a25024d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="flex items-center justify-between" data-api-unique-id='damagedinventorylistview-r2120348d085b73d4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div className="space-y-1" data-api-unique-id='damagedinventorylistview-rbe5613d87fde0134-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.15em]" data-api-unique-id='damagedinventorylistview-rf2cfbdf2c8485a3b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Incident Count</p>
                    <h3 className="text-2xl font-display font-bold text-foreground" data-api-unique-id='damagedinventorylistview-r451fff10de5441ca-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      {kpis?.incidentCount || 0}
                    </h3>
                  </div>
                  <div className="p-2.5 bg-amber-500/10 rounded-md" data-api-unique-id='damagedinventorylistview-r670238bb3ec015e4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <FileWarning className="w-5 h-5 text-amber-600" data-api-unique-id='damagedinventorylistview-rfdd878aebbb4be55-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Filter Module */}
      <section className="w-full pb-8" data-controller-name="Filter Matrix" data-api-unique-id='damagedinventorylistview-r3e568f5b0675317c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
        <div className="container mx-auto px-8" data-api-unique-id='damagedinventorylistview-rd4d1e507f6111e27-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
          <Card className="border-border bg-white shadow-sm" data-api-unique-id='damagedinventorylistview-r0d5682ffa1576248-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <CardContent className="p-4" data-api-unique-id='damagedinventorylistview-r682f52493076f368-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <div className="flex flex-wrap gap-4 items-end" data-api-unique-id='damagedinventorylistview-rf9ca241ce8ad5742-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="flex-1 min-w-[280px] space-y-1.5" data-api-unique-id='damagedinventorylistview-rc3fff16c8fea312b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1" data-api-unique-id='damagedinventorylistview-r561756721cde9170-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Search Keywords</label>
                  <Input className="h-9 bg-slate-50 border-input focus:ring-1 focus:ring-primary px-3" placeholder="Search damage code, SKU or item name..." value={filterForm.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} data-api-unique-id='damagedinventorylistview-r7202c71dadc114eb-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                </div>

                <div className="w-[180px] space-y-1.5 flex-shrink-0" data-api-unique-id='damagedinventorylistview-rd4bafef5800183c9-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1" data-api-unique-id='damagedinventorylistview-r17c199e66414467f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Type</label>
                  <Select value={filterForm.itemType} onValueChange={val => handleFilterChange('itemType', val)} data-api-unique-id='damagedinventorylistview-rd0cbbf732e878b71-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <SelectTrigger className="h-9 bg-slate-50 border-input" data-api-unique-id='damagedinventorylistview-rd073de84faedb2f4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <SelectValue placeholder="All Categories" data-api-unique-id='damagedinventorylistview-r2930ea4ea9d96f39-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='damagedinventorylistview-r17c614c3e3868317-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <SelectItem className="rounded-sm" value="ALL" data-api-unique-id='damagedinventorylistview-r7b1fca155bdf6043-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>All Categories</SelectItem>
                      <SelectItem className="rounded-sm" value="RAW_MATERIAL" data-api-unique-id='damagedinventorylistview-rc449933576d56345-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{ITEM_TYPE_LABELS.RAW_MATERIAL}</SelectItem>
                      <SelectItem className="rounded-sm" value="FINAL_PRODUCT" data-api-unique-id='damagedinventorylistview-r647a5c3c3d98b7c5-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{ITEM_TYPE_LABELS.FINAL_PRODUCT}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[200px] space-y-1.5 flex-shrink-0" data-api-unique-id='damagedinventorylistview-rf962911123b98d1e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1" data-api-unique-id='damagedinventorylistview-ra7bec70d462bc56c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Employee</label>
                  <Select value={filterForm.responsibleEmployeeId} onValueChange={val => handleFilterChange('responsibleEmployeeId', val)} data-api-unique-id='damagedinventorylistview-r20e9c836749fc7d8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <SelectTrigger className="h-9 bg-slate-50 border-input" data-api-unique-id='damagedinventorylistview-r9b16ae2adf270d22-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <SelectValue placeholder="All Personnel" data-api-unique-id='damagedinventorylistview-r88019397aaba45b4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='damagedinventorylistview-rc94fd529969846ec-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <SelectItem className="rounded-sm" value="ALL" data-api-unique-id='damagedinventorylistview-r4013b8c41c58b772-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>All Personnel</SelectItem>
                      {employeeOptions.map((emp, index) => <SelectItem key={emp.id} value={emp.id} className="rounded-sm" data-api-unique-id='damagedinventorylistview-re23967dd5308fef1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' data-api-bind-info={`employeeOptions-${index}-fullName`} data-api-map-var-name='emp'>
                          {emp.fullName}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[150px] space-y-1.5 flex-shrink-0" data-api-unique-id='damagedinventorylistview-r6a5496539d509d34-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1" data-api-unique-id='damagedinventorylistview-r7d2937e4f6de7c40-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Start Date</label>
                  <Input type="date" className="h-9 bg-slate-50 border-input px-3" value={filterForm.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='damagedinventorylistview-r3aa42d2240ac7eea-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                </div>

                <div className="w-[150px] space-y-1.5 flex-shrink-0" data-api-unique-id='damagedinventorylistview-rcae9caa77c81311a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1" data-api-unique-id='damagedinventorylistview-r2584e72ceab76fe2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>End Date</label>
                  <Input type="date" className="h-9 bg-slate-50 border-input px-3" value={filterForm.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='damagedinventorylistview-ree9009e88ea50176-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                </div>

                <div className="flex gap-2 flex-shrink-0" data-api-unique-id='damagedinventorylistview-r46aad19dd41807c6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <Button onClick={applyFilters} className="bg-primary text-primary-foreground h-9 px-4 hover:bg-primary/90 font-medium" data-api-unique-id='damagedinventorylistview-r042402d51294b986-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <Search className="w-3.5 h-3.5 mr-2" data-api-unique-id='damagedinventorylistview-r30c675b8010055df-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' /> Apply
                  </Button>
                  <Button variant="secondary" onClick={clearFilters} className="bg-white hover:bg-slate-50 text-foreground h-9 px-4 border border-border font-medium" data-api-unique-id='damagedinventorylistview-r569ae337105219e8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <RefreshCw className="w-3.5 h-3.5 mr-2" data-api-unique-id='damagedinventorylistview-r939f18d3db000f3b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' /> Reset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. Data Matrix Module */}
      <section className="w-full pb-12" data-controller-name="Inventory Records" data-api-unique-id='damagedinventorylistview-r376c8224595969f1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
        <div className="container mx-auto px-8" data-api-unique-id='damagedinventorylistview-r9d59cf16c85ab7be-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
          <Card className="border-border shadow-md bg-white overflow-hidden rounded-lg" data-api-unique-id='damagedinventorylistview-r0ffe60ae20fcc3d2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <CardContent className="p-0" data-api-unique-id='damagedinventorylistview-rff395ca46604c82b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <div className="relative overflow-x-auto" data-api-unique-id='damagedinventorylistview-r1ad32ed365276302-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <Table data-api-unique-id='damagedinventorylistview-r970f489b183bc5f8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <TableHeader className="bg-slate-50 border-b border-border" data-api-unique-id='damagedinventorylistview-r80a6349b2f8af21d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <TableRow className="hover:bg-transparent" data-api-unique-id='damagedinventorylistview-r39a697b6e6ac8c9e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <TableHead className="w-[140px] text-[10px] uppercase font-bold text-muted-foreground py-4 px-6" data-api-unique-id='damagedinventorylistview-r05478dd5b525f6d2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Record ID</TableHead>
                      <TableHead className="min-w-[200px] text-[10px] uppercase font-bold text-muted-foreground py-4 px-6" data-api-unique-id='damagedinventorylistview-rb63d54aa98b3555f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Inventory Item</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground py-4 px-6 text-center" data-api-unique-id='damagedinventorylistview-r20a4a95386ec6b66-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Type</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground py-4 px-6 text-right" data-api-unique-id='damagedinventorylistview-rb7e008aafe433907-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Qty Lost</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground py-4 px-6 text-right" data-api-unique-id='damagedinventorylistview-r9b0db2f6e21cc134-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Cost Loss</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground py-4 px-6" data-api-unique-id='damagedinventorylistview-r541499453078fe0b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Personnel</TableHead>
                      <TableHead className="text-right text-[10px] uppercase font-bold text-muted-foreground py-4 px-6" data-api-unique-id='damagedinventorylistview-r8bb66e1008665744-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='damagedinventorylistview-re92691cc31fd5159-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    {loading ? <TableRow data-api-unique-id='damagedinventorylistview-rae6593e20e852ee8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <TableCell colSpan={7} className="h-72 text-center" data-api-unique-id='damagedinventorylistview-r021fe399655007f3-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                          <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='damagedinventorylistview-r33f9b2294edafdf3-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                            <RefreshCw className="w-6 h-6 text-primary animate-spin" data-api-unique-id='damagedinventorylistview-r9a84b6a06223a09a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                            <span className="text-muted-foreground font-medium text-sm" data-api-unique-id='damagedinventorylistview-r366d79a036d47e0d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Processing Inventory Data...</span>
                          </div>
                        </TableCell>
                      </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='damagedinventorylistview-r40c3e06d411dfb5e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <TableCell colSpan={7} className="h-72 text-center" data-api-unique-id='damagedinventorylistview-r51f9e1ef9a86c9a1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                          <div className="flex flex-col items-center justify-center gap-4 grayscale opacity-40" data-api-unique-id='damagedinventorylistview-r5ac202ea707a7163-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                            <XCircle className="w-12 h-12" data-api-unique-id='damagedinventorylistview-r6ab82e0bc039fe37-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                            <div className="space-y-1" data-api-unique-id='damagedinventorylistview-r9ce500c9d966861f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                              <p className="font-bold text-foreground" data-api-unique-id='damagedinventorylistview-r12e545e2ba5716ee-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>No Records Found</p>
                              <p className="text-xs text-muted-foreground" data-api-unique-id='damagedinventorylistview-rc2da30227e51f5d0-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Adjust your filters to see more results.</p>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow> : data.map((row, index) => <TableRow key={row.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-all group" data-api-unique-id='damagedinventorylistview-r354d6bdacec1a8f4-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                        <TableCell className="px-6 py-4" data-api-unique-id='damagedinventorylistview-re5eb513755efc473-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='damagedinventorylistview-rd358d46002c703ee-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                            <span className="font-mono text-xs font-bold text-foreground group-hover:text-primary transition-colors" data-api-unique-id='damagedinventorylistview-r25f09990c84898eb-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-damageCode`} data-api-map-var-name='row'>{row.damageCode}</span>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-medium" data-api-unique-id='damagedinventorylistview-r01df5e5c36c4155f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                              <Calendar className="w-3 h-3" data-api-unique-id='damagedinventorylistview-rf8a027b579711dec-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' /> {new Date(row.damageDate).toLocaleDateString()}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4" data-api-unique-id='damagedinventorylistview-ra994be4236bc5fa6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='damagedinventorylistview-rfead6efeda9da042-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                            <span className="text-sm font-bold text-foreground line-clamp-1" data-api-unique-id='damagedinventorylistview-rff011337c3fe6186-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-itemName`} data-api-map-var-name='row'>{row.itemName}</span>
                            <span className="text-[10px] text-muted-foreground font-mono bg-slate-100 w-fit px-1.5 py-0.5 rounded" data-api-unique-id='damagedinventorylistview-r94148f6b4bebc257-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' data-api-bind-info={`data-${index}-itemCode`} data-api-map-var-name='row'>{row.itemCode}</span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-center" data-api-unique-id='damagedinventorylistview-r6dbd02d4b62f33c1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          <Badge variant="outline" className={`rounded-sm text-[9px] uppercase font-bold tracking-tighter h-5 px-1.5 ${row.itemType === 'RAW_MATERIAL' ? 'border-sky-200 text-sky-700 bg-sky-50' : 'border-indigo-200 text-indigo-700 bg-indigo-50'}`} data-api-unique-id='damagedinventorylistview-rbc3ceff1f59ebdc2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                            {ITEM_TYPE_LABELS[row.itemType as InventoryItemType] || row.itemType}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right font-mono text-xs font-semibold text-slate-600" data-api-unique-id='damagedinventorylistview-rdf4474ce4458643c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          {row.quantityLost?.toFixed(3)}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right font-mono text-xs font-bold text-destructive" data-api-unique-id='damagedinventorylistview-r4792bfd514d53758-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          -${row.costImpact?.toFixed(2)}
                        </TableCell>
                        <TableCell className="px-6 py-4" data-api-unique-id='damagedinventorylistview-rbddaefd2c9ba0c64-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          <span className="text-xs font-bold text-slate-700" data-api-unique-id='damagedinventorylistview-rf1c10c9bf204b226-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>{row.responsibleEmployeeName || '—'}</span>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right" data-api-unique-id='damagedinventorylistview-r80ac65744ceeb2f9-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                          <Button variant="outline" size="sm" onClick={() => setViewingRecord(row)} className="bg-white text-slate-700 hover:bg-primary hover:text-primary-foreground border-slate-200 h-8 px-3 transition-colors" data-api-unique-id='damagedinventorylistview-r0cee72d8aa2e659d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>
                            <Eye className="w-3.5 h-3.5 mr-1.5" data-api-unique-id='damagedinventorylistview-rb92c8883e9464140-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1' /> 
                            <span className="text-[11px] font-bold" data-api-unique-id='damagedinventorylistview-rac922f4df40e900b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' data-api-in-loop='1'>Review</span>
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Module */}
              <div className="flex flex-col sm:flex-row items-center justify-between px-8 py-4 bg-slate-50 border-t border-border gap-4" data-api-unique-id='damagedinventorylistview-rd06aa960aae3facd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="flex items-center gap-6" data-api-unique-id='damagedinventorylistview-r3be9381de87f3942-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div className="flex flex-col" data-api-unique-id='damagedinventorylistview-rae9ba07e16a3ac24-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='damagedinventorylistview-r9890cfd7b0815975-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Total Dataset</span>
                    <span className="text-sm text-foreground font-bold" data-api-unique-id='damagedinventorylistview-r4ba3f5ee80af2538-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{total} <span className="text-muted-foreground font-normal" data-api-unique-id='damagedinventorylistview-r7d828d06b690aafb-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>items recorded</span></span>
                  </div>
                  <div className="h-8 w-[1px] bg-slate-200 hidden sm:block" data-api-unique-id='damagedinventorylistview-r4f3be01dc026ca91-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  <div className="flex items-center gap-3" data-api-unique-id='damagedinventorylistview-r766419f327e81cdc-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='damagedinventorylistview-r93c28911f4b33cb0-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Page View</span>
                    <Select value={pageSize.toString()} onValueChange={val => {
                    setPageSize(Number(val));
                    setPage(1);
                  }} data-api-unique-id='damagedinventorylistview-r8da5eba57da0c3fd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <SelectTrigger className="h-8 w-[100px] bg-white border-slate-200 text-xs font-bold" data-api-unique-id='damagedinventorylistview-r5d71efc09ee7f08c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <SelectValue data-api-unique-id='damagedinventorylistview-r574dde080a82ada8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm" data-api-unique-id='damagedinventorylistview-r3ce72a7697c3638c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <SelectItem className="rounded-sm text-xs" value="10" data-api-unique-id='damagedinventorylistview-rb920421dc5de24d2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>10 Rows</SelectItem>
                        <SelectItem className="rounded-sm text-xs" value="20" data-api-unique-id='damagedinventorylistview-r341e592ab8babb5c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>20 Rows</SelectItem>
                        <SelectItem className="rounded-sm text-xs" value="50" data-api-unique-id='damagedinventorylistview-r515dda1a66a26494-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>50 Rows</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center gap-4" data-api-unique-id='damagedinventorylistview-rb3dc6b10b8373df7-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorylistview-r1f1acd3f3431be37-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    Record <span className="text-primary" data-api-unique-id='damagedinventorylistview-r7682c96dc54a86b1-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)}</span>
                  </span>
                  <div className="flex items-center gap-1" data-api-unique-id='damagedinventorylistview-r2f9b832069abc19d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-white border-slate-200 disabled:opacity-30" disabled={page <= 1 || loading} onClick={() => setPage(p => Math.max(1, (typeof p === 'number' ? p : 1) - 1))} data-api-unique-id='damagedinventorylistview-r3ca459a03f66480b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <ChevronLeft className="w-4 h-4" data-api-unique-id='damagedinventorylistview-rad33dd87ee734633-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                    </Button>
                    <div className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-600" data-api-unique-id='damagedinventorylistview-r6cf6ac708ce4bbb2-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      {page} / {Math.ceil(total / pageSize)}
                    </div>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-white border-slate-200 disabled:opacity-30" disabled={page * pageSize >= total || loading} onClick={() => setPage(p => (typeof p === 'number' ? p : 1) + 1)} data-api-unique-id='damagedinventorylistview-rcdb9c536efb1735f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <ChevronRight className="w-4 h-4" data-api-unique-id='damagedinventorylistview-rd1d95a6025e58b31-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Record Details Dialog */}
      <Dialog open={!!viewingRecord} onOpenChange={open => !open && setViewingRecord(null)} data-api-unique-id='damagedinventorylistview-rded51c8dc274836c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
        <DialogContent className="max-w-3xl bg-white border-border p-0 overflow-auto max-h-[90vh] shadow-2xl rounded-lg" data-api-unique-id='damagedinventorylistview-r620a9bf9e81b36bb-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
          <DialogHeader className="px-8 py-6 border-b border-border bg-slate-50" data-api-unique-id='damagedinventorylistview-r8ff4a8e28e31d040-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <div className="flex items-center gap-4" data-api-unique-id='damagedinventorylistview-rb2bf9ca1babb403d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm" data-api-unique-id='damagedinventorylistview-rc7ddc2c6aed4561a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <LayoutDashboard className="w-6 h-6 text-primary" data-api-unique-id='damagedinventorylistview-r007ef3674299f677-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
              </div>
              <div className="space-y-0.5" data-api-unique-id='damagedinventorylistview-r148115f0817fa6be-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <DialogTitle className="text-xl font-display font-bold text-foreground" data-api-unique-id='damagedinventorylistview-r5a415daecb7c8680-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Damage Verification Report</DialogTitle>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider" data-api-unique-id='damagedinventorylistview-rc1a1b3b56a3b0c48-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>System ID: {viewingRecord?.damageCode}</p>
              </div>
            </div>
          </DialogHeader>
          
          {viewingRecord && <div className="p-8 space-y-8" data-api-unique-id='damagedinventorylistview-rf16e9b689d67ae74-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10" data-api-unique-id='damagedinventorylistview-rfa610898711f764f-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <div className="space-y-6" data-api-unique-id='damagedinventorylistview-rd97206af4100c77d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div data-api-unique-id='damagedinventorylistview-r65a3ffd3fe9beb67-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold uppercase text-primary mb-3 tracking-[0.2em] flex items-center gap-2" data-api-unique-id='damagedinventorylistview-r1adbb9749a1f391e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <span className="w-4 h-[1px] bg-primary" data-api-unique-id='damagedinventorylistview-ra2f0f88562c19345-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                      Incident Summary
                    </p>
                    <div className="space-y-3 bg-slate-50/80 p-4 rounded-lg border border-slate-100" data-api-unique-id='damagedinventorylistview-r68b9e32e93db8046-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <div className="flex justify-between items-center text-sm py-1 border-b border-slate-200/50" data-api-unique-id='damagedinventorylistview-r7689ce766ef379aa-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <span className="text-muted-foreground font-medium" data-api-unique-id='damagedinventorylistview-rcd56bd9248076fa9-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Record Date</span>
                        <span className="font-bold text-foreground" data-api-unique-id='damagedinventorylistview-rba57391538766570-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{new Date(viewingRecord.damageDate).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm py-1 border-b border-slate-200/50" data-api-unique-id='damagedinventorylistview-r2e0091e913a663cb-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <span className="text-muted-foreground font-medium" data-api-unique-id='damagedinventorylistview-rcd4e2b5bd5148625-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Categorization</span>
                        <Badge variant="outline" className="rounded-sm bg-white text-[10px] font-bold px-2 py-0 border-slate-300" data-api-unique-id='damagedinventorylistview-rc822f5f53c4d65fc-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                          {ITEM_TYPE_LABELS[viewingRecord.itemType as InventoryItemType]}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm py-1" data-api-unique-id='damagedinventorylistview-r40ce7a5c7851ab9e-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <span className="text-muted-foreground font-medium" data-api-unique-id='damagedinventorylistview-rf50e8ca6d018f2dd-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Reporting Officer</span>
                        <span className="font-bold text-foreground" data-api-unique-id='damagedinventorylistview-r9062ed6b03dd8b10-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{viewingRecord.responsibleEmployeeName || 'Not Assigned'}</span>
                      </div>
                    </div>
                  </div>

                  <div data-api-unique-id='damagedinventorylistview-rdea23c96fd1a3c3a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold uppercase text-destructive mb-3 tracking-[0.2em] flex items-center gap-2" data-api-unique-id='damagedinventorylistview-r3a580e5b223a533a-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <span className="w-4 h-[1px] bg-destructive" data-api-unique-id='damagedinventorylistview-r0d9a77ef73b233cc-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                      Financial Audit
                    </p>
                    <div className="grid grid-cols-2 gap-4" data-api-unique-id='damagedinventorylistview-r4c01e1211314b8ec-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <div className="p-4 bg-white border border-slate-100 rounded-lg shadow-xs" data-api-unique-id='damagedinventorylistview-r5b2fe34b7d88f105-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1" data-api-unique-id='damagedinventorylistview-rda1e6afa342c59f8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Stock Vol.</p>
                        <p className="text-lg font-display font-bold text-primary" data-api-unique-id='damagedinventorylistview-re09f15ca0daa0493-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{viewingRecord.quantityLost.toFixed(3)} U</p>
                      </div>
                      <div className="p-4 bg-white border border-slate-100 rounded-lg shadow-xs" data-api-unique-id='damagedinventorylistview-r5a540599f41eaad6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1" data-api-unique-id='damagedinventorylistview-rca8ee5f0a184a57d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>Loss Value</p>
                        <p className="text-lg font-display font-bold text-destructive" data-api-unique-id='damagedinventorylistview-ra1e3cd36ea0ddb01-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>${viewingRecord.costImpact.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6" data-api-unique-id='damagedinventorylistview-r7682b0846173c022-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <div data-api-unique-id='damagedinventorylistview-r3cc756d960aea967-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                    <p className="text-[10px] font-bold uppercase text-slate-600 mb-3 tracking-[0.2em] flex items-center gap-2" data-api-unique-id='damagedinventorylistview-r9b001bfa50e7b58d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <span className="w-4 h-[1px] bg-slate-400" data-api-unique-id='damagedinventorylistview-r0987ab76603d2e23-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                      Item Details
                    </p>
                    <Card className="border-slate-100 bg-white overflow-hidden shadow-xs" data-api-unique-id='damagedinventorylistview-rfc89e9a278d33da6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                      <div className="aspect-video w-full bg-slate-100 relative group" data-api-unique-id='damagedinventorylistview-r8732bb3cb628c5b5-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <EditableImg propKey={`damage_img_${viewingRecord.id}`} keywords={viewingRecord.itemName} description={`Damage view of ${viewingRecord.itemName}`} className="object-cover transition-transform group-hover:scale-105 duration-500" data-api-unique-id='damagedinventorylistview-r65e26342fe5fc74c-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                      </div>
                      <div className="p-4 border-t border-slate-100 bg-slate-50/50" data-api-unique-id='damagedinventorylistview-r4b246165b511d9ba-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                        <h4 className="font-bold text-slate-800 text-sm" data-api-unique-id='damagedinventorylistview-rf92cf24ed438eba6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>{viewingRecord.itemName}</h4>
                        <p className="text-[10px] text-muted-foreground font-mono font-bold tracking-widest mt-0.5 uppercase" data-api-unique-id='damagedinventorylistview-r94f58b61276fb7d8-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>SKU: {viewingRecord.itemCode}</p>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>

              <div className="space-y-3" data-api-unique-id='damagedinventorylistview-rd65b851dc47fbc1d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                <p className="text-[10px] font-bold uppercase text-slate-600 tracking-[0.2em] flex items-center gap-2" data-api-unique-id='damagedinventorylistview-rd451dc82cde7ce60-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  <span className="w-4 h-[1px] bg-slate-400" data-api-unique-id='damagedinventorylistview-ra3fb7f1b319f9442-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView' />
                  Root Cause Analysis
                </p>
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 leading-relaxed font-medium italic border-l-4 border-l-slate-400" data-api-unique-id='damagedinventorylistview-r75befa6d2a20ceb6-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
                  "{viewingRecord.reason || "No detailed qualitative analysis provided for this damage incident."}"
                </div>
              </div>
            </div>}
          
          <DialogFooter className="px-8 py-5 border-t border-border bg-slate-50 flex justify-end gap-3" data-api-unique-id='damagedinventorylistview-rfbc13a137f50c0dc-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
            <Button className="bg-white hover:bg-slate-100 text-slate-700 font-bold border border-slate-200 h-10 px-6 rounded-md" onClick={() => setViewingRecord(null)} data-api-unique-id='damagedinventorylistview-r69b932ae330c106b-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              Archive & Close
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-10 px-8 rounded-md shadow-sm" data-api-unique-id='damagedinventorylistview-r82226768f033dd3d-s356204943' data-api-unique-page-name='src/backend/components/DamagedInventoryListView'>
              Confirm Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};
export default DamagedInventoryListView;