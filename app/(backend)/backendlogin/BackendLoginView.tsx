'use client';

import React from 'react';
import { Eye, EyeOff, Globe, ShieldCheck, Lock, User, KeyRound, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import EditableImg from '@/@base/EditableImg';
import type { BackendLoginState, BackendLoginHandlers } from '@/backend/hooks/useBackendLogin';
import type { ManagementRole } from '@/backend/actions/BackendLogin';
interface Props {
  state: BackendLoginState;
  handlers: BackendLoginHandlers;
}

/**
 * BackendLoginView
 * An industrial-grade authentication terminal for Khader Factory ERP.
 * Designed for absolute focus, structural rigor, and high-security aesthetic.
 */
export const BackendLoginView = ({
  state,
  handlers
}: Props) => {
  const {
    text,
    formFields,
    isLoading,
    requires2FA,
    showPassword,
    language,
    ROLE_LABELS
  } = state;
  const {
    handleSubmit,
    handleLanguageToggle,
    handleFormFieldChange,
    togglePasswordVisibility,
    navigateToReset,
    navigateToRegister
  } = handlers;
  return <main className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden font-body selection:bg-primary selection:text-primary-foreground">
      {/* Absolute Centered Authentication Terminal Section */}
      <section data-controller-name="Management Access Terminal" className="container max-w-md mx-auto px-4 py-12 relative z-10">
        <Card className="border-border bg-card shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
          <form onSubmit={handleSubmit} suppressHydrationWarning>
            {/* Header Area: Branding & Localization */}
            <CardHeader className="space-y-6 pt-8 pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                    <EditableImg propKey="system_logo" keywords="industrial machinery logo" description="Khader Factory ERP Logo" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h1 className="text-xl font-header font-bold tracking-tight text-foreground uppercase">
                      Khader Factory
                    </h1>
                    <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
                      ERP System v2.0
                    </p>
                  </div>
                </div>
                
                <Button suppressHydrationWarning type="button" variant="secondary" size="sm" className="h-8 gap-2 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors" onClick={handleLanguageToggle}>
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-bold">{language === 'en' ? 'AR' : 'EN'}</span>
                </Button>
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl font-header font-semibold text-foreground leading-tight">
                  {text.title}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {text.subtitle}
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 px-8 pb-6">
              {/* Role Authorization Gateway */}
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {text.roleAuth}
                </Label>
                <Select data-auto="role" value={formFields.user_role} onValueChange={(val: ManagementRole) => handleFormFieldChange('user_role', val)} disabled={isLoading || requires2FA}>
                  <SelectTrigger suppressHydrationWarning className="h-11 bg-muted/30 border-input focus:ring-ring focus:ring-offset-0 transition-all">
                    <SelectValue placeholder={text.selectRole} />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border bg-popover shadow-md">
                    {(Object.entries(ROLE_LABELS) as [ManagementRole, string][]).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm focus:bg-accent focus:text-accent-foreground cursor-pointer">
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <Separator className="bg-border/50" />

              {/* Credential Matrix */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <User className="w-3 h-3" />
                    {text.account}
                  </Label>
                  <Input suppressHydrationWarning data-auto="account" type="text" placeholder="Enter account ID" className="h-11 px-4 bg-muted/30 border-input focus:ring-ring transition-all placeholder:text-muted-foreground/50" value={formFields.user_account} onChange={e => handleFormFieldChange('user_account', e.target.value)} disabled={isLoading || requires2FA} required />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <KeyRound className="w-3 h-3" />
                    {text.password}
                  </Label>
                  <div className="relative">
                    <Input suppressHydrationWarning data-auto="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="h-11 px-4 bg-muted/30 border-input focus:ring-ring transition-all pr-12 placeholder:text-muted-foreground/50" value={formFields.user_password} onChange={e => handleFormFieldChange('user_password', e.target.value)} disabled={isLoading || requires2FA} required />
                    <Button suppressHydrationWarning type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-transparent" onClick={togglePasswordVisibility} disabled={isLoading || requires2FA}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                {/* 2FA Verification Matrix (Conditional) */}
                {requires2FA && <div className="space-y-2 pt-2 animate-in slide-in-from-top-2 duration-300">
                    <Label className="text-xs font-bold uppercase tracking-wider text-info flex items-center gap-2">
                      <Lock className="w-3 h-3 text-info" />
                      {text.code2FA}
                    </Label>
                    <Input suppressHydrationWarning data-auto="captcha" type="text" placeholder="6-digit verification code" className="h-11 px-4 bg-info/5 border-info/20 focus:ring-info text-info-foreground transition-all font-mono tracking-widest text-center text-lg" value={formFields.user_2faCode} onChange={e => handleFormFieldChange('user_2faCode', e.target.value)} disabled={isLoading} required />
                  </div>}
              </div>
            </CardContent>

            {/* Execution Area */}
            <CardFooter className="flex flex-col gap-6 px-8 pb-8 pt-2">
              <Button suppressHydrationWarning data-auto="submit" type="submit" className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest shadow-lg shadow-primary/20 disabled:opacity-50 transition-all active:scale-[0.98]" disabled={isLoading || !formFields.user_account || !formFields.user_password}>
                {isLoading ? <span className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 animate-pulse" />
                    {text.authenticating}
                  </span> : text.authenticate}
              </Button>
              
              <div className="flex items-center justify-between w-full">
                <Button suppressHydrationWarning type="button" variant="link" className="p-0 h-auto text-xs text-muted-foreground hover:text-primary transition-colors" onClick={navigateToReset} disabled={isLoading}>
                  {text.forgotPassword}
                </Button>
                <Button suppressHydrationWarning type="button" variant="link" className="p-0 h-auto text-xs text-primary font-semibold hover:underline" onClick={navigateToRegister} disabled={isLoading}>
                  {text.register}
                </Button>
              </div>

              {/* Security Metadata */}
              <div className="w-full pt-4 border-t border-border/40">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60 font-medium uppercase tracking-tighter">
                  <AlertCircle className="w-3 h-3" />
                  <span>{text.notice}</span>
                </div>
              </div>
            </CardFooter>
          </form>
        </Card>
      </section>

      {/* Industrial Background Grid Pattern (Visual Only) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{
      backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`,
      backgroundSize: '24px 24px'
    }} />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-background via-transparent to-background" />
    </main>;
};
