'use client';

import React from 'react';
import type { AttendanceStatus, AttendanceMethod } from '@/frontend/actions/MyAttendance';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { MyAttendanceState, MyAttendanceHandlers } from '@/frontend/hooks/useMyAttendance';
import EditableImg from "@/@base/EditableImg";
import { Activity, Clock, CalendarDays, Key, MapPin, AlertCircle, CheckCircle2, XCircle, Timer, ShieldAlert, Fingerprint, Calendar as CalendarIcon, Cpu, Fingerprint as FingerprintIcon, LocateFixed, Network } from 'lucide-react';

// ===== Theme Tokens & Configuration =====
const STATUS_CONFIG: Record<string, {
  color: string;
  bg: string;
  border: string;
  dot: string;
  icon: React.ElementType;
}> = {
  PRESENT: {
    color: 'text-[#14B8A6]',
    bg: 'bg-[#14B8A6]/10',
    border: 'border-[#14B8A6]/30',
    dot: 'bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.6)]',
    icon: CheckCircle2
  },
  LATE: {
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
    border: 'border-[#F59E0B]/30',
    dot: 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.6)]',
    icon: AlertCircle
  },
  ABSENT: {
    color: 'text-[#EF4444]',
    bg: 'bg-[#EF4444]/10',
    border: 'border-[#EF4444]/30',
    dot: 'bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.6)]',
    icon: XCircle
  },
  EARLY_LEAVE: {
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
    border: 'border-[#F59E0B]/30',
    dot: 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.6)]',
    icon: AlertCircle
  },
  DEFAULT: {
    color: 'text-[#94A3B8]',
    bg: 'bg-[#1E293B]/50',
    border: 'border-[#334155]',
    dot: 'bg-[#94A3B8]',
    icon: Clock
  }
};
const STATUS_LABELS: Record<string, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
const getStatusConfig = (status?: string | null) => {
  if (status && STATUS_CONFIG[status]) return STATUS_CONFIG[status];
  return STATUS_CONFIG.DEFAULT;
};

// Extracted Bento Card Base Class for strict consistency
const BENTO_CARD_BASE = "bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 relative overflow-hidden flex flex-col transition-colors hover:border-[#F59E0B]/50 hover:bg-[#111827] bg-gradient-to-b from-[#111827] to-[#0F172A] min-w-0";
interface Props {
  state: MyAttendanceState;
  handlers: MyAttendanceHandlers;
}
export const MyAttendanceView = ({
  state,
  handlers
}: Props) => {
  const {
    dashboardData,
    historyData,
    isDashboardLoading,
    isHistoryLoading,
    isActionLoading,
    filterForm,
    canCheckIn,
    canCheckOut
  } = state;
  const {
    handleFormFieldChange,
    handleCheckIn,
    handleCheckOut,
    applyMonthFilter,
    applyDateRangeFilter,
    clearFilters,
    loadDashboard
  } = handlers;

  // --- 1. Loading State ---
  if (isDashboardLoading && !dashboardData) {
    return <main className="min-h-screen bg-[#0A0D14] flex flex-col items-center justify-center relative overflow-hidden z-0 w-full" data-api-unique-id='myattendanceview-r29df38354083f87b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        {/* Sub-surface illumination */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#0EA5E9]/10 blur-[120px] rounded-full -z-10 pointer-events-none animate-pulse" data-api-unique-id='myattendanceview-r9f6724eaef82fe04-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
        
        <div className="relative z-10 flex flex-col items-center p-8 min-w-0" data-api-unique-id='myattendanceview-r3a984638b06ca364-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
          <div className="size-16 rounded-[12px] bg-[#0F172A] border border-[#334155] flex items-center justify-center mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" data-api-unique-id='myattendanceview-rdb90634db5e25194-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
             <Network className="size-8 text-[#0EA5E9] animate-[spin_3s_linear_infinite]" strokeWidth={1.5} data-api-unique-id='myattendanceview-r969d4c4e4d5b963b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#E2E8F0] tracking-tight mb-3 text-center truncate w-full" data-api-unique-id='myattendanceview-rf1d2b40d30e2f95c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Establishing Telemetry Link</h1>
          <p className="font-body text-[#94A3B8] text-center max-w-none truncate w-full" data-api-unique-id='myattendanceview-r9052a215c83f7983-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Synchronizing with central identity matrix...</p>
        </div>
      </main>;
  }

  // --- 2. Error / Not Found State ---
  if (!dashboardData) {
    return <main className="min-h-screen bg-[#0A0D14] flex flex-col items-center justify-center relative overflow-hidden z-0 w-full" data-api-unique-id='myattendanceview-r63da9f18aed55326-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#EF4444]/10 blur-[120px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myattendanceview-rfe2358e2a17c2f08-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
        
        <div className="relative z-10 flex flex-col items-center p-8 bg-[#111827]/80 backdrop-blur-md border border-[#EF4444]/30 rounded-[12px] shadow-[0_0_0_1px_rgba(239,68,68,0.2),0_20px_40px_-20px_rgba(0,0,0,0.7)] min-w-0" data-api-unique-id='myattendanceview-r2875aa07dbed25e3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
           <div className="size-16 rounded-[12px] bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center mb-6" data-api-unique-id='myattendanceview-r817070e9c5de2517-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
             <ShieldAlert className="size-8 text-[#EF4444]" strokeWidth={1.5} data-api-unique-id='myattendanceview-rb95e72e9b393c313-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#E2E8F0] tracking-tight mb-3 text-center truncate w-full" data-api-unique-id='myattendanceview-r82dea92791a39104-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Authentication Failure</h1>
          <p className="font-body text-[#94A3B8] text-center mb-8 line-clamp-3" data-api-unique-id='myattendanceview-re5a65807e91e495e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Unable to resolve active session within the factory matrix. Verification required.</p>
          <Button onClick={loadDashboard} className="rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-8 py-6 font-body font-medium transition-all shrink-0" data-api-unique-id='myattendanceview-r0e9119c82d210c53-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
            Re-initialize Connection
          </Button>
        </div>
      </main>;
  }
  const currentStatusConfig = getStatusConfig(dashboardData.todayStatus.attendance_status);
  return <main className="min-h-screen bg-[#0A0D14] text-[#E2E8F0] flex flex-col selection:bg-[#F59E0B]/30 selection:text-[#F59E0B]" data-api-unique-id='myattendanceview-ra961635a84a36c8d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
      
      {/* ========================================================= */}
      {/* SECTION 1: HERO (Personal Telemetry)                        */}
      {/* ========================================================= */}
      <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0" data-api-unique-id='myattendanceview-r2a11f2bbc88b394b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        {/* Macro Texture: Digital Factory Grid */}
        <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
        backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} data-api-unique-id='myattendanceview-r3188c685cd1ff4ef-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
        {/* Sub-Surface Illumination */}
        <div className="absolute -top-[200px] -right-[200px] w-[800px] h-[800px] bg-[#0EA5E9]/10 blur-[150px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myattendanceview-r8005dd103445271f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
        <div className="absolute top-[20%] -left-[100px] w-[600px] h-[600px] bg-[#14B8A6]/5 blur-[120px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myattendanceview-rd59a60fb30fcebbf-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />

        <div className="container mx-auto px-8 py-24 relative z-10" data-controller-name="Personal Telemetry Header" data-api-unique-id='myattendanceview-rb1cd27064eed3e19-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12" data-api-unique-id='myattendanceview-rbf3be92d28cee9fc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
            
            {/* Left: Titles */}
            <div className="flex-1 min-w-0 space-y-5" data-api-unique-id='myattendanceview-rdbe5b9b534ca470e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1E293B]/80 border border-[#334155] backdrop-blur-sm shadow-sm" data-api-unique-id='myattendanceview-ra46da4ffa6bea51d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <span className="size-2 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.6)]" data-api-unique-id='myattendanceview-r867d1cae431bbe3d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                <span className="font-body text-xs font-semibold tracking-wide uppercase text-[#14B8A6]" data-api-unique-id='myattendanceview-r61f05d7cc3ef3690-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Node Active</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight text-[#F8FAFC] truncate w-full" data-api-unique-id='myattendanceview-r6fb41f86442c3f35-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                Personal Telemetry
              </h1>
              <p className="font-body text-lg leading-relaxed text-[#94A3B8] line-clamp-2" data-api-unique-id='myattendanceview-r65a540f12ea301ce-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                Monitor operational cycles, temporal compliance, and physical presence logs within the factory infrastructure.
              </p>
            </div>

            {/* Right: Abstract Data Emblem (Key Visual) */}
            <div className="hidden md:flex shrink-0 w-72 h-32 bg-[#111827]/50 border border-[#334155] rounded-[12px] p-4 relative overflow-hidden items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]" data-api-unique-id='myattendanceview-rd85371ed702838c0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              {/* Telemetry Scanlines */}
              <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]" style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
            }} data-api-unique-id='myattendanceview-r38d7bb77c26c5098-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
              {/* Simulated Hardware Components */}
              <div className="relative z-10 w-full flex flex-col gap-4" data-api-unique-id='myattendanceview-rceee6ef0d152f5f7-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <div className="flex items-center justify-between gap-2 w-full" data-api-unique-id='myattendanceview-readdd97533709d7e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="h-1 flex-1 bg-[#1E293B] rounded-full overflow-hidden relative" data-api-unique-id='myattendanceview-r918dc3d8d786fac4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="absolute top-0 left-0 h-full w-[45%] bg-[#0EA5E9] shadow-[0_0_10px_rgba(14,165,233,0.5)]" data-api-unique-id='myattendanceview-ra457f715bda78c8c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <Cpu className="size-4 text-[#334155] shrink-0" strokeWidth={2} data-api-unique-id='myattendanceview-r67b8f580d777f103-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                </div>
                <div className="flex items-center justify-between gap-2 w-full" data-api-unique-id='myattendanceview-r76031eb8e67839e4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="h-1 flex-1 bg-[#1E293B] rounded-full overflow-hidden relative" data-api-unique-id='myattendanceview-r6587f017acfef01c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="absolute top-0 left-0 h-full w-[78%] bg-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.5)]" data-api-unique-id='myattendanceview-rcfa13940ff3645ae-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <Activity className="size-4 text-[#334155] shrink-0" strokeWidth={2} data-api-unique-id='myattendanceview-r53607d9fe41f47c0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                </div>
              </div>
              {/* Ambient Internal Glow */}
              <div className="absolute bottom-[-20px] right-[-20px] w-24 h-24 bg-[#0EA5E9]/20 blur-[30px] rounded-full z-0" data-api-unique-id='myattendanceview-r9c32b909bc654313-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* SECTION 2: LIVE COMMAND CENTER (Bento Grid Top)             */}
      {/* ========================================================= */}
      <section className="w-full bg-transparent relative overflow-hidden z-0" data-api-unique-id='myattendanceview-rbc1ce3840a927ceb-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        <div className="container mx-auto px-8 py-20 relative z-10" data-controller-name="Live Status Command" data-api-unique-id='myattendanceview-r26c866ac50df5dce-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" data-api-unique-id='myattendanceview-r625d3a953d2a2379-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
            
            {/* Bento Card 1: Shift Validation (8 Cols) */}
            <div className={`${BENTO_CARD_BASE} lg:col-span-8 space-y-6`} data-api-unique-id='myattendanceview-ra5442c5a982d069e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#334155] pb-5" data-api-unique-id='myattendanceview-r11625274393671f3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <div className="flex items-center gap-3 min-w-0" data-api-unique-id='myattendanceview-r9af031fbc1b8d875-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myattendanceview-r2de77ae453784802-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <Timer className="size-6" strokeWidth={1.5} data-api-unique-id='myattendanceview-rf56949f076e8e883-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <div className="flex flex-col min-w-0" data-api-unique-id='myattendanceview-rb889b78eea6d45f9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <h2 className="font-header text-xl font-semibold tracking-tight text-[#F8FAFC] truncate" data-api-unique-id='myattendanceview-r50492fe334ad1b62-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Active Cycle Validation</h2>
                    <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r2c8b85cdc5dd45a4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Real-time Shift Monitoring</span>
                  </div>
                </div>

                {/* Status Pill Indicator */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${currentStatusConfig.border} ${currentStatusConfig.bg} shrink-0`} data-api-unique-id='myattendanceview-r2065a94fc4cb9d69-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <span className={`size-2.5 rounded-full ${currentStatusConfig.dot} animate-pulse shrink-0`} data-api-unique-id='myattendanceview-rea02f0f42cf9203f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  <span className={`font-body text-sm font-semibold tracking-wide uppercase ${currentStatusConfig.color} truncate`} data-api-unique-id='myattendanceview-rb34cf9243fccef41-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    {dashboardData.todayStatus.attendance_status ? STATUS_LABELS[dashboardData.todayStatus.attendance_status] : 'Awaiting Check-in'}
                  </span>
                </div>
              </div>

              {/* Data Display Area */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-w-0" data-api-unique-id='myattendanceview-r2a17b95494c90538-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                
                {/* Column A: Shift Definition */}
                <div className="bg-[#0F172A] border border-[#334155] rounded-[12px] p-5 flex flex-col justify-between space-y-6 min-w-0 relative overflow-hidden" data-api-unique-id='myattendanceview-r5af624c287df03c9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                   {/* Decorative Corner Bracket */}
                   <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#334155]/50 opacity-50" data-api-unique-id='myattendanceview-ra5b167a24d771fc6-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />

                  <div className="space-y-1 min-w-0" data-api-unique-id='myattendanceview-r6414994808f06cba-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[#1E293B] border border-[#334155] mb-2" data-api-unique-id='myattendanceview-r1877a16112d11e1c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                       <span className="font-body text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-red34b26bd8754d6b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{dashboardData.shift.shift_code}</span>
                    </div>
                    <h3 className="font-header text-lg font-semibold text-[#E2E8F0] truncate w-full" title={dashboardData.shift.shift_name} data-api-unique-id='myattendanceview-r706c87f4216b109c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      {dashboardData.shift.shift_name}
                    </h3>
                  </div>

                  <div className="space-y-4 min-w-0" data-api-unique-id='myattendanceview-r243c3ed54f330364-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="flex items-center gap-3 text-[#94A3B8] bg-[#1E293B]/30 p-3 rounded-[8px] border border-[#334155]/50 min-w-0" data-api-unique-id='myattendanceview-rde7fecafd44eb818-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <Clock className="size-4 shrink-0 text-[#0EA5E9]" data-api-unique-id='myattendanceview-r7c3d418acd682ddc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                      <div className="flex flex-col min-w-0 flex-1" data-api-unique-id='myattendanceview-r5a5f8c40ada70aab-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <span className="font-body text-xs uppercase tracking-wider text-[#64748B] truncate" data-api-unique-id='myattendanceview-r0170464045e35a96-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Time Vector</span>
                        <span className="font-mono text-sm text-[#F1F5F9] truncate" data-api-unique-id='myattendanceview-r9be733b03915debf-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{dashboardData.shift.shift_startTime} — {dashboardData.shift.shift_endTime}</span>
                      </div>
                      <div className="h-8 w-px bg-[#334155] shrink-0 mx-2" data-api-unique-id='myattendanceview-r317fad13609bd281-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                      <div className="flex flex-col min-w-0 items-end shrink-0" data-api-unique-id='myattendanceview-rdf875e894fb00a23-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <span className="font-body text-xs uppercase tracking-wider text-[#64748B] truncate" data-api-unique-id='myattendanceview-rf16e621ae6154f4f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Duration</span>
                        <span className="font-mono text-sm text-[#F1F5F9] truncate" data-api-unique-id='myattendanceview-r4a45d60a6f202aa0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{dashboardData.shift.shift_workingHours}h</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 min-w-0" data-api-unique-id='myattendanceview-r547a0c3fd17c0068-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <div className="flex-1 min-w-0 bg-[#111827] border border-[#334155] rounded-[8px] p-2 flex items-center justify-between" data-api-unique-id='myattendanceview-rbaea0ed341ebfd14-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                         <span className="font-body text-[10px] text-[#64748B] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r3f2f578b42bb74e5-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Late Grace</span>
                         <span className="font-mono text-xs text-[#94A3B8] shrink-0" data-api-unique-id='myattendanceview-rfced156579e8abbe-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>+{dashboardData.shift.shift_lateGraceMinutes}m</span>
                      </div>
                      <div className="flex-1 min-w-0 bg-[#111827] border border-[#334155] rounded-[8px] p-2 flex items-center justify-between" data-api-unique-id='myattendanceview-rfdd0d3f7e6c5a7a8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                         <span className="font-body text-[10px] text-[#64748B] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r0a8f960ca4cc1f96-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Early Allow</span>
                         <span className="font-mono text-xs text-[#94A3B8] shrink-0" data-api-unique-id='myattendanceview-r47cfa7db49efa913-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>-{dashboardData.shift.shift_earlyLeaveMinutes}m</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column B: Interactive Action Core */}
                <div className="flex flex-col justify-between space-y-6 min-w-0" data-api-unique-id='myattendanceview-rd0bda466ff1ec74e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0" data-api-unique-id='myattendanceview-r79e38255dd52c5ad-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <Button onClick={handleCheckIn} disabled={!canCheckIn || isActionLoading} className="w-full flex-1 rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] disabled:opacity-50 disabled:hover:shadow-none font-body font-semibold h-14 transition-all shrink-0" data-api-unique-id='myattendanceview-r83795de005c3839d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <LocateFixed className="size-5 mr-2 shrink-0" data-api-unique-id='myattendanceview-r6d60133872fba0c8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                      ENGAGE CHECK-IN
                    </Button>
                    <Button variant="outline" onClick={handleCheckOut} disabled={!canCheckOut || isActionLoading} className="w-full flex-1 rounded-full bg-transparent text-[#E2E8F0] border border-[#334155] hover:bg-[#1E293B] hover:border-[#F8FAFC] hover:text-[#F8FAFC] disabled:opacity-50 disabled:hover:bg-transparent disabled:border-[#334155] disabled:text-[#94A3B8] font-body font-semibold h-14 transition-all shrink-0" data-api-unique-id='myattendanceview-r747da5866790504b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      TERMINATE CYCLE
                    </Button>
                  </div>

                  {/* Log Ticker */}
                  <div className="flex-1 bg-[#111827]/50 border border-[#334155] rounded-[12px] p-4 flex flex-col justify-center space-y-3 min-w-0" data-api-unique-id='myattendanceview-r82b15715b5f2164d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="flex items-center justify-between min-w-0 border-b border-[#1E293B] pb-2" data-api-unique-id='myattendanceview-re09c708db87ae241-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-rce6da238c3cfa41f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <div className={`size-1.5 rounded-full shrink-0 ${dashboardData.todayStatus.attendance_checkInAt ? 'bg-[#14B8A6] shadow-[0_0_5px_#14B8A6]' : 'bg-[#334155]'}`} data-api-unique-id='myattendanceview-r950bd94f14a53baa-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                        <span className="font-body text-sm text-[#94A3B8] truncate" data-api-unique-id='myattendanceview-rfefee9caaf7b1b3e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Entry Node Captured</span>
                      </div>
                      <span className="font-mono text-sm text-[#F1F5F9] truncate shrink-0 ml-4" data-api-unique-id='myattendanceview-raaffd9bc2e81b098-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        {dashboardData.todayStatus.attendance_checkInAt ? new Date(dashboardData.todayStatus.attendance_checkInAt).toLocaleTimeString() : '--:--:--'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between min-w-0" data-api-unique-id='myattendanceview-r27585ff2cc28cca3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-rebb7af4d140ed7af-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <div className={`size-1.5 rounded-full shrink-0 ${dashboardData.todayStatus.attendance_checkOutAt ? 'bg-[#F59E0B] shadow-[0_0_5px_#F59E0B]' : 'bg-[#334155]'}`} data-api-unique-id='myattendanceview-r43237b788cbec6b6-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                        <span className="font-body text-sm text-[#94A3B8] truncate" data-api-unique-id='myattendanceview-r26432590a217d1e4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Exit Node Captured</span>
                      </div>
                      <span className="font-mono text-sm text-[#F1F5F9] truncate shrink-0 ml-4" data-api-unique-id='myattendanceview-r5d35c6ff0f85d77a-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        {dashboardData.todayStatus.attendance_checkOutAt ? new Date(dashboardData.todayStatus.attendance_checkOutAt).toLocaleTimeString() : '--:--:--'}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Bento Card 2: Identity Matrix (4 Cols) */}
            <div className={`${BENTO_CARD_BASE} lg:col-span-4 flex flex-col`} data-api-unique-id='myattendanceview-r579ce5dffc0a6fbf-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              {/* Subtle ambient glow behind ID card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-[#0EA5E9]/10 blur-[80px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myattendanceview-rad7205a76a7f6862-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />

              <div className="flex flex-col gap-1 border-b border-[#334155] pb-5 mb-5 shrink-0" data-api-unique-id='myattendanceview-r7dec83441b5263f3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <div className="flex items-center gap-3 min-w-0" data-api-unique-id='myattendanceview-rf0ac3c7ce3cc5672-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                   <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myattendanceview-r1b023072c17fc5ee-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <FingerprintIcon className="size-5" strokeWidth={1.5} data-api-unique-id='myattendanceview-r1775e19a3dc46d3c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <h2 className="font-header text-xl font-semibold tracking-tight text-[#F8FAFC] truncate" data-api-unique-id='myattendanceview-r45d38d94a33f60cc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Identity Access</h2>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col items-center justify-center bg-[#0F172A] border border-[#334155] rounded-[12px] p-6 relative overflow-hidden min-h-[220px]" data-api-unique-id='myattendanceview-rd4bc369f77c93e0e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                {/* Precision Crop Marks */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#334155]" data-api-unique-id='myattendanceview-rf2b3a08e5034e3d7-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#334155]" data-api-unique-id='myattendanceview-r327326c401e0412c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#334155]" data-api-unique-id='myattendanceview-rff74558bac353d42-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#334155]" data-api-unique-id='myattendanceview-r7185f63aab31e264-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                
                {/* The Code Image */}
                <div className="w-40 h-40 bg-white p-2 rounded-[8px] overflow-hidden shrink-0 relative z-10" data-api-unique-id='myattendanceview-r8c5c1412b76d0ae4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <EditableImg propKey="employee-qr" keywords={dashboardData.identity.employee_qrCode || 'placeholder-qr'} description="High contrast black and white standard QR code on plain white background for industrial scanning." className="w-full h-full object-contain" data-api-unique-id='myattendanceview-rba5dfcd12c658d2d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                </div>
              </div>

              {/* ID Meta Plate */}
              <div className="mt-5 bg-[#1E293B]/80 border border-[#334155] rounded-[8px] p-4 flex flex-col items-center justify-center shrink-0 min-w-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" data-api-unique-id='myattendanceview-r949206a7bbe0564e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <div className="inline-flex items-center gap-2 mb-1" data-api-unique-id='myattendanceview-r51a10ccd5b4d41ca-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <Key className="size-3 text-[#0EA5E9]" data-api-unique-id='myattendanceview-r2abc76c55343602f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  <p className="font-mono text-xs text-[#0EA5E9] tracking-widest uppercase truncate" data-api-unique-id='myattendanceview-rb84abcbd0e5e5fdc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{dashboardData.identity.employee_code}</p>
                </div>
                <p className="font-header text-base text-[#F8FAFC] font-medium truncate w-full text-center tracking-wide" data-api-unique-id='myattendanceview-rfb72717b15e361c4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  {dashboardData.identity.employee_fullName}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: TEMPORAL ANALYTICS (Middle Row)                  */}
      {/* ========================================================= */}
      <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0" data-api-unique-id='myattendanceview-r09465ca6f171848f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        <div className="container mx-auto px-8 py-20 relative z-10" data-controller-name="Temporal Analytics Matrix" data-api-unique-id='myattendanceview-r6a6d1011538ff311-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
          <div className={`${BENTO_CARD_BASE} space-y-6`} data-api-unique-id='myattendanceview-rd813526170cdcfb5-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
            
            {/* Header & Filter Controls Row */}
            <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-6 border-b border-[#334155] pb-6" data-api-unique-id='myattendanceview-r9ed10c044fe22cfd-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              
              <div className="flex items-center gap-3 shrink-0 min-w-0 mb-2 xl:mb-0" data-api-unique-id='myattendanceview-r2b049acbc50bc3aa-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#14B8A6] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myattendanceview-r834f850e03806dfa-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <CalendarDays className="size-6" strokeWidth={1.5} data-api-unique-id='myattendanceview-rad358e116400111b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                </div>
                <div className="flex flex-col min-w-0" data-api-unique-id='myattendanceview-re7b8392624b605c8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <h2 className="font-header text-xl font-semibold tracking-tight text-[#F8FAFC] truncate" data-api-unique-id='myattendanceview-r2d223ae8114f3204-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Temporal Analytics Array</h2>
                  <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r77caa63a4175a098-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Historical Presence Log</span>
                </div>
              </div>

              {/* Filtering Interface */}
              <div className="flex-1 w-full xl:w-auto min-w-0" data-api-unique-id='myattendanceview-r95945ec380979a69-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <Tabs defaultValue="month" className="w-full" data-api-unique-id='myattendanceview-r90257352e579c31a-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="flex flex-col md:flex-row items-start md:items-end gap-5 justify-between w-full" data-api-unique-id='myattendanceview-r8a176e76df6824bf-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    
                    {/* Tab Navigation & Input Form */}
                    <div className="space-y-4 w-full md:w-auto shrink-0 flex flex-col items-start min-w-0" data-api-unique-id='myattendanceview-ra4e7bca64d125ed4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      
                      <TabsList className="bg-[#0F172A] border border-[#334155] p-1 rounded-full h-auto inline-flex shrink-0 w-full sm:w-auto" data-api-unique-id='myattendanceview-r275979572ec88f76-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <TabsTrigger value="month" className="rounded-full px-6 py-2.5 text-sm font-body font-medium data-[state=active]:bg-[#1E293B] data-[state=active]:text-[#E2E8F0] text-[#94A3B8] transition-all flex-1 sm:flex-none truncate" data-api-unique-id='myattendanceview-ra378a9863bb9bce1-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Cycle Filter</TabsTrigger>
                        <TabsTrigger value="range" className="rounded-full px-6 py-2.5 text-sm font-body font-medium data-[state=active]:bg-[#1E293B] data-[state=active]:text-[#E2E8F0] text-[#94A3B8] transition-all flex-1 sm:flex-none truncate" data-api-unique-id='myattendanceview-re45169912803e09e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Custom Vector</TabsTrigger>
                      </TabsList>

                      {/* Filter Wrap Container (Constraint Followed) */}
                      <div className="w-full" data-api-unique-id='myattendanceview-r148ba94fe6cade4f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <TabsContent value="month" className="m-0 focus-visible:outline-none focus-visible:ring-0" data-api-unique-id='myattendanceview-r9f65410c820ff7ce-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <div className="flex flex-wrap items-center gap-3 w-full" data-api-unique-id='myattendanceview-r2c868b61ed1ef82e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                            <div className="flex-1 sm:flex-none min-w-[200px] max-w-[300px] shrink-0" data-api-unique-id='myattendanceview-r2cddf3f75e44e54b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                              <Input type="month" value={filterForm.month} onChange={e => handleFormFieldChange('month', e.target.value)} className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-11 px-4 rounded-full font-mono text-sm w-full [color-scheme:dark] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all" data-api-unique-id='myattendanceview-rcd12794e9f226ee6-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                            </div>
                            <Button onClick={applyMonthFilter} className="h-11 rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-6 font-body shrink-0 transition-all" data-api-unique-id='myattendanceview-rfb04f31b4b738fee-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Execute</Button>
                            <Button variant="ghost" onClick={clearFilters} className="h-11 rounded-full text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B] px-4 font-body shrink-0 transition-all" data-api-unique-id='myattendanceview-r604a427d29d7611b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Clear</Button>
                          </div>
                        </TabsContent>

                        <TabsContent value="range" className="m-0 focus-visible:outline-none focus-visible:ring-0" data-api-unique-id='myattendanceview-rf2ddc0bb4f538aa0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <div className="flex flex-wrap items-center gap-3 w-full" data-api-unique-id='myattendanceview-r097a97ee622aa4f8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 sm:flex-none w-full sm:w-auto shrink-0" data-api-unique-id='myattendanceview-r97accc8efac79fa0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                              <Input type="date" value={filterForm.startDate} onChange={e => handleFormFieldChange('startDate', e.target.value)} className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-11 px-4 rounded-full font-mono text-sm min-w-[140px] flex-1 w-full sm:w-auto [color-scheme:dark] focus-visible:ring-2 focus-visible:ring-[#F59E0B]" data-api-unique-id='myattendanceview-rc8d404704d53f48c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                              <span className="text-[#94A3B8] shrink-0 font-mono hidden sm:inline-block" data-api-unique-id='myattendanceview-r441a4294ce817342-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>—</span>
                              <Input type="date" value={filterForm.endDate} onChange={e => handleFormFieldChange('endDate', e.target.value)} className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-11 px-4 rounded-full font-mono text-sm min-w-[140px] flex-1 w-full sm:w-auto [color-scheme:dark] focus-visible:ring-2 focus-visible:ring-[#F59E0B]" data-api-unique-id='myattendanceview-r2bf7ba8866d87e0e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                            </div>
                            <Button onClick={applyDateRangeFilter} className="h-11 rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-6 font-body shrink-0 transition-all" data-api-unique-id='myattendanceview-r8eed938900126512-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Execute</Button>
                            <Button variant="ghost" onClick={clearFilters} className="h-11 rounded-full text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B] px-4 font-body shrink-0 transition-all" data-api-unique-id='myattendanceview-r81ded2a4b400c91d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Clear</Button>
                          </div>
                        </TabsContent>
                      </div>

                    </div>

                    {/* Quick Stats Micro-Dash */}
                    {historyData && !isHistoryLoading && <div className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-[#0F172A] border border-[#334155] rounded-full px-5 py-2.5 shrink-0 min-w-0 self-start md:self-end mt-4 md:mt-0" data-api-unique-id='myattendanceview-r26a9237cd2a8bdaa-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                        <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-ra987ddcc8155e0ed-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <span className="size-2 rounded-full bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.6)] shrink-0" data-api-unique-id='myattendanceview-rafd2105e64bfeeea-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                          <span className="font-body text-[10px] text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r136ebf4e3b104c7d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Present</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0] ml-1" data-api-unique-id='myattendanceview-r72beb750b477654f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{historyData.stats.stat_totalPresent}</span>
                        </div>
                        <div className="w-px h-4 bg-[#334155] shrink-0 hidden sm:block" data-api-unique-id='myattendanceview-r6cc5e11c774e5f3e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                        <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-r8efae66684bafa0c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <span className="size-2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.6)] shrink-0" data-api-unique-id='myattendanceview-r7844bcc65bdf2a2b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                          <span className="font-body text-[10px] text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r08eff86b8f39d76c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Late</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0] ml-1" data-api-unique-id='myattendanceview-r0606d6ecc4faaffc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{historyData.stats.stat_totalLate}</span>
                        </div>
                        <div className="w-px h-4 bg-[#334155] shrink-0 hidden sm:block" data-api-unique-id='myattendanceview-rb2044556a299d5da-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                        <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-r2b6efd3a15dba563-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <span className="size-2 rounded-full bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.6)] shrink-0" data-api-unique-id='myattendanceview-r65ee2450ce3475c9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                          <span className="font-body text-[10px] text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r8f8e9df5df9e7683-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Absent</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0] ml-1" data-api-unique-id='myattendanceview-rd392e031af4073b4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{historyData.stats.stat_totalAbsent}</span>
                        </div>
                         <div className="w-px h-4 bg-[#334155] shrink-0 hidden lg:block" data-api-unique-id='myattendanceview-re0f8fa95854e58e6-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                        <div className="flex items-center gap-2 min-w-0 shrink-0" data-api-unique-id='myattendanceview-r88200552f6a0f89b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                          <span className="size-2 rounded-full border border-[#F59E0B] shrink-0" data-api-unique-id='myattendanceview-r1ead5280b5039be3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                          <span className="font-body text-[10px] text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-rea6cc143491beac0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Early Lv</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0] ml-1" data-api-unique-id='myattendanceview-rbdd3142eedc67251-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>{historyData.stats.stat_totalEarlyLeave}</span>
                        </div>
                      </div>}
                  </div>
                </Tabs>
              </div>
            </div>

            {/* Visual Grid Area (Replaces standard calendar with industrial matrix) */}
            <div className="min-h-[340px] flex flex-col w-full" data-api-unique-id='myattendanceview-r7aa11a9e5e1beb12-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              {isHistoryLoading ? <div className="flex-1 flex flex-col items-center justify-center space-y-4 bg-[#0F172A]/50 border border-[#334155] rounded-[12px] p-12" data-api-unique-id='myattendanceview-r95d7aa209b174aea-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <Activity className="size-8 text-[#14B8A6] animate-pulse" strokeWidth={1.5} data-api-unique-id='myattendanceview-r3bf7618f064f48ae-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  <p className="font-mono text-sm text-[#94A3B8] tracking-widest uppercase" data-api-unique-id='myattendanceview-rffd2c1bf7c75ed6c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Compiling Temporal Vectors...</p>
                </div> : historyData ? historyData.records.length === 0 ? <div className="flex-1 flex flex-col items-center justify-center bg-[#0F172A]/30 border-2 border-dashed border-[#334155] rounded-[12px] p-12 text-center relative overflow-hidden" data-api-unique-id='myattendanceview-rcae9a37df3f16934-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
                background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #E2E8F0 10px, #E2E8F0 20px)'
              }} data-api-unique-id='myattendanceview-r3c73ae674ae2f4e3-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                    <div className="size-12 rounded-full bg-[#1E293B] border border-[#334155] flex items-center justify-center mb-4 relative z-10" data-api-unique-id='myattendanceview-r42ae86e1f30d77a7-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <span className="size-3 rounded-full bg-[#334155]" data-api-unique-id='myattendanceview-rb5626e9f2c697a42-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                    </div>
                    <p className="font-body text-base text-[#94A3B8] relative z-10 truncate w-full" data-api-unique-id='myattendanceview-rc1bd0d206cb34f9b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Null Data Set</p>
                    <p className="font-mono text-xs text-[#64748B] mt-2 relative z-10 line-clamp-2 w-full" data-api-unique-id='myattendanceview-rc414831df87338a5-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>No telemetry logs captured for requested sequence parameters.</p>
                  </div> : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4" data-api-unique-id='myattendanceview-rad728f1c29627f3c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    {historyData.records.map((record, index) => {
                const recStatus = getStatusConfig(record.attendance_status);
                const dayNumber = record.attendance_date.split('-').pop();
                const hasVariance = record.attendance_lateHours > 0 || record.attendance_earlyLeaveHours > 0;
                return <div key={record.attendance_id} className="bg-[#0F172A] border border-[#334155] rounded-[8px] p-3.5 flex flex-col space-y-4 relative overflow-hidden group hover:border-[#14B8A6]/50 hover:bg-[#111827] transition-all" data-api-unique-id='myattendanceview-r578ded157b339120-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                           
                           {/* Decorative Tech Mark */}
                           <div className="absolute bottom-0 right-0 w-8 h-8 opacity-[0.03] pointer-events-none" data-api-unique-id='myattendanceview-rc95e8559bff19b3e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                             <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" data-api-unique-id='myattendanceview-r300b607779caee73-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'><path d="M100 0L0 100H100V0Z" fill="currentColor" data-api-unique-id='myattendanceview-r1bbbf769d1775760-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' /></svg>
                           </div>

                           <div className="flex justify-between items-start w-full min-w-0" data-api-unique-id='myattendanceview-rf93c19303e3d0e9d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                             {/* Date Numeral */}
                             <div className="font-display text-2xl font-bold text-[#F1F5F9] opacity-90 group-hover:opacity-100 transition-opacity truncate w-12" data-api-unique-id='myattendanceview-rf7f370ce95dfba9b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                               {dayNumber}
                             </div>
                             {/* Status Indicator */}
                             <div className="flex items-center justify-center size-6 rounded-full bg-[#1E293B] border border-[#334155] shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" data-api-unique-id='myattendanceview-r3221c11e44f264ba-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                               <span className={`size-2.5 rounded-full ${recStatus.dot}`} data-api-unique-id='myattendanceview-r1f2793c74665ad0f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                             </div>
                           </div>

                           {/* Micro Data Sparks */}
                           <div className="space-y-2 flex-1 min-w-0 mt-auto w-full border-t border-[#1E293B] pt-3" data-api-unique-id='myattendanceview-rcf2c2ee4210a47fc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                             
                             <div className="flex items-center gap-2 min-w-0" data-api-unique-id='myattendanceview-rcfc020ec5c644869-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                               <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] shrink-0" data-api-unique-id='myattendanceview-r426309f367189d79-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                               <span className="font-mono text-[11px] text-[#94A3B8] truncate w-full" title="Entry" data-api-unique-id='myattendanceview-r5820faffaf1de261-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                 {record.attendance_checkInAt ? new Date(record.attendance_checkInAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit'
                        }) : '--:--:--'}
                               </span>
                             </div>
                             
                             <div className="flex items-center gap-2 min-w-0" data-api-unique-id='myattendanceview-r3b568d7f72650374-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                               <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" data-api-unique-id='myattendanceview-r3f01164f23f8745d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                               <span className="font-mono text-[11px] text-[#94A3B8] truncate w-full" title="Exit" data-api-unique-id='myattendanceview-r3cd4bcc061ef6446-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                  {record.attendance_checkOutAt ? new Date(record.attendance_checkOutAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit'
                        }) : '--:--:--'}
                               </span>
                             </div>

                             {/* Variance Warning Indicator */}
                             {hasVariance && <div className="absolute top-2 left-2 flex gap-1" data-api-unique-id='myattendanceview-r3982d8d690c8e4cb-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                 {record.attendance_lateHours > 0 && <span className="size-1.5 bg-[#F59E0B] rounded-full" title={`Late: ${record.attendance_lateHours}h`} data-api-unique-id='myattendanceview-r77263c4ed9b2ecd4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />}
                                 {record.attendance_earlyLeaveHours > 0 && <span className="size-1.5 border border-[#F59E0B] rounded-full" title={`Early: ${record.attendance_earlyLeaveHours}h`} data-api-unique-id='myattendanceview-r829a54551634a336-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />}
                               </div>}

                           </div>
                        </div>;
              })}
                  </div> : null}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: RAW TELEMETRY LEDGER (Table Structure)           */}
      {/* ========================================================= */}
      <section className="w-full bg-transparent relative overflow-hidden z-0 pb-20" data-api-unique-id='myattendanceview-r9021e0c14aa4e380-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
        <div className="container mx-auto px-8 relative z-10" data-controller-name="Raw Telemetry Output Table" data-api-unique-id='myattendanceview-rad66e3b4c63d5836-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
          <div className={`${BENTO_CARD_BASE} flex flex-col p-0 overflow-hidden`} data-api-unique-id='myattendanceview-r16c30ed05589e467-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
            
            {/* Ledger Header */}
            <div className="flex items-center gap-3 border-b border-[#334155] p-5 bg-[#0F172A] shrink-0 min-w-0" data-api-unique-id='myattendanceview-r0f4402014b6778c9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#E2E8F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myattendanceview-rf8d18992a36b4149-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <Network className="size-5" strokeWidth={1.5} data-api-unique-id='myattendanceview-r23544d1904bf333c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
              </div>
              <div className="flex flex-col min-w-0" data-api-unique-id='myattendanceview-r6f0c132144dab0a4-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                <h2 className="font-header text-lg font-semibold tracking-tight text-[#F8FAFC] truncate" data-api-unique-id='myattendanceview-r68c880f6d68067ec-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Raw Telemetry Ledger</h2>
                <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate" data-api-unique-id='myattendanceview-r8cb37d3bf1948cfb-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Sequential node traversal records</span>
              </div>
            </div>

            {/* Ledger Table Container */}
            <div className="flex-1 w-full overflow-x-auto min-h-[350px] bg-[#111827]" data-api-unique-id='myattendanceview-r3c01a56c79c74d93-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
              {isHistoryLoading ? <div className="h-full flex flex-col items-center justify-center min-h-[300px] gap-3" data-api-unique-id='myattendanceview-r9a00ec0765bdbadf-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="w-48 h-1 bg-[#1E293B] rounded-full overflow-hidden relative" data-api-unique-id='myattendanceview-rf4681a4c808ebfdb-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <div className="absolute top-0 left-0 h-full w-[30%] bg-[#334155] animate-[scanline-pan_1.5s_ease-in-out_infinite] rounded-full" data-api-unique-id='myattendanceview-ra6bdc000948d856e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <p className="font-mono text-xs text-[#64748B] uppercase tracking-widest animate-pulse" data-api-unique-id='myattendanceview-r669aa531a077e652-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Syncing Block Data...</p>
                </div> : historyData && historyData.records.length > 0 ? <Table className="w-full" data-api-unique-id='myattendanceview-r60c90915bbadb56f-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <TableHeader className="bg-[#0F172A]/80 border-b border-[#334155] sticky top-0 z-10" data-api-unique-id='myattendanceview-r9734dd7842d79c18-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <TableRow className="hover:bg-transparent border-0" data-api-unique-id='myattendanceview-r2f89f2e1e5089a19-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                      <TableHead className="text-[#64748B] font-body uppercase tracking-wider text-xs h-12 whitespace-nowrap px-6" data-api-unique-id='myattendanceview-racbd6f7512ddc6b2-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Sequence Date</TableHead>
                      <TableHead className="text-[#64748B] font-body uppercase tracking-wider text-xs h-12 whitespace-nowrap px-6" data-api-unique-id='myattendanceview-r58c8f8544ff07f04-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Entry Node (Check-In)</TableHead>
                      <TableHead className="text-[#64748B] font-body uppercase tracking-wider text-xs h-12 whitespace-nowrap px-6" data-api-unique-id='myattendanceview-r8071dbb05e0b607b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Exit Node (Check-Out)</TableHead>
                      <TableHead className="text-[#64748B] font-body uppercase tracking-wider text-xs h-12 whitespace-nowrap px-6" data-api-unique-id='myattendanceview-racc89b34977e5a1e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Calculated Variance</TableHead>
                      <TableHead className="text-[#64748B] font-body uppercase tracking-wider text-xs h-12 whitespace-nowrap px-6 text-right" data-api-unique-id='myattendanceview-r6c023f7c08b77673-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Resolved Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='myattendanceview-r593386e57e8aa5e0-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    {historyData.records.map((record, index) => {
                  const recStatus = getStatusConfig(record.attendance_status);
                  const hasVariance = record.attendance_lateHours > 0 || record.attendance_earlyLeaveHours > 0;
                  return <TableRow key={record.attendance_id} className="border-b border-[#334155]/40 hover:bg-[#1E293B]/40 transition-colors group" data-api-unique-id='myattendanceview-ra22522cacf1a4392-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                          
                          {/* Date */}
                          <TableCell className="font-mono text-sm text-[#F1F5F9] py-4 px-6 whitespace-nowrap group-hover:text-white transition-colors" data-api-unique-id='myattendanceview-r04dbb769330db69d-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' data-api-bind-info={`historyData.records-${index}-attendance_date`} data-api-map-var-name='record'>
                            {record.attendance_date}
                          </TableCell>
                          
                          {/* Check In */}
                          <TableCell className="py-4 px-6 whitespace-nowrap" data-api-unique-id='myattendanceview-r8e3a0482a1eb1e31-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2" data-api-unique-id='myattendanceview-r1776cfb6aa12eda2-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                              <span className={`size-1.5 rounded-full ${record.attendance_checkInAt ? 'bg-[#14B8A6]' : 'bg-[#334155]'}`} data-api-unique-id='myattendanceview-r7b494efdd0e98b10-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                              <span className={`font-mono text-sm ${record.attendance_checkInAt ? 'text-[#94A3B8]' : 'text-[#475569]'}`} data-api-unique-id='myattendanceview-r0b689d626e720afb-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                {record.attendance_checkInAt ? new Date(record.attendance_checkInAt).toLocaleTimeString() : '--:--:--'}
                              </span>
                            </div>
                          </TableCell>
                          
                          {/* Check Out */}
                          <TableCell className="py-4 px-6 whitespace-nowrap" data-api-unique-id='myattendanceview-r72e6b49a37f1afb8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2" data-api-unique-id='myattendanceview-ra3a54da8ae45c0b9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                              <span className={`size-1.5 rounded-full ${record.attendance_checkOutAt ? 'bg-[#F59E0B]' : 'bg-[#334155]'}`} data-api-unique-id='myattendanceview-r0e77aae79a88d176-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                              <span className={`font-mono text-sm ${record.attendance_checkOutAt ? 'text-[#94A3B8]' : 'text-[#475569]'}`} data-api-unique-id='myattendanceview-r1a9b924090f1990c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                {record.attendance_checkOutAt ? new Date(record.attendance_checkOutAt).toLocaleTimeString() : '--:--:--'}
                              </span>
                            </div>
                          </TableCell>
                          
                          {/* Variance */}
                          <TableCell className="py-4 px-6" data-api-unique-id='myattendanceview-r71b316db023dcc63-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                            {hasVariance ? <div className="flex flex-col gap-1.5 min-w-[130px]" data-api-unique-id='myattendanceview-r5a2368d2fbce8a85-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                {record.attendance_lateHours > 0 && <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-[4px] bg-[#F59E0B]/10 border border-[#F59E0B]/20 w-max" data-api-unique-id='myattendanceview-r388a8ce2e45df03a-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                    <AlertCircle className="size-3 shrink-0 text-[#F59E0B]" data-api-unique-id='myattendanceview-r2ae8a3e1c45f59cc-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                                    <span className="text-[11px] font-mono text-[#F59E0B] uppercase tracking-wider" data-api-unique-id='myattendanceview-rc7edf92af4a85c52-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>Late: {record.attendance_lateHours.toFixed(1)}h</span>
                                  </div>}
                                {record.attendance_earlyLeaveHours > 0 && <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-[4px] bg-[#F59E0B]/5 border border-[#F59E0B]/20 w-max" data-api-unique-id='myattendanceview-rfd908188da2d0ff8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                                    <AlertCircle className="size-3 shrink-0 text-[#F59E0B]" data-api-unique-id='myattendanceview-r61b89169ed7295b9-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                                    <span className="text-[11px] font-mono text-[#F59E0B] uppercase tracking-wider" data-api-unique-id='myattendanceview-r7a8092151ea4a17e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>Early: {record.attendance_earlyLeaveHours.toFixed(1)}h</span>
                                  </div>}
                              </div> : <span className="text-[#475569] font-mono text-sm ml-2" data-api-unique-id='myattendanceview-r81727615072fd7d8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>-</span>}
                          </TableCell>
                          
                          {/* Status */}
                          <TableCell className="text-right py-4 px-6 whitespace-nowrap" data-api-unique-id='myattendanceview-ra3453bd99cfa3309-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${recStatus.border} ${recStatus.bg} ${recStatus.color} font-body text-xs font-semibold uppercase tracking-wide`} data-api-unique-id='myattendanceview-r1d787938d13c9603-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1'>
                               <span className={`size-2 rounded-full ${recStatus.dot}`} data-api-unique-id='myattendanceview-r543350e0e217717b-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' data-api-in-loop='1' />
                               {STATUS_LABELS[record.attendance_status] || 'Unknown'}
                            </div>
                          </TableCell>

                        </TableRow>;
                })}
                  </TableBody>
                </Table> : <div className="h-full flex flex-col items-center justify-center min-h-[300px]" data-api-unique-id='myattendanceview-ra57b227dd910a70c-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                  <div className="size-10 border border-[#334155] rounded-full flex items-center justify-center mb-3" data-api-unique-id='myattendanceview-r6ba48137c694b61e-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>
                    <span className="w-4 h-px bg-[#475569]" data-api-unique-id='myattendanceview-rf33f8023e1bf5ad8-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView' />
                  </div>
                  <p className="font-body text-[#64748B] text-sm" data-api-unique-id='myattendanceview-r965bf9d678045273-s3871145103' data-api-unique-page-name='src/frontend/components/MyAttendanceView'>Ledger void. No data blocks found.</p>
                </div>}
            </div>
          </div>
        </div>
      </section>

    </main>;
};