'use client';

import React from 'react';
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AlertCircle, Cpu, Power, ShieldAlert, CheckCircle2, ArrowLeft, KeySquare, ShieldCheck, TerminalSquare, Activity, LockKeyhole } from 'lucide-react';
import type { FrontendPasswordResetRequestState, FrontendPasswordResetRequestHandlers } from '@/frontend/hooks/useFrontendPasswordResetRequest';
interface Props {
  state: FrontendPasswordResetRequestState;
  handlers: FrontendPasswordResetRequestHandlers;
}
export const FrontendPasswordResetRequestView = ({
  state,
  handlers
}: Props) => {
  // ==========================================
  // VIEW: SUCCESS STATE
  // ==========================================
  if (state.isSuccess) {
    return <section data-controller-name="Password Reset Success" className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex items-center" data-api-unique-id='frontendpasswordresetrequestview-rb8dd599d6717e83c-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
        {/* Global Ambient Illumination (Success Cyan) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14B8A6]/10 blur-[150px] rounded-full -z-10 pointer-events-none" data-api-unique-id='frontendpasswordresetrequestview-r42156f3dcc148a2a-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
        
        {/* Environment Textures: Digital Factory Grid & Telemetry Scanlines */}
        <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
        backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} data-api-unique-id='frontendpasswordresetrequestview-ra50b252a9bbd91b6-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
        <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
      }} data-api-unique-id='frontendpasswordresetrequestview-r181deb2f5aa07643-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />

        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id='frontendpasswordresetrequestview-rdd339eaa35b8829e-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8" data-api-unique-id='frontendpasswordresetrequestview-r92a98abd932e492c-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
            
            {/* Centered Structural Wrapper without max-w */}
            <div className="md:col-start-3 md:col-span-8 lg:col-start-4 lg:col-span-6 flex flex-col gap-6 w-full min-w-0" data-api-unique-id='frontendpasswordresetrequestview-r4af6662c64291a19-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
              
              {/* Success Hero Bento Module */}
              <Card className="bg-gradient-to-b from-[#111827]/90 to-[#0F172A]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-8 space-y-6 relative overflow-hidden flex flex-col items-center text-center shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] group transition-colors hover:border-[#14B8A6]/50" data-api-unique-id='frontendpasswordresetrequestview-rdea9d17e5a15180c-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-50" data-api-unique-id='frontendpasswordresetrequestview-r5e0b6e10e833e720-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                
                <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#14B8A6] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] relative shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r711ab039740216d2-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="absolute inset-0 bg-[#14B8A6]/20 blur-md rounded-[12px]" data-api-unique-id='frontendpasswordresetrequestview-r721ea1a2fba66328-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  <ShieldCheck strokeWidth={1.5} className="size-8 relative z-10" data-api-unique-id='frontendpasswordresetrequestview-r83f885711e1c6d78-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                </div>
                
                <div className="space-y-3 w-full min-w-0 flex flex-col items-center" data-api-unique-id='frontendpasswordresetrequestview-r815d712f72aff854-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="flex items-center justify-center gap-3 w-full min-w-0" data-api-unique-id='frontendpasswordresetrequestview-rf59ffa1adcf58bab-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <span className="size-2.5 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_#14B8A6] shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r71cd809c2efd5c33-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                    <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-[#E2E8F0] truncate uppercase" data-api-unique-id='frontendpasswordresetrequestview-rbf26cd5be4ab53f8-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                      Request Pending
                    </h1>
                  </div>
                  <p className="font-body text-base text-[#94A3B8] line-clamp-2 leading-relaxed max-w-[80%]" data-api-unique-id='frontendpasswordresetrequestview-rfaeef14180c8dd51-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    Security request generated and logged into the mainframe.
                  </p>
                </div>
              </Card>

              {/* Next Steps Bento Module */}
              <Card className="bg-gradient-to-b from-[#111827]/90 to-[#0F172A]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-5 space-y-4 relative overflow-hidden flex flex-col shadow-[0_0_0_1px_#334155,0_10px_15px_-3px_rgba(0,0,0,0.5)] transition-colors hover:border-[#14B8A6]/30" data-api-unique-id='frontendpasswordresetrequestview-ra2dcc83cedf1a036-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <div className="flex items-center justify-between w-full min-w-0 border-b border-[#334155]/60 pb-3" data-api-unique-id='frontendpasswordresetrequestview-r8a8a5fd2fa5e9c06-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="flex items-center gap-3 min-w-0" data-api-unique-id='frontendpasswordresetrequestview-r38b38447ba9f1faa-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <span className="inline-flex items-center justify-center px-2 py-1 rounded-[4px] bg-[#1E293B] border border-[#334155] text-[#14B8A6] shrink-0" data-api-unique-id='frontendpasswordresetrequestview-rdb47588aefbdc9fa-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                      <TerminalSquare strokeWidth={1.5} className="size-4 mr-1.5" data-api-unique-id='frontendpasswordresetrequestview-r7a0bf2e7ac372be0-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                      <span className="font-body text-xs font-bold tracking-widest uppercase" data-api-unique-id='frontendpasswordresetrequestview-r3edf445d12a52583-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Status Log</span>
                    </span>
                    <h2 className="font-header text-sm font-semibold text-[#E2E8F0] truncate uppercase" data-api-unique-id='frontendpasswordresetrequestview-rc45034be45d29170-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Next Steps Required</h2>
                  </div>
                </div>
                
                <div className="bg-[#0F172A] border border-[#334155] rounded-[8px] p-4 flex gap-4 items-start min-w-0" data-api-unique-id='frontendpasswordresetrequestview-r9f9c5c8a1c096cf6-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="mt-1 size-2 rounded-[4px] bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] animate-pulse shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r6982adab1b85da26-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  <p className="font-body text-sm text-[#94A3B8] leading-relaxed line-clamp-3" data-api-unique-id='frontendpasswordresetrequestview-r9b823661359be1a3-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    Your password reset request is now pending Master Control (Admin) review. Upon approval, a forced password rotation will be mandatory at your next terminal login.
                  </p>
                </div>
              </Card>

              {/* Action Pillar */}
              <div className="w-full flex flex-col pt-4" data-api-unique-id='frontendpasswordresetrequestview-r290c6566557adc65-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <button onClick={handlers.handleReturnToLogin} className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-bold text-sm tracking-widest uppercase rounded-full shrink-0 outline-none bg-transparent text-[#14B8A6] border border-[#14B8A6]/30 hover:bg-[#14B8A6]/10 hover:border-[#14B8A6] focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14]" data-api-unique-id='frontendpasswordresetrequestview-r7f53e059a65eab38-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <ArrowLeft strokeWidth={2} className="size-5 mr-3 shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r392a503aa9204a72-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  <span className="truncate" data-api-unique-id='frontendpasswordresetrequestview-r9f3bf09fe9679e16-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Return To Terminal Login</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>;
  }

  // ==========================================
  // VIEW: DEFAULT FORM STATE
  // ==========================================

  const telemetryItems = ["Submitting this form generates a PENDING security request.", "Master Control (Admin) review is required for approval.", "Upon approval, a forced password rotation is mandatory at your next terminal login."];
  return <section data-controller-name="Password Reset Authorization" className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen flex items-center py-20 lg:py-0" data-api-unique-id='frontendpasswordresetrequestview-rd0865586fa5015a2-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
      {/* Global Ambient Illumination (Industrial Amber) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#F59E0B]/10 blur-[180px] rounded-full -z-10 pointer-events-none" data-api-unique-id='frontendpasswordresetrequestview-r5e6977accaf39b33-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
      
      {/* Environment Textures */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} data-api-unique-id='frontendpasswordresetrequestview-rd9b12e6b8c9dd8b1-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
      <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} data-api-unique-id='frontendpasswordresetrequestview-r60f474414d63d6fd-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />

      <div className="container mx-auto px-8 relative z-10" data-api-unique-id='frontendpasswordresetrequestview-rbe82c8b3b20b1403-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" data-api-unique-id='frontendpasswordresetrequestview-r95e506503fead73d-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
          
          {/* Centered Structural Wrapper without max-w */}
          <div className="lg:col-start-4 lg:col-span-6 flex flex-col gap-6 w-full min-w-0" data-api-unique-id='frontendpasswordresetrequestview-rdd7e943d74548451-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
            
            {/* Header Bento Module */}
            <Card className="bg-gradient-to-b from-[#111827]/90 to-[#0F172A]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-8 space-y-6 relative overflow-hidden flex flex-col items-center text-center shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] transition-colors hover:border-[#F59E0B]/50" data-api-unique-id='frontendpasswordresetrequestview-r258662e435872d3f-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent opacity-60" data-api-unique-id='frontendpasswordresetrequestview-r414869a6403019dc-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
              
              <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] relative shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r108026270768b71f-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <div className="absolute inset-0 bg-[#F59E0B]/20 blur-md rounded-[12px]" data-api-unique-id='frontendpasswordresetrequestview-r00f7c32aa143d37e-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                <KeySquare strokeWidth={1.5} className="size-8 relative z-10" data-api-unique-id='frontendpasswordresetrequestview-r8a514786c57b479d-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
              </div>
              
              <div className="space-y-2 w-full min-w-0 flex flex-col items-center" data-api-unique-id='frontendpasswordresetrequestview-ra297a28f616a9ca6-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-[#E2E8F0] truncate uppercase w-full" data-api-unique-id='frontendpasswordresetrequestview-r542640f4d2731ea3-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  System Override
                </h1>
                <div className="flex items-center justify-center gap-2 w-full min-w-0" data-api-unique-id='frontendpasswordresetrequestview-rfeb86d6a4d78ca6d-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <span className="size-2.5 rounded-[4px] bg-[#F59E0B] animate-pulse shadow-[0_0_8px_#F59E0B] shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r19b18350751729a8-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  <span className="font-body text-sm font-bold tracking-widest text-[#F59E0B] uppercase truncate" data-api-unique-id='frontendpasswordresetrequestview-r1f13db48aa74afff-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Password Reset Protocol</span>
                </div>
                <p className="font-body text-sm text-[#94A3B8] line-clamp-2 leading-relaxed mt-2 max-w-[90%]" data-api-unique-id='frontendpasswordresetrequestview-rb5a3c84c7dc9112a-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  Identity verification required for security clearance. All requests are logged and subject to Administrator authorization.
                </p>
              </div>
            </Card>

            {/* Telemetry Notice Bento Module */}
            <Card className="bg-gradient-to-b from-[#111827]/90 to-[#0F172A]/90 backdrop-blur-md border border-[#F59E0B]/40 rounded-[12px] p-5 space-y-4 relative overflow-hidden flex flex-col shadow-[0_0_15px_rgba(245,158,11,0.05)]" data-api-unique-id='frontendpasswordresetrequestview-r45105868c2fd9e8e-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
              <div className="absolute -inset-10 bg-[#F59E0B]/5 blur-3xl pointer-events-none -z-10" data-api-unique-id='frontendpasswordresetrequestview-r5a07b0917583d0b7-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
              
              <div className="flex items-center justify-between w-full min-w-0 border-b border-[#334155]/60 pb-3" data-api-unique-id='frontendpasswordresetrequestview-raa6c3f630ec6e0ed-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <div className="flex items-center gap-3 min-w-0" data-api-unique-id='frontendpasswordresetrequestview-r61dc319c2fb61ab8-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <span className="inline-flex items-center justify-center px-2 py-1 rounded-[4px] bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r2e74cb19e52c4943-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <ShieldAlert strokeWidth={2} className="size-4 mr-1.5" data-api-unique-id='frontendpasswordresetrequestview-r3e98543c51aec71e-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                    <span className="font-body text-xs font-bold tracking-widest uppercase" data-api-unique-id='frontendpasswordresetrequestview-r39d17e0ce8b927c6-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Notice</span>
                  </span>
                  <h2 className="font-header text-sm font-semibold text-[#E2E8F0] truncate uppercase" data-api-unique-id='frontendpasswordresetrequestview-r8bc080dae3ce40e4-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Telemetry Protocol</h2>
                </div>
              </div>

              <div className="flex flex-col gap-2.5" data-api-unique-id='frontendpasswordresetrequestview-r6abdd9c8603f24dd-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                {telemetryItems.map((text, index) => <div key={index} className="flex gap-4 items-start min-w-0 bg-[#0A0D14]/50 p-3 rounded-[8px] border border-[#334155]/30 group transition-colors hover:border-[#334155]" data-api-unique-id='frontendpasswordresetrequestview-r1f361558ec5dfbc0-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' data-api-in-loop='1'>
                    <span className="text-[#0EA5E9] font-body text-xs font-bold shrink-0 mt-0.5 opacity-80 group-hover:opacity-100" data-api-unique-id='frontendpasswordresetrequestview-r2739fd5eb61dcc8a-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' data-api-in-loop='1'>{`0${index + 1}`}</span>
                    <p className="font-body text-xs text-[#94A3B8] line-clamp-2 leading-relaxed" data-api-unique-id='frontendpasswordresetrequestview-r85eb95c5ab8a25be-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' data-api-in-loop='1' data-api-bind-info={`telemetryItems-${index}-$item`} data-api-map-var-name='text'>{text}</p>
                  </div>)}
              </div>
            </Card>

            {/* Input Telemetry Bento Module */}
            <Card className="bg-gradient-to-b from-[#111827]/90 to-[#0F172A]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-6 space-y-6 relative overflow-hidden flex flex-col shadow-[0_0_0_1px_#334155,0_10px_20px_-10px_rgba(0,0,0,0.5)] transition-colors hover:border-[#F59E0B]/30" data-api-unique-id='frontendpasswordresetrequestview-r7ddd3bfebd7836a4-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
              
              <div className="flex items-center gap-3 min-w-0 border-b border-[#334155]/60 pb-3" data-api-unique-id='frontendpasswordresetrequestview-rbf1cbaaf5a67af55-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <LockKeyhole strokeWidth={1.5} className="size-5 text-[#E2E8F0] shrink-0" data-api-unique-id='frontendpasswordresetrequestview-rd150dc4e46fcb5a5-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                <h3 className="font-header text-base font-semibold text-[#E2E8F0] truncate uppercase" data-api-unique-id='frontendpasswordresetrequestview-r6b0d0b8557b8f6b0-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Verification Credentials</h3>
              </div>

              <fieldset disabled={state.isSubmitting} className="space-y-5 w-full" data-api-unique-id='frontendpasswordresetrequestview-rc8557716ff95c16d-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                
                {/* Field: Username */}
                <div className="space-y-2.5 flex flex-col min-w-0 group" data-api-unique-id='frontendpasswordresetrequestview-r47af5a69fe74cda1-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="flex items-center justify-between gap-4" data-api-unique-id='frontendpasswordresetrequestview-rcbb492e09644848b-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate" data-api-unique-id='frontendpasswordresetrequestview-r563ffa09431deaef-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                      Account Username
                    </Label>
                    <span className={`size-1.5 rounded-full shrink-0 transition-colors duration-300 ${state.formFields.accountuser_account ? 'bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] animate-pulse' : 'bg-[#334155]'}`} data-api-unique-id='frontendpasswordresetrequestview-r5132adbf86ae37a8-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  </div>
                  <Input type="text" value={state.formFields.accountuser_account} onChange={e => handlers.handleFormFieldChange('accountuser_account', e.target.value)} className="w-full bg-[#0A0D14] border border-[#334155] rounded-[8px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all" placeholder="Enter terminal username..." data-api-unique-id='frontendpasswordresetrequestview-re68c56bc7f21da5d-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                </div>

                {/* Field: Email */}
                <div className="space-y-2.5 flex flex-col min-w-0 group" data-api-unique-id='frontendpasswordresetrequestview-rd6eafe0357f715ef-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="flex items-center justify-between gap-4" data-api-unique-id='frontendpasswordresetrequestview-r3e862ecc09cbc385-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate" data-api-unique-id='frontendpasswordresetrequestview-r1150b9b0d7e9aa2e-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                      Registered Email Address
                    </Label>
                    <span className={`size-1.5 rounded-full shrink-0 transition-colors duration-300 ${state.formFields.accountuser_email ? 'bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] animate-pulse' : 'bg-[#334155]'}`} data-api-unique-id='frontendpasswordresetrequestview-r646f472c804605ca-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  </div>
                  <Input type="email" value={state.formFields.accountuser_email} onChange={e => handlers.handleFormFieldChange('accountuser_email', e.target.value)} className="w-full bg-[#0A0D14] border border-[#334155] rounded-[8px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all" placeholder="operator@khader.erp" data-api-unique-id='frontendpasswordresetrequestview-r4c7324406a0c3c9c-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                </div>

                {/* Field: Employee Code */}
                <div className="space-y-2.5 flex flex-col min-w-0 group" data-api-unique-id='frontendpasswordresetrequestview-re461f2678ef49478-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                  <div className="flex items-center justify-between gap-4" data-api-unique-id='frontendpasswordresetrequestview-rfdd49e7e675d57cc-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate" data-api-unique-id='frontendpasswordresetrequestview-rde78ec4a380ebd0c-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                      Employee Identification Code
                    </Label>
                    <span className={`size-1.5 rounded-full shrink-0 transition-colors duration-300 ${state.formFields.employee_employeeCode ? 'bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] animate-pulse' : 'bg-[#334155]'}`} data-api-unique-id='frontendpasswordresetrequestview-rc0a952b9782d47b1-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                  </div>
                  <Input type="text" value={state.formFields.employee_employeeCode} onChange={e => handlers.handleFormFieldChange('employee_employeeCode', e.target.value)} className="w-full bg-[#0A0D14] border border-[#334155] rounded-[8px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all" placeholder="ID-XXXX-XXXX" data-api-unique-id='frontendpasswordresetrequestview-r9323d54e3934b089-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                </div>

              </fieldset>
            </Card>

            {/* Action Command Pillars */}
            <div className="w-full flex flex-col gap-4 pt-4" data-api-unique-id='frontendpasswordresetrequestview-rc1f8e84ddec24c35-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
              <button onClick={handlers.handleSubmit} disabled={state.isSubmitting} className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-bold text-sm tracking-widest uppercase rounded-full shrink-0 outline-none bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_24px_rgba(245,158,11,0.35)] disabled:opacity-50 disabled:cursor-not-allowed border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] relative overflow-hidden group" data-api-unique-id='frontendpasswordresetrequestview-r37dad635ca5454c1-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                {state.isSubmitting ? <Activity strokeWidth={2} className="size-5 mr-3 shrink-0 animate-pulse" data-api-unique-id='frontendpasswordresetrequestview-rd3cc790588bc7f80-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' /> : <Power strokeWidth={2} className="size-5 mr-3 shrink-0" data-api-unique-id='frontendpasswordresetrequestview-rc13b0d521c3550d4-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />}
                <span className="truncate" data-api-unique-id='frontendpasswordresetrequestview-r115a8b30809b2e27-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Initialize Reset Sequence</span>
              </button>
              
              <button onClick={handlers.handleReturnToLogin} disabled={state.isSubmitting} className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-bold text-sm tracking-widest uppercase rounded-full shrink-0 outline-none bg-transparent text-[#94A3B8] border border-[#334155] hover:bg-[#1E293B] hover:text-[#E2E8F0] hover:border-[#E2E8F0]/30 focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] disabled:opacity-50 disabled:cursor-not-allowed" data-api-unique-id='frontendpasswordresetrequestview-r481a0d31e3176a74-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>
                <ArrowLeft strokeWidth={2} className="size-5 mr-3 shrink-0" data-api-unique-id='frontendpasswordresetrequestview-r23ef518996d8a89b-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView' />
                <span className="truncate" data-api-unique-id='frontendpasswordresetrequestview-r3f7596ea05ec4b11-s990309716' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView'>Abort & Return To Terminal Login</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>;
};