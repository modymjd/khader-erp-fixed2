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
 * An industrial-grade authentication terminal.
 * Adheres to strict grid discipline, pixel-perfect alignment, and zero-scroll constraints.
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
  return <main className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden font-body selection:bg-primary selection:text-primary-foreground relative" data-api-unique-id='backendloginview-r87384dc5a191bd03-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
      {/* Background Decorative Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0" style={{
      backgroundImage: `radial-gradient(var(--color-primary) 1px, transparent 1px)`,
      backgroundSize: '24px 24px'
    }} data-api-unique-id='backendloginview-r20cb729ae72ffeaf-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
      
      {/* Main Access Terminal */}
      <section data-controller-name="Management Access Terminal" className="container relative z-10 flex items-center justify-center px-4" data-api-unique-id='backendloginview-r8061ec5cc6dc6216-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
        <Card className="w-full max-w-[420px] border-border bg-card shadow-md rounded-lg overflow-hidden animate-in fade-in zoom-in-95 duration-500" data-api-unique-id='backendloginview-ra8c51ef1bd1279d8-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
          <form suppressHydrationWarning onSubmit={handleSubmit} className="flex flex-col" data-api-unique-id='backendloginview-rb5b9985e4ce2f032-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
            
            {/* Header: Identity & Global Control */}
            <CardHeader className="space-y-5 px-8 pt-8 pb-4" data-api-unique-id='backendloginview-rfa137fc3d73831f7-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
              <div className="flex justify-between items-start" data-api-unique-id='backendloginview-r2c62e5eb039a0c18-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <div className="flex items-center gap-3" data-api-unique-id='backendloginview-r693fd509691a80a3-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <div className="w-10 h-10 bg-primary/5 rounded border border-primary/10 flex items-center justify-center overflow-hidden" data-api-unique-id='backendloginview-rf28dc87d5ae16b8c-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <EditableImg propKey="system_logo" keywords="industrial machinery logo" description="Khader Factory ERP Logo" className="w-7 h-7 object-contain" data-api-unique-id='backendloginview-r51f17ee50831613c-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                  </div>
                  <div className="flex flex-col" data-api-unique-id='backendloginview-r4862f0db63128c27-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <span className="text-sm font-header font-bold tracking-tight text-foreground uppercase leading-none" data-api-unique-id='backendloginview-r46205aa6ece16895-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                      Khader Factory
                    </span>
                    <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase mt-1" data-api-unique-id='backendloginview-r2728c09e0e3c6d98-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                      System Terminal v2.0
                    </span>
                  </div>
                </div>
                
                <Button suppressHydrationWarning type="button" variant="secondary" size="sm" className="h-7 px-2 gap-1.5 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border" onClick={handleLanguageToggle} data-api-unique-id='backendloginview-rd702a0214406ae7f-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <Globe className="w-3.5 h-3.5" data-api-unique-id='backendloginview-re38f24edbf4936cf-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                  <span className="text-[10px] font-bold tracking-tighter" data-api-unique-id='backendloginview-r1782644d7705d057-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>{language === 'en' ? 'AR' : 'EN'}</span>
                </Button>
              </div>

              <div className="space-y-1" data-api-unique-id='backendloginview-r2e448c12eb121970-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <h1 className="text-xl font-header font-bold text-foreground leading-tight tracking-tight" data-api-unique-id='backendloginview-r60f3e30d61dc7c47-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  {text.title}
                </h1>
                <p className="text-xs text-muted-foreground font-medium" data-api-unique-id='backendloginview-rb97242b97e7685f4-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  {text.subtitle}
                </p>
              </div>
            </CardHeader>

            <Separator className="mx-8 bg-border/40" data-api-unique-id='backendloginview-r1ce2dc518aba0474-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />

            <CardContent className="space-y-4 px-8 py-6" data-api-unique-id='backendloginview-r65a7f11e1cdee061-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
              {/* Role Matrix */}
              <div className="space-y-2" data-api-unique-id='backendloginview-ra31900288d6c025f-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <Label className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground flex items-center gap-1.5" data-api-unique-id='backendloginview-r204f0dfb1c42bc54-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <ShieldCheck className="w-3 h-3 text-primary" data-api-unique-id='backendloginview-r21b37db72eeb574e-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                  {text.roleAuth}
                </Label>
                <Select value={formFields.user_role} onValueChange={(val: ManagementRole) => handleFormFieldChange('user_role', val)} disabled={isLoading || requires2FA} data-api-unique-id='backendloginview-radc95eb0f9e99b97-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <SelectTrigger suppressHydrationWarning className="h-10 bg-muted/20 border-border focus:ring-1 focus:ring-primary focus:ring-offset-0 rounded-md px-3 text-sm transition-all" data-api-unique-id='backendloginview-r528d298d6bc506c2-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <SelectValue placeholder={text.selectRole} data-api-unique-id='backendloginview-r4f3e52d8e4aa6bf2-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border bg-popover shadow-lg" data-api-unique-id='backendloginview-r4cf6e30bdb75124d-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    {(Object.entries(ROLE_LABELS) as [ManagementRole, string][]).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm cursor-pointer py-2 focus:bg-accent focus:text-accent-foreground" data-api-unique-id='backendloginview-r4174e2282e51c8c0-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' data-api-in-loop='1'>
                        <span className="text-sm font-medium" data-api-unique-id='backendloginview-r386e65b2503ad6d7-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' data-api-in-loop='1'>{label}</span>
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Identity Credentials */}
              <div className="space-y-4" data-api-unique-id='backendloginview-r226452fc69f192f0-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <div className="space-y-2" data-api-unique-id='backendloginview-r9792b4bd3163bb3a-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <Label className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground flex items-center gap-1.5" data-api-unique-id='backendloginview-r4dafba5030248afb-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <User className="w-3 h-3 text-primary" data-api-unique-id='backendloginview-r082b8786df9d7eb2-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                    {text.account}
                  </Label>
                  <Input suppressHydrationWarning type="text" placeholder="ID Number / Email" className="h-10 px-3 bg-muted/20 border-border focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/40 text-sm" value={formFields.user_account} onChange={e => handleFormFieldChange('user_account', e.target.value)} disabled={isLoading || requires2FA} required data-api-unique-id='backendloginview-rd4b64d4dfc400f67-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                </div>

                <div className="space-y-2" data-api-unique-id='backendloginview-r607a73d760ad58bc-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  <Label className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground flex items-center gap-1.5" data-api-unique-id='backendloginview-r909368a9b039656c-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <KeyRound className="w-3 h-3 text-primary" data-api-unique-id='backendloginview-ra55ed39e0bf5ce45-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                    {text.password}
                  </Label>
                  <div className="flex gap-2" data-api-unique-id='backendloginview-r1bd3888b523fc06c-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <Input suppressHydrationWarning type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="h-10 px-3 bg-muted/20 border-border focus:ring-1 focus:ring-primary transition-all flex-1 placeholder:text-muted-foreground/40 text-sm" value={formFields.user_password} onChange={e => handleFormFieldChange('user_password', e.target.value)} disabled={isLoading || requires2FA} required data-api-unique-id='backendloginview-re33376dab635c939-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                    <Button suppressHydrationWarning type="button" variant="outline" size="icon" className="h-10 w-10 shrink-0 border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground" onClick={togglePasswordVisibility} disabled={isLoading || requires2FA} data-api-unique-id='backendloginview-ra0b59258a8bcc515-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                      {showPassword ? <EyeOff className="w-4 h-4" data-api-unique-id='backendloginview-r6767596c60bbc79e-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' /> : <Eye className="w-4 h-4" data-api-unique-id='backendloginview-r72f090d57ae6af96-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />}
                    </Button>
                  </div>
                </div>

                {/* 2FA Integration */}
                {requires2FA && <div className="space-y-2 pt-2 animate-in slide-in-from-top-4 duration-300" data-api-unique-id='backendloginview-rdb44f95e9c32830f-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <Label className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent-foreground flex items-center gap-1.5" data-api-unique-id='backendloginview-r37cec41dbc8f404f-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                      <Lock className="w-3 h-3" data-api-unique-id='backendloginview-r7528a988240f12cf-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                      {text.code2FA}
                    </Label>
                    <Input suppressHydrationWarning type="text" placeholder="Verification Code" className="h-10 px-3 bg-accent/10 border-accent/20 focus:ring-1 focus:ring-accent-foreground text-foreground transition-all font-mono tracking-[0.2em] text-center" value={formFields.user_2faCode} onChange={e => handleFormFieldChange('user_2faCode', e.target.value)} disabled={isLoading} required data-api-unique-id='backendloginview-ra33f198a6140df02-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                  </div>}
              </div>
            </CardContent>

            {/* Actions & Footer Information */}
            <CardFooter className="flex flex-col gap-5 px-8 pb-8 pt-2" data-api-unique-id='backendloginview-rf30098f9ec95100e-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
              <Button suppressHydrationWarning type="submit" className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-[0.15em] text-xs shadow-sm transition-all active:scale-[0.99]" disabled={isLoading || !formFields.user_account || !formFields.user_password} data-api-unique-id='backendloginview-r04506e2bba797dc2-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                {isLoading ? <span className="flex items-center gap-2" data-api-unique-id='backendloginview-ra527bf7075f7624c-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                    <ShieldCheck className="w-4 h-4 animate-pulse" data-api-unique-id='backendloginview-r953ac61a93f3c7f2-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                    {text.authenticating}
                  </span> : text.authenticate}
              </Button>
              
              <div className="flex items-center justify-between w-full border-t border-border/40 pt-5" data-api-unique-id='backendloginview-r9579d4d5cad75901-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <Button suppressHydrationWarning type="button" variant="link" className="p-0 h-auto text-[11px] text-muted-foreground hover:text-primary transition-colors no-underline font-medium" onClick={navigateToReset} disabled={isLoading} data-api-unique-id='backendloginview-r289273b5714cb461-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  {text.forgotPassword}
                </Button>
                <Button suppressHydrationWarning type="button" variant="link" className="p-0 h-auto text-[11px] text-primary font-bold hover:underline" onClick={navigateToRegister} disabled={isLoading} data-api-unique-id='backendloginview-r287854defa0791ce-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  {text.register}
                </Button>
              </div>

              <div className="w-full flex items-center gap-2 bg-muted/30 border border-border/50 rounded p-2.5" data-api-unique-id='backendloginview-r3d0c25a2286a6d9d-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                <AlertCircle className="w-3 h-3 text-muted-foreground shrink-0" data-api-unique-id='backendloginview-ra21993f7686529de-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
                <span className="text-[9px] text-muted-foreground/80 font-semibold uppercase tracking-tight leading-tight" data-api-unique-id='backendloginview-r58a7ca59e0a4ab26-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView'>
                  {text.notice}
                </span>
              </div>
            </CardFooter>
          </form>
        </Card>
      </section>

      {/* Industrial Visual Floor */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-primary/20" data-api-unique-id='backendloginview-r6d670a9040bc5313-s3062068047' data-api-unique-page-name='src/backend/components/BackendLoginView' />
    </main>;
};
export default BackendLoginView;