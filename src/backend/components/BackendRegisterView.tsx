'use client';

import React from 'react';
import { ShieldCheck, Lock, UserCheck, Info, Eye, EyeOff } from 'lucide-react';
import type { RequestedManagementRole } from '@/backend/actions/BackendRegister';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BackendRegisterState, BackendRegisterHandlers } from '@/backend/hooks/useBackendRegister';
interface Props {
  state: BackendRegisterState;
  handlers: BackendRegisterHandlers;
}

/**
 * BackendRegisterView
 * High-precision Management Access Terminal
 * Style: Clean Minimalist White and Blue with Industrial ERP Discipline
 */
export const BackendRegisterView = ({
  state,
  handlers
}: Props) => {
  return <section data-controller-name="Management Access Request Terminal" className="h-screen w-full flex items-center justify-center bg-slate-50 overflow-hidden font-body" data-api-unique-id='backendregisterview-r4d5c730cfaa7c256-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
      <div className="container mx-auto px-8 flex flex-col items-center justify-center" data-api-unique-id='backendregisterview-r648ac468adb52bef-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
        <div className="w-full max-w-[640px] flex flex-col gap-6" data-api-unique-id='backendregisterview-r6968efeffe4839cc-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
          
          {/* Terminal Branding Area */}
          <header className="flex flex-col items-center text-center space-y-3" data-api-unique-id='backendregisterview-r8bbfff0248ccc3a1-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
            <div className="flex items-center gap-3" data-api-unique-id='backendregisterview-ra0b26c1b96a51bfc-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              <div className="p-2.5 bg-primary rounded-md shadow-sm" data-api-unique-id='backendregisterview-re959af43b8a4a3fb-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                <ShieldCheck className="w-6 h-6 text-primary-foreground" data-api-unique-id='backendregisterview-r818c0705b6d1c979-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
              </div>
              <h1 className="text-2xl font-display font-extrabold tracking-tight text-foreground uppercase" data-api-unique-id='backendregisterview-rd048061f669acbeb-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                KHADER FACTORY <span className="text-primary" data-api-unique-id='backendregisterview-r5174c06f8e8e8fc7-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>ERP</span>
              </h1>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='backendregisterview-rf2645d56567370bd-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              <span className="text-muted-foreground font-semibold text-xs tracking-[0.2em] uppercase" data-api-unique-id='backendregisterview-r52a997a17b476f6d-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                Secure Portal 02-B
              </span>
              <Badge variant="outline" className="text-[10px] py-0 px-2 border-primary/20 bg-primary/5 text-primary uppercase font-mono font-bold" data-api-unique-id='backendregisterview-r018a8099c0927118-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                Level 4 Encryption
              </Badge>
            </div>
          </header>

          <Card className="border-border bg-card shadow-md overflow-hidden" data-api-unique-id='backendregisterview-r4eae72a1379921d6-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
            <CardHeader className="p-0 border-b border-border" data-api-unique-id='backendregisterview-r88b41efcc27f4bc4-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              <Alert className="border-none bg-accent/30 rounded-none py-3 px-6" data-api-unique-id='backendregisterview-r2797d3f188db2ec6-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                <Info className="h-4 w-4 text-accent-foreground" data-api-unique-id='backendregisterview-r6a3628324d61549a-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                <AlertTitle className="text-xs font-bold font-display text-accent-foreground uppercase tracking-wider mb-0.5" data-api-unique-id='backendregisterview-r55e6ab4884ccf12d-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                  Authorization Protocol
                </AlertTitle>
                <AlertDescription className="text-[11px] text-muted-foreground leading-tight" data-api-unique-id='backendregisterview-r3526dbe68850c4b1-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                  Submission initiates an administrative review. Access remains <span className="text-foreground font-bold" data-api-unique-id='backendregisterview-rade1dee2d65983ca-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>DISABLED</span> until manual verification is complete.
                </AlertDescription>
              </Alert>
            </CardHeader>

            <CardContent className="p-6 md:p-8" data-api-unique-id='backendregisterview-r3dc0be53a3b6f5b9-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              <form suppressHydrationWarning onSubmit={handlers.handleSubmit} className="space-y-5" data-api-unique-id='backendregisterview-r0e73ce9adbcdde89-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                <fieldset disabled={state.loading} className="space-y-5" data-api-unique-id='backendregisterview-r80c4bc3e404a7633-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                  
                  {/* Grid 1: Identity & Role */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id='backendregisterview-raef34bc22d8fdc46-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    <div className="space-y-1.5" data-api-unique-id='backendregisterview-r9cec3d88145008fb-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1" data-api-unique-id='backendregisterview-r8d8b8b1a4faf867c-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        Staff Identifier
                      </Label>
                      <Input suppressHydrationWarning className="h-10 px-4 bg-background border-input focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary transition-all" value={state.form.staffIdentifier} onChange={e => handlers.handleFormChange('staffIdentifier', e.target.value)} placeholder="EMP-XXXX-XXX" data-api-unique-id='backendregisterview-rb3f26f2046ff7ab2-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    </div>

                    <div className="space-y-1.5" data-api-unique-id='backendregisterview-r5bba2989ce7a79d3-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1" data-api-unique-id='backendregisterview-rc78605de605d9058-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        Assigned Module Role
                      </Label>
                      <Select value={state.form.requestedRole} onValueChange={val => handlers.handleFormChange('requestedRole', val as RequestedManagementRole)} data-api-unique-id='backendregisterview-r1e3a209bb57e37f5-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        <SelectTrigger suppressHydrationWarning className="h-10 px-4 bg-background border-input text-sm focus:ring-1 focus:ring-primary" data-api-unique-id='backendregisterview-r1e27acbadb4f4467-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                          <SelectValue placeholder="Select Designation" data-api-unique-id='backendregisterview-r0224aab2cf5d8122-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='backendregisterview-rdf5620e678d3ffa6-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                          {Object.entries(state.roleLabels).map(([key, label], index) => <SelectItem key={key} value={key} className="text-sm rounded-none focus:bg-primary focus:text-primary-foreground" data-api-unique-id='backendregisterview-r05c23be1934d3778-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' data-api-in-loop='1'>
                              {label}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Grid 2: Digital Credentials */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id='backendregisterview-r25c27701ce3206d5-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    <div className="space-y-1.5" data-api-unique-id='backendregisterview-rb387b657530261d4-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1" data-api-unique-id='backendregisterview-r02ec4b76ed91d826-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        System Username
                      </Label>
                      <Input suppressHydrationWarning className="h-10 px-4 bg-background border-input" value={state.form.account} onChange={e => handlers.handleFormChange('account', e.target.value)} placeholder="Admin.User" required data-api-unique-id='backendregisterview-r45b4fea2acae3053-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    </div>

                    <div className="space-y-1.5" data-api-unique-id='backendregisterview-r1ee284acb3374716-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1" data-api-unique-id='backendregisterview-rda99614a637916d6-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        Official Work Email
                      </Label>
                      <Input suppressHydrationWarning className="h-10 px-4 bg-background border-input" type="email" value={state.form.email} onChange={e => handlers.handleFormChange('email', e.target.value)} placeholder="name@factory.com" required data-api-unique-id='backendregisterview-rf4629035f9961639-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    </div>
                  </div>

                  {/* Security Section: Password */}
                  <div className="space-y-2 pt-2 border-t border-slate-100" data-api-unique-id='backendregisterview-rf8db0a12534b01a4-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    <div className="flex items-center justify-between px-1" data-api-unique-id='backendregisterview-rb938dba7aa185ea8-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='backendregisterview-rf57255b6fb5f8dbf-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        Access Key Definition
                      </Label>
                      <Button suppressHydrationWarning type="button" variant="ghost" size="sm" className="h-auto p-0 text-[10px] uppercase font-bold text-primary hover:bg-transparent" onClick={handlers.handleTogglePassword} data-api-unique-id='backendregisterview-rb2fcbb7d366def5a-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        {state.showPassword ? <span className="flex items-center gap-1" data-api-unique-id='backendregisterview-rf38e9cc506f9cbb6-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'><EyeOff className="w-3 h-3" data-api-unique-id='backendregisterview-r8528008196227b08-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' /> Hide</span> : <span className="flex items-center gap-1" data-api-unique-id='backendregisterview-r98cd6369783f3a64-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'><Eye className="w-3 h-3" data-api-unique-id='backendregisterview-r310dab4e8a232617-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' /> Reveal</span>}
                      </Button>
                    </div>
                    
                    <Input suppressHydrationWarning className="h-10 px-4 bg-background border-input font-mono tracking-widest" type={state.showPassword ? "text" : "password"} value={state.form.password} onChange={e => handlers.handleFormChange('password', e.target.value)} placeholder="••••••••••••" required data-api-unique-id='backendregisterview-rbc4f69c75b96297a-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    
                    <div className="space-y-1.5 px-1" data-api-unique-id='backendregisterview-r1460d668284a6f5c-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                      <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-tighter" data-api-unique-id='backendregisterview-r5fe25af9001b4ce0-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        <span className="text-muted-foreground" data-api-unique-id='backendregisterview-r532c79a553a7d073-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>Entropy Level</span>
                        <span className={state.passwordStrength > 70 ? "text-primary" : "text-amber-600"} data-api-unique-id='backendregisterview-r8cf798484d4428d4-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                          {state.passwordStrength}% Strong
                        </span>
                      </div>
                      <Progress value={state.passwordStrength} className="h-1 bg-slate-100" data-api-unique-id='backendregisterview-r2a1845f5b5d5ce82-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    </div>
                  </div>
                </fieldset>

                <div className="flex flex-col gap-4 pt-4" data-api-unique-id='backendregisterview-r20849cb1bd56e438-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                  <Button suppressHydrationWarning type="submit" disabled={state.loading} className="w-full h-11 bg-primary text-primary-foreground hover:bg-blue-700 font-bold uppercase tracking-[0.15em] text-xs shadow-md transition-all rounded-md" data-api-unique-id='backendregisterview-r5ea2090bf460b67f-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    {state.loading ? <span className="flex items-center gap-2" data-api-unique-id='backendregisterview-rc24ec09b13f08cc4-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                        <div className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id='backendregisterview-rfb5c7976a38d44f7-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                        Transmitting...
                      </span> : "Commit Access Request"}
                  </Button>
                  
                  <div className="flex items-center gap-4 px-2" data-api-unique-id='backendregisterview-r712ec2ae309d3285-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    <div className="h-px bg-slate-200 flex-1" data-api-unique-id='backendregisterview-rb5b7f282c86ea6b3-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    <span className="text-[10px] font-black text-slate-300" data-api-unique-id='backendregisterview-r300c262114edc8b0-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>SYSTEM GATEWAY</span>
                    <div className="h-px bg-slate-200 flex-1" data-api-unique-id='backendregisterview-r50d6fa30326c3f35-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                  </div>

                  <Button suppressHydrationWarning type="button" variant="secondary" className="w-full h-10 text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200" onClick={handlers.handleGoToLogin} disabled={state.loading} data-api-unique-id='backendregisterview-r137e83655d28d603-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                    <Lock className="w-3 h-3 mr-2" data-api-unique-id='backendregisterview-rdb17e96bae4cc8d8-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                    Return to Login Terminal
                  </Button>
                </div>
              </form>
            </CardContent>
            
            <CardFooter className="bg-slate-50 border-t border-border py-2 px-6 flex justify-between items-center" data-api-unique-id='backendregisterview-rfb41a6f531daf45b-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              <p className="text-[9px] text-muted-foreground font-mono flex items-center gap-1.5" data-api-unique-id='backendregisterview-r8c5a8e24e36ff532-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                <UserCheck className="w-3 h-3 text-slate-400" data-api-unique-id='backendregisterview-r00eb8ef9f5916893-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                VER: 4.2.0.STABLE
              </p>
              <div className="flex gap-1" data-api-unique-id='backendregisterview-rd6df35727b06e28a-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" data-api-unique-id='backendregisterview-rfdd4ec840c44c89b-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView' />
                <span className="text-[9px] font-mono text-emerald-600 font-bold uppercase" data-api-unique-id='backendregisterview-r6f89d374cc4012a5-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>System Online</span>
              </div>
            </CardFooter>
          </Card>

          {/* Accessibility/Legal Footer */}
          <footer className="text-center" data-api-unique-id='backendregisterview-r5373ad2303b1d8af-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-bold" data-api-unique-id='backendregisterview-rc1eb309c69867cda-s4205881112' data-api-unique-page-name='src/backend/components/BackendRegisterView'>
              Proprietary Enterprise Software © {new Date().getFullYear()}
            </p>
          </footer>
        </div>
      </div>
    </section>;
};
export default BackendRegisterView;