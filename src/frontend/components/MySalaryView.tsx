'use client';

import React from 'react';
import type { PayrollPaymentStatus } from '@/frontend/actions/MySalary';
import type { MySalaryState, MySalaryHandlers } from '@/frontend/hooks/useMySalary';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, AlertCircle, Calendar, ChevronLeft, ChevronRight, DollarSign, History, Layers, TerminalSquare, MinusCircle, PlusCircle, Calculator, ShieldAlert, Zap, CircuitBoard } from 'lucide-react';
import EditableImg from "@/@base/EditableImg";

// ===== Constants & Mappings =====
const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid'
};
const STATUS_COLORS: Record<PayrollPaymentStatus, {
  text: string;
  bg: string;
  dot: string;
  glow: string;
  border: string;
}> = {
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
export const MySalaryView = ({
  state,
  handlers
}: Props) => {
  const _items = [1, 2, 3];
  return <main className="min-h-screen bg-[#0A0D14] text-[#E2E8F0] font-body relative isolation-auto selection:bg-[#F59E0B]/30 selection:text-[#111827]" data-api-unique-id='mysalaryview-r0a9128e8f96aacd2-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
      {/* Global Background Textures */}
      <div className="fixed inset-0 pointer-events-none -z-20 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} data-api-unique-id='mysalaryview-r2bc99ddee9cd2836-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.04]" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} data-api-unique-id='mysalaryview-r53c72dfe7e0f9f75-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />

      {/* 1. Hero Section & Control Console */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Financial Telemetry Console" data-api-unique-id='mysalaryview-rfd1da7a951bd830f-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
        {/* Sub-Surface Illumination */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-[#0EA5E9]/15 blur-[120px] rounded-full -z-10 pointer-events-none" data-api-unique-id='mysalaryview-r4568c2b325cdba0e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
        
        <div className="container mx-auto px-8 py-24 relative z-10" data-api-unique-id='mysalaryview-r5f40f7ee6121fff8-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
          <div className="grid grid-cols-12 gap-8 items-center" data-api-unique-id='mysalaryview-r607f25085db0bc7d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
            
            {/* Hero Text & Actions */}
            <div className="col-span-12 lg:col-span-6 space-y-8 flex flex-col justify-center" data-api-unique-id='mysalaryview-rd0ac0482ace4b2ec-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              <div className="space-y-4 w-full" data-api-unique-id='mysalaryview-rd6221f3cd2c283fd-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E293B]/50 border border-[#334155] text-xs font-medium uppercase tracking-widest text-[#94A3B8] shrink-0" data-api-unique-id='mysalaryview-ra2da2b21042e2422-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <TerminalSquare className="size-4 text-[#F59E0B]" data-api-unique-id='mysalaryview-r51b5394c57569866-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                  <span className="truncate" data-api-unique-id='mysalaryview-r0482f6bffad4929b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>System Module 04-A</span>
                </div>
                <h1 className="font-display text-5xl font-bold tracking-tight text-white leading-tight truncate w-full" data-api-unique-id='mysalaryview-r758d03e38b8c2bb0-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  Financial Telemetry
                </h1>
                <p className="font-body text-base text-[#94A3B8] leading-relaxed line-clamp-3 w-full" data-api-unique-id='mysalaryview-r4d38276cef0af685-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  Personal payroll breakdown and historical disbursement records. Monitor your real-time compensation metrics and systemic deductions across temporal parameters.
                </p>
              </div>

              {/* Temporal Filter Console */}
              <div className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] p-5 shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] w-full" data-api-unique-id='mysalaryview-re5b317de5802524c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="flex flex-wrap items-center gap-4 w-full" data-api-unique-id='mysalaryview-r6c0e65bea89f8a71-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="w-[180px] shrink-0" data-api-unique-id='mysalaryview-r199b815b5b1ad378-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <Select value={state.filterForm.year} onValueChange={val => handlers.handleFilterChange('year', val)} disabled={state.isLoadingPeriods} data-api-unique-id='mysalaryview-r869c31dcab2e800c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <SelectTrigger className="h-12 bg-[#0F172A] border border-[#334155] hover:border-[#F59E0B]/50 rounded-[12px] px-4 text-[#E2E8F0] font-body focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent transition-all w-full truncate" data-api-unique-id='mysalaryview-r80d78c5a759a15b8-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                        <Calendar className="size-4 mr-2 text-[#94A3B8] shrink-0" data-api-unique-id='mysalaryview-ra2f41355ded9b1a4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                        <SelectValue placeholder="Year" data-api-unique-id='mysalaryview-r7a32c79f87b01a86-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1E293B] border-[#334155] text-[#E2E8F0] rounded-[12px]" data-api-unique-id='mysalaryview-ra75d905cc315bf40-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                        {state.availablePeriods.map((y, index) => <SelectItem key={y.year} value={y.year.toString()} className="focus:bg-[#0EA5E9]/20 focus:text-white cursor-pointer rounded-md" data-api-unique-id='mysalaryview-reb01f286831972e2-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                            {y.year}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-[180px] shrink-0" data-api-unique-id='mysalaryview-r23b41b14fa6aa82e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <Select value={state.filterForm.month} onValueChange={val => handlers.handleFilterChange('month', val)} disabled={state.isLoadingPeriods || !state.filterForm.year} data-api-unique-id='mysalaryview-r6ab15cac6878eea9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <SelectTrigger className="h-12 bg-[#0F172A] border border-[#334155] hover:border-[#F59E0B]/50 rounded-[12px] px-4 text-[#E2E8F0] font-body focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent transition-all w-full truncate disabled:opacity-50" data-api-unique-id='mysalaryview-ra50bb8a5eff47b72-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                        <Layers className="size-4 mr-2 text-[#94A3B8] shrink-0" data-api-unique-id='mysalaryview-rf8100731d569faa0-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                        <SelectValue placeholder="Month" data-api-unique-id='mysalaryview-ra86ac03f844b8e5d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1E293B] border-[#334155] text-[#E2E8F0] rounded-[12px]" data-api-unique-id='mysalaryview-r5a1c5693c97c3590-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                        {state.availableMonthsForSelectedYear.map((m, index) => <SelectItem key={m} value={m.toString()} className="focus:bg-[#0EA5E9]/20 focus:text-white cursor-pointer rounded-md" data-api-unique-id='mysalaryview-re90527412c31c43d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                            {m}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={handlers.handleFilterApply} disabled={state.isLoadingPeriods || !state.filterForm.year || !state.filterForm.month} className="h-12 inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] px-8 disabled:opacity-50 disabled:hover:shadow-none min-w-[160px]" data-api-unique-id='mysalaryview-r764859fb301eb242-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <Activity className="size-4 mr-2 shrink-0" data-api-unique-id='mysalaryview-r90aba4bd0e9aa0c3-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                    <span className="truncate" data-api-unique-id='mysalaryview-r81d0278eb5108dbd-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Retrieve Data</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Key Visual Area */}
            <div className="col-span-12 lg:col-span-6 relative aspect-video lg:aspect-square w-full rounded-[12px] overflow-hidden border border-[#334155] shadow-[0_0_0_1px_#334155,0_25px_50px_-12px_rgba(0,0,0,0.8)] shrink-0 bg-[#0F172A]" data-api-unique-id='mysalaryview-r3fa7d6ad79daf491-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
               <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0D14]/80 via-transparent to-transparent z-10 pointer-events-none" data-api-unique-id='mysalaryview-rd9b9feaaff025c9b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
               <EditableImg propKey="hero-industrial-visual" needLargeImage={true} description="Abstract high contrast macro shot of a dark industrial server room or data mainframes glowing with amber and electric cyan lights, sharp metallic textures, cinematic telemetry interface aesthetics, dark background" keywords="industrial telemetry server rack glowing abstract" className="w-full h-full object-cover" data-api-unique-id='mysalaryview-r5a706765dbf35fc6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
               {/* Decorative Overlay Frame */}
               <div className="absolute inset-0 z-20 pointer-events-none border-[1px] border-white/5 m-4 rounded-[8px]" data-api-unique-id='mysalaryview-r2f171afaa400f01c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
               <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2" data-api-unique-id='mysalaryview-re63223aed2d5f834-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                 <span className="size-2.5 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_#14B8A6]" data-api-unique-id='mysalaryview-rc8843b344b6ac07c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                 <span className="text-xs font-bold tracking-widest text-[#14B8A6] uppercase truncate" data-api-unique-id='mysalaryview-r68a558d3271ad18a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>System Active</span>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Mathematical Bridging Logic */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Mathematical Bridging Logic" data-api-unique-id='mysalaryview-r81a0fd1f604eb8b3-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
        <div className="container mx-auto px-8 py-8 relative z-10" data-api-unique-id='mysalaryview-rd594ede43a7ddee9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
          <div className="w-full bg-[#111827]/60 backdrop-blur-md border border-[#334155] rounded-[12px] p-4 flex flex-wrap items-center justify-between gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]" data-api-unique-id='mysalaryview-r3c8000c4b5e45857-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
             <div className="flex items-center gap-3 w-full lg:w-auto shrink-0" data-api-unique-id='mysalaryview-r8ad10875029e17f6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
               <div className="size-10 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='mysalaryview-r21ac5af2d5d47b1b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <CircuitBoard className="size-5" data-api-unique-id='mysalaryview-rade1b42656fb7460-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
               </div>
               <span className="font-header text-sm text-[#94A3B8] uppercase tracking-widest truncate" data-api-unique-id='mysalaryview-rc902957b9fe27536-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Calculation Logic Protocol</span>
             </div>
             
             <div className="flex-1 min-w-0 flex flex-wrap items-center justify-end gap-x-3 gap-y-2 text-sm font-display tracking-widest uppercase overflow-hidden" data-api-unique-id='mysalaryview-r46ca4e9a1ea4d9e1-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <span className="truncate text-white bg-[#1E293B] px-3 py-1.5 rounded-[4px] border border-[#334155] shrink-0" data-api-unique-id='mysalaryview-r35705497e9293607-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Base Salary</span>
                <span className="text-[#0EA5E9] font-bold shrink-0" data-api-unique-id='mysalaryview-ra23a5b2ec001e2db-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>+</span>
                <span className="truncate text-white bg-[#1E293B] px-3 py-1.5 rounded-[4px] border border-[#334155] shrink-0" data-api-unique-id='mysalaryview-re00cb65407343b84-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Allowances</span>
                <span className="text-[#EF4444] font-bold shrink-0" data-api-unique-id='mysalaryview-r140c4c4b0f11429a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>-</span>
                <span className="truncate text-white bg-[#1E293B] px-3 py-1.5 rounded-[4px] border border-[#334155] shrink-0" data-api-unique-id='mysalaryview-r8b5edbd2ffc90420-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Absence</span>
                <span className="text-[#F59E0B] font-bold shrink-0" data-api-unique-id='mysalaryview-r5d0cb2426fd7a807-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>-</span>
                <span className="truncate text-white bg-[#1E293B] px-3 py-1.5 rounded-[4px] border border-[#334155] shrink-0" data-api-unique-id='mysalaryview-r2a1ff60b47d2ae91-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Late</span>
                <span className="text-[#14B8A6] font-bold text-lg shrink-0" data-api-unique-id='mysalaryview-r90b6890c5e430fd7-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>=</span>
                <span className="truncate text-[#14B8A6] border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-4 py-1.5 rounded-[4px] font-bold shadow-[0_0_10px_rgba(20,184,166,0.1)] shrink-0" data-api-unique-id='mysalaryview-r18d9e1ff1a69916e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Final Disbursed</span>
             </div>
          </div>
        </div>
      </section>

      {/* 3. Period Compensation Breakdown */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Period Compensation Breakdown" data-api-unique-id='mysalaryview-ra3bd4a1f94d3ded5-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#F59E0B]/5 blur-[150px] rounded-full -z-10 pointer-events-none" data-api-unique-id='mysalaryview-rba9ae5b59dbbf97d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
        
        <div className="container mx-auto px-8 py-20 relative z-10 space-y-8" data-api-unique-id='mysalaryview-r5fe658c246605a18-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
          
          <div className="flex flex-wrap items-center justify-between gap-4 w-full border-b border-[#334155] pb-6" data-api-unique-id='mysalaryview-r66eba18cce23bd76-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
            <div className="flex items-center gap-4 shrink-0 w-full lg:w-auto" data-api-unique-id='mysalaryview-r08715da5ab3c4005-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='mysalaryview-r26be3098da7518ea-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <Calculator className="size-6" data-api-unique-id='mysalaryview-r1912e40c34eecd97-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
              </div>
              <div className="flex flex-col min-w-0" data-api-unique-id='mysalaryview-r0972a59f8509ce8d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                 <h2 className="font-header text-2xl font-bold text-white tracking-tight truncate" data-api-unique-id='mysalaryview-rd8e188af1a4e56f8-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Breakdown Matrix</h2>
                 <p className="text-sm text-[#94A3B8] font-body truncate" data-api-unique-id='mysalaryview-ra2a10e4f3ec50bcc-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Real-time analytical deconstruction of active parameters.</p>
              </div>
            </div>
            
            {state.breakdown && <div className="shrink-0 w-full lg:w-auto flex justify-start lg:justify-end" data-api-unique-id='mysalaryview-r0b3aa5e8f821c470-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="flex items-center gap-2 bg-[#1E293B] px-4 py-2 rounded-full border border-[#334155] min-w-0" data-api-unique-id='mysalaryview-r373b36f91ac9dd9d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                   <Zap className="size-4 text-[#F59E0B] shrink-0" data-api-unique-id='mysalaryview-r3f0c33d245968250-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                   <span className="text-sm font-medium tracking-wide uppercase text-[#E2E8F0] truncate" data-api-unique-id='mysalaryview-r1f37fdd8a52580db-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    PRD: {state.breakdown.payroll_period_year} // {state.breakdown.payroll_period_month.toString().padStart(2, '0')}
                  </span>
                </div>
              </div>}
          </div>

          {state.isLoadingBreakdown ? <div className="grid grid-cols-12 gap-8 w-full" data-api-unique-id='mysalaryview-rea1c9d666a4be0b6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              {_items.map((i, index) => <div key={i} className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-5 h-[240px] flex flex-col gap-4 shadow-[var(--shadow-card)] w-full" data-api-unique-id='mysalaryview-r647d79bf3294179a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                  <div className="flex items-center gap-3" data-api-unique-id='mysalaryview-r7afc58f69dbebe0e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                     <Skeleton className="size-10 rounded-[8px] bg-[#1E293B] shrink-0" data-api-unique-id='mysalaryview-r7010b73ba054e7ff-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                     <Skeleton className="h-6 flex-1 bg-[#1E293B] rounded-[4px]" data-api-unique-id='mysalaryview-re083d73b69a01e69-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                  </div>
                  <Skeleton className="h-16 w-3/4 bg-[#1E293B] rounded-[4px] mt-auto" data-api-unique-id='mysalaryview-r30f00823bc322b19-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                  <Skeleton className="h-4 w-1/3 bg-[#1E293B] rounded-[4px]" data-api-unique-id='mysalaryview-r17f0717a8eff6a9a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                </div>)}
            </div> : !state.breakdown ? <div className="bg-[#111827]/80 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] p-16 flex flex-col items-center justify-center text-center space-y-6 w-full shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]" data-api-unique-id='mysalaryview-r71bec28ac66188da-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#94A3B8] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='mysalaryview-rf2d79c12ee3faad2-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <ShieldAlert className="size-8" data-api-unique-id='mysalaryview-r22045ee00ada0e52-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
              </div>
              <div className="space-y-2 w-full flex flex-col items-center" data-api-unique-id='mysalaryview-r5e6a281aed4a9c45-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <h3 className="font-header text-xl font-semibold text-white truncate w-full max-w-[400px]" data-api-unique-id='mysalaryview-r3237313072415168-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Telemetry Void</h3>
                <p className="text-[#94A3B8] font-body text-base w-full max-w-[400px] line-clamp-2" data-api-unique-id='mysalaryview-rb38d390685d17e4d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  Awaiting temporal parameters to query mathematical breakdown. Input data via the top console.
                </p>
              </div>
            </div> : <div className="grid grid-cols-12 gap-8 w-full" data-api-unique-id='mysalaryview-ra360c6a9f1cd5f26-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              
              {/* Card 1: Net Disbursement Readout */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 relative overflow-hidden flex flex-col transition-colors hover:border-[#F59E0B]/50 w-full" data-api-unique-id='mysalaryview-r889cc2f787f1e133-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-[0.03]" data-api-unique-id='mysalaryview-re7286357d4c1b4f0-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <DollarSign className="size-48 text-white -mr-12 -mt-12" data-api-unique-id='mysalaryview-r06e165f20058cb0a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                </div>
                <div className="flex-1 space-y-1 relative z-10 w-full flex flex-col" data-api-unique-id='mysalaryview-r41046d375802c31a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="flex items-center gap-3 mb-6 w-full" data-api-unique-id='mysalaryview-r337f463a26357194-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shrink-0" data-api-unique-id='mysalaryview-r620639a270170628-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <DollarSign className="size-5" data-api-unique-id='mysalaryview-ra9533f17d7cab4bc-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                    </div>
                    <CardTitle className="font-header text-lg font-semibold text-[#E2E8F0] tracking-wide truncate w-full" data-api-unique-id='mysalaryview-r6048407390645695-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Net Disbursement</CardTitle>
                  </div>
                  <div className="flex items-baseline gap-2 w-full" data-api-unique-id='mysalaryview-r6ce762370c7cdcaa-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="text-sm font-medium text-[#94A3B8] shrink-0" data-api-unique-id='mysalaryview-rb0f010e39cde935d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>JOD</span>
                    <span className="font-display text-5xl font-bold text-white tracking-tight truncate w-full block" data-api-unique-id='mysalaryview-ra8009de3dd0748ea-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      {state.breakdown.payroll_final_salary}
                    </span>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-[#334155]/50 flex items-center justify-between gap-4 relative z-10 w-full" data-api-unique-id='mysalaryview-re96af810ee4fe2f9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${STATUS_COLORS[state.breakdown.payroll_payment_status].bg} ${STATUS_COLORS[state.breakdown.payroll_payment_status].border} shrink-0`} data-api-unique-id='mysalaryview-r38df1bb0c72cec97-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className={`size-2.5 rounded-full animate-pulse ${STATUS_COLORS[state.breakdown.payroll_payment_status].dot} ${STATUS_COLORS[state.breakdown.payroll_payment_status].glow} shrink-0`} data-api-unique-id='mysalaryview-rea84d275a2192e18-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                    <span className={`text-xs font-bold tracking-wider uppercase ${STATUS_COLORS[state.breakdown.payroll_payment_status].text} truncate`} data-api-unique-id='mysalaryview-rea716f7b99951a7b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      {STATUS_LABELS[state.breakdown.payroll_payment_status]}
                    </span>
                  </div>
                  <span className="text-sm text-[#94A3B8] truncate min-w-0 flex-1 text-right font-mono" data-api-unique-id='mysalaryview-rb098d8129acdca14-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    {state.breakdown.payroll_payment_date ? state.breakdown.payroll_payment_date.substring(0, 10) : 'PENDING'}
                  </span>
                </div>
              </Card>

              {/* Card 2: Compensation Additions */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 relative overflow-hidden flex flex-col transition-colors hover:border-[#0EA5E9]/50 w-full" data-api-unique-id='mysalaryview-ra011661b4ad915f4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="flex items-center gap-3 mb-6 w-full" data-api-unique-id='mysalaryview-re4f6098dbe1f132f-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9] shrink-0" data-api-unique-id='mysalaryview-r31ecc450de7d08ea-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <PlusCircle className="size-5" data-api-unique-id='mysalaryview-r41ea6e07f03a2e59-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                  </div>
                  <CardTitle className="font-header text-lg font-semibold text-[#E2E8F0] tracking-wide truncate w-full" data-api-unique-id='mysalaryview-r4ffb52f903fb8919-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Gross Additions</CardTitle>
                </div>
                <CardContent className="p-0 space-y-4 flex-1 w-full flex flex-col justify-end" data-api-unique-id='mysalaryview-r0735432f4a07fc01-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 w-full gap-4" data-api-unique-id='mysalaryview-r8544cf8c5c93c9bf-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="text-[#94A3B8] font-medium truncate flex-1 min-w-0" data-api-unique-id='mysalaryview-r6d945352eef0213d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Base Salary</span>
                    <span className="text-white font-display text-xl font-bold truncate shrink-0 max-w-[150px]" data-api-unique-id='mysalaryview-r9394cd0e1bb2d82e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>{state.breakdown.payroll_base_salary}</span>
                  </div>
                  <div className="flex items-center justify-between w-full gap-4" data-api-unique-id='mysalaryview-red2da555d79dfec6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="text-[#94A3B8] font-medium truncate flex-1 min-w-0" data-api-unique-id='mysalaryview-r347edee210c55e30-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Allowances</span>
                    <span className="text-[#0EA5E9] font-display text-xl font-bold truncate shrink-0 max-w-[150px]" data-api-unique-id='mysalaryview-r985b3e23465d371c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>{state.breakdown.payroll_allowances}</span>
                  </div>
                </CardContent>
                {/* Data-Driven Emblem: Simulated progress lines */}
                <div className="mt-6 flex flex-col gap-1.5 shrink-0 w-full" data-api-unique-id='mysalaryview-raa3d668543618132-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                   <div className="w-full h-1 bg-[#1E293B] rounded-full overflow-hidden" data-api-unique-id='mysalaryview-r311fc16ca734e472-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <div className="h-full bg-white/20 w-3/4" data-api-unique-id='mysalaryview-rbb81ab48066258ec-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                   </div>
                   <div className="w-full h-1 bg-[#1E293B] rounded-full overflow-hidden" data-api-unique-id='mysalaryview-reafdf01564b1c3c6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <div className="h-full bg-[#0EA5E9] shadow-[0_0_10px_#0EA5E9] w-1/4" data-api-unique-id='mysalaryview-rcd5db59cfa135519-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                   </div>
                </div>
              </Card>

              {/* Card 3: System Deductions */}
              <Card className="col-span-12 lg:col-span-4 bg-[#111827]/90 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 relative overflow-hidden flex flex-col transition-colors hover:border-[#EF4444]/50 w-full" data-api-unique-id='mysalaryview-rf45fe7947b9e4814-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <div className="flex items-center gap-3 mb-6 w-full" data-api-unique-id='mysalaryview-r5254102affd06416-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#EF4444] shrink-0" data-api-unique-id='mysalaryview-ra207d8e03283dfd4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <MinusCircle className="size-5" data-api-unique-id='mysalaryview-r3538e446378fa2b5-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                  </div>
                  <CardTitle className="font-header text-lg font-semibold text-[#E2E8F0] tracking-wide truncate w-full" data-api-unique-id='mysalaryview-r80a1e7d085946db4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Penalty Deductions</CardTitle>
                </div>
                <CardContent className="p-0 space-y-4 flex-1 w-full flex flex-col justify-end" data-api-unique-id='mysalaryview-r66cdc5aabe357192-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 w-full gap-4" data-api-unique-id='mysalaryview-r7b0f541d78db3c08-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="text-[#94A3B8] font-medium flex items-center gap-2 flex-1 min-w-0" data-api-unique-id='mysalaryview-r687622ec0feae4c3-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      {Number(state.breakdown.payroll_absence_deductions) > 0 && <span className="size-1.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_#EF4444] shrink-0" data-api-unique-id='mysalaryview-rffdd07258d897896-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />}
                      <span className="truncate" data-api-unique-id='mysalaryview-re0c846a123a4d636-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Absence Logic</span>
                    </span>
                    <span className="text-[#EF4444] font-display text-xl font-bold truncate shrink-0 max-w-[150px]" data-api-unique-id='mysalaryview-r40847395a68bc986-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>{state.breakdown.payroll_absence_deductions}</span>
                  </div>
                  <div className="flex items-center justify-between w-full gap-4" data-api-unique-id='mysalaryview-r143e4b47b71c4d33-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="text-[#94A3B8] font-medium flex items-center gap-2 flex-1 min-w-0" data-api-unique-id='mysalaryview-ra24f9222a2768cf0-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      {Number(state.breakdown.payroll_late_deductions) > 0 && <span className="size-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_6px_#F59E0B] shrink-0" data-api-unique-id='mysalaryview-re45733e77c5f01f8-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />}
                      <span className="truncate" data-api-unique-id='mysalaryview-rb91b47f65b35a829-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Tardiness Logic</span>
                    </span>
                    <span className="text-[#F59E0B] font-display text-xl font-bold truncate shrink-0 max-w-[150px]" data-api-unique-id='mysalaryview-r22e5bd7b49f86c5f-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>{state.breakdown.payroll_late_deductions}</span>
                  </div>
                </CardContent>
                {/* Data-Driven Emblem: Warning Track */}
                <div className="mt-6 flex gap-1 shrink-0 w-full" data-api-unique-id='mysalaryview-r82d3d7600cebf98b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  {Array.from({
                length: 12
              }).map((_, index) => <div key={index} className={`h-1.5 flex-1 rounded-[2px] ${Number(state.breakdown!.payroll_absence_deductions) > 0 || Number(state.breakdown!.payroll_late_deductions) > 0 ? index < 3 ? 'bg-[#EF4444] shadow-[0_0_6px_#EF4444]' : index < 5 ? 'bg-[#F59E0B] shadow-[0_0_6px_#F59E0B]' : 'bg-[#1E293B]' : 'bg-[#1E293B]'}`} data-api-unique-id='mysalaryview-re0bc9b029e415af4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />)}
                </div>
              </Card>

            </div>}
        </div>
      </section>

      {/* 4. Historical Disbursement Ledger */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-controller-name="Historical Ledger Matrix" data-api-unique-id='mysalaryview-r922d31b70e4ed56a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
        <div className="container mx-auto px-8 py-20 relative z-10 space-y-8" data-api-unique-id='mysalaryview-r7d9abc0ca16d693d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
          
          <div className="flex flex-col min-w-0" data-api-unique-id='mysalaryview-rc13e59f2128d1bcd-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
            <h2 className="font-header text-2xl font-bold text-white tracking-tight flex items-center gap-3 truncate w-full" data-api-unique-id='mysalaryview-re18f50210bb9c1c9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              <History className="size-6 text-[#0EA5E9] shrink-0" data-api-unique-id='mysalaryview-r4d0c60b60f00b832-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
              <span className="truncate" data-api-unique-id='mysalaryview-r7c95e9d1545bd2bb-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Disbursement History</span>
            </h2>
            <p className="text-[#94A3B8] font-body mt-2 truncate w-full" data-api-unique-id='mysalaryview-r53f5f7a7e242a50d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Immutable ledger of past financial executions and structural parameters.</p>
          </div>

          <div className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] bg-gradient-to-b from-[#111827] to-[#0F172A] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col w-full" data-api-unique-id='mysalaryview-rc36a2fae85556369-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
            <div className="p-0 overflow-x-auto w-full" data-api-unique-id='mysalaryview-rb7f8256cf3ce319c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
              <Table className="w-full min-w-[800px] border-collapse" data-api-unique-id='mysalaryview-rd459119611877cf3-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <TableHeader data-api-unique-id='mysalaryview-r25cb911c538c0c4d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <TableRow className="border-b border-[#334155] hover:bg-transparent bg-[#0F172A]/50" data-api-unique-id='mysalaryview-rcec6f0a5204de420-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <TableHead className="text-[#94A3B8] font-body font-semibold uppercase tracking-wider h-14 px-6 w-[25%]" data-api-unique-id='mysalaryview-r7ff8f237097fe25b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Period</TableHead>
                    <TableHead className="text-[#94A3B8] font-body font-semibold uppercase tracking-wider h-14 px-6 w-[25%]" data-api-unique-id='mysalaryview-r7e3c251cab4f5aed-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Final Disbursed</TableHead>
                    <TableHead className="text-[#94A3B8] font-body font-semibold uppercase tracking-wider h-14 px-6 w-[25%]" data-api-unique-id='mysalaryview-r612575448589c03f-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Execution Date</TableHead>
                    <TableHead className="text-[#94A3B8] font-body font-semibold uppercase tracking-wider h-14 px-6 w-[25%] text-right" data-api-unique-id='mysalaryview-r530cd482555e5c1c-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>System Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='mysalaryview-rda425ca2eaa0f2e8-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  {state.isLoadingHistory ? Array.from({
                  length: 5
                }).map((_, index) => <TableRow key={index} className="border-b border-[#334155]/50 hover:bg-transparent" data-api-unique-id='mysalaryview-re58745f0b01aefeb-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                      <TableCell className="px-6 py-5" data-api-unique-id='mysalaryview-r97e5324b9340cc66-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'><Skeleton className="h-5 w-24 bg-[#1E293B] rounded-[4px]" data-api-unique-id='mysalaryview-r73941bbf8bff7f38-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' /></TableCell>
                      <TableCell className="px-6 py-5" data-api-unique-id='mysalaryview-rc66ca852c4a7cba9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'><Skeleton className="h-6 w-32 bg-[#1E293B] rounded-[4px]" data-api-unique-id='mysalaryview-r32865095b148e213-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' /></TableCell>
                      <TableCell className="px-6 py-5" data-api-unique-id='mysalaryview-r022348d559346863-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'><Skeleton className="h-5 w-28 bg-[#1E293B] rounded-[4px]" data-api-unique-id='mysalaryview-rcd7c1736ab03a4e4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' /></TableCell>
                      <TableCell className="px-6 py-5 flex justify-end" data-api-unique-id='mysalaryview-rf83f4435a8dcfa9b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'><Skeleton className="h-8 w-24 rounded-full bg-[#1E293B]" data-api-unique-id='mysalaryview-r54ec85ef208962ac-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' /></TableCell>
                    </TableRow>) : state.historyList.length === 0 ? <TableRow className="hover:bg-transparent" data-api-unique-id='mysalaryview-r2e8f243e71346ba6-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                      <TableCell colSpan={4} className="h-[250px] text-center" data-api-unique-id='mysalaryview-r3e128af3ef499677-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                        <div className="flex flex-col items-center justify-center space-y-4 text-[#94A3B8] w-full" data-api-unique-id='mysalaryview-r008a343c35c116e2-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                          <AlertCircle className="size-10 text-[#334155] shrink-0" data-api-unique-id='mysalaryview-rbbad80b7e4a7aa3b-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                          <p className="font-medium font-body truncate max-w-sm w-full" data-api-unique-id='mysalaryview-r099af6a66d2ce703-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>No historical records logged in the data stream.</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.historyList.map((item, index) => <TableRow key={item.payroll_id} className="border-b border-[#334155]/50 hover:bg-[#1E293B]/30 transition-colors" data-api-unique-id='mysalaryview-rbf9b894f8743a6a9-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                      <TableCell className="px-6 py-5 font-medium text-[#E2E8F0]" data-api-unique-id='mysalaryview-r8f27459ed6bc1dbf-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                        <div className="flex items-center gap-3 w-full min-w-0" data-api-unique-id='mysalaryview-r8a1efa2c2a6b4f3a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                          <Calendar className="size-4 text-[#94A3B8] shrink-0" data-api-unique-id='mysalaryview-ra395a7e4fc2b3dd4-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                          <span className="truncate flex-1 min-w-0 font-mono" data-api-unique-id='mysalaryview-rfab121b4bd29f7a1-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                            {item.payroll_period_year} / {item.payroll_period_month.toString().padStart(2, '0')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-5" data-api-unique-id='mysalaryview-r27d6b56045ddab15-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                        <div className="flex items-baseline gap-1 min-w-0 w-full" data-api-unique-id='mysalaryview-r8c5c0e83cf33d124-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                          <span className="font-display font-bold text-lg text-white truncate max-w-[150px]" data-api-unique-id='mysalaryview-r1d1b3896b1c337f1-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                            {item.payroll_final_salary}
                          </span>
                          <span className="text-xs text-[#94A3B8] font-body shrink-0" data-api-unique-id='mysalaryview-r654b5c6860ee9a96-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>JOD</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-5 text-[#94A3B8] font-mono truncate max-w-[200px]" data-api-unique-id='mysalaryview-rc7388a39886ee579-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                        {item.payroll_payment_date ? item.payroll_payment_date.substring(0, 10) : '—'}
                      </TableCell>
                      <TableCell className="px-6 py-5 text-right w-full" data-api-unique-id='mysalaryview-ra7d8ce399abcc66a-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                        <div className="flex justify-end w-full" data-api-unique-id='mysalaryview-r3a2c2a56840c0716-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                          <div className={`inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full border ${STATUS_COLORS[item.payroll_payment_status].bg} ${STATUS_COLORS[item.payroll_payment_status].border} shrink-0`} data-api-unique-id='mysalaryview-r137b9740c92cb921-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                            <span className={`size-2 rounded-full ${STATUS_COLORS[item.payroll_payment_status].dot} ${STATUS_COLORS[item.payroll_payment_status].glow} shrink-0`} data-api-unique-id='mysalaryview-rb23a8462c9fd614e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1' />
                            <span className={`text-[11px] font-bold tracking-wider uppercase ${STATUS_COLORS[item.payroll_payment_status].text} truncate max-w-[100px]`} data-api-unique-id='mysalaryview-r6e05a71a6641f572-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' data-api-in-loop='1'>
                              {STATUS_LABELS[item.payroll_payment_status]}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Controls */}
            {!state.isLoadingHistory && state.historyList.length > 0 && <div className="p-4 border-t border-[#334155] bg-[#0F172A] flex flex-wrap items-center justify-between gap-4 w-full" data-api-unique-id='mysalaryview-r7ca26931d55d1f92-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                <p className="text-sm text-[#94A3B8] font-medium truncate flex-1 min-w-0 max-w-[200px]" data-api-unique-id='mysalaryview-r3132244995282027-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  Page {state.historyPage} of {state.totalPages}
                </p>
                <div className="flex items-center gap-3 shrink-0" data-api-unique-id='mysalaryview-r035abf6eec37abac-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                  <Button variant="outline" disabled={state.historyPage <= 1 || state.isLoadingHistory} onClick={handlers.handlePreviousPage} className="h-10 inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-transparent text-[#0EA5E9] hover:bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 hover:border-[#0EA5E9] focus-visible:ring-2 focus-visible:ring-[#0EA5E9] px-6 disabled:opacity-50 disabled:hover:bg-transparent min-w-[100px]" data-api-unique-id='mysalaryview-r674a8b5b741f4f4d-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <ChevronLeft className="size-4 mr-1 shrink-0" data-api-unique-id='mysalaryview-ra93819b5caf7896e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                    <span className="truncate" data-api-unique-id='mysalaryview-rbf20c10e57116ce3-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Prev</span>
                  </Button>
                  <Button variant="outline" disabled={state.historyPage >= state.totalPages || state.isLoadingHistory} onClick={handlers.handleNextPage} className="h-10 inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-transparent text-[#0EA5E9] hover:bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 hover:border-[#0EA5E9] focus-visible:ring-2 focus-visible:ring-[#0EA5E9] px-6 disabled:opacity-50 disabled:hover:bg-transparent min-w-[100px]" data-api-unique-id='mysalaryview-r4009ece18436e104-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>
                    <span className="truncate" data-api-unique-id='mysalaryview-r637a29b3a01d644e-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView'>Next</span>
                    <ChevronRight className="size-4 ml-1 shrink-0" data-api-unique-id='mysalaryview-rd3bab234f5de8521-s1323897622' data-api-unique-page-name='src/frontend/components/MySalaryView' />
                  </Button>
                </div>
              </div>}
          </div>

        </div>
      </section>

    </main>;
};