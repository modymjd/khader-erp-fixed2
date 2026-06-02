'use client';

import React from 'react';
import { Cpu, User, Key, ChevronRight, ShieldCheck, Activity, Globe, AlertTriangle, Fingerprint, Database, Zap } from 'lucide-react';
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
  return <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex items-center justify-center" data-controller-name="Authentication System" data-api-unique-id='frontendloginview-rc539d1666fed2b84-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
      {/* ---------------- Ambient Environment Layers ---------------- */}
      
      {/* Sub-Surface Illumination Nodes (Deep Glows) */}
      <div className="absolute top-0 end-0 w-[50vw] h-[50vw] max-h-[800px] max-w-[800px] bg-[#0EA5E9]/15 blur-[120px] rounded-full -z-10 pointer-events-none translate-x-1/4 -translate-y-1/4" data-api-unique-id='frontendloginview-re1e5d974c034cf44-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
      <div className="absolute bottom-0 start-0 w-[50vw] h-[50vw] max-h-[800px] max-w-[800px] bg-[#F59E0B]/15 blur-[120px] rounded-full -z-10 pointer-events-none -translate-x-1/4 translate-y-1/4" data-api-unique-id='frontendloginview-rafa5fc758d4ca54d-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#F59E0B]/20 blur-[120px] rounded-full -z-10 pointer-events-none" data-api-unique-id='frontendloginview-re71cffc592aa362e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />

      {/* Industrial Textures: Grid & Scanlines */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} data-api-unique-id='frontendloginview-r63ef807baf721d6e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
      <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} data-api-unique-id='frontendloginview-re45bf1b66ef0ff89-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />

      {/* ---------------- Inner Container ---------------- */}
      <div className="container mx-auto px-8 py-20 relative z-10 w-full" data-api-unique-id='frontendloginview-rd3491ec0f75b08f2-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
        
        {/* Master Bento Console Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full" data-api-unique-id='frontendloginview-r2f4466e84d9b8567-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
          
          {/* Column A: Telemetry & Brand Panel (Visual Anchor) */}
          <div className="lg:col-span-7 bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-8 lg:p-12 relative overflow-hidden flex flex-col justify-between shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] min-h-[480px]" data-api-unique-id='frontendloginview-racb2ede166efc04c-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
            
            {/* Top Bar: Identity & Hardware Specs */}
            <div className="flex items-start justify-between relative z-10 shrink-0 gap-6" data-api-unique-id='frontendloginview-r6879bfa23036f8b5-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
              <div className="flex items-center gap-4 shrink-0 min-w-0" data-api-unique-id='frontendloginview-rc3e96af2e68c1443-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='frontendloginview-r9d7d8ddc72aec4ea-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <Cpu className="size-6" strokeWidth={1.5} data-api-unique-id='frontendloginview-r22216965bdc8a494-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                </div>
                <div className="flex flex-col min-w-0" data-api-unique-id='frontendloginview-r1846d5a568e772c8-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <span className="font-header text-[#E2E8F0] font-semibold text-lg lg:text-xl tracking-tight truncate" data-api-unique-id='frontendloginview-r3c79f142dbc6ae5f-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Khader Factory Ops
                  </span>
                  <span className="font-body text-[#94A3B8] text-xs tracking-wide uppercase truncate" data-api-unique-id='frontendloginview-r1387f31c0bc7d8b9-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Core Network Element
                  </span>
                </div>
              </div>
              
              {/* Density Enhancer: Faux Metrics */}
              <div className="hidden sm:flex flex-col items-end space-y-1.5 shrink-0 bg-[#0F172A]/50 border border-[#334155]/50 rounded-[8px] p-2 px-3" data-api-unique-id='frontendloginview-r209c1b4156445378-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <div className="flex items-center gap-2" data-api-unique-id='frontendloginview-r0fbf4b1bc87cb7be-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <span className="font-body text-[#94A3B8] text-[10px] uppercase tracking-widest truncate" data-api-unique-id='frontendloginview-raffc8c4e247ae01a-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>Uplink</span>
                  <span className="size-1.5 rounded-full bg-[#14B8A6] shadow-[0_0_6px_#14B8A6] animate-pulse" data-api-unique-id='frontendloginview-rccd4653fb5060f37-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                </div>
                <span className="font-body text-[#E2E8F0] text-xs font-mono tracking-wider truncate" data-api-unique-id='frontendloginview-r4a0d7a9142324230-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  104.92.TX.00
                </span>
              </div>
            </div>

            {/* Central Data Emblem: Abstract Geometry & Animation */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[320px] flex items-center justify-center opacity-40 pointer-events-none z-0" data-api-unique-id='frontendloginview-rf99a9986ddfa326a-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
              {/* Outer Calibration Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#0EA5E9]/50 animate-[spin_30s_linear_infinite]" data-api-unique-id='frontendloginview-r1ae787a05e9cf0db-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
              {/* Middle Solid Ring */}
              <div className="absolute inset-8 rounded-full border border-solid border-[#334155] bg-[#1E293B]/10" data-api-unique-id='frontendloginview-r5c1c7977acb3936b-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
              {/* Inner High-Speed Ring */}
              <div className="absolute inset-16 rounded-full border-[1.5px] border-dashed border-[#F59E0B] animate-[spin_15s_linear_infinite_reverse]" data-api-unique-id='frontendloginview-r307a0e45cecf1b2a-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
              
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-2" data-api-unique-id='frontendloginview-r60a48d4f3e96e9c7-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <Activity className="size-16 text-[#E2E8F0] opacity-80" strokeWidth={1} data-api-unique-id='frontendloginview-r43330b24e671d3d3-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
              </div>
            </div>

            {/* Bottom Sector: Typography & Status */}
            <div className="relative z-10 shrink-0 mt-24 flex flex-col gap-8" data-api-unique-id='frontendloginview-ra477245dd00a004e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
              <div className="space-y-3 min-w-0" data-api-unique-id='frontendloginview-r26e54cefc2173608-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-[#E2E8F0] leading-tight line-clamp-2" data-api-unique-id='frontendloginview-r5c89391bc30e2d94-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  Master Control & Telemetry Base
                </h1>
                <div className="flex items-center gap-3" data-api-unique-id='frontendloginview-r52a727b2bf981af8-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <div className="h-[1px] w-8 bg-[#F59E0B]" data-api-unique-id='frontendloginview-r0fef21ab727ac0fb-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                  <p className="font-body text-[#F59E0B] uppercase tracking-[0.2em] text-xs font-semibold truncate" data-api-unique-id='frontendloginview-rc4a987d7e83929fe-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Authorized Personnel Only
                  </p>
                </div>
              </div>

              {/* Status Pill */}
              <div className="bg-[#0F172A] border border-[#334155] rounded-full py-2.5 px-4 flex items-center justify-between shadow-inner w-full sm:w-auto self-start" data-api-unique-id='frontendloginview-rce0b3426376afb45-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <div className="flex items-center gap-3 min-w-0 pe-6" data-api-unique-id='frontendloginview-r5cc487ab58ff916e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <div className="relative flex items-center justify-center size-4 shrink-0" data-api-unique-id='frontendloginview-rf6d56cfd3563bbd3-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#14B8A6] opacity-20 animate-ping" data-api-unique-id='frontendloginview-rbb1caf514e48fcd9-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                    <span className="relative inline-flex rounded-full size-2 bg-[#14B8A6]" data-api-unique-id='frontendloginview-r78cfd7c18fc6d2a2-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                  </div>
                  <span className="font-body text-[#E2E8F0] text-sm font-medium tracking-wide truncate" data-api-unique-id='frontendloginview-r5295127669ab9b9b-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Secure Cryptographic Link Active
                  </span>
                </div>
                <div className="flex items-center gap-2 border-s border-[#334155] ps-4 shrink-0" data-api-unique-id='frontendloginview-r051e67ca550b1eab-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <ShieldCheck className="size-4 text-[#14B8A6]" strokeWidth={1.5} data-api-unique-id='frontendloginview-r51e3fa6424fd5f34-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                  <span className="font-body text-[#94A3B8] text-xs font-mono tracking-wider hidden sm:block" data-api-unique-id='frontendloginview-r2b74b1c845875426-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    V.2.4.0
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Authentication Console */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_25px_50px_-12px_rgba(0,0,0,0.8)] p-8 lg:p-10 flex flex-col relative z-10" data-api-unique-id='frontendloginview-r7111818502bf0417-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
            
            {/* Utility Header Row */}
            <div className="flex items-center justify-between mb-8 shrink-0 gap-4 border-b border-[#334155]/50 pb-6" data-api-unique-id='frontendloginview-r38e78fa02d696269-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
              <div className="flex items-center gap-3 min-w-0" data-api-unique-id='frontendloginview-r04d8c0d5e31cc81d-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <div className="size-8 rounded-full bg-[#1E293B] border border-[#334155] flex items-center justify-center shrink-0" data-api-unique-id='frontendloginview-r57fb7d9640289b27-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <Fingerprint className="size-4 text-[#F59E0B]" strokeWidth={1.5} data-api-unique-id='frontendloginview-rb7c5a3da97fa1409-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                </div>
                <h2 className="font-header text-2xl font-semibold text-[#E2E8F0] tracking-tight truncate" data-api-unique-id='frontendloginview-re8b3813feccf9235-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  Operator Login
                </h2>
              </div>

              {/* Pill-shaped Language Select */}
              <Select value={state.language} onValueChange={handlers.handleLanguageChange} data-api-unique-id='frontendloginview-r5537fe2c4fef2899-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <SelectTrigger className="w-auto min-w-[90px] rounded-full bg-[#1E293B] border border-[#334155] text-[#E2E8F0] h-10 px-4 font-body text-sm hover:bg-[#334155] transition-colors shrink-0 outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent focus:ring-offset-0" data-api-unique-id='frontendloginview-rc88e4ee3ba532d30-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <Globe className="size-4 me-2 shrink-0 text-[#94A3B8]" data-api-unique-id='frontendloginview-rfa822d78b182312e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                  <SelectValue placeholder="Lang" className="truncate" data-api-unique-id='frontendloginview-r3ddd985916713288-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border border-[#334155] text-[#E2E8F0] font-body rounded-[12px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]" data-api-unique-id='frontendloginview-r091ecd994d09bce1-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <SelectItem value="en" className="hover:bg-[#334155] rounded-[8px] focus:bg-[#334155] focus:text-[#E2E8F0] cursor-pointer" data-api-unique-id='frontendloginview-r934b08ecbfdefcfa-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>EN - English</SelectItem>
                  <SelectItem value="ar" className="hover:bg-[#334155] rounded-[8px] focus:bg-[#334155] focus:text-[#E2E8F0] cursor-pointer" data-api-unique-id='frontendloginview-r2fdeee65c58c1798-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>AR - Arabic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* System Status Alert */}
            {state.displayStatusMessage && <Alert className="bg-[#111827]/90 border border-[#EF4444]/50 shadow-[0_0_15px_rgba(239,68,68,0.15)] rounded-[12px] mb-8 shrink-0" data-api-unique-id='frontendloginview-rd3a0c28c5d8adbf8-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                <AlertTriangle className="size-5 text-[#EF4444]" data-api-unique-id='frontendloginview-r79dc7419e785e5eb-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                <AlertTitle className="text-[#F1F5F9] font-header tracking-tight truncate" data-api-unique-id='frontendloginview-rc9f06055c134e721-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  Authentication Notice
                </AlertTitle>
                <AlertDescription className="text-[#94A3B8] font-body line-clamp-2 mt-1.5 leading-relaxed" data-api-unique-id='frontendloginview-rdf1967a234ece273-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  {state.displayStatusMessage}
                </AlertDescription>
              </Alert>}

            {/* Input Grid & Execution */}
            <form suppressHydrationWarning onSubmit={handlers.handleSubmit} className="flex-1 flex flex-col min-h-0" data-api-unique-id='frontendloginview-rfe03cf7a8c6d0c8a-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
              <fieldset disabled={state.isSubmitting} className="space-y-6 flex-1 min-h-0" data-api-unique-id='frontendloginview-r721f6cc3ab8328e0-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                {!state.requires2FA ? <>
                    <div className="space-y-2" data-api-unique-id='frontendloginview-rf056214115ee170e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                      <Label htmlFor="accountInput" className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider truncate block ms-1" data-api-unique-id='frontendloginview-r90541733d9853de3-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                        Node Identification (ID)
                      </Label>
                      <div className="relative flex items-center" data-api-unique-id='frontendloginview-r315983f8ea22d1cc-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                        <User className="absolute start-4 size-5 text-[#94A3B8] pointer-events-none shrink-0" strokeWidth={1.5} data-api-unique-id='frontendloginview-r19e3ff6c1c312adb-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                        <Input suppressHydrationWarning id="accountInput" data-auto="account" type="text" value={state.formState.accountuser_account} onChange={e => handlers.handleFormFieldChange('accountuser_account', e.target.value)} placeholder="e.g. OPR-9921" required className="ps-12 pe-4 h-12 bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-body text-base placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all w-full shadow-inner" data-api-unique-id='frontendloginview-rde169a4604167819-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                      </div>
                    </div>
                    
                    <div className="space-y-2" data-api-unique-id='frontendloginview-r6fa371a799a4263c-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                      <Label htmlFor="passwordInput" className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider truncate block ms-1" data-api-unique-id='frontendloginview-r763c9abca24ce6ef-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                        Cryptographic Key
                      </Label>
                      <div className="relative flex items-center" data-api-unique-id='frontendloginview-r07ae373f3a20f269-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                        <Key className="absolute start-4 size-5 text-[#94A3B8] pointer-events-none shrink-0" strokeWidth={1.5} data-api-unique-id='frontendloginview-r2d1026213ab7d009-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                        <Input suppressHydrationWarning id="passwordInput" data-auto="password" type="password" value={state.formState.accountuser_passwordText} onChange={e => handlers.handleFormFieldChange('accountuser_passwordText', e.target.value)} placeholder="••••••••" required className="ps-12 pe-4 h-12 bg-[#0F172A] border border-[#334155] text-[#E2E8F0] font-body text-base placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all w-full shadow-inner" data-api-unique-id='frontendloginview-rd28bcc80f7d3796d-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                      </div>
                    </div>
                  </> : <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300" data-api-unique-id='frontendloginview-racf7ddd47663d235-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    <Label htmlFor="twoFactorInput" className="font-body text-xs font-medium text-[#F59E0B] uppercase tracking-wider truncate block ms-1 flex items-center gap-2" data-api-unique-id='frontendloginview-re467c1ae8e3d4bc8-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                      <Zap className="size-3" strokeWidth={2} data-api-unique-id='frontendloginview-r8e07019d0771a419-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                      Required: 2FA Telemetry Sync
                    </Label>
                    <div className="relative flex items-center" data-api-unique-id='frontendloginview-r3c7e883450c00b21-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                      <Database className="absolute start-4 size-5 text-[#94A3B8] pointer-events-none shrink-0" strokeWidth={1.5} data-api-unique-id='frontendloginview-r9c43481577d5cdb4-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                      <Input suppressHydrationWarning id="twoFactorInput" data-auto="captcha" type="text" value={state.formState.accountuser_twoFactorCode} onChange={e => handlers.handleFormFieldChange('accountuser_twoFactorCode', e.target.value)} placeholder="000-000" required className="ps-12 pe-4 h-14 bg-[#0F172A] border border-[#F59E0B]/50 text-[#F59E0B] font-body text-lg placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent rounded-[12px] transition-all tracking-[0.3em] w-full shadow-[0_0_15px_rgba(245,158,11,0.1)_inset]" data-api-unique-id='frontendloginview-r1c2d2d72703bcff2-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                    </div>
                    <p className="font-body text-[11px] text-[#94A3B8] mt-2 ms-1 truncate" data-api-unique-id='frontendloginview-rc6181bd3e9b06f46-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                      Enter the 6-digit code from your authenticator device.
                    </p>
                  </div>}
              </fieldset>

              {/* Execution Row */}
              <div className="mt-10 flex flex-col items-center justify-between gap-6 shrink-0 pt-6 border-t border-[#334155]/50" data-api-unique-id='frontendloginview-r3161cf9e9ed91ae7-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                
                {/* Primary Action Button (Pill shape mandatory) */}
                <Button suppressHydrationWarning type="submit" data-auto="submit" disabled={state.isSubmitting} className="w-full h-12 rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_24px_-4px_rgba(245,158,11,0.5)] border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] font-body font-bold text-sm uppercase tracking-wide transition-all duration-300 shrink-0 group flex items-center justify-center gap-2 relative overflow-hidden" data-api-unique-id='frontendloginview-rd61087af1ef9c810-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <span className="truncate relative z-10" data-api-unique-id='frontendloginview-rf91147b71cf71ee4-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    {state.isSubmitting ? 'Establishing Connection...' : 'Initialize Session'}
                  </span>
                  {!state.isSubmitting && <ChevronRight className="size-5 shrink-0 transition-transform duration-300 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 relative z-10" strokeWidth={2} data-api-unique-id='frontendloginview-rd9cab316baed2b53-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />}
                </Button>

                {/* Secondary Actions (Pill shape mandatory) */}
                <div className="flex flex-wrap items-center justify-center gap-3 w-full shrink-0" data-api-unique-id='frontendloginview-r7a5c2d1b41ba1a03-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                  <Button suppressHydrationWarning type="button" variant="ghost" onClick={handlers.handleForgotPassword} disabled={state.isSubmitting} className="rounded-full bg-transparent text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#E2E8F0] border border-[#334155]/50 font-body text-xs h-9 px-4 transition-colors truncate max-w-[45%]" data-api-unique-id='frontendloginview-r3f80c102e26c9e80-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Reset Key
                  </Button>
                  <div className="w-1 h-1 rounded-full bg-[#334155] shrink-0" data-api-unique-id='frontendloginview-r47a1138644dcc648-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView' />
                  <Button suppressHydrationWarning type="button" variant="ghost" onClick={handlers.handleRegister} disabled={state.isSubmitting} className="rounded-full bg-transparent text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#E2E8F0] border border-[#334155]/50 font-body text-xs h-9 px-4 transition-colors truncate max-w-[45%]" data-api-unique-id='frontendloginview-rd4208b342a7cb81e-s4170596254' data-api-unique-page-name='src/frontend/components/FrontendLoginView'>
                    Request Access
                  </Button>
                </div>

              </div>
            </form>
            
          </div>
        </div>
        
      </div>
    </section>;
};