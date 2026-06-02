'use client'

import React from 'react';
import type { 
  AttendanceStatusType, 
  NotificationReadStatusType 
} from '@/frontend/actions/EmployeePersonalDashboard';
import type { 
  EmployeePersonalDashboardState, 
  EmployeePersonalDashboardHandlers 
} from '@/frontend/hooks/useEmployeePersonalDashboard';
import { 
  Activity, 
  ArrowUpRight, 
  Terminal, 
  Clock, 
  ShieldAlert, 
  Zap,
  CircleDashed,
  LogOut,
  LogIn
} from 'lucide-react';

// ===== 枚举映射 =====
const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatusType, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave',
};

const NOTIFICATION_TYPE_LABELS: Record<string, string> = {
  LOW_STOCK: 'Low Stock',
  PAYMENT_DUE: 'Payment Due',
  ATTENDANCE_EXCEPTION: 'Attendance Exception',
  SECURITY_ALERT: 'Security Alert',
  GENERAL: 'General',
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

export const EmployeePersonalDashboardView = ({ state, handlers }: Props) => {
  const { loading, data } = state;

  // Shared Design Tokens & Styles
  const bentoCardClass = "bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-[12px] p-5 shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md flex flex-col relative overflow-hidden transition-colors hover:border-[#F59E0B]/50 min-h-0";
  const pillBadgeClass = "font-body text-xs font-medium tracking-wide uppercase px-3 py-1 rounded-full border shrink-0 flex items-center gap-1.5";

  if (loading) {
    return (
      <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 lg:h-screen lg:max-h-[1080px] flex flex-col justify-center">
        <div className="container mx-auto px-8 py-20 relative z-10 h-full flex flex-col">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-3 gap-6 lg:gap-8 min-h-0">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`${bentoCardClass} animate-pulse ${i === 0 || i === 3 ? 'lg:col-span-2' : i === 4 ? 'lg:col-span-2 lg:row-span-3' : 'lg:col-span-1'}`}>
                <div className="w-1/3 h-6 bg-[#1E293B] rounded-sm mb-4"></div>
                <div className="w-full flex-1 bg-[#1E293B]/50 rounded-sm"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-8 py-20 relative z-10">
          <div className="text-center flex flex-col items-center gap-4">
            <ShieldAlert className="size-16 text-[#EF4444] opacity-80" />
            <h2 className="font-header text-2xl text-[#E2E8F0]">Telemetry Unavailable</h2>
            <p className="font-body text-[#94A3B8]">System connection failed or data stream interrupted.</p>
          </div>
        </div>
      </section>
    );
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

  return (
    <section 
      className="w-full bg-[#0A0D14] relative overflow-hidden z-0 lg:h-screen lg:max-h-[1080px] flex flex-col justify-center"
      data-controller-name="Employee Personal Dashboard"
    >
      {/* Sub-Surface Illumination & Textures */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0EA5E9]/15 blur-[140px] rounded-full -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[#F59E0B]/10 blur-[160px] rounded-full -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3" />
      <div 
        className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" 
        style={{ backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
      <div 
        className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" 
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)' }} 
      />

      <div className="container mx-auto px-8 py-20 relative z-10 h-full flex flex-col max-w-none">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-3 gap-6 lg:gap-8 min-h-0">
          
          {/* 1. Identity & Telemetry Header (Top Row, Cols 1-2) */}
          <div className={`${bentoCardClass} lg:col-span-2 lg:row-span-1 justify-center`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-5 overflow-hidden min-w-0 flex-1">
                {/* Visual Anchor */}
                <div className="size-16 shrink-0 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center relative shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <div className="absolute inset-0 rounded-[12px] border border-[#0EA5E9]/30"></div>
                  <div className="absolute inset-2 rounded-[6px] border border-[#0EA5E9]/60 animate-pulse shadow-[0_0_15px_rgba(14,165,233,0.3)]"></div>
                  <Terminal className="size-6 text-[#0EA5E9]" strokeWidth={1.5} />
                </div>
                
                {/* Data Layout */}
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-body text-[#94A3B8] text-xs font-medium tracking-widest uppercase mb-1 shrink-0">
                    Welcome
                  </span>
                  <h1 className="font-header text-2xl lg:text-3xl font-semibold text-[#E2E8F0] tracking-tight truncate w-full leading-none mb-2">
                    {identity?.employee_fullName || 'Unknown Operator'}
                  </h1>
                  <div className="flex items-center gap-2 font-body text-sm text-[#94A3B8] truncate w-full">
                    <span className="truncate">{identity?.employee_position || 'N/A'}</span>
                    <span className="size-1 rounded-full bg-[#334155] shrink-0" />
                    <span className="truncate">{identity?.employee_department || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Shift Indicator */}
              <div className={`${pillBadgeClass} bg-[#111827]/80 backdrop-blur-md border-[#334155] text-[#E2E8F0] self-start sm:self-center shrink-0 max-w-[160px]`}>
                <span className="size-2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.5)] shrink-0" />
                <span className="text-[10px] text-[#94A3B8] mr-1 shrink-0">Shift:</span>
                <span className="truncate">{identity?.shift_name || '--'}</span>
              </div>
            </div>
          </div>

          {/* 5. System Logs & Alerts (Spans All Rows, Cols 3-4) */}
          <div className={`${bentoCardClass} lg:col-span-2 lg:row-span-3 flex flex-col`}>
            <div className="flex items-center justify-between mb-6 shrink-0 border-b border-[#334155]/50 pb-4">
              <h2 className="font-header text-xl font-semibold text-[#E2E8F0] flex items-center gap-2 tracking-tight">
                <Activity className="size-5 text-[#94A3B8]" strokeWidth={1.5} />
                System Communications
              </h2>
              {unreadCount > 0 && (
                <div className={`${pillBadgeClass} bg-[#1E293B] border-[#F59E0B]/30 text-[#F59E0B]`}>
                  {unreadCount} Unread
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto min-h-0 space-y-3 pr-2 scrollbar-thin scrollbar-thumb-[#334155] scrollbar-track-transparent">
              {recent_notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-[#94A3B8] gap-3 opacity-60">
                  <CircleDashed className="size-10" strokeWidth={1} />
                  <span className="font-body text-sm">No recent communications</span>
                </div>
              ) : (
                recent_notifications.map((notification) => {
                  const isUnread = notification.notification_readStatus === 'UNREAD';
                  return (
                    <button 
                      key={notification.notification_id}
                      onClick={() => handlers.handleNotificationClick(notification.notification_id, notification.notification_readStatus)}
                      disabled={!isUnread}
                      className={`w-full text-left group p-4 rounded-[12px] border transition-all duration-300 flex flex-col gap-3 relative overflow-hidden ${
                        isUnread 
                          ? 'bg-[#1E293B]/60 border-[#0EA5E9]/40 hover:border-[#0EA5E9] hover:bg-[#1E293B] shadow-[0_4px_20px_-10px_rgba(14,165,233,0.1)]' 
                          : 'bg-[#0F172A]/40 border-[#334155]/50 opacity-70 disabled:cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 w-full">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          {isUnread && (
                            <span className="size-2 rounded-full bg-[#0EA5E9] animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.8)] shrink-0" />
                          )}
                          <div className={`${pillBadgeClass} ${isUnread ? 'bg-[#0EA5E9]/10 text-[#0EA5E9] border-[#0EA5E9]/30' : 'bg-[#1E293B] text-[#94A3B8] border-transparent'} text-[10px]`}>
                            {NOTIFICATION_TYPE_LABELS[notification.notification_type] || notification.notification_type}
                          </div>
                        </div>
                        <span className="font-body text-xs text-[#94A3B8] shrink-0">
                          {formatDate(notification.notification_createdAt)}
                        </span>
                      </div>
                      
                      <div className="w-full">
                        <h3 className={`font-header text-sm font-semibold truncate mb-1 ${isUnread ? 'text-[#E2E8F0]' : 'text-[#94A3B8]'}`}>
                          {notification.notification_title}
                        </h3>
                        <p className="font-body text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                          {notification.notification_message}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* 2. Live Operations: Today's Attendance (Middle Row, Col 1) */}
          <div className={`${bentoCardClass} lg:col-span-1 lg:row-span-1 justify-between flex flex-col`}>
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-semibold tracking-wide uppercase">
                Today's Telemetry
              </h2>
              <span className={`size-2.5 rounded-full shadow-[0_0_8px_currentColor] shrink-0 ${isPresent ? 'bg-[#0EA5E9] animate-pulse text-[#0EA5E9]' : 'bg-[#F59E0B] text-[#F59E0B]'}`} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-5 shrink-0">
              <div className="flex flex-col bg-[#0F172A]/50 p-3 rounded-[8px] border border-[#334155]/50">
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest flex items-center gap-1.5 mb-1">
                  <LogIn className="size-3" /> IN
                </span>
                <span className="font-body text-xl text-[#E2E8F0] font-medium tracking-tight truncate">
                  {formatTime(today_attendance?.attendance_checkInAt || null)}
                </span>
              </div>
              <div className="flex flex-col bg-[#0F172A]/50 p-3 rounded-[8px] border border-[#334155]/50">
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest flex items-center gap-1.5 mb-1">
                  <LogOut className="size-3" /> OUT
                </span>
                <span className="font-body text-xl text-[#E2E8F0] font-medium tracking-tight truncate">
                  {formatTime(today_attendance?.attendance_checkOutAt || null)}
                </span>
              </div>
            </div>

            <div className="w-full mt-auto shrink-0">
              <div className={`w-full py-2.5 rounded-full flex items-center justify-center gap-2 border text-sm font-body font-medium uppercase tracking-wider transition-all ${
                isPresent 
                  ? 'bg-[#0EA5E9]/10 border-[#0EA5E9]/30 text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(14,165,233,0.2)]' 
                  : 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#F59E0B] shadow-[inset_0_1px_0_rgba(245,158,11,0.2)]'
              }`}>
                <Zap className="size-4" />
                <span className="truncate max-w-[70%]">
                  {today_attendance?.attendance_status ? ATTENDANCE_STATUS_LABELS[today_attendance.attendance_status] : 'Pending Sequence'}
                </span>
              </div>
            </div>
          </div>

          {/* 3. Financial Telemetry (Middle Row, Col 2) */}
          <div className={`${bentoCardClass} lg:col-span-1 lg:row-span-1 flex flex-col justify-between group/fin`}>
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-semibold tracking-wide uppercase">
                Projections
              </h2>
              <button 
                onClick={handlers.handleViewSalary}
                className="size-8 rounded-full bg-[#1E293B] border border-[#334155] flex items-center justify-center text-[#E2E8F0] transition-colors hover:bg-[#F59E0B] hover:text-[#111827] hover:border-[#F59E0B] shrink-0"
                aria-label="View Salary Details"
              >
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </button>
            </div>

            <div className="flex flex-col space-y-3 flex-1 justify-center relative z-10">
              <div className="flex items-center justify-between w-full">
                <span className="font-body text-[#94A3B8] text-xs uppercase tracking-wider shrink-0">Base</span>
                <span className="font-body text-[#E2E8F0] text-sm truncate max-w-[60%] text-right">{month_salary?.employee_baseSalary || '0.00'}</span>
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="font-body text-[#94A3B8] text-xs uppercase tracking-wider shrink-0">Deduct</span>
                <span className="font-body text-[#F59E0B] text-sm truncate max-w-[60%] text-right">-{month_salary?.payroll_totalDeductions || '0.00'}</span>
              </div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent my-1" />
              <div className="flex items-center justify-between w-full pt-1">
                <span className="font-body text-[#E2E8F0] text-sm font-medium uppercase tracking-wider shrink-0">Est. Net</span>
                <span className="font-display text-[#0EA5E9] text-2xl font-bold truncate max-w-[60%] text-right drop-shadow-[0_0_10px_rgba(14,165,233,0.3)]">
                  {month_salary?.payroll_finalSalary || '0.00'}
                </span>
              </div>
            </div>
          </div>

          {/* 4. Monthly Operational Presence (Bottom Row, Cols 1-2) */}
          <div className={`${bentoCardClass} lg:col-span-2 lg:row-span-1 flex flex-col justify-between`}>
             <div className="flex items-center justify-between mb-5 shrink-0">
              <h2 className="font-header text-sm text-[#94A3B8] font-semibold tracking-wide uppercase flex items-center gap-2">
                <Clock className="size-4" />
                Monthly Analytics
              </h2>
              <button 
                onClick={handlers.handleViewAttendance}
                className="size-8 rounded-full bg-[#1E293B] border border-[#334155] flex items-center justify-center text-[#E2E8F0] transition-colors hover:bg-[#0EA5E9] hover:text-[#111827] hover:border-[#0EA5E9] shrink-0"
                aria-label="View Attendance Details"
              >
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 h-full">
              {/* Card 1: Present */}
              <div className="bg-[#0F172A]/60 border border-[#334155]/40 rounded-[10px] p-3 flex flex-col items-center justify-center text-center relative overflow-hidden group/metric transition-colors hover:border-[#0EA5E9]/50">
                <div className="absolute top-2 left-2 size-1.5 rounded-full bg-[#0EA5E9] shadow-[0_0_6px_rgba(14,165,233,0.6)]" />
                <span className="font-display text-2xl text-[#E2E8F0] font-bold mt-2 truncate w-full">{month_attendance_summary?.summary_presentDays || 0}</span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-1 truncate w-full">Present</span>
              </div>

              {/* Card 2: Late */}
              <div className="bg-[#0F172A]/60 border border-[#334155]/40 rounded-[10px] p-3 flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors hover:border-[#F59E0B]/50">
                <div className="absolute top-2 left-2 size-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                <span className="font-display text-2xl text-[#E2E8F0] font-bold mt-2 truncate w-full">{month_attendance_summary?.summary_lateDays || 0}</span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-1 truncate w-full">Late</span>
              </div>

              {/* Card 3: Absent */}
              <div className="bg-[#0F172A]/60 border border-[#334155]/40 rounded-[10px] p-3 flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors hover:border-[#EF4444]/50">
                <div className="absolute top-2 left-2 size-1.5 rounded-full bg-[#475569]" />
                <span className="font-display text-2xl text-[#E2E8F0] font-bold mt-2 truncate w-full">{month_attendance_summary?.summary_absenceDays || 0}</span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-1 truncate w-full">Absent</span>
              </div>

              {/* Card 4: Early Leave */}
              <div className="bg-[#0F172A]/60 border border-[#334155]/40 rounded-[10px] p-3 flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors hover:border-[#F59E0B]/50">
                <div className="absolute top-2 left-2 size-1.5 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                <span className="font-display text-2xl text-[#E2E8F0] font-bold mt-2 truncate w-full">{month_attendance_summary?.summary_earlyLeaveDays || 0}</span>
                <span className="font-body text-[10px] text-[#94A3B8] tracking-widest uppercase mt-1 truncate w-full">Early Lv</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
