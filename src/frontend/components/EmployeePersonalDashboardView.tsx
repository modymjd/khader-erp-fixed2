'use client';

import React from 'react';
import type { AttendanceStatusType, NotificationReadStatusType } from '@/frontend/actions/EmployeePersonalDashboard';
import type { EmployeePersonalDashboardState, EmployeePersonalDashboardHandlers } from '@/frontend/hooks/useEmployeePersonalDashboard';
import { Activity, ArrowUpRight, Terminal, Clock, ShieldAlert, Zap, CircleDashed, LogOut, LogIn, Fingerprint, Banknote, Bell, CheckCircle2, AlertTriangle, AlertCircle, Info, CalendarDays } from 'lucide-react';

// ===== Constants & Mappings =====
const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatusType, string> = {
  PRESENT: 'Present Sequence',
  LATE: 'Tardy Protocol',
  ABSENT: 'Signal Lost',
  EARLY_LEAVE: 'Early Disconnect'
};
const NOTIFICATION_TYPE_LABELS: Record<string, string> = {
  LOW_STOCK: 'Stock Depleted',
  PAYMENT_DUE: 'Ledger Alert',
  ATTENDANCE_EXCEPTION: 'Time Anomaly',
  SECURITY_ALERT: 'Security Breach',
  GENERAL: 'System Broadcast'
};
const formatTime = (isoString: string | null) => {
  if (!isoString) return '--:--';
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date);
};
const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date);
};
interface Props {
  state: EmployeePersonalDashboardState;
  handlers: EmployeePersonalDashboardHandlers;
}
export const EmployeePersonalDashboardView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    data
  } = state;

  // Shared Tokens & Classes
  const bentoCardBase = "bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md p-5 flex flex-col relative overflow-hidden transition-colors hover:border-[#F59E0B]/50";
  const iconHousingBase = "size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0";
  const pillBase = "rounded-full font-body font-medium inline-flex items-center justify-center shrink-0 transition-all outline-none";
  if (loading) {
    return <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex flex-col">
        <div className="container mx-auto px-8 py-20 relative z-10 flex-1 flex flex-col">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 h-full">
            <div className={`${bentoCardBase} lg:col-span-8 animate-pulse`}><div className="h-full bg-[#1E293B]/50 rounded-[8px]" /></div>
            <div className={`${bentoCardBase} lg:col-span-4 lg:row-span-3 animate-pulse`}><div className="h-full bg-[#1E293B]/50 rounded-[8px]" /></div>
            <div className={`${bentoCardBase} lg:col-span-4 animate-pulse`}><div className="h-full bg-[#1E293B]/50 rounded-[8px]" /></div>
            <div className={`${bentoCardBase} lg:col-span-4 animate-pulse`}><div className="h-full bg-[#1E293B]/50 rounded-[8px]" /></div>
            <div className={`${bentoCardBase} lg:col-span-8 animate-pulse`}><div className="h-full bg-[#1E293B]/50 rounded-[8px]" /></div>
          </div>
        </div>
      </section>;
  }
  if (!data) {
    return <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-[#EF4444]/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-8 py-20 relative z-10 text-center flex flex-col items-center">
          <ShieldAlert className="size-20 text-[#EF4444] mb-6 animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" strokeWidth={1} />
          <h2 className="font-header text-3xl font-bold text-[#E2E8F0] tracking-tight mb-2">Telemetry Offline</h2>
          <p className="font-body text-[#94A3B8] max-w-md">The master control center has lost connection to your personnel data stream. Please verify network integrity.</p>
        </div>
      </section>;
  }
  const {
    identity,
    today_attendance,
    month_salary,
    month_attendance_summary,
    recent_notifications
  } = data;
  const unreadCount = recent_notifications.filter(n => n.notification_readStatus === 'UNREAD').length;
  const isPresent = today_attendance?.attendance_status === 'PRESENT';
  return <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen" data-controller-name="Employee Personal Dashboard">
      {/* --- Injected Styles for Fonts & Scrollbars --- */}


      {/* --- Ambient Sub-Surface Illumination & Textures --- */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0EA5E9]/10 blur-[150px] rounded-full -z-10 pointer-events-none translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F59E0B]/10 blur-[140px] rounded-full -z-10 pointer-events-none -translate-x-1/4 translate-y-1/4" />
      
      {/* Digital Factory Grid */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} />
      
      {/* Telemetry Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} />

      {/* --- Main Content Grid --- */}
      <div className="container mx-auto px-8 py-20 relative z-10 flex flex-col lg:justify-center lg:min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 auto-rows-min">

          {/* 1. Identity & Telemetry Header (Col 1-8) */}
          <div className={`${bentoCardBase} lg:col-span-8 flex flex-col justify-center`}>
            <div className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-[#0EA5E9]/50 to-transparent" />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
              
              <div className="flex items-center gap-5 min-w-0 flex-1 w-full">
                {/* Visual Anchor Hardware */}
                <div className="size-16 shrink-0 rounded-[12px] bg-[#1E293B]/80 border border-[#334155] flex items-center justify-center relative shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden group">
                  <div className="absolute inset-0 bg-[#0EA5E9]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-1.5 rounded-[6px] border border-[#0EA5E9]/30 border-dashed animate-[spin_10s_linear_infinite]" />
                  <Terminal className="size-6 text-[#0EA5E9] relative z-10" strokeWidth={1.5} />
                </div>
                
                {/* Identity Data */}
                <div className="flex flex-col min-w-0 flex-1 w-full">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.6)] shrink-0" />
                    <span className="font-body text-[#94A3B8] text-[10px] font-bold tracking-[0.2em] uppercase shrink-0">Operator Recognized</span>
                  </div>
                  <h1 className="font-display text-3xl font-bold text-[#E2E8F0] tracking-tight truncate w-full mb-1">
                    {identity?.employee_fullName || 'Unknown Ident'}
                  </h1>
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 font-body text-sm text-[#94A3B8] min-w-0 w-full">
                    <div className="flex items-center gap-1.5 min-w-0 shrink">
                      <Fingerprint className="size-3.5 shrink-0 opacity-60" />
                      <span className="truncate">{identity?.employee_position || 'Unassigned Role'}</span>
                    </div>
                    <span className="hidden sm:block w-px h-3 bg-[#334155] shrink-0" />
                    <span className="truncate min-w-0 shrink opacity-80">{identity?.employee_department || 'Unknown Sector'}</span>
                  </div>
                </div>
              </div>

              {/* Shift Pill Capsule */}
              <div className={`${pillBase} bg-[#0F172A] border border-[#334155] px-4 py-2 sm:py-2.5 max-w-full sm:max-w-[200px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0`}>
                <Clock className="size-3.5 text-[#F59E0B] mr-2 shrink-0" />
                <span className="text-[#E2E8F0] text-xs font-semibold tracking-wide truncate">
                  {identity?.shift_name || 'No Shift Active'}
                </span>
              </div>

            </div>
          </div>

          {/* 2. System Communications (Col 9-12, Spans 3 Rows) */}
          <div className={`${bentoCardBase} lg:col-span-4 lg:row-span-3 flex flex-col h-[500px] lg:h-auto`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-5 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-bold tracking-[0.15em] uppercase flex items-center gap-2">
                <Activity className="size-4 text-[#F59E0B]" strokeWidth={2} />
                Comms Log
              </h2>
              {unreadCount > 0 && <div className={`${pillBase} bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] px-2.5 py-0.5 text-[10px] tracking-widest shadow-[0_0_10px_rgba(245,158,11,0.1)]`}>
                  {unreadCount} ALERT{unreadCount > 1 ? 'S' : ''}
                </div>}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto min-h-0 space-y-3 pr-2 erp-scrollbar">
              {recent_notifications.length === 0 ? <div className="h-full flex flex-col items-center justify-center text-[#94A3B8] gap-4 opacity-50">
                  <div className="size-12 rounded-full border border-dashed border-[#334155] flex items-center justify-center">
                    <CircleDashed className="size-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-body text-xs tracking-widest uppercase">Signal Clear</span>
                </div> : recent_notifications.map((notification, index) => {
              const isUnread = notification.notification_readStatus === 'UNREAD';
              return <button key={notification.notification_id} onClick={() => handlers.handleNotificationClick(notification.notification_id, notification.notification_readStatus)} disabled={!isUnread} className={`w-full text-left group p-4 rounded-[8px] border transition-all duration-300 flex flex-col gap-2 relative overflow-hidden ${isUnread ? 'bg-[#1E293B]/40 border-[#0EA5E9]/40 hover:border-[#0EA5E9] hover:bg-[#1E293B]/80 shadow-[0_4px_20px_-10px_rgba(14,165,233,0.1)] cursor-pointer' : 'bg-[#0F172A]/30 border-[#334155]/30 opacity-60 cursor-default'}`}>
                      {isUnread && <div className="absolute top-0 left-0 w-1 h-full bg-[#0EA5E9] shadow-[0_0_10px_rgba(14,165,233,0.8)]" />}
                      
                      <div className="flex items-center justify-between gap-3 w-full pl-1">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <span className={`font-body text-[9px] font-bold tracking-widest uppercase truncate ${isUnread ? 'text-[#0EA5E9]' : 'text-[#94A3B8]'}`}>
                            {NOTIFICATION_TYPE_LABELS[notification.notification_type] || notification.notification_type}
                          </span>
                        </div>
                        <span className="font-body text-[10px] text-[#94A3B8] shrink-0">
                          {formatDate(notification.notification_createdAt)}
                        </span>
                      </div>
                      
                      <div className="w-full pl-1">
                        <h3 className={`font-header text-sm font-semibold truncate mb-1.5 ${isUnread ? 'text-[#E2E8F0]' : 'text-[#94A3B8]'}`}>
                          {notification.notification_title}
                        </h3>
                        <p className="font-body text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                          {notification.notification_message}
                        </p>
                      </div>
                    </button>;
            })}
            </div>
          </div>

          {/* 3. Live Operations: Today's Telemetry (Col 1-4) */}
          <div className={`${bentoCardBase} lg:col-span-4 flex flex-col justify-between`}>
            <div className="flex items-center justify-between mb-5 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-bold tracking-[0.15em] uppercase flex items-center gap-2">
                Active Cycle
              </h2>
              <div className="flex items-center gap-2 shrink-0 bg-[#0F172A] border border-[#334155] rounded-full px-2.5 py-1">
                <span className={`size-2 rounded-full shadow-[0_0_8px_currentColor] shrink-0 ${isPresent ? 'bg-[#14B8A6] animate-pulse text-[#14B8A6]' : 'bg-[#EF4444] text-[#EF4444]'}`} />
                <span className="font-body text-[10px] text-[#E2E8F0] tracking-wider uppercase font-semibold">Live</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6 shrink-0 bg-[#0F172A]/50 p-4 rounded-[8px] border border-[#334155]/40 shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)]">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest flex items-center gap-1.5 mb-1 opacity-70">
                  <LogIn className="size-3 text-[#14B8A6]" /> SEQUENCE INIT
                </span>
                <span className="font-display text-2xl text-[#E2E8F0] font-semibold tracking-tight truncate">
                  {formatTime(today_attendance?.attendance_checkInAt || null)}
                </span>
              </div>
              <div className="w-px h-10 bg-[#334155]/60 shrink-0" />
              <div className="flex flex-col min-w-0 flex-1 pl-2">
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest flex items-center gap-1.5 mb-1 opacity-70">
                  <LogOut className="size-3 text-[#EF4444]" /> HALT CMD
                </span>
                <span className="font-display text-2xl text-[#E2E8F0] font-semibold tracking-tight truncate">
                  {formatTime(today_attendance?.attendance_checkOutAt || null)}
                </span>
              </div>
            </div>

            <div className="w-full mt-auto shrink-0">
              <div className={`w-full py-3 rounded-[8px] flex items-center justify-center gap-2 border text-xs font-body font-bold uppercase tracking-widest transition-all ${isPresent ? 'bg-[#14B8A6]/10 border-[#14B8A6]/30 text-[#14B8A6] shadow-[inset_0_1px_0_rgba(20,184,166,0.2)]' : 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#F59E0B] shadow-[inset_0_1px_0_rgba(245,158,11,0.2)]'}`}>
                {isPresent ? <Zap className="size-4 shrink-0" /> : <AlertCircle className="size-4 shrink-0" />}
                <span className="truncate">
                  {today_attendance?.attendance_status ? ATTENDANCE_STATUS_LABELS[today_attendance.attendance_status] : 'Awaiting Data'}
                </span>
              </div>
            </div>
          </div>

          {/* 4. Financial Telemetry (Col 5-8) */}
          <div className={`${bentoCardBase} lg:col-span-4 flex flex-col justify-between group/fin`}>
            <div className="flex items-center justify-between mb-5 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-bold tracking-[0.15em] uppercase flex items-center gap-2">
                Ledger Projection
              </h2>
              <button onClick={handlers.handleViewSalary} className={`${pillBase} size-8 bg-[#1E293B] border border-[#334155] text-[#E2E8F0] hover:bg-[#0EA5E9] hover:text-[#111827] hover:border-[#0EA5E9] focus-visible:ring-2 focus-visible:ring-[#0EA5E9]`} aria-label="View Salary Details">
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex flex-col space-y-4 flex-1 justify-center relative z-10">
              <div className="flex items-center justify-between w-full">
                <span className="font-body text-[#94A3B8] text-xs font-medium uppercase tracking-wider shrink-0 flex items-center gap-2">
                  <Banknote className="size-3.5 opacity-60" /> Base Yield
                </span>
                <span className="font-body text-[#E2E8F0] text-sm font-medium truncate max-w-[50%] text-right">
                  {month_salary?.employee_baseSalary || '0.00'}
                </span>
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="font-body text-[#94A3B8] text-xs font-medium uppercase tracking-wider shrink-0 flex items-center gap-2">
                  <AlertTriangle className="size-3.5 opacity-60" /> Deviations
                </span>
                <span className="font-body text-[#EF4444] text-sm font-medium truncate max-w-[50%] text-right">
                  -{month_salary?.payroll_totalDeductions || '0.00'}
                </span>
              </div>
              
              <div className="w-full h-px bg-[#334155]/60 relative">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 size-1 bg-[#334155] rounded-full" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 size-1 bg-[#334155] rounded-full" />
              </div>
              
              <div className="flex flex-col w-full pt-1">
                <span className="font-body text-[#E2E8F0] text-[10px] font-bold uppercase tracking-[0.2em] mb-1 opacity-70">
                  Estimated Net Output
                </span>
                <span className="font-display text-[#0EA5E9] text-4xl font-bold truncate w-full tracking-tight drop-shadow-[0_0_15px_rgba(14,165,233,0.25)]">
                  {month_salary?.payroll_finalSalary || '0.00'}
                </span>
              </div>
            </div>
          </div>

          {/* 5. Monthly Operational Presence (Col 1-8) */}
          <div className={`${bentoCardBase} lg:col-span-8 flex flex-col justify-between`}>
             <div className="flex items-center justify-between mb-6 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-bold tracking-[0.15em] uppercase flex items-center gap-2">
                Macro Analytics
              </h2>
              <button onClick={handlers.handleViewAttendance} className={`${pillBase} size-8 bg-[#1E293B] border border-[#334155] text-[#E2E8F0] hover:bg-[#F59E0B] hover:text-[#111827] hover:border-[#F59E0B] focus-visible:ring-2 focus-visible:ring-[#F59E0B]`} aria-label="View Macro Analytics">
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full">
              {/* Card 1: Present */}
              <div className="bg-[#0F172A]/80 border border-[#334155]/50 rounded-[8px] p-4 flex flex-col relative overflow-hidden group/metric hover:border-[#14B8A6]/50 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                <div className="absolute top-0 right-0 p-3">
                  <div className="size-1.5 rounded-full bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                </div>
                <CalendarDays className="size-4 text-[#94A3B8] mb-4 opacity-50" />
                <span className="font-display text-3xl text-[#E2E8F0] font-bold truncate w-full leading-none">
                  {month_attendance_summary?.summary_presentDays || 0}
                </span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-2 truncate w-full font-semibold">
                  Valid Cycles
                </span>
              </div>

              {/* Card 2: Late */}
              <div className="bg-[#0F172A]/80 border border-[#334155]/50 rounded-[8px] p-4 flex flex-col relative overflow-hidden group/metric hover:border-[#F59E0B]/50 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                <div className="absolute top-0 right-0 p-3">
                  <div className="size-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                </div>
                <Clock className="size-4 text-[#94A3B8] mb-4 opacity-50" />
                <span className="font-display text-3xl text-[#E2E8F0] font-bold truncate w-full leading-none">
                  {month_attendance_summary?.summary_lateDays || 0}
                </span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-2 truncate w-full font-semibold">
                  Lag Events
                </span>
              </div>

              {/* Card 3: Absent */}
              <div className="bg-[#0F172A]/80 border border-[#334155]/50 rounded-[8px] p-4 flex flex-col relative overflow-hidden group/metric hover:border-[#EF4444]/50 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                <div className="absolute top-0 right-0 p-3">
                  <div className="size-1.5 rounded-full bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                </div>
                <AlertTriangle className="size-4 text-[#94A3B8] mb-4 opacity-50" />
                <span className="font-display text-3xl text-[#E2E8F0] font-bold truncate w-full leading-none">
                  {month_attendance_summary?.summary_absenceDays || 0}
                </span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-2 truncate w-full font-semibold">
                  Viods
                </span>
              </div>

              {/* Card 4: Early Leave */}
              <div className="bg-[#0F172A]/80 border border-[#334155]/50 rounded-[8px] p-4 flex flex-col relative overflow-hidden group/metric hover:border-[#0EA5E9]/50 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                 <div className="absolute top-0 right-0 p-3">
                  <div className="size-1.5 rounded-full bg-[#0EA5E9] shadow-[0_0_8px_rgba(14,165,233,0.5)]" />
                </div>
                <LogOut className="size-4 text-[#94A3B8] mb-4 opacity-50" />
                <span className="font-display text-3xl text-[#E2E8F0] font-bold truncate w-full leading-none">
                  {month_attendance_summary?.summary_earlyLeaveDays || 0}
                </span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-2 truncate w-full font-semibold">
                  Premature Halts
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>;
};