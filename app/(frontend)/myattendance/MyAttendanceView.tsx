'use client'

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
import { 
  Activity, Clock, CalendarDays, Key, MapPin, AlertCircle, 
  CheckCircle2, XCircle, Timer, ShieldAlert, Fingerprint, Calendar as CalendarIcon
} from 'lucide-react';

// ===== Constants & Helpers =====
const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};

const getStatusConfig = (status?: AttendanceStatus | null) => {
  switch (status) {
    case 'PRESENT':
      return { color: 'text-[#14B8A6]', bg: 'bg-[#14B8A6]/10', border: 'border-[#14B8A6]/30', dot: 'bg-[#14B8A6] shadow-[0_0_8px_#14B8A6]', icon: CheckCircle2 };
    case 'LATE':
    case 'EARLY_LEAVE':
      return { color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30', dot: 'bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]', icon: AlertCircle };
    case 'ABSENT':
      return { color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', border: 'border-[#EF4444]/30', dot: 'bg-[#EF4444] shadow-[0_0_8px_#EF4444]', icon: XCircle };
    default:
      return { color: 'text-[#94A3B8]', bg: 'bg-[#1E293B]/50', border: 'border-[#334155]', dot: 'bg-[#94A3B8]', icon: Clock };
  }
};

// Common Bento Card Class
const BENTO_CARD_CLASS = "bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 relative flex flex-col bg-gradient-to-b from-[#111827] to-[#0F172A] transition-colors hover:border-[#F59E0B]/50 overflow-hidden min-w-0";

interface Props {
  state: MyAttendanceState;
  handlers: MyAttendanceHandlers;
}

export const MyAttendanceView = ({ state, handlers }: Props) => {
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

  // --- Loading State ---
  if (isDashboardLoading && !dashboardData) {
    return (
      <main className="min-h-screen bg-[#0A0D14] flex flex-col items-center justify-center relative overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#14B8A6]/20 blur-[120px] rounded-full -z-10 pointer-events-none animate-pulse" />
        <Activity className="size-12 text-[#14B8A6] animate-spin mb-6" />
        <p className="font-display text-2xl text-[#E2E8F0] tracking-tight">Initializing Telemetry...</p>
        <p className="font-body text-[#94A3B8] mt-2">Connecting to central factory grid</p>
      </main>
    );
  }

  // --- Error State ---
  if (!dashboardData) {
    return (
      <main className="min-h-screen bg-[#0A0D14] flex flex-col items-center justify-center relative overflow-hidden z-0">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#EF4444]/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <ShieldAlert className="size-16 text-[#EF4444] mb-6" />
        <p className="font-display text-3xl text-[#E2E8F0] tracking-tight mb-2">Matrix Initialization Failed</p>
        <p className="font-body text-[#94A3B8] mb-8 text-center px-8">Unable to establish connection with personal telemetry data. Please contact administration.</p>
        <Button 
          onClick={loadDashboard}
          className="rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-8 py-6 font-body font-medium transition-all"
        >
          Reboot Connection
        </Button>
      </main>
    );
  }

  const currentStatusConfig = getStatusConfig(dashboardData.todayStatus.attendance_status);

  return (
    <main className="bg-[#0A0D14] min-h-screen text-[#E2E8F0] flex flex-col selection:bg-[#F59E0B]/30 selection:text-[#F59E0B]">
      
      {/* 1. Hero Section */}
      <section className="w-full relative overflow-hidden z-0 bg-[#0A0D14]">
        {/* Sub-Surface Illumination & Textures */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#14B8A6]/10 blur-[150px] rounded-full -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F59E0B]/10 blur-[150px] rounded-full -z-10 pointer-events-none" />
        <div 
          className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" 
          style={{ backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-12" data-controller-name="Personal Telemetry Hero">
          <div className="flex-1 min-w-0 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#1E293B]/50 border border-[#334155] text-[#14B8A6] font-body text-sm font-medium tracking-wide uppercase mb-2">
              <Activity className="size-4" />
              <span>System Active</span>
            </div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-[#E2E8F0] truncate">
              Personal Telemetry
            </h1>
            <p className="font-body text-lg leading-relaxed text-[#94A3B8] line-clamp-3">
              Monitor shift compliance, log physical presence, and review temporal analytics securely within the central factory grid.
            </p>
          </div>
          {/* Abstract Data Emblem */}
          <div className="shrink-0 w-64 h-24 relative hidden md:block">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-1 bg-[#334155] rounded-full overflow-hidden relative">
                 <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent animate-[scanline-pan_3s_ease-in-out_infinite]" />
              </div>
            </div>
            <div className="absolute top-1/2 left-1/4 size-3 bg-[#14B8A6] rounded-full -translate-y-1/2 shadow-[0_0_15px_#14B8A6]" />
            <div className="absolute top-1/2 right-1/4 size-2 bg-[#F59E0B] rounded-full -translate-y-1/2 shadow-[0_0_10px_#F59E0B] opacity-50" />
          </div>
        </div>
      </section>

      {/* 2. Top Bento Row: Live Command Center */}
      <section className="w-full relative overflow-hidden z-0">
        <div className="container mx-auto px-8 py-20 relative z-10" data-controller-name="Live Status Command">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Bento Module A: Shift Validation (8 Cols) */}
            <div className={`${BENTO_CARD_CLASS} lg:col-span-8 flex flex-col space-y-6`}>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#334155] pb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-10 rounded-sm bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0">
                    <Timer className="size-5" />
                  </div>
                  <h2 className="font-header text-2xl font-semibold tracking-tight text-[#F1F5F9] truncate">Current Cycle Status</h2>
                </div>
                {/* Live Indicator */}
                <div className="flex items-center gap-3 px-4 py-2 bg-[#0F172A] border border-[#334155] rounded-full shrink-0">
                  <span className={`size-2.5 rounded-full ${currentStatusConfig.dot} animate-pulse`} />
                  <span className="font-body text-sm font-medium tracking-wide uppercase text-[#E2E8F0]">
                    {dashboardData.todayStatus.attendance_status ? STATUS_LABELS[dashboardData.todayStatus.attendance_status] : 'PENDING'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-w-0">
                {/* Shift Telemetry */}
                <div className="bg-[#0F172A] border border-[#334155] rounded-sm p-4 space-y-4 flex flex-col justify-center min-w-0">
                  <div className="flex flex-col min-w-0">
                    <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider mb-1">Shift Protocol</span>
                    <span className="font-header text-lg font-semibold text-[#E2E8F0] truncate" title={`${dashboardData.shift.shift_code}: ${dashboardData.shift.shift_name}`}>
                      {dashboardData.shift.shift_code}: {dashboardData.shift.shift_name}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-[#94A3B8] font-mono text-sm min-w-0">
                    <div className="flex items-center gap-2 truncate">
                      <Clock className="size-4 shrink-0" />
                      <span className="truncate">{dashboardData.shift.shift_startTime} - {dashboardData.shift.shift_endTime}</span>
                    </div>
                    <div className="w-px h-4 bg-[#334155] shrink-0" />
                    <span className="truncate">{dashboardData.shift.shift_workingHours} Hrs</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#1E293B] border border-[#334155] text-xs font-body text-[#94A3B8] min-w-0">
                      <span className="truncate">Grace: {dashboardData.shift.shift_lateGraceMinutes}m</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#1E293B] border border-[#334155] text-xs font-body text-[#94A3B8] min-w-0">
                      <span className="truncate">Early: {dashboardData.shift.shift_earlyLeaveMinutes}m</span>
                    </div>
                  </div>
                </div>

                {/* Timestamps & Actions */}
                <div className="flex flex-col justify-between space-y-6 min-w-0">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2 min-w-0 gap-4">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Check-In Node</span>
                      <span className="font-mono text-[#E2E8F0] truncate">
                        {dashboardData.todayStatus.attendance_checkInAt 
                          ? new Date(dashboardData.todayStatus.attendance_checkInAt).toLocaleTimeString() 
                          : '--:--:--'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2 min-w-0 gap-4">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Check-Out Node</span>
                      <span className="font-mono text-[#E2E8F0] truncate">
                        {dashboardData.todayStatus.attendance_checkOutAt 
                          ? new Date(dashboardData.todayStatus.attendance_checkOutAt).toLocaleTimeString() 
                          : '--:--:--'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <Button 
                      onClick={handleCheckIn} 
                      disabled={!canCheckIn || isActionLoading}
                      className="flex-1 rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] disabled:opacity-50 disabled:hover:shadow-none font-body font-medium h-12 transition-all"
                    >
                      INITIALIZE CHECK-IN
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={handleCheckOut} 
                      disabled={!canCheckOut || isActionLoading}
                      className="flex-1 rounded-full bg-transparent text-[#F59E0B] border border-[#F59E0B]/30 hover:bg-[#F59E0B]/10 hover:border-[#F59E0B] disabled:opacity-50 disabled:hover:bg-transparent disabled:border-[#334155] disabled:text-[#94A3B8] font-body font-medium h-12 transition-all"
                    >
                      TERMINATE SHIFT
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Module B: Identity Access Matrix (4 Cols) */}
            <div className={`${BENTO_CARD_CLASS} lg:col-span-4 flex flex-col`}>
              <div className="flex items-center gap-3 border-b border-[#334155] pb-4 mb-4 shrink-0 min-w-0">
                 <div className="size-10 rounded-sm bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#14B8A6] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0">
                    <Fingerprint className="size-5" />
                  </div>
                <h2 className="font-header text-2xl font-semibold tracking-tight text-[#F1F5F9] truncate">Access Credential</h2>
              </div>
              
              <div className="flex-1 flex flex-col items-center justify-center bg-[#0F172A] border border-[#334155] rounded-sm p-6 relative overflow-hidden min-h-[240px]">
                {/* Aviation Instrument Brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#334155]" />
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#334155]" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#334155]" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#334155]" />
                
                <div className="w-48 h-48 bg-white p-2 rounded-sm overflow-hidden shrink-0">
                  <EditableImg 
                    propKey="employee-qr"
                    keywords={dashboardData.identity.employee_qrCode || 'placeholder-qr'}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 bg-[#1E293B]/50 border border-[#334155] rounded-sm p-3 flex flex-col items-center justify-center shrink-0 min-w-0">
                <p className="font-mono text-sm text-[#94A3B8] truncate w-full text-center">ID: {dashboardData.identity.employee_code}</p>
                <p className="font-header text-base text-[#E2E8F0] font-medium truncate w-full text-center">{dashboardData.identity.employee_fullName}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Middle Bento Row: Temporal Analytics */}
      <section className="w-full relative overflow-hidden z-0">
         <div className="absolute left-0 top-1/2 w-[300px] h-[300px] bg-[#0EA5E9]/10 blur-[120px] rounded-full -z-10 pointer-events-none -translate-y-1/2" />
        
        <div className="container mx-auto px-8 py-20 relative z-10" data-controller-name="Temporal Analytics Controls">
          <div className={`${BENTO_CARD_CLASS} space-y-6`}>
            
            {/* Header & Controls */}
            <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-6 border-b border-[#334155] pb-6">
               <div className="flex items-center gap-3 shrink-0 min-w-0 mb-2 xl:mb-0">
                  <div className="size-10 rounded-sm bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0">
                    <CalendarDays className="size-5" />
                  </div>
                  <h2 className="font-header text-2xl font-semibold tracking-tight text-[#F1F5F9] truncate">Temporal Analytics</h2>
                </div>

              <div className="flex-1 w-full xl:w-auto min-w-0">
                <Tabs defaultValue="month" className="w-full">
                  <div className="flex flex-col md:flex-row items-start md:items-end gap-4 justify-between w-full">
                    
                    <div className="space-y-4 w-full md:w-auto shrink-0">
                      <TabsList className="bg-[#0F172A] border border-[#334155] p-1 rounded-full h-auto inline-flex">
                        <TabsTrigger value="month" className="rounded-full px-6 py-2 text-sm font-body data-[state=active]:bg-[#1E293B] data-[state=active]:text-[#E2E8F0] text-[#94A3B8]">Cycle (Month)</TabsTrigger>
                        <TabsTrigger value="range" className="rounded-full px-6 py-2 text-sm font-body data-[state=active]:bg-[#1E293B] data-[state=active]:text-[#E2E8F0] text-[#94A3B8]">Custom Vector</TabsTrigger>
                      </TabsList>

                      <TabsContent value="month" className="m-0 focus-visible:outline-none focus-visible:ring-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="relative min-w-[200px] flex-1 sm:flex-none shrink-0">
                            <Input 
                              type="month" 
                              value={filterForm.month}
                              onChange={(e) => handleFormFieldChange('month', e.target.value)}
                              className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-10 px-4 rounded-full font-mono text-sm w-full [color-scheme:dark]"
                            />
                          </div>
                          <Button onClick={applyMonthFilter} className="h-10 rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-6 shrink-0">Engage</Button>
                          <Button variant="ghost" onClick={clearFilters} className="h-10 rounded-full text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B] px-4 shrink-0">Reset</Button>
                        </div>
                      </TabsContent>

                      <TabsContent value="range" className="m-0 focus-visible:outline-none focus-visible:ring-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="flex items-center gap-2 flex-1 sm:flex-none min-w-[280px]">
                            <Input 
                              type="date" 
                              value={filterForm.startDate}
                              onChange={(e) => handleFormFieldChange('startDate', e.target.value)}
                              className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-10 px-4 rounded-full font-mono text-sm flex-1 w-0 min-w-0 [color-scheme:dark]"
                            />
                            <span className="text-[#94A3B8] shrink-0">-</span>
                            <Input 
                              type="date" 
                              value={filterForm.endDate}
                              onChange={(e) => handleFormFieldChange('endDate', e.target.value)}
                              className="bg-[#0F172A] border-[#334155] text-[#E2E8F0] h-10 px-4 rounded-full font-mono text-sm flex-1 w-0 min-w-0 [color-scheme:dark]"
                            />
                          </div>
                          <Button onClick={applyDateRangeFilter} className="h-10 rounded-full bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white px-6 shrink-0">Engage</Button>
                          <Button variant="ghost" onClick={clearFilters} className="h-10 rounded-full text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B] px-4 shrink-0">Reset</Button>
                        </div>
                      </TabsContent>
                    </div>

                    {/* Quick Stats Summary */}
                    {historyData && !isHistoryLoading && (
                      <div className="flex items-center gap-4 bg-[#0F172A] border border-[#334155] rounded-full px-4 py-2 shrink-0 min-w-0 overflow-x-auto self-start md:self-end">
                        <div className="flex items-center gap-2 min-w-0 shrink-0">
                          <span className="size-2 rounded-full bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] shrink-0" />
                          <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate">PR</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0]">{historyData.stats.stat_totalPresent}</span>
                        </div>
                        <div className="w-px h-4 bg-[#334155] shrink-0" />
                        <div className="flex items-center gap-2 min-w-0 shrink-0">
                          <span className="size-2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_#F59E0B] shrink-0" />
                          <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate">LT</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0]">{historyData.stats.stat_totalLate}</span>
                        </div>
                        <div className="w-px h-4 bg-[#334155] shrink-0" />
                        <div className="flex items-center gap-2 min-w-0 shrink-0">
                          <span className="size-2 rounded-full bg-[#EF4444] shadow-[0_0_8px_#EF4444] shrink-0" />
                          <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate">AB</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0]">{historyData.stats.stat_totalAbsent}</span>
                        </div>
                         <div className="w-px h-4 bg-[#334155] shrink-0" />
                        <div className="flex items-center gap-2 min-w-0 shrink-0">
                          <span className="size-2 rounded-full border border-[#F59E0B] shrink-0" />
                          <span className="font-body text-xs text-[#94A3B8] uppercase tracking-wider truncate">EL</span>
                          <span className="font-mono text-sm font-semibold text-[#E2E8F0]">{historyData.stats.stat_totalEarlyLeave}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </Tabs>
              </div>
            </div>

            {/* Calendar Grid Area */}
            <div className="min-h-[300px] flex flex-col">
              {isHistoryLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                  <Activity className="size-8 text-[#0EA5E9] animate-spin" />
                  <p className="font-mono text-sm text-[#94A3B8]">Compiling temporal vectors...</p>
                </div>
              ) : historyData ? (
                historyData.records.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-[#334155] rounded-sm p-12 bg-[#0F172A]/50 text-center">
                     <span className="size-3 rounded-full bg-[#334155] mb-4 shadow-[0_0_10px_#334155]" />
                    <p className="font-body text-[#94A3B8]">No telemetry data recorded for this sequence.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {historyData.records.map((record) => {
                      const recStatus = getStatusConfig(record.attendance_status);
                      const StatusIcon = recStatus.icon;
                      // Parse date for display (assuming YYYY-MM-DD)
                      const dayNumber = record.attendance_date.split('-').pop();

                      return (
                        <div key={record.attendance_id} className="bg-[#0F172A] border border-[#334155] rounded-sm p-3 flex flex-col space-y-3 relative overflow-hidden group hover:border-[#334155]/80 transition-colors">
                           {/* Status Indicator top corner */}
                           <div className="absolute top-3 right-3 flex items-center justify-center size-5 rounded-full bg-[#1E293B] border border-[#334155]">
                             <span className={`size-2 rounded-full ${recStatus.dot}`} />
                           </div>
                           
                           {/* Date Numeral */}
                           <div className="font-mono text-2xl font-bold text-[#E2E8F0] opacity-80 group-hover:opacity-100 transition-opacity">
                             {dayNumber}
                           </div>

                           {/* Micro Data Sparks */}
                           <div className="space-y-1.5 flex-1 min-w-0 mt-auto">
                             <div className="flex items-center gap-2 min-w-0">
                               <div className="w-1 h-3 rounded-full bg-[#14B8A6]/50 shrink-0" />
                               <span className="font-mono text-[10px] text-[#94A3B8] truncate w-full">
                                 {record.attendance_checkInAt ? new Date(record.attendance_checkInAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
                               </span>
                             </div>
                             <div className="flex items-center gap-2 min-w-0">
                               <div className="w-1 h-3 rounded-full bg-[#F59E0B]/50 shrink-0" />
                               <span className="font-mono text-[10px] text-[#94A3B8] truncate w-full">
                                  {record.attendance_checkOutAt ? new Date(record.attendance_checkOutAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
                               </span>
                             </div>
                           </div>
                        </div>
                      );
                    })}
                  </div>
                )
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Bento Row: Raw Telemetry Ledger */}
      <section className="w-full relative overflow-hidden z-0 pb-20">
        <div className="container mx-auto px-8 relative z-10" data-controller-name="Raw Telemetry Ledger">
          <div className={`${BENTO_CARD_CLASS} flex flex-col`}>
             <div className="flex items-center gap-3 border-b border-[#334155] pb-4 mb-4 shrink-0 min-w-0">
                <div className="size-10 rounded-sm bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#E2E8F0] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0">
                  <Activity className="size-5" />
                </div>
              <h2 className="font-header text-xl font-semibold tracking-tight text-[#F1F5F9] truncate">Raw Telemetry Ledger</h2>
            </div>

            <div className="flex-1 w-full overflow-x-auto min-h-[300px]">
              {isHistoryLoading ? (
                <div className="h-full flex items-center justify-center min-h-[200px]">
                  <p className="font-mono text-sm text-[#94A3B8] animate-pulse">Synchronizing ledger...</p>
                </div>
              ) : historyData && historyData.records.length > 0 ? (
                <Table className="w-full">
                  <TableHeader className="border-b border-[#334155]">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-[#94A3B8] font-body uppercase tracking-wider text-xs h-12">Date</TableHead>
                      <TableHead className="text-[#94A3B8] font-body uppercase tracking-wider text-xs h-12">Check-In Node</TableHead>
                      <TableHead className="text-[#94A3B8] font-body uppercase tracking-wider text-xs h-12">Check-Out Node</TableHead>
                      <TableHead className="text-[#94A3B8] font-body uppercase tracking-wider text-xs h-12">Variance</TableHead>
                      <TableHead className="text-[#94A3B8] font-body uppercase tracking-wider text-xs h-12 text-right">Final Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyData.records.map((record) => {
                      const recStatus = getStatusConfig(record.attendance_status);
                      const hasVariance = record.attendance_lateHours > 0 || record.attendance_earlyLeaveHours > 0;

                      return (
                        <TableRow key={record.attendance_id} className="border-b border-[#334155]/30 hover:bg-[#1E293B]/30 transition-colors">
                          <TableCell className="font-mono text-sm text-[#E2E8F0] py-4 whitespace-nowrap">{record.attendance_date}</TableCell>
                          <TableCell className="font-mono text-sm text-[#94A3B8] py-4 whitespace-nowrap">
                            {record.attendance_checkInAt ? new Date(record.attendance_checkInAt).toLocaleTimeString() : <span className="text-[#334155]">-</span>}
                          </TableCell>
                          <TableCell className="font-mono text-sm text-[#94A3B8] py-4 whitespace-nowrap">
                            {record.attendance_checkOutAt ? new Date(record.attendance_checkOutAt).toLocaleTimeString() : <span className="text-[#334155]">-</span>}
                          </TableCell>
                          <TableCell className="py-4">
                            {hasVariance ? (
                              <div className="flex flex-col gap-1 min-w-[120px]">
                                {record.attendance_lateHours > 0 && (
                                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F59E0B]">
                                    <AlertCircle className="size-3 shrink-0" />
                                    <span>Late: {record.attendance_lateHours.toFixed(1)}h</span>
                                  </div>
                                )}
                                {record.attendance_earlyLeaveHours > 0 && (
                                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F59E0B]">
                                    <AlertCircle className="size-3 shrink-0" />
                                    <span>Early: {record.attendance_earlyLeaveHours.toFixed(1)}h</span>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-[#334155] font-mono">-</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right py-4 whitespace-nowrap">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${recStatus.border} ${recStatus.bg} ${recStatus.color} font-body text-xs font-medium uppercase tracking-wide`}>
                               <span className={`size-1.5 rounded-full ${recStatus.dot}`} />
                               {STATUS_LABELS[record.attendance_status] || 'Unknown'}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              ) : (
                <div className="h-full flex items-center justify-center min-h-[200px]">
                  <p className="font-body text-[#94A3B8]">No ledger entries available for this matrix view.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};
