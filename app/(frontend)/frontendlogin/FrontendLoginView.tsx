'use client';

import React from 'react';
import { Cpu, User, Key, ChevronRight, ShieldCheck, Activity, Globe, AlertTriangle } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import type { FrontendLoginState, FrontendLoginHandlers } from '@/frontend/hooks/useFrontendLogin';
interface Props {
  state: FrontendLoginState;
  handlers: FrontendLoginHandlers;
}
export const FrontendLoginView = ({
  state,
  handlers
}: Props) => {
  return <section className="w-full h-screen bg-[#0A0D14] relative overflow-hidden z-0 flex items-center justify-center" data-controller-name="Authentication System">
      {/* Ambient Environment Layer: Sub-Surface Illumination Nodes */}
      <div className="absolute top-0 end-0 w-[40vw] h-[40vw] bg-[#0EA5E9]/15 blur-[120px] rounded-full -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 start-0 w-[40vw] h-[40vw] bg-[#F59E0B]/15 blur-[120px] rounded-full -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3" />

      {/* Ambient Environment Layer: Textures */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} />
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} />

      {/* Inner Container */}
      <div className="container mx-auto px-8 py-12 lg:py-24 relative z-10 flex items-center justify-center h-full min-h-0">
        
        {/* Master Bento Console */}
        <div className="w-full lg:w-[1024px] shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#334155] p-px rounded-[24px] shadow-[0_0_0_1px_#334155,0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden h-full lg:h-[640px]">
          
          {/* Column A: Telemetry & Brand Panel */}
          <div className="bg-[#111827]/95 backdrop-blur-md p-8 lg:p-12 flex flex-col relative overflow-hidden rounded-t-[23px] lg:rounded-t-none lg:rounded-s-[23px] h-full z-10">
            
            {/* Identity Block */}
            <div className="flex items-center gap-4 z-10 shrink-0">
              <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0">
                <Cpu className="size-6" strokeWidth={1.5} />
              </div>
              <span className="font-header text-[#E2E8F0] font-semibold text-lg lg:text-xl tracking-tight truncate">
                Khader Factory Operations
              </span>
            </div>

            {/* Data Emblem Block (Visual Anchor) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[280px] flex items-center justify-center opacity-30 pointer-events-none -z-10">
              <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#0EA5E9] animate-[spin_24s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-solid border-[#334155]" />
              <div className="absolute inset-12 rounded-full border-[1.5px] border-dashed border-[#F59E0B] animate-[spin_16s_linear_infinite_reverse]" />
              <Activity className="size-16 text-[#E2E8F0] opacity-60" strokeWidth={1} />
            </div>

            {/* Command Tagline Block */}
            <div className="space-y-3 z-10 mt-auto mb-8 shrink-0">
              <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#E2E8F0] leading-tight line-clamp-2">
                Master Control & Telemetry System
              </h1>
              <p className="font-body text-[#94A3B8] uppercase tracking-wide text-xs lg:text-sm font-medium truncate">
                Authorized Personnel Only
              </p>
            </div>

            {/* System Health Block */}
            <div className="bg-[#0F172A]/70 border border-[#334155] rounded-[12px] p-4 flex items-center justify-between z-10 shrink-0 backdrop-blur-sm">
              <div className="flex items-center gap-3 min-w-0">
                <span className="size-2.5 shrink-0 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_#14B8A6]" />
                <span className="font-body text-[#E2E8F0] text-sm font-medium tracking-wide truncate">Secure Connection Active</span>
              </div>
              <span className="font-body text-[#94A3B8] text-xs font-mono tracking-wider shrink-0 hidden sm:block">SYS.OK</span>
            </div>
          </div>

          {/* Column B: Authentication Console */}
          <div className="bg-gradient-to-b from-[#111827] to-[#0F172A] p-8 lg:p-12 flex flex-col relative rounded-b-[23px] lg:rounded-b-none lg:rounded-e-[23px] h-full z-10 overflow-y-auto lg:overflow-visible">
            
            {/* Utility Header Row */}
            <div className="flex items-center justify-between mb-10 shrink-0 gap-4">
              <h2 className="font-header text-2xl lg:text-3xl font-semibold text-[#E2E8F0] tracking-tight truncate">
                Operator Login
              </h2>
              <Select value={state.language} onValueChange={handlers.handleLanguageChange}>
                <SelectTrigger className="w-[90px] rounded-full bg-[#1E293B] border border-[#334155] text-[#E2E8F0] h-10 font-body text-sm hover:bg-[#334155] transition-colors shrink-0 outline-none focus:ring-2 focus:ring-[#F59E0B] focus:ring-offset-2 focus:ring-offset-[#111827]">
                  <Globe className="size-4 me-2 shrink-0 text-[#94A3B8]" />
                  <SelectValue placeholder="Lang" />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border-[#334155] text-[#E2E8F0] font-body rounded-[12px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]">
                  <SelectItem value="en" className="hover:bg-[#334155] rounded-[8px] focus:bg-[#334155] focus:text-[#E2E8F0]">EN</SelectItem>
                  <SelectItem value="ar" className="hover:bg-[#334155] rounded-[8px] focus:bg-[#334155] focus:text-[#E2E8F0]">AR</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* System Status Banner (Conditional) */}
            {state.displayStatusMessage && <Alert className="bg-[#111827]/90 backdrop-blur-md border border-[#EF4444]/50 shadow-[0_0_15px_rgba(239,68,68,0.15)] rounded-[12px] mb-8 shrink-0">
                <AlertTriangle className="size-5 text-[#EF4444]" />
                <AlertTitle className="text-[#F1F5F9] font-header tracking-tight truncate">System Notice</AlertTitle>
                <AlertDescription className="text-[#94A3B8] font-body line-clamp-2 mt-1">
                  {state.displayStatusMessage}
                </AlertDescription>
              </Alert>}

            {/* Input Grid & Execution */}
            <form suppressHydrationWarning onSubmit={handlers.handleSubmit} className="flex-1 flex flex-col min-h-0">
              <fieldset disabled={state.isSubmitting} className="space-y-6 flex-1 min-h-0">
                {!state.requires2FA ? <>
                    <div className="space-y-2.5">
                      <Label htmlFor="accountInput" className="font-body text-xs lg:text-sm font-medium text-[#94A3B8] uppercase tracking-wide truncate block">
                        Account ID
                      </Label>
                      <div className="relative">
                        <div className="absolute start-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
                          <User className="size-5" strokeWidth={1.5} />
                        </div>
                        <Input suppressHydrationWarning id="accountInput" data-auto="account" type="text" value={state.formState.accountuser_account} onChange={e => handlers.handleFormFieldChange('accountuser_account', e.target.value)} placeholder="Enter your account identifier" required className="ps-12 pe-4 h-12 lg:h-14 bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-body text-base placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all w-full" />
                      </div>
                    </div>
                    
                    <div className="space-y-2.5">
                      <Label htmlFor="passwordInput" className="font-body text-xs lg:text-sm font-medium text-[#94A3B8] uppercase tracking-wide truncate block">
                        Security Key
                      </Label>
                      <div className="relative">
                        <div className="absolute start-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
                          <Key className="size-5" strokeWidth={1.5} />
                        </div>
                        <Input suppressHydrationWarning id="passwordInput" data-auto="password" type="password" value={state.formState.accountuser_passwordText} onChange={e => handlers.handleFormFieldChange('accountuser_passwordText', e.target.value)} placeholder="Enter your password" required className="ps-12 pe-4 h-12 lg:h-14 bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-body text-base placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all w-full" />
                      </div>
                    </div>
                  </> : <div className="space-y-2.5">
                    <Label htmlFor="twoFactorInput" className="font-body text-xs lg:text-sm font-medium text-[#94A3B8] uppercase tracking-wide truncate block">
                      2FA Verification Code
                    </Label>
                    <div className="relative">
                      <div className="absolute start-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
                        <ShieldCheck className="size-5" strokeWidth={1.5} />
                      </div>
                      <Input suppressHydrationWarning id="twoFactorInput" data-auto="captcha" type="text" value={state.formState.accountuser_twoFactorCode} onChange={e => handlers.handleFormFieldChange('accountuser_twoFactorCode', e.target.value)} placeholder="6-digit code" required className="ps-12 pe-4 h-12 lg:h-14 bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-body text-base lg:text-lg placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all tracking-[0.25em] lg:tracking-[0.5em] w-full" />
                    </div>
                  </div>}
              </fieldset>

              {/* Execution Row */}
              <div className="mt-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-6 shrink-0 pt-6 border-t border-[#334155]/50">
                <div className="flex flex-col space-y-2 w-full sm:w-auto shrink-0 min-w-0">
                  <Button suppressHydrationWarning type="button" variant="link" onClick={handlers.handleForgotPassword} disabled={state.isSubmitting} className="h-auto p-0 text-[#94A3B8] hover:text-[#0EA5E9] font-body text-xs lg:text-sm justify-start shrink-0 truncate max-w-full block text-start">
                    Forgot Password?
                  </Button>
                  <Button suppressHydrationWarning type="button" variant="link" onClick={handlers.handleRegister} disabled={state.isSubmitting} className="h-auto p-0 text-[#94A3B8] hover:text-[#0EA5E9] font-body text-xs lg:text-sm justify-start shrink-0 truncate max-w-full block text-start">
                    New Employee Register
                  </Button>
                </div>
                
                <Button suppressHydrationWarning type="submit" data-auto="submit" disabled={state.isSubmitting} className="w-full sm:w-auto h-12 lg:h-14 px-8 rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] font-body font-semibold text-sm lg:text-base transition-all duration-300 shrink-0 group flex items-center justify-center gap-2">
                  <span className="truncate">{state.isSubmitting ? 'Processing...' : 'Initialize Session'}</span>
                  {!state.isSubmitting && <ChevronRight className="size-5 shrink-0 transition-transform duration-300 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" strokeWidth={2} />}
                </Button>
              </div>
            </form>
            
          </div>
        </div>
      </div>
    </section>;
};
