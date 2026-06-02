'use client'

import React from 'react'
import type { UserStatus, LanguagePreference } from '@/frontend/actions/MyAccountSecurity'
import type { MyAccountSecurityState, MyAccountSecurityHandlers } from '@/frontend/hooks/useMyAccountSecurity'
import EditableImg from "@/@base/EditableImg"

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import {
  Shield,
  Key,
  Fingerprint,
  Activity,
  Globe,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Power,
  ChevronLeft
} from 'lucide-react'

const STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  PENDING_APPROVAL: 'Pending Approval',
  LOCKED: 'Locked',
}

const LANG_LABELS: Record<LanguagePreference, string> = {
  ar: 'Arabic Interface',
  en: 'English Interface',
}

interface Props {
  state: MyAccountSecurityState
  handlers: MyAccountSecurityHandlers
}

export const MyAccountSecurityView = ({ state, handlers }: Props) => {
  return (
    <section 
      className="w-full bg-[#0A0D14] relative overflow-hidden z-0 min-h-screen text-[#E2E8F0]"
      data-controller-name="Operator Identity and Security"
    >
      {/* Ambient Sub-Surface Illumination */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#14B8A6]/10 blur-[150px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-[#F59E0B]/10 blur-[150px] rounded-full -z-10 pointer-events-none" />
      
      {/* Digital Factory Grid Texture */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06]" 
        style={{
          backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />
      {/* Telemetry Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none z-50 opacity-[0.04] mix-blend-overlay"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #E2E8F0 3px, #E2E8F0 3px)'
        }}
      />

      <div className="container mx-auto px-8 py-20 relative z-10 space-y-12">
        
        {/* 1. Hero Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#334155]/50">
          <div className="space-y-4 max-w-2xl flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <span className="size-3 rounded-full bg-[#14B8A6] animate-pulse shadow-[0_0_12px_rgba(20,184,166,0.6)]" />
              <span className="text-sm font-body font-medium tracking-wide text-[#14B8A6] uppercase">Secure Connection Verified</span>
            </div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-[#F1F5F9] truncate">
              OPERATOR IDENTITY & SECURITY PROTOCOLS
            </h1>
            <p className="font-body text-base leading-relaxed text-[#94A3B8] line-clamp-2">
              Manage access credentials, authentication layers, and active network telemetry across the central control grid.
            </p>
          </div>
          <div className="shrink-0 flex items-center">
            <Button 
              onClick={handlers.handleNavigateToDashboard} 
              variant="outline"
              className="rounded-full bg-transparent text-[#F59E0B] hover:bg-[#F59E0B]/10 border-[#F59E0B]/30 hover:border-[#F59E0B] focus-visible:ring-[#F59E0B] font-body transition-all px-6 py-3 h-auto"
            >
              <ChevronLeft className="mr-2 size-4" />
              Return to Control Room
            </Button>
          </div>
        </header>

        {/* 2. Core Bento Grid Structure */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Card A: Operator Identity & Localization */}
          <Card className="lg:col-span-1 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-xl shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 space-y-0 flex flex-col relative overflow-hidden group hover:border-[#F59E0B]/50 transition-colors">
            <CardHeader className="p-0 space-y-4 mb-6 relative z-10">
              <div className="flex justify-between items-start">
                <div className="size-16 rounded-xl border border-[#334155] bg-[#1E293B] overflow-hidden shadow-inner flex items-center justify-center shrink-0">
                  <div className="w-full h-full">
                    <EditableImg 
                      propKey="operator-avatar"
                      keywords="Abstract geometric futuristic user avatar profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {state.profile && (
                  <Badge 
                    variant="outline" 
                    className={`rounded-full px-3 py-1 font-body uppercase tracking-wide text-xs ${
                      state.profile.status === 'ACTIVE' 
                        ? 'border-[#14B8A6] text-[#14B8A6] bg-[#14B8A6]/10 shadow-[0_0_10px_rgba(20,184,166,0.1)]' 
                        : 'border-[#EF4444] text-[#EF4444] bg-[#EF4444]/10'
                    }`}
                  >
                    {STATUS_LABELS[state.profile.status]}
                  </Badge>
                )}
              </div>
              <div>
                <CardTitle className="font-header text-xl text-[#F1F5F9] truncate flex items-center gap-2">
                  <Fingerprint className="size-5 text-[#94A3B8]" />
                  Identity Registry
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="p-0 flex-1 flex flex-col justify-between relative z-10 space-y-6 min-w-0">
              {state.loadingProfile ? (
                <div className="flex flex-col items-center justify-center h-32 space-y-4 opacity-50">
                  <Activity className="size-8 animate-spin text-[#F59E0B]" />
                  <span className="font-body text-sm text-[#94A3B8] uppercase tracking-widest">Decrypting Profile...</span>
                </div>
              ) : !state.profile ? (
                <div className="flex flex-col items-center justify-center h-32 space-y-2 opacity-50">
                  <AlertTriangle className="size-8 text-[#EF4444]" />
                  <span className="font-body text-sm text-[#94A3B8]">Telemetry Unavailable</span>
                </div>
              ) : (
                <>
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Designation</span>
                      <span className="font-body text-sm font-medium text-[#F1F5F9] truncate ml-4">{state.profile.full_name}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Operator ID</span>
                      <span className="font-body text-sm font-medium text-[#F1F5F9] truncate ml-4">{state.profile.account_username}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Clearance Code</span>
                      <span className="font-body text-sm font-medium text-[#F1F5F9] truncate ml-4">{state.profile.employee_code || 'Unlinked'}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Role</span>
                      <span className="font-body text-sm font-medium text-[#F1F5F9] truncate ml-4">{state.profile.employee_position || 'Unlinked'}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/50 pb-2">
                      <span className="font-body text-sm text-[#94A3B8] shrink-0">Comms Link</span>
                      <span className="font-body text-sm font-medium text-[#F1F5F9] truncate ml-4">{state.profile.email}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-auto">
                    <Label className="font-body text-xs text-[#94A3B8] uppercase tracking-wide mb-2 block flex items-center gap-2">
                      <Globe className="size-3" /> System Interface Language
                    </Label>
                    <Select
                      value={state.profile.preferred_language}
                      onValueChange={(val) => handlers.handleLanguageChange(val as LanguagePreference)}
                    >
                      <SelectTrigger className="w-full bg-[#0F172A] border-[#334155] rounded-xl font-body text-[#F1F5F9] focus:ring-[#F59E0B]">
                        <SelectValue placeholder="Select Protocol" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1E293B] border-[#334155] rounded-xl text-[#F1F5F9] font-body">
                        <SelectItem value="en">{LANG_LABELS['en']}</SelectItem>
                        <SelectItem value="ar">{LANG_LABELS['ar']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Card B: Cryptographic Credentials */}
          <Card className="lg:col-span-1 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-xl shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 space-y-0 flex flex-col group hover:border-[#F59E0B]/50 transition-colors">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="font-header text-xl text-[#F1F5F9] truncate flex items-center gap-2">
                <Key className="size-5 text-[#94A3B8]" />
                Cryptographic Access
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col relative z-10 min-w-0">
              <form
                className="flex flex-col h-full justify-between space-y-6"
                onSubmit={(e) => {
                  e.preventDefault()
                  handlers.handlePasswordSubmit()
                }}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="font-body text-sm text-[#94A3B8]">Current Clearance Key</Label>
                    <Input
                      type="password"
                      className="bg-[#0F172A] border-[#334155] rounded-xl font-body text-[#F1F5F9] placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent px-4 py-3 h-auto"
                      value={state.passwordForm.current_password}
                      onChange={(e) => handlers.handlePasswordFormChange('current_password', e.target.value)}
                      disabled={state.isPasswordSubmitting}
                      placeholder="••••••••"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="font-body text-sm text-[#94A3B8]">New Encryption Key</Label>
                    <Input
                      type="password"
                      className="bg-[#0F172A] border-[#334155] rounded-xl font-body text-[#F1F5F9] placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent px-4 py-3 h-auto"
                      value={state.passwordForm.new_password}
                      onChange={(e) => handlers.handlePasswordFormChange('new_password', e.target.value)}
                      disabled={state.isPasswordSubmitting}
                      placeholder="••••••••"
                    />
                    {/* Visual-only Telemetry Bar */}
                    <div className="flex gap-1 h-1 mt-2 w-full max-w-[150px]">
                      {[1, 2, 3, 4].map((i) => (
                        <div 
                          key={i} 
                          className={`flex-1 rounded-full transition-all duration-300 ${
                            state.passwordForm.new_password.length >= i * 3 
                              ? 'bg-[#14B8A6] shadow-[0_0_8px_rgba(20,184,166,0.6)]' 
                              : 'bg-[#1E293B]'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-body text-sm text-[#94A3B8]">Confirm Encryption Key</Label>
                    <Input
                      type="password"
                      className="bg-[#0F172A] border-[#334155] rounded-xl font-body text-[#F1F5F9] placeholder:text-[#334155] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:border-transparent px-4 py-3 h-auto"
                      value={state.passwordForm.confirm_password}
                      onChange={(e) => handlers.handlePasswordFormChange('confirm_password', e.target.value)}
                      disabled={state.isPasswordSubmitting}
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] font-body font-bold transition-all px-6 py-4 h-auto mt-6 shrink-0"
                  disabled={
                    state.isPasswordSubmitting ||
                    !state.passwordForm.current_password ||
                    !state.passwordForm.new_password ||
                    !state.passwordForm.confirm_password
                  }
                >
                  {state.isPasswordSubmitting ? (
                    <RefreshCw className="size-5 animate-spin" />
                  ) : (
                    "Update Key & Revoke Sessions"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Card C: Multi-Factor Authentication */}
          <Card className="lg:col-span-1 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-xl shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-5 space-y-0 flex flex-col group hover:border-[#F59E0B]/50 transition-colors">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="font-header text-xl text-[#F1F5F9] truncate flex items-center gap-2">
                <Shield className="size-5 text-[#94A3B8]" />
                Multi-Factor Protocol
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col justify-between relative z-10 min-w-0">
               {state.loadingProfile ? (
                 <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-50">
                   <Activity className="size-8 animate-spin text-[#F59E0B]" />
                   <span className="font-body text-sm text-[#94A3B8] uppercase tracking-widest">Scanning Grid...</span>
                 </div>
               ) : !state.profile ? (
                 <div className="flex flex-col items-center justify-center h-full space-y-2 opacity-50">
                   <AlertTriangle className="size-8 text-[#EF4444]" />
                   <span className="font-body text-sm text-[#94A3B8]">Protocol Error</span>
                 </div>
               ) : (
                <>
                  <div className="flex flex-col items-center justify-center space-y-6 pt-4">
                    {/* Glowing Emblem */}
                    <div className="relative flex items-center justify-center">
                      <div className={`absolute inset-0 rounded-full blur-2xl ${state.profile.two_factor_enabled ? 'bg-[#14B8A6]/30' : 'bg-[#F59E0B]/10'}`} />
                      <div className={`size-24 rounded-full border border-[#334155] flex items-center justify-center relative bg-[#0F172A] shadow-inner`}>
                        <Shield className={`size-10 ${state.profile.two_factor_enabled ? 'text-[#14B8A6]' : 'text-[#94A3B8]'}`} />
                        {state.profile.two_factor_enabled && (
                          <div className="absolute top-1 right-2 size-4 bg-[#14B8A6] rounded-full animate-pulse shadow-[0_0_12px_rgba(20,184,166,0.8)] border-2 border-[#111827]" />
                        )}
                      </div>
                    </div>
                    
                    <div className="text-center space-y-2">
                      <Badge variant="outline" className={`rounded-full px-4 py-1.5 font-body uppercase tracking-widest text-xs border-transparent ${state.profile.two_factor_enabled ? 'bg-[#14B8A6]/20 text-[#14B8A6]' : 'bg-[#334155]/50 text-[#94A3B8]'}`}>
                        {state.profile.two_factor_enabled ? 'Protocol Active' : 'Protocol Dormant'}
                      </Badge>
                      <p className="font-body text-sm text-[#94A3B8] line-clamp-3 max-w-[250px] mx-auto leading-relaxed">
                        Requires verified temporal tokens from an external authenticator node to establish secure uplinks.
                      </p>
                    </div>

                    <Button 
                      onClick={handlers.handleToggle2FA} 
                      className={`w-full rounded-full font-body font-bold transition-all px-6 py-4 h-auto ${
                        state.profile.two_factor_enabled 
                          ? 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/20 hover:border-[#EF4444]' 
                          : 'bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-transparent'
                      }`}
                    >
                      {state.profile.two_factor_enabled ? 'Disable Protection Layer' : 'Initialize 2FA Protocol'}
                    </Button>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#334155]/50">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <Label className="font-body text-sm text-[#F1F5F9] block">Recovery Matrix</Label>
                        <span className="font-body text-xs text-[#94A3B8] flex items-center gap-1 mt-1">
                          <CheckCircle2 className="size-3 text-[#14B8A6]" />
                          {state.profile.recovery_codes_count} Codes Remaining
                        </span>
                      </div>
                      <Button
                        onClick={handlers.handleGenerateCodes}
                        disabled={!state.profile.two_factor_enabled}
                        className="rounded-full bg-[#1E293B] text-[#F1F5F9] border border-[#334155] hover:bg-[#334155] hover:text-white font-body px-4 h-9 text-xs"
                      >
                        Generate New
                      </Button>
                    </div>
                  </div>
                </>
               )}
            </CardContent>
          </Card>

          {/* Card D: Network Telemetry & Active Sessions */}
          <Card className="lg:col-span-3 bg-gradient-to-b from-[#111827] to-[#0F172A] border border-[#334155] rounded-xl shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-0 flex flex-col group hover:border-[#F59E0B]/50 transition-colors overflow-hidden">
            <CardHeader className="p-5 md:px-6 md:py-5 border-b border-[#334155]/50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#111827]/50">
              <div className="flex items-center gap-3 min-w-0">
                <span className="size-2.5 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)] shrink-0" />
                <CardTitle className="font-header text-xl text-[#F1F5F9] truncate">
                  Active System Telemetry
                </CardTitle>
              </div>
              <Button 
                onClick={handlers.handleRevokeAllOtherSessions} 
                disabled={state.loadingSessions || state.sessions.length <= 1}
                className="rounded-full bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/20 hover:border-[#EF4444] font-body text-sm shrink-0 h-10 px-6"
              >
                <Power className="size-4 mr-2" />
                Terminate Unauthorized Uplinks
              </Button>
            </CardHeader>
            <CardContent className="p-0 relative z-10 min-w-0 flex-1 overflow-x-auto">
              {state.loadingSessions ? (
                <div className="flex items-center justify-center h-48 space-x-3 opacity-50">
                  <Activity className="size-5 animate-spin text-[#F59E0B]" />
                  <span className="font-body text-sm text-[#94A3B8] uppercase tracking-widest">Scanning Network...</span>
                </div>
              ) : state.sessions.length === 0 ? (
                <div className="flex items-center justify-center h-48 opacity-50">
                  <span className="font-body text-sm text-[#94A3B8]">No active telemetry detected.</span>
                </div>
              ) : (
                <Table className="min-w-[800px]">
                  <TableHeader className="bg-[#0F172A]">
                    <TableRow className="border-[#334155] hover:bg-transparent">
                      <TableHead className="font-body text-xs text-[#94A3B8] uppercase tracking-wider h-12 px-6">Hardware Identifier</TableHead>
                      <TableHead className="font-body text-xs text-[#94A3B8] uppercase tracking-wider h-12 px-6">Origin IP Node</TableHead>
                      <TableHead className="font-body text-xs text-[#94A3B8] uppercase tracking-wider h-12 px-6">Last Synced Uplink</TableHead>
                      <TableHead className="font-body text-xs text-[#94A3B8] uppercase tracking-wider h-12 px-6">Uplink Status</TableHead>
                      <TableHead className="font-body text-xs text-[#94A3B8] uppercase tracking-wider text-right h-12 px-6">Command</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.sessions.map((session) => (
                      <TableRow key={session.session_id} className="border-[#334155]/50 hover:bg-[#1E293B]/50 transition-colors group/row">
                        <TableCell className="px-6 py-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <Monitor className="size-4 text-[#94A3B8] shrink-0" />
                            <span className="font-body text-sm text-[#F1F5F9] truncate block max-w-[200px]">
                              {session.device_info || 'Unidentified Client'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span className="font-body text-sm text-[#94A3B8] tracking-widest truncate block">
                            {session.ip_address || 'Unknown Origin'}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span className="font-body text-sm text-[#94A3B8] truncate block">
                            {session.last_activity_at}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Badge 
                            variant="outline" 
                            className={`rounded-full px-3 py-1 font-body text-xs uppercase tracking-wider border-transparent ${
                              session.is_current 
                                ? 'bg-[#14B8A6]/20 text-[#14B8A6]' 
                                : 'bg-[#F59E0B]/20 text-[#F59E0B]'
                            }`}
                          >
                            {session.is_current ? 'Primary Node' : 'Active Sub-Node'}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right">
                          <Button
                            variant="outline"
                            className="rounded-full bg-transparent text-[#94A3B8] border-[#334155] hover:bg-[#EF4444]/10 hover:text-[#EF4444] hover:border-[#EF4444]/50 font-body text-xs h-8 px-4 opacity-50 group-hover/row:opacity-100 transition-all disabled:opacity-20"
                            disabled={session.is_current}
                            onClick={() => handlers.handleRevokeSession(session.session_id)}
                          >
                            Revoke
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

        </main>
      </div>

      {/* Recovery Codes Dialog */}
      <Dialog open={state.codesDialogOpen} onOpenChange={handlers.setCodesDialogOpen}>
        <DialogContent className="bg-[#111827] border-[#334155] rounded-xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] sm:max-w-md p-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#F59E0B]" />
          <div className="p-6 space-y-6">
            <DialogHeader className="space-y-3 text-left">
              <DialogTitle className="font-header text-2xl text-[#F1F5F9] flex items-center gap-2">
                <Key className="size-6 text-[#F59E0B]" />
                Cryptographic Matrix
              </DialogTitle>
              <DialogDescription className="font-body text-sm text-[#94A3B8] leading-relaxed">
                Extract these structural override codes to an off-grid location. They are single-use and will be purged from display memory upon closing.
              </DialogDescription>
            </DialogHeader>
            
            <div className="bg-[#0F172A] border border-[#334155] rounded-xl p-4 max-h-[250px] overflow-y-auto">
              <ul className="grid grid-cols-2 gap-3">
                {state.generatedCodes.map((code, index) => (
                  <li 
                    key={index} 
                    className="font-body text-sm text-[#14B8A6] tracking-widest bg-[#111827] border border-[#334155]/50 rounded-md py-2 px-3 text-center"
                  >
                    {code}
                  </li>
                ))}
              </ul>
            </div>
            
            <DialogFooter className="sm:justify-between flex-row items-center border-t border-[#334155]/50 pt-4">
              <span className="font-body text-xs text-[#EF4444] uppercase tracking-wide flex items-center gap-1">
                <AlertTriangle className="size-3" /> Warning: Unrecoverable
              </span>
              <Button 
                onClick={() => handlers.setCodesDialogOpen(false)}
                className="rounded-full bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] font-body font-bold"
              >
                Acknowledge & Seal
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
