'use client'

import React from 'react';
import type { PayrollPaymentStatus } from '@/frontend/actions/MySalary';
import type { MySalaryState, MySalaryHandlers } from '@/frontend/hooks/useMySalary';
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Activity, 
  AlertCircle, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  DollarSign, 
  History, 
  Layers, 
  TerminalSquare, 
  MinusCircle, 
  PlusCircle, 
  Calculator
} from 'lucide-react';

// ===== Constants & Mappings =====
const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid',
};

const STATUS_COLORS: Record<PayrollPaymentStatus, { text: string; bg: string; dot: string; glow: string; border: string }> = {
  PAID: {
    text: 'text-[#14B8A6]',
    bg: 'bg-[#14B8A6]/10',
    dot: 'bg-[#14B8A6]',
    glow: 'shadow-[0_0_8px_#14B8A6]',
    border: 'border-[#14B8A6]/30'
  },
  UNPAID: {
    text: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
    dot: 'bg-[#F59E0B]',
    glow: 'shadow-[0_0_8px_#F59E0B]',
    border: 'border-[#F59E0B]/30'
  }
};

interface Props {
  state: MySalaryState;
  handlers: MySalaryHandlers;
}

export const MySalaryView = ({ state, handlers }: Props) => {
  return (
    <main className="min-h-screen bg-[#0A0D14] text-[#E2E8F0] font-body relative isolation-auto selection:bg-[#F59E0B]/30 selection:text-white pb-24">
      {/* Global Background Textures */}
      <div 
        className="fixed inset-0 pointer-events-none -z-20 opacity-[0.06]" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />
      <div 
        className="fixed inset-0 pointer-events-none -z-10 opacity-[0.04]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
        }}
      />

      {/* 1. Hero Section & Control Console */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Financial Telemetry Overview">
        {/* Sub-Surface Illumination */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0EA5E9]/15 blur-[120px] rounded-full -z-10 pointer-events-none" />
        
        <div className="container mx-auto px-8 py-24 relative z-10">
          <div className="grid grid-cols-12 gap-8 items-end">
            
            {/* Hero Header Area */}
            <div className="col-span-12 lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E293B]/50 border border-[#334155] text-xs font-medium uppercase tracking-widest text-[#94A3B8] mb-2">
                <TerminalSquare className="size-4 text-[#F59E0B]" />
                <span className="truncate max-w-[200px]">System Module 04-A</span>
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-white leading-tight truncate">
                Financial Telemetry <br /> & Compensation
              </h1>
              <p className="font-body text-base text-[#94A3B8] leading-relaxed max-w-xl line-clamp-2">
                Personal payroll breakdown and historical disbursement records. Monitor your real-time compensation metrics and systemic deductions.
              </p>
            </div>

            {/* Temporal Filter Console */}
            <div className="col-span-12 lg:col-span-6 flex justify-end">
              <div className="bg-[#111827]/80 backdrop-blur-xl border border-[#334155] rounded-[24px] p-2 flex flex-wrap sm:flex-nowrap items-center gap-2 shadow-[0_0_0_1px_#334155,0_10px_30px_-10px_rgba(0,0,0,0.8)] max-w-full">
                
                <div className="w-full sm:w-[160px] shrink-0">
                  <Select 
                    value={state.filterForm.year} 
                    onValueChange={(val) => handlers.handleFilterChange('year', val)} 
                    disabled={state.isLoadingPeriods}
                  >
                    <SelectTrigger className="h-12 bg-[#0F172A] border border-[#334155] hover:border-[#F59E0B]/50 rounded-full px-5 text-[#E2E8F0] font-body focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent transition-all w-full truncate">
                      <Calendar className="size-4 mr-2 text-[#94A3B8] shrink-0" />
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1E293B] border-[#334155] text-[#E2E8F0] rounded-[12px]">
                      {state.availablePeriods.map(y => (
                        <SelectItem key={y.year} value={y.year.toString()} className="focus:bg-[#0EA5E9]/20 focus:text-white cursor-pointer rounded-md">
                          {y.year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-full sm:w-[160px] shrink-0">
                  <Select 
                    value={state.filterForm.month} 
                    onValueChange={(val) => handlers.handleFilterChange('month', val)} 
                    disabled={state.isLoadingPeriods || !state.filterForm.year}
                  >
                    <SelectTrigger className="h-12 bg-[#0F172A] border border-[#334155] hover:border-[#F59E0B]/50 rounded-full px-5 text-[#E2E8F0] font-body focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent transition-all w-full truncate disabled:opacity-50">
                      <Layers className="size-4 mr-2 text-[#94A3B8] shrink-0" />
                      <SelectValue placeholder="Month" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1E293B] border-[#334155] text-[#E2E8F0] rounded-[12px]">
                      {state.availableMonthsForSelectedYear.map(m => (
                        <SelectItem key={m} value={m.toString()} className="focus:bg-[#0EA5E9]/20 focus:text-white cursor-pointer rounded-md">
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handlers.handleFilterApply} 
                  disabled={state.isLoadingPeriods || !state.filterForm.year || !state.filterForm.month}
                  className="h-12 inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] px-8 w-full sm:w-auto disabled:opacity-50 disabled:hover:shadow-none"
                >
                  <Activity className="size-4 mr-2 shrink-0" />
                  <span className="truncate">Retrieve Data</span>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Current Period Breakdown Matrix */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Period Compensation Breakdown">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14B8A6]/5 blur-[150px] rounded-full -z-10 pointer-events-none" />
        
        <div className="container mx-auto px-8 py-20 relative z-10">
          
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-header text-2xl font-semibold text-white tracking-tight flex items-center gap-3 truncate">
              <Calculator className="size-6 text-[#F59E0B]" />
              Breakdown Matrix
            </h2>
            {state.breakdown && (
              <span className="text-sm font-medium tracking-wide uppercase text-[#94A3B8] bg-[#1E293B] px-4 py-1.5 rounded-full border border-[#334155] truncate max-w-[250px]">
                PRD: {state.breakdown.payroll_period_year} // {state.breakdown.payroll_period_month.toString().padStart(2, '0')}
              </span>
            )}
          </div>

          {state.isLoadingBreakdown ? (
            <div className="grid grid-cols-12 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="col-span-12 lg:col-span-4 bg-[#111827] border border-[#334155] rounded-[12px] p-6 h-[220px] flex flex-col gap-4">
                  <Skeleton className="h-6 w-1/2 bg-[#1E293B] rounded-md" />
                  <Skeleton className="h-12 w-3/4 bg-[#1E293B] rounded-md mt-auto" />
                  <Skeleton className="h-4 w-1/3 bg-[#1E293B] rounded-md" />
                </div>
              ))}
            </div>
          ) : !state.breakdown ? (
            <div className="bg-[#111827]/80 backdrop-blur-md border border-dashed border-[#334155] rounded-[12px] p-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#94A3B8] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <TerminalSquare className="size-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-header text-xl font-semibold text-white truncate max-w-sm">No Telemetry Available</h3>
                <p className="text-[#94A3B8] max-w-sm mx-auto line-clamp-2">Awaiting temporal parameters to query mathematical breakdown. Select a period above.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-6">
              
              {/* Card 1: Net Disbursement Readout */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-6 relative overflow-hidden flex flex-col transition-colors hover:border-[#14B8A6]/50 hover:bg-[#111827]">
                <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-10">
                  <DollarSign className="size-32 text-[#14B8A6] -mr-8 -mt-8" />
                </div>
                <div className="flex-1 space-y-1 relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="size-8 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9]">
                      <DollarSign className="size-4" />
                    </div>
                    <CardTitle className="font-header text-lg font-semibold text-[#94A3B8] uppercase tracking-wide truncate">Net Disbursement</CardTitle>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-[#94A3B8]">JOD</span>
                    <span className="font-display text-5xl font-bold text-white tracking-tight truncate max-w-full block">
                      {state.breakdown.payroll_final_salary}
                    </span>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-[#334155]/50 flex items-center justify-between gap-4 relative z-10">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${STATUS_COLORS[state.breakdown.payroll_payment_status].bg} ${STATUS_COLORS[state.breakdown.payroll_payment_status].border} shrink-0`}>
                    <span className={`size-2.5 rounded-full animate-pulse ${STATUS_COLORS[state.breakdown.payroll_payment_status].dot} ${STATUS_COLORS[state.breakdown.payroll_payment_status].glow}`} />
                    <span className={`text-xs font-bold tracking-wider uppercase ${STATUS_COLORS[state.breakdown.payroll_payment_status].text} truncate max-w-[100px]`}>
                      {STATUS_LABELS[state.breakdown.payroll_payment_status]}
                    </span>
                  </div>
                  <span className="text-sm text-[#94A3B8] truncate min-w-0">
                    {state.breakdown.payroll_payment_date ? state.breakdown.payroll_payment_date.substring(0, 10) : 'Pending Ledger'}
                  </span>
                </div>
              </Card>

              {/* Card 2: Compensation Additions */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-6 relative overflow-hidden flex flex-col transition-colors hover:border-[#0EA5E9]/50 hover:bg-[#111827]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="size-8 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9]">
                    <PlusCircle className="size-4" />
                  </div>
                  <CardTitle className="font-header text-lg font-semibold text-[#94A3B8] uppercase tracking-wide truncate">Gross Additions</CardTitle>
                </div>
                <CardContent className="p-0 space-y-4 flex-1">
                  <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
                    <span className="text-[#E2E8F0] font-medium truncate pr-4">Base Salary</span>
                    <span className="text-white font-display text-xl font-bold truncate shrink-0">{state.breakdown.payroll_base_salary}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E2E8F0] font-medium truncate pr-4">Allowances</span>
                    <span className="text-[#0EA5E9] font-display text-xl font-bold truncate shrink-0">{state.breakdown.payroll_allowances}</span>
                  </div>
                </CardContent>
                {/* Data-Driven Emblem */}
                <div className="mt-6 w-full h-1 bg-[#1E293B] rounded-full overflow-hidden shrink-0">
                  <div className="h-full bg-[#0EA5E9] w-full shadow-[0_0_10px_#0EA5E9]" />
                </div>
              </Card>

              {/* Card 3: System Deductions */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-6 relative overflow-hidden flex flex-col transition-colors hover:border-[#EF4444]/50 hover:bg-[#111827]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="size-8 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#EF4444]">
                    <MinusCircle className="size-4" />
                  </div>
                  <CardTitle className="font-header text-lg font-semibold text-[#94A3B8] uppercase tracking-wide truncate">Penalty Deductions</CardTitle>
                </div>
                <CardContent className="p-0 space-y-4 flex-1">
                  <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
                    <span className="text-[#E2E8F0] font-medium flex items-center gap-2 min-w-0">
                      {Number(state.breakdown.payroll_absence_deductions) > 0 && <span className="size-1.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_#EF4444] shrink-0" />}
                      <span className="truncate">Absence Logic</span>
                    </span>
                    <span className="text-[#EF4444] font-display text-xl font-bold truncate shrink-0">{state.breakdown.payroll_absence_deductions}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E2E8F0] font-medium flex items-center gap-2 min-w-0">
                      {Number(state.breakdown.payroll_late_deductions) > 0 && <span className="size-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_6px_#F59E0B] shrink-0" />}
                      <span className="truncate">Tardiness Logic</span>
                    </span>
                    <span className="text-[#F59E0B] font-display text-xl font-bold truncate shrink-0">{state.breakdown.payroll_late_deductions}</span>
                  </div>
                </CardContent>
                {/* Data-Driven Emblem */}
                <div className="mt-6 flex gap-1 shrink-0">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 flex-1 rounded-full ${
                        Number(state.breakdown!.payroll_absence_deductions) > 0 || Number(state.breakdown!.payroll_late_deductions) > 0 
                          ? (i < 4 ? 'bg-[#EF4444] shadow-[0_0_6px_#EF4444]' : 'bg-[#1E293B]') 
                          : 'bg-[#1E293B]'
                      }`} 
                    />
                  ))}
                </div>
              </Card>

            </div>
          )}
        </div>
      </section>

      {/* 3. Mathematical Formula Bar */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Mathematical Bridging Logic">
        <div className="container mx-auto px-8 py-8 relative z-10">
          <div className="bg-[#111827]/60 backdrop-blur-md border border-[#334155] rounded-[12px] px-6 py-5 flex items-center justify-center gap-x-4 gap-y-2 flex-wrap text-sm font-display tracking-widest text-[#94A3B8] uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
            <span className="truncate text-white bg-[#1E293B] px-3 py-1 rounded-[6px]">Base Salary</span>
            <span className="text-[#0EA5E9]">+</span>
            <span className="truncate text-white bg-[#1E293B] px-3 py-1 rounded-[6px]">Allowances</span>
            <span className="text-[#EF4444]">-</span>
            <span className="truncate text-white bg-[#1E293B] px-3 py-1 rounded-[6px]">Absence</span>
            <span className="text-[#F59E0B]">-</span>
            <span className="truncate text-white bg-[#1E293B] px-3 py-1 rounded-[6px]">Late</span>
            <span className="text-[#14B8A6] font-bold text-lg">=</span>
            <span className="truncate text-[#14B8A6] border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-4 py-1 rounded-[6px] font-bold shadow-[0_0_10px_rgba(20,184,166,0.1)]">Final Salary</span>
          </div>
        </div>
      </section>

      {/* 4. Historical Disbursement Ledger */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Historical Ledger Matrix">
        <div className="container mx-auto px-8 py-20 relative z-10">
          
          <div className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col">
            
            <div className="p-6 border-b border-[#334155] flex items-center gap-3 bg-[#111827]">
              <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#E2E8F0]">
                <History className="size-5" />
              </div>
              <div>
                <h2 className="font-header text-xl font-semibold text-white tracking-tight truncate">Disbursement History</h2>
                <p className="text-sm text-[#94A3B8] font-body truncate">Immutable ledger of past financial executions.</p>
              </div>
            </div>

            <div className="p-0 overflow-x-auto">
              <Table className="w-full min-w-[800px]">
                <TableHeader>
                  <TableRow className="border-b border-[#334155] hover:bg-transparent">
                    <TableHead className="text-[#94A3B8] font-semibold uppercase tracking-wider h-14 px-6 w-[20%]">Period</TableHead>
                    <TableHead className="text-[#94A3B8] font-semibold uppercase tracking-wider h-14 px-6 w-[30%]">Final Disbursed</TableHead>
                    <TableHead className="text-[#94A3B8] font-semibold uppercase tracking-wider h-14 px-6 w-[25%]">Execution Date</TableHead>
                    <TableHead className="text-[#94A3B8] font-semibold uppercase tracking-wider h-14 px-6 w-[25%] text-right">System Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isLoadingHistory ? (
                    Array.from({ length: 5 }).map((_, idx) => (
                      <TableRow key={idx} className="border-b border-[#334155]/50">
                        <TableCell className="px-6 py-4"><Skeleton className="h-5 w-24 bg-[#1E293B]" /></TableCell>
                        <TableCell className="px-6 py-4"><Skeleton className="h-5 w-32 bg-[#1E293B]" /></TableCell>
                        <TableCell className="px-6 py-4"><Skeleton className="h-5 w-28 bg-[#1E293B]" /></TableCell>
                        <TableCell className="px-6 py-4 flex justify-end"><Skeleton className="h-8 w-24 rounded-full bg-[#1E293B]" /></TableCell>
                      </TableRow>
                    ))
                  ) : state.historyList.length === 0 ? (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={4} className="h-[300px] text-center">
                        <div className="flex flex-col items-center justify-center space-y-3 text-[#94A3B8]">
                          <AlertCircle className="size-10 text-[#334155]" />
                          <p className="font-medium truncate">No historical records logged in the ledger.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.historyList.map(item => (
                      <TableRow key={item.payroll_id} className="border-b border-[#334155]/50 hover:bg-[#1E293B]/30 transition-colors even:bg-[#1E293B]/10">
                        <TableCell className="px-6 py-5 font-medium text-[#E2E8F0]">
                          <div className="flex items-center gap-2">
                            <Calendar className="size-4 text-[#94A3B8] shrink-0" />
                            <span className="truncate max-w-[150px]">{item.payroll_period_year} / {item.payroll_period_month.toString().padStart(2, '0')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-5">
                          <span className="font-display font-semibold text-lg text-white truncate max-w-[200px] block">
                            {item.payroll_final_salary} <span className="text-xs text-[#94A3B8] font-body font-normal">JOD</span>
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-5 text-[#94A3B8] font-body truncate max-w-[150px]">
                          {item.payroll_payment_date ? item.payroll_payment_date.substring(0, 10) : '—'}
                        </TableCell>
                        <TableCell className="px-6 py-5 text-right">
                          <div className="flex justify-end">
                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${STATUS_COLORS[item.payroll_payment_status].bg} ${STATUS_COLORS[item.payroll_payment_status].border}`}>
                              <span className={`size-2 rounded-full ${STATUS_COLORS[item.payroll_payment_status].dot} ${STATUS_COLORS[item.payroll_payment_status].glow}`} />
                              <span className={`text-[11px] font-bold tracking-wider uppercase ${STATUS_COLORS[item.payroll_payment_status].text} truncate max-w-[80px]`}>
                                {STATUS_LABELS[item.payroll_payment_status]}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Controls */}
            {!state.isLoadingHistory && state.historyList.length > 0 && (
              <div className="p-4 border-t border-[#334155] bg-[#0F172A] flex items-center justify-between">
                <p className="text-sm text-[#94A3B8] font-medium truncate max-w-[200px]">
                  Page {state.historyPage} of {state.totalPages}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <Button 
                    variant="outline" 
                    disabled={state.historyPage <= 1 || state.isLoadingHistory} 
                    onClick={handlers.handlePreviousPage}
                    className="h-10 rounded-full border-[#334155] bg-[#1E293B] text-[#E2E8F0] hover:bg-[#334155] hover:text-white transition-colors disabled:opacity-50 px-4"
                  >
                    <ChevronLeft className="size-4 mr-1 shrink-0" />
                    <span className="truncate">Prev</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    disabled={state.historyPage >= state.totalPages || state.isLoadingHistory} 
                    onClick={handlers.handleNextPage}
                    className="h-10 rounded-full border-[#334155] bg-[#1E293B] text-[#E2E8F0] hover:bg-[#334155] hover:text-white transition-colors disabled:opacity-50 px-4"
                  >
                    <span className="truncate">Next</span>
                    <ChevronRight className="size-4 ml-1 shrink-0" />
                  </Button>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

    </main>
  );
}
