'use client'

import React from 'react';
import { 
  Badge, 
  Briefcase, 
  Mail, 
  KeyRound, 
  Radar, 
  ShieldCheck, 
  Activity,
  ChevronRight
} from 'lucide-react';
import type { FrontendRegisterState, FrontendRegisterHandlers } from '@/frontend/hooks/useFrontendRegister';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  state: FrontendRegisterState;
  handlers: FrontendRegisterHandlers;
}

export const FrontendRegisterView = ({ state, handlers }: Props) => {
  return (
    <section 
      className="w-full h-screen bg-[#0A0D14] relative overflow-hidden z-0 font-body text-[#E2E8F0] select-none"
      data-controller-name="Personnel Authorization Terminal"
    >
      {/* --- Ambient Background Effects --- */}
      {/* Digital Factory Grid */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.06]" />
      {/* Telemetry Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-50 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#E2E8F0_3px,#E2E8F0_3px)] opacity-[0.04]" />
      
      {/* Sub-Surface Illumination (Amber & Cyan Radials) */}
      <div className="absolute top-1/2 left-[20%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0EA5E9]/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-1/2 right-[20%] translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F59E0B]/15 blur-[120px] rounded-full -z-10 pointer-events-none" />

      {/* --- Floating Layer (Absolute Positioning) --- */}
      <div className="absolute top-8 right-8 z-50 flex items-center bg-[#111827]/90 backdrop-blur-md rounded-full border border-[#334155] p-1.5 shadow-[0_0_0_1px_#334155,0_10px_15px_-3px_rgba(0,0,0,0.5)]">
        <button 
          onClick={() => handlers.handleLanguageToggle('ar')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
            state.language === 'ar' 
              ? 'bg-[#F59E0B] text-[#111827] shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
              : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B]'
          }`}
        >
          AR
        </button>
        <button 
          onClick={() => handlers.handleLanguageToggle('en')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
            state.language === 'en' 
              ? 'bg-[#F59E0B] text-[#111827] shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
              : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B]'
          }`}
        >
          EN
        </button>
      </div>

      {/* --- Inner Container (Viewport Center) --- */}
      <div className="container mx-auto px-6 h-full flex items-center justify-center relative z-10">
        
        {/* Master Registration Console (Central Bento Grid) */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 rounded-[24px] border border-[#334155] bg-[#111827]/80 backdrop-blur-md shadow-[0_0_0_1px_#334155,0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden min-h-[600px]">
          
          {/* Column 1: Left Pane - Registration Input (Action Interface) */}
          <div className="flex flex-col p-8 lg:p-14 bg-gradient-to-br from-[#111827] to-[#0F172A] border-b lg:border-b-0 lg:border-r border-[#334155]">
            
            {/* Header Section */}
            <div className="mb-10 space-y-2 shrink-0">
              <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#E2E8F0] truncate uppercase">
                PERSONNEL AUTHORIZATION
              </h1>
              <p className="font-body text-sm font-medium tracking-wide text-[#94A3B8] uppercase truncate flex items-center gap-2">
                <ShieldCheck className="size-4 shrink-0 text-[#14B8A6]" />
                Initialize system access request protocol
              </p>
            </div>

            {/* Input Grid */}
            <form suppressHydrationWarning className="flex-1 flex flex-col space-y-6 justify-center min-w-0" onSubmit={(e) => e.preventDefault()}>
              
              <div className="space-y-2.5">
                <Label className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase flex items-center gap-2">
                  <Badge className="size-3.5 shrink-0 text-[#F59E0B]" />
                  EMPLOYEE ID
                </Label>
                <Input suppressHydrationWarning 
                  type="text" 
                  value={state.formData.employee_code} 
                  onChange={(e) => handlers.handleFormChange('employee_code', e.target.value)}
                  className="bg-[#0F172A] border-[#334155] rounded-[12px] h-12 px-4 text-[#E2E8F0] font-body text-sm focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all w-full truncate shadow-inner"
                />
              </div>

              <div className="space-y-2.5">
                <Label className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase flex items-center gap-2">
                  <Briefcase className="size-3.5 shrink-0 text-[#0EA5E9]" />
                  ACCOUNT DESIGNATION
                </Label>
                <Input suppressHydrationWarning 
                  type="text" 
                  value={state.formData.account_designation} 
                  onChange={(e) => handlers.handleFormChange('account_designation', e.target.value)}
                  className="bg-[#0F172A] border-[#334155] rounded-[12px] h-12 px-4 text-[#E2E8F0] font-body text-sm focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all w-full truncate shadow-inner"
                />
              </div>

              <div className="space-y-2.5">
                <Label className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase flex items-center gap-2">
                  <Mail className="size-3.5 shrink-0 text-[#14B8A6]" />
                  SECURE COMMUNICATION (EMAIL)
                </Label>
                <Input suppressHydrationWarning 
                  type="email" 
                  value={state.formData.email_address} 
                  onChange={(e) => handlers.handleFormChange('email_address', e.target.value)}
                  className="bg-[#0F172A] border-[#334155] rounded-[12px] h-12 px-4 text-[#E2E8F0] font-body text-sm focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all w-full truncate shadow-inner"
                />
              </div>

              <div className="space-y-2.5">
                <Label className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase flex items-center gap-2">
                  <KeyRound className="size-3.5 shrink-0 text-[#EF4444]" />
                  ACCESS KEY (PASSWORD)
                </Label>
                <Input suppressHydrationWarning 
                  type="password" 
                  value={state.formData.access_key} 
                  onChange={(e) => handlers.handleFormChange('access_key', e.target.value)}
                  className="bg-[#0F172A] border-[#334155] rounded-[12px] h-12 px-4 text-[#E2E8F0] font-body text-sm focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all w-full truncate shadow-inner tracking-widest"
                />
              </div>
            </form>

            {/* Action Section */}
            <div className="mt-10 space-y-6 shrink-0">
              <Button suppressHydrationWarning 
                disabled={state.isSubmitting} 
                onClick={handlers.handleSubmit}
                className="w-full h-14 rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] font-bold tracking-widest uppercase text-sm shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_24px_rgba(245,158,11,0.4)] border-none transition-all duration-300"
              >
                SUBMIT AUTHORIZATION REQUEST
              </Button>

              <div className="flex items-center justify-center gap-4">
                <span className="text-xs font-semibold tracking-wider text-[#94A3B8] uppercase truncate">
                  ALREADY HOLD CLEARANCE?
                </span>
                <Button suppressHydrationWarning 
                  variant="ghost" 
                  onClick={handlers.navigateToLogin}
                  className="h-8 px-4 rounded-full bg-[#1E293B] hover:bg-[#334155] text-[#E2E8F0] hover:text-white font-bold text-xs tracking-widest uppercase border border-[#334155] transition-colors flex items-center gap-1.5"
                >
                  AUTHENTICATE
                  <ChevronRight className="size-3 shrink-0" />
                </Button>
              </div>
            </div>

          </div>

          {/* Column 2: Right Pane - System Telemetry (Context Interface) */}
          <div className="flex flex-col p-8 lg:p-14 bg-gradient-to-bl from-[#111827] to-[#0A0D14] min-w-0">
            
            {/* Header Section */}
            <div className="flex items-start gap-5 mb-12 shrink-0">
              <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] relative shrink-0">
                <Radar className="size-8" />
                <span className="absolute top-2 right-2 size-2 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_#14B8A6]" />
              </div>
              <div className="pt-2 min-w-0">
                <h2 className="font-header text-2xl font-bold tracking-tight leading-snug text-[#E2E8F0] uppercase line-clamp-2">
                  KHADER FACTORY MASTER CONTROL
                </h2>
              </div>
            </div>

            {/* Telemetry Box (Identity Matching Note) */}
            <div className="flex-1 flex flex-col justify-center min-h-0">
              <div className="bg-[#0A0D14]/80 backdrop-blur-md border border-[#334155] rounded-[12px] p-8 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] flex flex-col gap-6">
                
                <div className="flex items-center gap-3 border-b border-[#334155]/60 pb-4 shrink-0">
                  <span className="size-2.5 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)] shrink-0" />
                  <h3 className="font-body text-sm font-bold tracking-widest text-[#E2E8F0] uppercase truncate">
                    IDENTITY VERIFICATION PROTOCOL
                  </h3>
                </div>

                <p className="font-body text-sm leading-relaxed text-[#94A3B8] line-clamp-6">
                  The system will automatically cross-reference the submitted Employee ID and Email against active master data. A confirmed cryptographic match will auto-link your profile. Unmatched or new entries will default to a PENDING_APPROVAL state requiring central administrator clearance. All requests are strictly logged in the audit registry.
                </p>
                
              </div>
            </div>

            {/* Footer Section (Visual Uplink Status) */}
            <div className="mt-12 flex flex-col gap-3 shrink-0">
              {/* Simulated Progress / Hash String */}
              <div className="flex items-center gap-1.5 h-1.5 w-full overflow-hidden opacity-80">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="h-full flex-1 rounded-sm bg-[#14B8A6]"
                    style={{ opacity: Math.random() * 0.5 + 0.1 }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Activity className="size-3.5 text-[#14B8A6] shrink-0" />
                <span className="font-body text-xs font-bold tracking-[0.2em] text-[#14B8A6] uppercase truncate">
                  SECURE UPLINK ESTABLISHED
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
