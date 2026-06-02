'use client';

import React from 'react';
import type { UserStatus, LanguagePreference } from '@/frontend/actions/MyAccountSecurity';
import type { MyAccountSecurityState, MyAccountSecurityHandlers } from '@/frontend/hooks/useMyAccountSecurity';
import EditableImg from "@/@base/EditableImg";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Shield, Key, Fingerprint, Activity, Globe, Monitor, CheckCircle2, AlertTriangle, RefreshCw, Power, ChevronLeft, Hexagon } from 'lucide-react';
const STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  PENDING_APPROVAL: 'Pending Approval',
  LOCKED: 'Locked'
};
const LANG_LABELS: Record<LanguagePreference, string> = {
  ar: 'Arabic Interface',
  en: 'English Interface'
};
interface Props {
  state: MyAccountSecurityState;
  handlers: MyAccountSecurityHandlers;
}
export const MyAccountSecurityView = ({
  state,
  handlers
}: Props) => {
  const passwordStrengthItems = [1, 2, 3, 4];

  // Helper styles based on Khader ERP Design System Tokens
  const cardBaseClass = "bg-[#111827] border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 space-y-3 relative flex flex-col transition-colors hover:border-[#F59E0B]/50 hover:bg-[#111827] bg-gradient-to-b from-[#111827] to-[#0F172A] overflow-hidden";
  const iconHousingClass = "size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0";
  const inputClass = "bg-[#0F172A] border border-[#334155] rounded-[12px] px-4 py-3 text-[#E2E8F0] font-body placeholder:text-[#94A3B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent transition-all w-full min-w-0";
  const btnPrimaryClass = "inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] px-6 py-3";
  const btnSecondaryClass = "inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-[#1E293B] text-[#E2E8F0] border border-[#334155] hover:bg-[#334155] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] px-6 py-3";
  const btnOutlineClass = "inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-transparent text-[#F59E0B] hover:bg-[#F59E0B]/10 border border-[#F59E0B]/30 hover:border-[#F59E0B] focus-visible:ring-2 focus-visible:ring-[#F59E0B] px-6 py-3";
  const btnDestructiveOutlineClass = "inline-flex items-center justify-center transition-all duration-300 font-body font-medium rounded-full shrink-0 outline-none bg-transparent text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/10 hover:border-[#EF4444] focus-visible:ring-2 focus-visible:ring-[#EF4444] px-6 py-3";
  return <section className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen text-[#E2E8F0]" data-controller-name="Operator Identity and Security" data-api-unique-id='myaccountsecurityview-r4dc54d6b81b00d49-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
      
      {/* Sub-Surface Ambient Illumination */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[#14B8A6]/15 blur-[120px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myaccountsecurityview-rfd62bd6fadb0be15-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
      <div className="absolute bottom-[10%] right-[15%] w-[600px] h-[600px] bg-[#F59E0B]/15 blur-[150px] rounded-full -z-10 pointer-events-none" data-api-unique-id='myaccountsecurityview-r083bdec5b1d2fd01-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
      
      {/* Digital Factory Grid Texture */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" style={{
      backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} data-api-unique-id='myaccountsecurityview-r8d38a9c05a423d87-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
      
      {/* Telemetry Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04] mix-blend-overlay" style={{
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
    }} data-api-unique-id='myaccountsecurityview-rb32d9a4dc1fef320-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />

      <div className="container mx-auto px-8 py-24 relative z-10 space-y-12 min-w-0" data-api-unique-id='myaccountsecurityview-rd48ea7781a0a7522-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
        
        {/* HERO SECTION */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#334155]" data-api-unique-id='myaccountsecurityview-r61f9cca0451abe74-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
          <div className="space-y-4 flex-1 min-w-0" data-api-unique-id='myaccountsecurityview-r33a1088717275054-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <div className="flex items-center gap-3" data-api-unique-id='myaccountsecurityview-rbf74ff0ade408886-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <span className="size-2.5 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_8px_var(--color-accent)] shrink-0" data-api-unique-id='myaccountsecurityview-r4028ae5946b6cef7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
              <span className="font-body text-sm font-medium tracking-wide uppercase text-[#14B8A6] truncate" data-api-unique-id='myaccountsecurityview-r6a26747cc8feb278-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Secure Connection Verified</span>
            </div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-rb66a91f76e422184-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              OPERATOR IDENTITY & SECURITY PROTOCOLS
            </h1>
            <p className="font-body text-base leading-relaxed text-[#94A3B8] line-clamp-2 w-full max-w-[800px]" data-api-unique-id='myaccountsecurityview-r2eecfdc2b0b34508-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              Manage access credentials, authentication layers, and active network telemetry across the central control grid. Ensure all protocols are maintained to the highest industrial standard.
            </p>
          </div>
          <div className="shrink-0" data-api-unique-id='myaccountsecurityview-r051bc8296b19fa0f-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <button onClick={handlers.handleNavigateToDashboard} className={btnOutlineClass} data-api-unique-id='myaccountsecurityview-r20ebc11bb33f768b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <ChevronLeft className="mr-2 size-4 shrink-0" data-api-unique-id='myaccountsecurityview-r67a87648778ef5e6-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
              <span className="truncate" data-api-unique-id='myaccountsecurityview-r0fed0812a0c2539a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Return to Control Room</span>
            </button>
          </div>
        </header>

        {/* BENTO GRID MAIN */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8" data-api-unique-id='myaccountsecurityview-r221b138763bbcba7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
          
          {/* Card 1: Operator Identity Registry (Col 4) */}
          <Card className={`lg:col-span-4 ${cardBaseClass}`} data-api-unique-id='myaccountsecurityview-r9a7ec46db1ec8a96-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <CardHeader className="p-0 space-y-0 mb-4 flex flex-col gap-4" data-api-unique-id='myaccountsecurityview-rf2781eb028ac3a64-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className="flex justify-between items-start w-full gap-4" data-api-unique-id='myaccountsecurityview-rd6800d42456fc257-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <div className={iconHousingClass} data-api-unique-id='myaccountsecurityview-r12f957a41a2effbe-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <Fingerprint className="size-6 text-[#F59E0B]" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-ra4c14fd7377a148b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                </div>
                {state.profile && <Badge variant="outline" className={`rounded-full px-3 py-1 font-body text-xs font-medium tracking-wide uppercase shrink-0 border-transparent ${state.profile.status === 'ACTIVE' ? 'bg-[#14B8A6]/10 text-[#14B8A6] shadow-[0_0_10px_rgba(20,184,166,0.15)]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`} data-api-unique-id='myaccountsecurityview-r4274cd0e295445cb-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <span className={`mr-1.5 size-1.5 rounded-full inline-block ${state.profile.status === 'ACTIVE' ? 'bg-[#14B8A6] animate-pulse' : 'bg-[#EF4444]'}`} data-api-unique-id='myaccountsecurityview-r08923ed65e67ba1b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                    {STATUS_LABELS[state.profile.status]}
                  </Badge>}
              </div>
              <CardTitle className="font-header text-xl font-semibold text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-r206defbf81f81409-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                Identity Registry
              </CardTitle>
            </CardHeader>

            <CardContent className="p-0 flex-1 flex flex-col min-w-0 w-full" data-api-unique-id='myaccountsecurityview-r77e3f2dcb8b83345-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              {state.loadingProfile ? <div className="flex flex-col items-center justify-center h-48 space-y-4 opacity-70" data-api-unique-id='myaccountsecurityview-r996f9b7ae60fdc7b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <Activity className="size-6 animate-spin text-[#F59E0B]" data-api-unique-id='myaccountsecurityview-rc922753f40fcf122-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                  <span className="font-body text-sm font-medium tracking-wide uppercase text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-r534ab695398a848e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Syncing Data...</span>
                </div> : !state.profile ? <div className="flex flex-col items-center justify-center h-48 space-y-3 opacity-70" data-api-unique-id='myaccountsecurityview-r58731fdb289b41f7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <AlertTriangle className="size-6 text-[#EF4444]" data-api-unique-id='myaccountsecurityview-r0ae348f045852508-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                  <span className="font-body text-sm text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-rf437e1cf86ec3254-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Telemetry Unavailable</span>
                </div> : <div className="flex flex-col h-full justify-between gap-6 min-w-0" data-api-unique-id='myaccountsecurityview-r7a2c6095fef5a1d0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  {/* Avatar & Core ID */}
                  <div className="flex items-center gap-4 border border-[#334155] rounded-[12px] p-3 bg-[#0F172A]/50" data-api-unique-id='myaccountsecurityview-rbf987d245992d6cf-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <div className="size-16 rounded-[8px] bg-[#1E293B] overflow-hidden border border-[#334155] shrink-0" data-api-unique-id='myaccountsecurityview-r7ec9ad5223de4e28-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                       <EditableImg propKey="operator-avatar" keywords="Abstract geometric futuristic user avatar profile" className="w-full h-full object-cover" data-api-unique-id='myaccountsecurityview-r18c1ead5557c8bab-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1" data-api-unique-id='myaccountsecurityview-r9cb370160b412163-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="font-body text-sm font-medium tracking-wide uppercase text-[#94A3B8] truncate w-full" data-api-unique-id='myaccountsecurityview-r6a9aad6a3bd9e263-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Designation</span>
                      <span className="font-header text-lg font-semibold text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-r68146e06c51fb6b1-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.full_name}</span>
                    </div>
                  </div>

                  {/* Data Rows - RTL Ready Hook */}
                  <div className="flex flex-col space-y-3 min-w-0" data-api-unique-id='myaccountsecurityview-r62d4b86732e0fec0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#334155]" data-api-unique-id='myaccountsecurityview-r62d95560c7087f29-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="font-body text-sm text-[#94A3B8] shrink-0" data-api-unique-id='myaccountsecurityview-rb9a5f41745d83a35-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Operator ID</span>
                      <span className="font-body text-sm font-medium text-[#E2E8F0] truncate text-right" data-api-unique-id='myaccountsecurityview-r8e85013cd451dd95-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.account_username}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#334155]" data-api-unique-id='myaccountsecurityview-rf4e9687baec6dd1c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="font-body text-sm text-[#94A3B8] shrink-0" data-api-unique-id='myaccountsecurityview-rcd50302a1f68ac7c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Clearance Code</span>
                      <span className="font-body text-sm font-medium text-[#E2E8F0] truncate text-right" data-api-unique-id='myaccountsecurityview-r90c548eaf1de463c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.employee_code || 'Unlinked'}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#334155]" data-api-unique-id='myaccountsecurityview-re086ac2b1024844e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="font-body text-sm text-[#94A3B8] shrink-0" data-api-unique-id='myaccountsecurityview-r10efdd45d3a2409a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Station Role</span>
                      <span className="font-body text-sm font-medium text-[#E2E8F0] truncate text-right" data-api-unique-id='myaccountsecurityview-rbfcf5e735d200caf-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.employee_position || 'Unlinked'}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#334155]" data-api-unique-id='myaccountsecurityview-rdea27be28ccdb08e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="font-body text-sm text-[#94A3B8] shrink-0" data-api-unique-id='myaccountsecurityview-r720e3325169c88d7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Comms Link</span>
                      <span className="font-body text-sm font-medium text-[#E2E8F0] truncate text-right" data-api-unique-id='myaccountsecurityview-r6f31faf55f8dd974-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.email}</span>
                    </div>
                  </div>

                  {/* Settings Input */}
                  <div className="space-y-3 mt-auto pt-4" data-api-unique-id='myaccountsecurityview-rf6828d069296c438-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <Label className="font-body text-xs font-medium tracking-wide uppercase text-[#94A3B8] flex items-center gap-2" data-api-unique-id='myaccountsecurityview-r99080979da0a3aed-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <Globe className="size-3.5" data-api-unique-id='myaccountsecurityview-r4a078c7007cf1545-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' /> System Interface Protocol
                    </Label>
                    <Select value={state.profile.preferred_language} onValueChange={val => handlers.handleLanguageChange(val as LanguagePreference)} data-api-unique-id='myaccountsecurityview-r456268d90b79890b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <SelectTrigger className="w-full bg-[#0F172A] border-[#334155] rounded-[12px] font-body text-[#E2E8F0] focus:ring-[#F59E0B] focus:ring-offset-0 h-11" data-api-unique-id='myaccountsecurityview-rc55d625213075c3c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        <SelectValue placeholder="Select Protocol" data-api-unique-id='myaccountsecurityview-r302c5c238208af53-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1E293B] border-[#334155] rounded-[12px] text-[#E2E8F0] font-body" data-api-unique-id='myaccountsecurityview-r38e12d50a8936bb0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        <SelectItem value="en" className="focus:bg-[#334155] focus:text-[#E2E8F0]" data-api-unique-id='myaccountsecurityview-r4129de717b7b3175-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{LANG_LABELS['en']}</SelectItem>
                        <SelectItem value="ar" className="focus:bg-[#334155] focus:text-[#E2E8F0]" data-api-unique-id='myaccountsecurityview-rb294e268d1b45d3e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{LANG_LABELS['ar']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>}
            </CardContent>
          </Card>

          {/* Card 2: Cryptographic Credentials (Col 4) */}
          <Card className={`lg:col-span-4 ${cardBaseClass}`} data-api-unique-id='myaccountsecurityview-r4910c52fa97e066c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <CardHeader className="p-0 space-y-4 mb-6" data-api-unique-id='myaccountsecurityview-r2ec153d0a3e606a0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className={iconHousingClass} data-api-unique-id='myaccountsecurityview-r0fd2e4c0ed25fd1e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <Key className="size-6 text-[#F59E0B]" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-rba9f92015885a105-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
              </div>
              <CardTitle className="font-header text-xl font-semibold text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-rbc5f1f13f34d2c40-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                Cryptographic Access
              </CardTitle>
              <p className="font-body text-sm text-[#94A3B8] line-clamp-2 w-full" data-api-unique-id='myaccountsecurityview-rfcf8ed5f78404a97-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                Update your central terminal encryption key. Maintaining rigorous credential rotation prevents unauthorized uplinks.
              </p>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col min-w-0" data-api-unique-id='myaccountsecurityview-rca10d65cf1d8a9b7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <form className="flex flex-col h-full justify-between gap-6" onSubmit={e => {
              e.preventDefault();
              handlers.handlePasswordSubmit();
            }} data-api-unique-id='myaccountsecurityview-r46a6dc1b8213c8d4-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <div className="space-y-5" data-api-unique-id='myaccountsecurityview-r7aedc2ae417a6eb9-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <div className="space-y-2" data-api-unique-id='myaccountsecurityview-r5bdd4670be7c7797-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <Label className="font-body text-sm font-medium text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-ra6af52dbe9819958-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Current Clearance Key</Label>
                    <Input type="password" className={inputClass} value={state.passwordForm.current_password} onChange={e => handlers.handlePasswordFormChange('current_password', e.target.value)} disabled={state.isPasswordSubmitting} placeholder="••••••••" data-api-unique-id='myaccountsecurityview-r0431bf6c2ed495be-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                  </div>
                  
                  <div className="space-y-2" data-api-unique-id='myaccountsecurityview-rabb7a7ae2bb4ecad-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <div className="flex justify-between items-center" data-api-unique-id='myaccountsecurityview-r7fcdf4c23cee04c4-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <Label className="font-body text-sm font-medium text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-rd4deaad1cee4b28c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>New Encryption Key</Label>
                      {/* Sub-label telemetry indicator */}
                      <span className="font-body text-xs text-[#14B8A6]" data-api-unique-id='myaccountsecurityview-r355be1ab2c90fc63-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Entropy Matrix</span>
                    </div>
                    <Input type="password" className={inputClass} value={state.passwordForm.new_password} onChange={e => handlers.handlePasswordFormChange('new_password', e.target.value)} disabled={state.isPasswordSubmitting} placeholder="••••••••" data-api-unique-id='myaccountsecurityview-r122f2530a6a94942-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                    <div className="flex gap-1 h-1.5 mt-3 w-full" data-api-unique-id='myaccountsecurityview-rfbdaf1c3faa7b4e8-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      {passwordStrengthItems.map((i, index) => <div key={i} className={`flex-1 rounded-full transition-all duration-300 ${state.passwordForm.new_password.length >= i * 3 ? 'bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.6)]' : 'bg-[#1E293B]'}`} data-api-unique-id='myaccountsecurityview-r497b4237f489eb89-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1' />)}
                    </div>
                  </div>

                  <div className="space-y-2" data-api-unique-id='myaccountsecurityview-r4267222586f3556e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <Label className="font-body text-sm font-medium text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-r9d6bf965b18d219d-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Confirm Encryption Key</Label>
                    <Input type="password" className={inputClass} value={state.passwordForm.confirm_password} onChange={e => handlers.handlePasswordFormChange('confirm_password', e.target.value)} disabled={state.isPasswordSubmitting} placeholder="••••••••" data-api-unique-id='myaccountsecurityview-r52726d1148267f38-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                  </div>
                </div>

                <button type="submit" className={`w-full ${btnPrimaryClass} mt-4`} disabled={state.isPasswordSubmitting || !state.passwordForm.current_password || !state.passwordForm.new_password || !state.passwordForm.confirm_password} data-api-unique-id='myaccountsecurityview-re48d372022434053-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  {state.isPasswordSubmitting ? <RefreshCw className="size-5 animate-spin text-[#111827]" data-api-unique-id='myaccountsecurityview-r1428c413209fc12f-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' /> : <span className="truncate" data-api-unique-id='myaccountsecurityview-r5b52392ab959ab2a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Update Key & Revoke Sessions</span>}
                </button>
              </form>
            </CardContent>
          </Card>

          {/* Card 3: Multi-Factor Authentication (Col 4) */}
          <Card className={`lg:col-span-4 ${cardBaseClass}`} data-api-unique-id='myaccountsecurityview-rd0f4913a8ef02e59-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <CardHeader className="p-0 space-y-4 mb-6" data-api-unique-id='myaccountsecurityview-r84c2573ea53d18aa-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className={iconHousingClass} data-api-unique-id='myaccountsecurityview-re019283bdbc46ad0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <Shield className="size-6 text-[#F59E0B]" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-r1335e7f97d6d00d7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
              </div>
              <CardTitle className="font-header text-xl font-semibold text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-r45000128c8327806-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                Multi-Factor Protocol
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-0 flex-1 flex flex-col justify-between min-w-0" data-api-unique-id='myaccountsecurityview-r026d345d10ecb9ab-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
               {state.loadingProfile ? <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-70" data-api-unique-id='myaccountsecurityview-rdaaa40110b60f084-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                   <Activity className="size-6 animate-spin text-[#F59E0B]" data-api-unique-id='myaccountsecurityview-r823652b2a570f62b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                   <span className="font-body text-sm font-medium tracking-wide uppercase text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-ree562571f3bb0c1c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Scanning Grid...</span>
                 </div> : !state.profile ? <div className="flex flex-col items-center justify-center h-full space-y-3 opacity-70" data-api-unique-id='myaccountsecurityview-re80741177cff08d7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                   <AlertTriangle className="size-6 text-[#EF4444]" data-api-unique-id='myaccountsecurityview-reb4b5487b226982e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                   <span className="font-body text-sm text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-r43113e12bba5efc7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Protocol Error</span>
                 </div> : <div className="flex flex-col h-full justify-between" data-api-unique-id='myaccountsecurityview-r4291057084bb3a62-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <div className="flex flex-col items-center justify-center space-y-8 py-4" data-api-unique-id='myaccountsecurityview-r181add89707a35e9-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    
                    {/* Glowing Architectural Emblem */}
                    <div className="relative flex items-center justify-center" data-api-unique-id='myaccountsecurityview-r45fd497ddaa61f2b-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 ${state.profile.two_factor_enabled ? 'bg-[#14B8A6]/20 scale-125' : 'bg-[#F59E0B]/10 scale-100'}`} data-api-unique-id='myaccountsecurityview-rb37884fa54aae8ac-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                      <div className="size-28 rounded-full border border-[#334155] flex items-center justify-center relative bg-[#0F172A] shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)] z-10" data-api-unique-id='myaccountsecurityview-r14b4d372f864f562-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        <Hexagon className={`absolute inset-0 size-full stroke-[0.5] opacity-20 ${state.profile.two_factor_enabled ? 'text-[#14B8A6]' : 'text-[#94A3B8]'}`} data-api-unique-id='myaccountsecurityview-r8d80cf46d42a26be-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                        <Shield className={`size-10 relative z-10 transition-colors ${state.profile.two_factor_enabled ? 'text-[#14B8A6]' : 'text-[#94A3B8]'}`} strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-r30454b396f5841eb-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                        
                        {/* Status Node */}
                        <div className={`absolute top-2 right-3 size-4 rounded-full border-2 border-[#0F172A] z-20 ${state.profile.two_factor_enabled ? 'bg-[#14B8A6] animate-pulse shadow-[0_0_12px_rgba(20,184,166,0.8)]' : 'bg-[#334155]'}`} data-api-unique-id='myaccountsecurityview-r0d109b855c3d42f9-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                      </div>
                    </div>
                    
                    <div className="text-center space-y-3 px-4 w-full" data-api-unique-id='myaccountsecurityview-r231fa7fd1c30ce68-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <Badge variant="outline" className={`rounded-full px-4 py-1.5 font-body font-medium tracking-widest text-xs uppercase border-transparent inline-flex items-center gap-2 ${state.profile.two_factor_enabled ? 'bg-[#14B8A6]/10 text-[#14B8A6]' : 'bg-[#1E293B] text-[#94A3B8]'}`} data-api-unique-id='myaccountsecurityview-r136fdf5aa6241fdb-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        {state.profile.two_factor_enabled ? <CheckCircle2 className="size-3.5" data-api-unique-id='myaccountsecurityview-red2790414e6bc940-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' /> : <Power className="size-3.5" data-api-unique-id='myaccountsecurityview-r96c877571c04b588-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />}
                        <span className="truncate" data-api-unique-id='myaccountsecurityview-r2d8c85fb6b852242-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.two_factor_enabled ? 'Layer Active' : 'Layer Dormant'}</span>
                      </Badge>
                      <p className="font-body text-sm text-[#94A3B8] line-clamp-3 w-full leading-relaxed" data-api-unique-id='myaccountsecurityview-rfa75f22bc0c790be-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        Requires verified temporal tokens from an external authenticator node to establish secure uplinks. Critical for high-level operations.
                      </p>
                    </div>

                    <button onClick={handlers.handleToggle2FA} className={`w-full ${state.profile.two_factor_enabled ? btnDestructiveOutlineClass : btnPrimaryClass}`} data-api-unique-id='myaccountsecurityview-ra870cae88d3a5a2f-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <span className="truncate" data-api-unique-id='myaccountsecurityview-r5c48cd9d6eef4be3-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>{state.profile.two_factor_enabled ? 'Disable Protection Layer' : 'Initialize 2FA Protocol'}</span>
                    </button>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#334155] w-full" data-api-unique-id='myaccountsecurityview-r98f350699273b871-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <div className="flex items-center justify-between gap-4" data-api-unique-id='myaccountsecurityview-rcae3b30c9399fa88-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <div className="min-w-0" data-api-unique-id='myaccountsecurityview-r0819e9248b85be28-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        <Label className="font-body text-sm font-medium text-[#E2E8F0] block truncate" data-api-unique-id='myaccountsecurityview-r2ca572d963854451-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Recovery Matrix</Label>
                        <span className="font-body text-xs text-[#94A3B8] flex items-center gap-1.5 mt-1 truncate" data-api-unique-id='myaccountsecurityview-rcad88e22ed0b7e47-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                          <CheckCircle2 className="size-3.5 text-[#14B8A6] shrink-0" data-api-unique-id='myaccountsecurityview-r626cb4f73c46833c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                          {state.profile.recovery_codes_count} Codes Remaining
                        </span>
                      </div>
                      <button onClick={handlers.handleGenerateCodes} disabled={!state.profile.two_factor_enabled} className={`${btnSecondaryClass} px-4 py-2 text-xs h-auto disabled:opacity-50 disabled:cursor-not-allowed`} data-api-unique-id='myaccountsecurityview-rd3ff3687ef891549-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                        Generate New
                      </button>
                    </div>
                  </div>
                </div>}
            </CardContent>
          </Card>

          {/* Card 4: Network Telemetry & Active Sessions (Col 12) */}
          <Card className={`lg:col-span-12 ${cardBaseClass} p-0 flex-col overflow-hidden`} data-api-unique-id='myaccountsecurityview-r58312566175bb149-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <CardHeader className="p-5 border-b border-[#334155] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0F172A]/50 m-0 rounded-none" data-api-unique-id='myaccountsecurityview-rd3597c9fb426b54c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className="flex items-center gap-4 min-w-0" data-api-unique-id='myaccountsecurityview-r15f1685b0fb92bbf-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <div className="size-10 rounded-[8px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myaccountsecurityview-re240c56048775c27-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <Monitor className="size-5" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-r6debfebe116314ff-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                </div>
                <div className="min-w-0 flex flex-col gap-1" data-api-unique-id='myaccountsecurityview-r3b0bc7dd47abf620-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <div className="flex items-center gap-2" data-api-unique-id='myaccountsecurityview-r224c1278e2f73179-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <span className="size-2 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)] shrink-0" data-api-unique-id='myaccountsecurityview-r069eb0ab74afe20d-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                    <CardTitle className="font-header text-xl font-semibold text-[#E2E8F0] truncate" data-api-unique-id='myaccountsecurityview-r41f718d55ae39de8-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      Active System Telemetry
                    </CardTitle>
                  </div>
                  <p className="font-body text-xs text-[#94A3B8] truncate" data-api-unique-id='myaccountsecurityview-r94b8ad071fc8aeb3-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Real-time monitoring of authenticated hardware nodes.</p>
                </div>
              </div>
              <button onClick={handlers.handleRevokeAllOtherSessions} disabled={state.loadingSessions || state.sessions.length <= 1} className={`${btnDestructiveOutlineClass} text-sm px-5 py-2.5 h-auto disabled:opacity-30 disabled:cursor-not-allowed shrink-0`} data-api-unique-id='myaccountsecurityview-r76332427e6386af4-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <Power className="size-4 mr-2 shrink-0" data-api-unique-id='myaccountsecurityview-rb4132010b0ff2c7e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                <span className="truncate" data-api-unique-id='myaccountsecurityview-r3d70b4a763774fdc-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Terminate Unauthorized Uplinks</span>
              </button>
            </CardHeader>
            <CardContent className="p-0 relative z-10 flex-1 overflow-x-auto min-w-0 w-full" data-api-unique-id='myaccountsecurityview-r5342bf237a49c8cb-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              {state.loadingSessions ? <div className="flex items-center justify-center h-64 space-x-3 opacity-70" data-api-unique-id='myaccountsecurityview-r879aa72e492f8468-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <Activity className="size-5 animate-spin text-[#F59E0B]" data-api-unique-id='myaccountsecurityview-r118eb011f70afa0a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                  <span className="font-body text-sm font-medium tracking-wide uppercase text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-r6c96bbf3ff39859d-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Scanning Grid Network...</span>
                </div> : state.sessions.length === 0 ? <div className="flex items-center justify-center h-64 opacity-70" data-api-unique-id='myaccountsecurityview-r5b4b6e2f7b9583ce-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <span className="font-body text-sm text-[#94A3B8]" data-api-unique-id='myaccountsecurityview-rd1a6e1fd854d9f36-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>No active telemetry detected on the grid.</span>
                </div> : <Table className="min-w-[900px] w-full border-collapse" data-api-unique-id='myaccountsecurityview-re142e93548900ef8-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <TableHeader className="bg-[#111827]" data-api-unique-id='myaccountsecurityview-rc21e61ea77a10a11-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    <TableRow className="border-[#334155] hover:bg-transparent" data-api-unique-id='myaccountsecurityview-ra0f32b5d554efbd5-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                      <TableHead className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider h-14 px-6" data-api-unique-id='myaccountsecurityview-r5548238ccc232047-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Hardware Identifier</TableHead>
                      <TableHead className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider h-14 px-6" data-api-unique-id='myaccountsecurityview-r81338b19b4f0ebf7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Origin IP Node</TableHead>
                      <TableHead className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider h-14 px-6" data-api-unique-id='myaccountsecurityview-rfbecfb9dfcab1d7c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Last Synced Uplink</TableHead>
                      <TableHead className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider h-14 px-6" data-api-unique-id='myaccountsecurityview-r72f3ffaf41eb5db7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Uplink Status</TableHead>
                      <TableHead className="font-body text-xs font-medium text-[#94A3B8] uppercase tracking-wider text-right h-14 px-6" data-api-unique-id='myaccountsecurityview-rd8b5cc045791e1e6-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Command Directive</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='myaccountsecurityview-rcaf60dd9632e7d4e-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    {state.sessions.map((session, index) => <TableRow key={session.session_id} className="border-[#334155] hover:bg-[#1E293B]/30 transition-colors group/row" data-api-unique-id='myaccountsecurityview-ra8235b1ebf8c04aa-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                        <TableCell className="px-6 py-4 w-[250px]" data-api-unique-id='myaccountsecurityview-r43d8643819aba498-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                          <div className="flex items-center gap-3 min-w-0" data-api-unique-id='myaccountsecurityview-r27031716d3804e60-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                            <Monitor className="size-4.5 text-[#94A3B8] shrink-0" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-r45ed2480934f243c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1' />
                            <span className="font-body text-sm text-[#E2E8F0] truncate block w-full" data-api-unique-id='myaccountsecurityview-r657335b8502d4cb7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                              {session.device_info || 'Unidentified Client'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4 w-[200px]" data-api-unique-id='myaccountsecurityview-r78793e11cce1691f-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                          <span className="font-body text-sm text-[#94A3B8] tracking-widest truncate block w-full" data-api-unique-id='myaccountsecurityview-rc1d4b41b298f7ed0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                            {session.ip_address || 'Unknown Origin'}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4 w-[200px]" data-api-unique-id='myaccountsecurityview-r3b0c6393f58b3ae9-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                          <span className="font-body text-sm text-[#94A3B8] truncate block w-full" data-api-unique-id='myaccountsecurityview-r33867b828a2ebbbd-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                            {session.last_activity_at}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4 w-[150px]" data-api-unique-id='myaccountsecurityview-rf7a350c95dbad2f6-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                          <Badge variant="outline" className={`rounded-full px-3 py-1 font-body text-xs font-medium uppercase tracking-wider border-transparent truncate max-w-full ${session.is_current ? 'bg-[#14B8A6]/10 text-[#14B8A6]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'}`} data-api-unique-id='myaccountsecurityview-r50dba7a66f4bc49a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                            <span className="truncate" data-api-unique-id='myaccountsecurityview-raa2cdcd0b3f7e947-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>{session.is_current ? 'Primary Node' : 'Active Sub-Node'}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right" data-api-unique-id='myaccountsecurityview-r787eb72166efa3f7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                          <button className="inline-flex items-center justify-center font-body text-xs font-medium rounded-full bg-transparent text-[#94A3B8] border border-[#334155] hover:bg-[#EF4444]/10 hover:text-[#EF4444] hover:border-[#EF4444]/50 h-8 px-4 opacity-0 group-hover/row:opacity-100 transition-all focus-within:opacity-100 disabled:opacity-0 shrink-0" disabled={session.is_current} onClick={() => handlers.handleRevokeSession(session.session_id)} data-api-unique-id='myaccountsecurityview-rd66757e07f52b2c5-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                            Revoke
                          </button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>

        </main>
      </div>

      {/* Recovery Codes Dialog Matrix */}
      <Dialog open={state.codesDialogOpen} onOpenChange={handlers.setCodesDialogOpen} data-api-unique-id='myaccountsecurityview-rdbff9e3b5fd469a8-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
        <DialogContent className="bg-[#111827] border border-[#334155] rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] sm:max-w-lg p-0 overflow-hidden" data-api-unique-id='myaccountsecurityview-rf3d541dd50babc1a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
          {/* Top Indicator Edge */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F59E0B] via-[#14B8A6] to-[#F59E0B]" data-api-unique-id='myaccountsecurityview-recd3daf3772e6ac7-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
          
          <div className="p-8 space-y-8" data-api-unique-id='myaccountsecurityview-r9fb9fe76453d90ea-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
            <DialogHeader className="space-y-4 text-left" data-api-unique-id='myaccountsecurityview-r6de94555666fcd02-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className="flex items-center gap-4" data-api-unique-id='myaccountsecurityview-rcf9f6661341abce8-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <div className="size-12 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] shrink-0" data-api-unique-id='myaccountsecurityview-r09e573464846e48c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <Key className="size-6" strokeWidth={1.5} data-api-unique-id='myaccountsecurityview-rbecad60fa411bdd0-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' />
                </div>
                <div className="min-w-0 flex-1" data-api-unique-id='myaccountsecurityview-re7c20cf85d87af0c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                  <DialogTitle className="font-header text-2xl font-semibold text-[#E2E8F0] truncate w-full" data-api-unique-id='myaccountsecurityview-r4ea21cc5ed794b21-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                    Cryptographic Matrix
                  </DialogTitle>
                </div>
              </div>
              <DialogDescription className="font-body text-sm text-[#94A3B8] leading-relaxed" data-api-unique-id='myaccountsecurityview-r2bad40bd14404830-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                Extract these structural override codes to a highly secure, off-grid location. They are single-use keys and will be permanently purged from this terminal's display memory upon sealing.
              </DialogDescription>
            </DialogHeader>
            
            <div className="bg-[#0F172A] border border-[#334155] rounded-[12px] p-5 max-h-[300px] overflow-y-auto shadow-inner" data-api-unique-id='myaccountsecurityview-r8671ed9ffc5b6f28-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <ul className="grid grid-cols-2 gap-4" data-api-unique-id='myaccountsecurityview-r13bd420c5da4fc0c-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                {state.generatedCodes.map((code, index) => <li key={index} className="font-body text-sm font-medium text-[#14B8A6] tracking-[0.2em] bg-[#111827] border border-[#334155] rounded-[8px] py-3 px-4 text-center truncate" data-api-unique-id='myaccountsecurityview-rb05be747074fb63a-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' data-api-in-loop='1'>
                    {code}
                  </li>)}
              </ul>
            </div>
            
            <DialogFooter className="flex flex-col sm:flex-row sm:justify-between items-center border-t border-[#334155] pt-6 gap-4" data-api-unique-id='myaccountsecurityview-r4b93cd44e4090c64-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
              <div className="flex items-center gap-2 font-body text-xs font-medium text-[#EF4444] uppercase tracking-wide shrink-0" data-api-unique-id='myaccountsecurityview-rfa10b8583aa281d4-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <AlertTriangle className="size-4" data-api-unique-id='myaccountsecurityview-rb5934090c1daeed4-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView' /> 
                <span className="truncate" data-api-unique-id='myaccountsecurityview-rab96cfdabce61e45-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Warning: Unrecoverable Action</span>
              </div>
              <button onClick={() => handlers.setCodesDialogOpen(false)} className={btnPrimaryClass} data-api-unique-id='myaccountsecurityview-r26f26f8ec5f7a2a2-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>
                <span className="truncate" data-api-unique-id='myaccountsecurityview-r8fe384ad82f68d10-s2074281995' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView'>Acknowledge & Seal Protocol</span>
              </button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </section>;
};