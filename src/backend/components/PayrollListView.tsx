'use client';

import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, ChevronRight, Plus, RotateCcw, Search, Eye, FileText, Building2, CalendarDays, UserCircle } from 'lucide-react';
import type { PayrollListState, PayrollListHandlers } from '@/backend/hooks/usePayrollList';
import type { PayrollPaymentStatus } from '@/backend/actions/PayrollList';
const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  PAID: 'Paid',
  UNPAID: 'Unpaid'
};
interface Props {
  state: PayrollListState;
  handlers: PayrollListHandlers;
}
export const PayrollListView = ({
  state,
  handlers
}: Props) => {
  const {
    filterForm,
    departmentOptions,
    list,
    total,
    loading,
    optionsLoading,
    page,
    pageSize,
    YEARS,
    MONTHS
  } = state;
  const {
    handleFormFieldChange,
    handleApplyFilter,
    handleResetFilter,
    handleGeneratePayroll,
    handleViewDetails,
    handlePageChange,
    handlePageSizeChange
  } = handlers;
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='payrolllistview-rdf94152a4ec36da9-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
      {/* --- HEADER SECTION --- */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Payroll Management Header" data-api-unique-id='payrolllistview-r9825a151a7ce3c95-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='payrolllistview-r66d88ac880d337a5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='payrolllistview-r03d714922cb73675-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
            <div className="space-y-1" data-api-unique-id='payrolllistview-r0521caca92bdfc25-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <div className="flex items-center gap-2" data-api-unique-id='payrolllistview-recb7cd4eb705a797-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                <FileText className="h-6 w-6 text-primary" data-api-unique-id='payrolllistview-r698f8945705227a0-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                <h1 className="text-2xl font-header font-bold tracking-tight text-foreground uppercase" data-api-unique-id='payrolllistview-r156351b7d8639869-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  Payroll Management
                </h1>
              </div>
              <p className="text-muted-foreground text-sm font-medium" data-api-unique-id='payrolllistview-rd831fe87c9bb0c26-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                Comprehensive oversight of employee compensation, tax deductions, and financial disbursements.
              </p>
            </div>
            <Button onClick={handleGeneratePayroll} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2 font-semibold" data-api-unique-id='payrolllistview-r40705d09daba286d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <Plus className="w-4 h-4" data-api-unique-id='payrolllistview-r7648e4fc1a25fe9c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
              Generate Payroll Cycle
            </Button>
          </div>
        </div>
      </section>

      {/* --- FILTER CONTROL PANEL --- */}
      <section className="w-full bg-slate-50/50" data-controller-name="Payroll Search Filters" data-api-unique-id='payrolllistview-r3e067f5dbd732a32-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='payrolllistview-r7522eb24aafc5454-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
          <Card className="p-0 border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='payrolllistview-r5d47fc5a4c9629f6-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
            <div className="px-6 py-3 bg-muted/30 border-b border-border flex items-center gap-2" data-api-unique-id='payrolllistview-r4e34590190772374-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <Search className="w-4 h-4 text-muted-foreground" data-api-unique-id='payrolllistview-r08f2b80d5046e0a8-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='payrolllistview-r1205172ce7500d69-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Search Parameters</span>
            </div>
            <div className="p-6" data-api-unique-id='payrolllistview-rdf05c69154d94b65-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <div className="flex flex-wrap items-end gap-4" data-api-unique-id='payrolllistview-rcdfb6d705e931179-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                {/* Year Select */}
                <div className="flex flex-col gap-1.5 min-w-[120px] flex-1 lg:flex-none" data-api-unique-id='payrolllistview-rd9a3ab936ab0450d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <label className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground flex items-center gap-1" data-api-unique-id='payrolllistview-rfc23f5a1cb4f932d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <CalendarDays className="w-3 h-3" data-api-unique-id='payrolllistview-rd7e3584c363bd579-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' /> Period Year
                  </label>
                  <Select value={filterForm.periodYear} onValueChange={val => handleFormFieldChange('periodYear', val)} data-api-unique-id='payrolllistview-r9e7c3f69df1ccea0-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <SelectTrigger className="h-9 border-input bg-background focus:ring-1 focus:ring-ring transition-all rounded-md" data-api-unique-id='payrolllistview-r02a7cacda6ed054a-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectValue placeholder="All Years" data-api-unique-id='payrolllistview-r95345fa5979ef486-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='payrolllistview-r0e7e9ed26aae6020-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectItem value=" " className="rounded-none" data-api-unique-id='payrolllistview-rec6a15c128b426c8-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>All Years</SelectItem>
                      {YEARS.map((y, index) => <SelectItem key={y} value={y} className="rounded-none" data-api-unique-id='payrolllistview-r88e4599cca909866-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`YEARS-${index}-$item`} data-api-map-var-name='y'>{y}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Month Select */}
                <div className="flex flex-col gap-1.5 min-w-[120px] flex-1 lg:flex-none" data-api-unique-id='payrolllistview-r9d39138473e39df5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <label className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground flex items-center gap-1" data-api-unique-id='payrolllistview-r7f09d330d1e0293b-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <CalendarDays className="w-3 h-3" data-api-unique-id='payrolllistview-r5515a820ec0b06a9-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' /> Period Month
                  </label>
                  <Select value={filterForm.periodMonth} onValueChange={val => handleFormFieldChange('periodMonth', val)} data-api-unique-id='payrolllistview-r073ee2c208aa890c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <SelectTrigger className="h-9 border-input bg-background focus:ring-1 focus:ring-ring transition-all rounded-md" data-api-unique-id='payrolllistview-r09c2026c213248b5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectValue placeholder="All Months" data-api-unique-id='payrolllistview-r659f171e773b8e17-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='payrolllistview-r28b64c4726420946-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectItem value=" " className="rounded-none" data-api-unique-id='payrolllistview-r971c8af475c8e18d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>All Months</SelectItem>
                      {MONTHS.map((m, index) => <SelectItem key={m} value={m} className="rounded-none" data-api-unique-id='payrolllistview-r114450c9d19306ee-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`MONTHS-${index}-$item`} data-api-map-var-name='m'>{m}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Department Select */}
                <div className="flex flex-col gap-1.5 min-w-[180px] flex-1 lg:flex-none" data-api-unique-id='payrolllistview-ra79274a92df61134-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <label className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground flex items-center gap-1" data-api-unique-id='payrolllistview-r7825fb88e48214ee-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <Building2 className="w-3 h-3" data-api-unique-id='payrolllistview-r4e1652bae967b32c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' /> Business Unit
                  </label>
                  <Select value={filterForm.department} onValueChange={val => handleFormFieldChange('department', val)} disabled={optionsLoading} data-api-unique-id='payrolllistview-rd320557732447f6d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <SelectTrigger className="h-9 border-input bg-background focus:ring-1 focus:ring-ring transition-all rounded-md" data-api-unique-id='payrolllistview-r46bc8371230fa476-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectValue placeholder={optionsLoading ? "Syncing..." : "All Units"} data-api-unique-id='payrolllistview-r0d08dc5951a092e6-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='payrolllistview-r6e2d1886079eec24-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectItem value=" " className="rounded-none" data-api-unique-id='payrolllistview-rc8e6b852677c8bdb-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>All Business Units</SelectItem>
                      {departmentOptions.map((dept, index) => <SelectItem key={dept} value={dept} className="rounded-none" data-api-unique-id='payrolllistview-r6e6a3e626818d761-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`departmentOptions-${index}-$item`} data-api-map-var-name='dept'>{dept}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Status Select */}
                <div className="flex flex-col gap-1.5 min-w-[140px] flex-1 lg:flex-none" data-api-unique-id='payrolllistview-r402d5023da5151da-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <label className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='payrolllistview-rf0715b0f74599517-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Disbursement Status</label>
                  <Select value={filterForm.paymentStatus} onValueChange={val => handleFormFieldChange('paymentStatus', val as PayrollPaymentStatus | 'ALL')} data-api-unique-id='payrolllistview-rbd94b2fc99d098e5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <SelectTrigger className="h-9 border-input bg-background focus:ring-1 focus:ring-ring transition-all rounded-md" data-api-unique-id='payrolllistview-rd6d488c00845bdce-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectValue placeholder="All Status" data-api-unique-id='payrolllistview-r9856eb96b24a89b5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='payrolllistview-rc471ce89cd088814-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectItem value="ALL" className="rounded-none" data-api-unique-id='payrolllistview-rb342c90122d4d9d7-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>All Status</SelectItem>
                      <SelectItem value="PAID" className="rounded-none" data-api-unique-id='payrolllistview-r6768b400e417935d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>{STATUS_LABELS.PAID}</SelectItem>
                      <SelectItem value="UNPAID" className="rounded-none" data-api-unique-id='payrolllistview-r17a50844478646f2-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>{STATUS_LABELS.UNPAID}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Search Input */}
                <div className="flex flex-col gap-1.5 min-w-[240px] flex-1 lg:flex-auto" data-api-unique-id='payrolllistview-r186aa52c69179437-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <label className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground flex items-center gap-1" data-api-unique-id='payrolllistview-rd1142e22f78f2996-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <UserCircle className="w-3 h-3" data-api-unique-id='payrolllistview-r011d1e7b4a078b10-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' /> Employee Reference
                  </label>
                  <Input placeholder="Search by ID or Name..." value={filterForm.employeeKeyword} onChange={e => handleFormFieldChange('employeeKeyword', e.target.value)} className="h-9 border-input bg-background px-3 focus:ring-1 focus:ring-ring rounded-md" data-api-unique-id='payrolllistview-r262fbaaf2d3dd984-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                </div>

                <Separator orientation="vertical" className="h-9 hidden lg:block" data-api-unique-id='payrolllistview-r3875368e21a08d80-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />

                {/* Action Buttons */}
                <div className="flex items-center gap-2 shrink-0" data-api-unique-id='payrolllistview-rc0ece7035ed8d2ab-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <Button type="button" onClick={handleResetFilter} variant="secondary" className="h-9 px-4 text-xs font-bold uppercase tracking-tight bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-all" data-api-unique-id='payrolllistview-r2b7d935017224a32-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <RotateCcw className="w-3.5 h-3.5 mr-2" data-api-unique-id='payrolllistview-r1b02605343ffbf92-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    Reset
                  </Button>
                  <Button type="button" onClick={handleApplyFilter} className="h-9 px-6 text-xs font-bold uppercase tracking-tight bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm" data-api-unique-id='payrolllistview-rae80577f37c171c8-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <Search className="w-3.5 h-3.5 mr-2" data-api-unique-id='payrolllistview-r8d8c10ac21409f3c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    Query
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- DATA MATRIX SECTION --- */}
      <section className="w-full" data-controller-name="Payroll Data Matrix" data-api-unique-id='payrolllistview-re6c4315d2efa1cb0-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='payrolllistview-rf8a63d4d98276941-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
          <Card className="border-border bg-card shadow-md rounded-lg overflow-hidden" data-api-unique-id='payrolllistview-r952b2bca6374d643-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
            <div className="relative overflow-x-auto" data-api-unique-id='payrolllistview-r0c850ae4f43554e6-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <Table data-api-unique-id='payrolllistview-r67d3da637005fe4d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                <TableHeader className="bg-slate-50 border-b border-border" data-api-unique-id='payrolllistview-r45c6589da1bd0f6c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <TableRow className="hover:bg-transparent" data-api-unique-id='payrolllistview-r3a20277d45fed7fa-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <TableHead className="h-12 px-6 font-bold text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id='payrolllistview-rb15535189e63d1e4-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Employee Details</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-center" data-api-unique-id='payrolllistview-r6e4bc55db95ba891-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Period</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-right" data-api-unique-id='payrolllistview-r90a4083f63ecea54-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Base Salary</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-right text-blue-600" data-api-unique-id='payrolllistview-r8b06c31edebee123-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Allowances</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-center" data-api-unique-id='payrolllistview-r773f7450062131ae-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Abs/Late</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-right text-destructive" data-api-unique-id='payrolllistview-r3e313c8a954d5ab8-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Deductions</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-right" data-api-unique-id='payrolllistview-r6b2f61fa075e2817-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Final Salary</TableHead>
                    <TableHead className="h-12 px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-center" data-api-unique-id='payrolllistview-r16ed4a51dc00534c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Status</TableHead>
                    <TableHead className="h-12 px-6 font-bold text-[11px] uppercase tracking-wider text-muted-foreground text-right" data-api-unique-id='payrolllistview-rea7468e523c1fe15-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='payrolllistview-r51134498956c6c09-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  {loading ? <TableRow data-api-unique-id='payrolllistview-r9c3e470c7ce52b26-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <TableCell colSpan={9} className="h-72 text-center" data-api-unique-id='payrolllistview-rcbbeda893670dec5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                        <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='payrolllistview-r225f6adaa2dd92d9-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                          <div className="h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='payrolllistview-rf91632272dad7a18-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'></div>
                          <span className="text-sm font-medium text-muted-foreground animate-pulse" data-api-unique-id='payrolllistview-rae56e91ea75cb117-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Synchronizing payroll data...</span>
                        </div>
                      </TableCell>
                    </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='payrolllistview-rb3edd3b4a06a8260-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <TableCell colSpan={9} className="h-72 text-center" data-api-unique-id='payrolllistview-r6c6de783b8e18c33-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                        <div className="flex flex-col items-center justify-center opacity-40" data-api-unique-id='payrolllistview-rec0d403013c0cbcf-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                          <FileText className="w-12 h-12 mb-2 text-muted-foreground" data-api-unique-id='payrolllistview-r04c8fdc377614448-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                          <p className="text-sm font-medium text-muted-foreground" data-api-unique-id='payrolllistview-rf6e15d7fdeac27bb-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>No payroll records match your criteria.</p>
                        </div>
                      </TableCell>
                    </TableRow> : list.map((record, index) => <TableRow key={record.payroll_id} className="group border-b border-border/50 hover:bg-slate-50/50 transition-colors" data-api-unique-id='payrolllistview-r1a6d18c63668d1cb-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                        <TableCell className="py-4 px-6" data-api-unique-id='payrolllistview-r7140057e7e489831-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          <div className="font-bold text-slate-900 line-clamp-1" data-api-unique-id='payrolllistview-r9a2a616780b614c5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-employee_name`} data-api-map-var-name='record'>{record.employee_name}</div>
                          <div className="flex items-center gap-2 mt-1" data-api-unique-id='payrolllistview-r9b0f20fad44a093b-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded uppercase tracking-tighter" data-api-unique-id='payrolllistview-r2820467106e898ad-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-employee_code`} data-api-map-var-name='record'>
                              {record.employee_code}
                            </span>
                            <span className="text-[11px] text-muted-foreground font-medium truncate max-w-[120px]" data-api-unique-id='payrolllistview-rebc4335e195ce877-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-department`} data-api-map-var-name='record'>
                              {record.department}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center" data-api-unique-id='payrolllistview-r3fa27a3c7047161e-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          <div className="text-xs font-mono font-bold text-slate-700 bg-slate-100/50 px-2 py-1 rounded inline-block" data-api-unique-id='payrolllistview-ra7ade3f9c57349f1-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-period_year`} data-api-map-var-name='record'>
                            {record.period_year}-{String(record.period_month).padStart(2, '0')}
                          </div>
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-medium text-sm" data-api-unique-id='payrolllistview-r33ac6cccd7d0e639-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          {record.base_salary.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-sm text-blue-600" data-api-unique-id='payrolllistview-r61ba8b2615531b58-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          +{record.allowances.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell className="text-center" data-api-unique-id='payrolllistview-r354792543751a564-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          <div className="flex flex-col items-center gap-0.5" data-api-unique-id='payrolllistview-redaeb7bcf3123811-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                            <span className="text-[10px] font-bold text-orange-600" data-api-unique-id='payrolllistview-r555a3fbd18bb7d19-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-absence_days`} data-api-map-var-name='record'>ABS: {record.absence_days}d</span>
                            <span className="text-[10px] font-bold text-slate-500" data-api-unique-id='payrolllistview-rad8f82cd045cf08a-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-late_hours`} data-api-map-var-name='record'>LAT: {record.late_hours}h</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-sm text-destructive" data-api-unique-id='payrolllistview-re60216a63d0219be-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          -{record.total_deductions.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-black text-sm text-slate-900 bg-slate-50/30" data-api-unique-id='payrolllistview-rc776d2602bf0cd3d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          {record.final_salary.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                        </TableCell>
                        <TableCell className="text-center" data-api-unique-id='payrolllistview-r7090fb20dd0d88ed-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          <Badge className={`rounded-full px-3 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm border-0 ${record.payment_status === 'PAID' ? 'bg-emerald-500 text-emerald-50 hover:bg-emerald-500' : 'bg-rose-500 text-rose-50 hover:bg-rose-500'}`} data-api-unique-id='payrolllistview-r540c1ef06580db1c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                            {STATUS_LABELS[record.payment_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-4 px-6" data-api-unique-id='payrolllistview-re4e8f63985503caf-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(record.payroll_id)} className="h-8 w-8 lg:w-auto lg:px-3 border-slate-200 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group/btn" data-api-unique-id='payrolllistview-raf65eccdbfc454c5-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>
                            <Eye className="w-3.5 h-3.5 lg:mr-2" data-api-unique-id='payrolllistview-r77c3dfb0c67c8f6e-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1' />
                            <span className="hidden lg:inline text-xs font-bold uppercase tracking-tight" data-api-unique-id='payrolllistview-r9d568d9ad8fbb87f-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' data-api-in-loop='1'>Inspect</span>
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* --- PAGINATION CONTROLS --- */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-muted/20 border-t border-border gap-4" data-controller-name="Pagination Control" data-api-unique-id='payrolllistview-rb44cd4ff681fc458-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest order-2 sm:order-1 flex items-center gap-2" data-api-unique-id='payrolllistview-rdafee54daf931989-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                Showing <span className="text-foreground text-sm font-black" data-api-unique-id='payrolllistview-r354bad0a2e7b4374-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>{Math.min(total, list.length)}</span> of <span className="text-foreground text-sm font-black" data-api-unique-id='payrolllistview-r8b9a1fabd53870dc-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>{total}</span> payroll ledger entries
              </div>
              
              <div className="flex items-center gap-8 order-1 sm:order-2" data-api-unique-id='payrolllistview-r9be20adc5e2d3fe9-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                <div className="flex items-center gap-2" data-api-unique-id='payrolllistview-rf5d564cb0e53aa9c-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter" data-api-unique-id='payrolllistview-r87d516cc9c1a226a-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>Page Size</span>
                  <Select value={pageSize.toString()} onValueChange={val => handlePageSizeChange(Number(val))} data-api-unique-id='payrolllistview-r1e8f6f701d6f1266-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <SelectTrigger className="w-[70px] h-8 text-xs font-bold border-input bg-background rounded-md" data-api-unique-id='payrolllistview-rbf9f0e53537e33a1-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectValue data-api-unique-id='payrolllistview-r9c4863ee6c7b0fb4-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='payrolllistview-r38280a0320e0d44a-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                      <SelectItem value="10" className="rounded-none" data-api-unique-id='payrolllistview-rd318b5f89d76a038-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>10</SelectItem>
                      <SelectItem value="20" className="rounded-none" data-api-unique-id='payrolllistview-re4be975cb3b725fc-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>20</SelectItem>
                      <SelectItem value="50" className="rounded-none" data-api-unique-id='payrolllistview-r4aecd823fcd85c57-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-1.5" data-api-unique-id='payrolllistview-r6861bff976397991-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                  <Button variant="outline" size="icon" className="h-8 w-8 border-input hover:bg-accent hover:text-accent-foreground rounded-md" disabled={page <= 1 || loading} onClick={() => handlePageChange(Math.max(1, page - 1))} data-api-unique-id='payrolllistview-r17e27353c7de1f3d-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <ChevronLeft className="w-4 h-4" data-api-unique-id='payrolllistview-ra061f76578ce58a1-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                  </Button>
                  <div className="flex items-center justify-center min-w-[80px] h-8 bg-background border border-input rounded-md text-[11px] font-black uppercase" data-api-unique-id='payrolllistview-re7e58946a5d210f8-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    Page {page}
                  </div>
                  <Button variant="outline" size="icon" className="h-8 w-8 border-input hover:bg-accent hover:text-accent-foreground rounded-md" disabled={page * pageSize >= total || loading} onClick={() => handlePageChange(page + 1)} data-api-unique-id='payrolllistview-r1c647c13e5189e70-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView'>
                    <ChevronRight className="w-4 h-4" data-api-unique-id='payrolllistview-r6978e08d440e0ab9-s3735946299' data-api-unique-page-name='src/backend/components/PayrollListView' />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;
};