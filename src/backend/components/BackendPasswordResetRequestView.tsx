'use client';

import React from 'react';
import type { SystemRole } from '@/backend/actions/BackendPasswordResetRequest';
import type { BackendPasswordResetRequestState, BackendPasswordResetRequestHandlers } from '@/backend/hooks/useBackendPasswordResetRequest';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, AlertCircle, ShieldCheck, ArrowLeft, Loader2, KeyRound } from "lucide-react";
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: BackendPasswordResetRequestState;
  handlers: BackendPasswordResetRequestHandlers;
}

/**
 * BackendPasswordResetRequestView
 * Minimalist Industrial ERP - Secure Access Portal
 */
export const BackendPasswordResetRequestView = ({
  state,
  handlers
}: Props) => {
  const {
    formData,
    isSubmitting,
    status,
    systemRoleLabels
  } = state;
  const {
    handleFormFieldChange,
    handleSubmit,
    navigateToLogin,
    navigateToTryAgain
  } = handlers;
  const isFormVisible = !status || status !== 'SUCCESS' && status !== 'FAILED';
  return <div className="min-h-screen w-full bg-background flex items-center justify-center font-body selection:bg-primary selection:text-primary-foreground" data-controller-name="Security Authorization Workflow" data-api-unique-id='backendpasswordresetrequestview-ra048392e15378476-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
            <section className="container mx-auto px-8 flex flex-col items-center justify-center w-full max-w-[440px] animate-in fade-in duration-700" data-api-unique-id='backendpasswordresetrequestview-rac2789ed1dfbd805-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                
                {/* Brand Identity / Logo Area */}
                <div className="mb-8 flex flex-col items-center gap-3" data-api-unique-id='backendpasswordresetrequestview-r327ffcb2e1ce3847-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                    <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-md shadow-primary/20 border border-white/10" data-api-unique-id='backendpasswordresetrequestview-rb87a453ddf37f222-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        <EditableImg propKey="factory_brand_logo" keywords="industrial factory icon" className="w-10 h-10 object-contain brightness-0 invert" data-api-unique-id='backendpasswordresetrequestview-r188d9032db953056-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                    </div>
                    <div className="text-center space-y-1" data-api-unique-id='backendpasswordresetrequestview-r2140ab1e58ddc5f3-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        <h1 className="text-xl font-display font-bold tracking-tight text-foreground uppercase" data-api-unique-id='backendpasswordresetrequestview-r12dc650e59f65d48-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                            Khader Factory ERP
                        </h1>
                        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-[0.25em] flex items-center justify-center gap-1.5" data-api-unique-id='backendpasswordresetrequestview-rf97630eb22dd94b5-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                            <ShieldCheck className="w-3 h-3 text-primary" data-api-unique-id='backendpasswordresetrequestview-rab04fc865c9805d4-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                            Secure Authorization Gateway
                        </p>
                    </div>
                </div>

                {/* Reset Request Module */}
                <Card className="w-full border-border bg-card shadow-sm rounded-xl overflow-hidden ring-1 ring-slate-200/50" data-api-unique-id='backendpasswordresetrequestview-r1e0bbf635575c701-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                    <CardHeader className="space-y-1.5 pt-8 pb-6 text-center border-b border-muted/50" data-api-unique-id='backendpasswordresetrequestview-r9d7e29ce76403c12-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        <CardTitle className="text-lg font-header font-bold text-foreground" data-api-unique-id='backendpasswordresetrequestview-r16166b906d13fae0-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                            {status === 'SUCCESS' ? "Submission Received" : status === 'FAILED' ? "Verification Failed" : "Reset Authorization"}
                        </CardTitle>
                        <CardDescription className="text-xs text-muted-foreground font-medium px-4" data-api-unique-id='backendpasswordresetrequestview-r9afbabb1d0b86ce7-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                            {isFormVisible && "Request administrative approval for credentials recovery."}
                            {status === 'SUCCESS' && "Your request has been logged. Administrator review required."}
                            {status === 'FAILED' && "The provided system credentials could not be validated."}
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="p-8" data-api-unique-id='backendpasswordresetrequestview-rfc95e699ebccf001-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        {isFormVisible && <form suppressHydrationWarning className="space-y-5" onSubmit={e => {
            e.preventDefault();
            handleSubmit();
          }} data-api-unique-id='backendpasswordresetrequestview-r598320c727241117-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                <div className="space-y-4" data-api-unique-id='backendpasswordresetrequestview-r70c5c8a0c6d1a92a-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    {/* Account ID */}
                                    <div className="space-y-2" data-api-unique-id='backendpasswordresetrequestview-rb934889c046bf0ed-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        <Label htmlFor="account" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 pl-1" data-api-unique-id='backendpasswordresetrequestview-ra84c247da944cb66-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            System Account ID
                                        </Label>
                                        <Input suppressHydrationWarning id="account" value={formData.account} onChange={e => handleFormFieldChange('account', e.target.value)} placeholder="Enter your system ID" required className="h-10 px-3 bg-muted/20 border-border focus-visible:ring-primary/20 transition-all rounded-md font-body" disabled={isSubmitting} data-api-unique-id='backendpasswordresetrequestview-rd68977faf9cfce98-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                    </div>

                                    {/* Email Address */}
                                    <div className="space-y-2" data-api-unique-id='backendpasswordresetrequestview-r43ba0bc9de64f1b1-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 pl-1" data-api-unique-id='backendpasswordresetrequestview-rc441cd9e12864cb1-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            Registered Email
                                        </Label>
                                        <Input suppressHydrationWarning id="email" type="email" value={formData.email} onChange={e => handleFormFieldChange('email', e.target.value)} placeholder="employee@khader.com" required className="h-10 px-3 bg-muted/20 border-border focus-visible:ring-primary/20 transition-all rounded-md font-body" disabled={isSubmitting} data-api-unique-id='backendpasswordresetrequestview-r27ced62ca6ca2126-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                    </div>

                                    {/* System Role Select */}
                                    <div className="space-y-2" data-api-unique-id='backendpasswordresetrequestview-rc941160d54594a62-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 pl-1" data-api-unique-id='backendpasswordresetrequestview-r12a313a1e6827002-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            Authorization Level
                                        </Label>
                                        <Select value={formData.role} onValueChange={(val: SystemRole) => handleFormFieldChange('role', val)} disabled={isSubmitting} data-api-unique-id='backendpasswordresetrequestview-r10a6062e20739195-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            <SelectTrigger suppressHydrationWarning className="h-10 px-3 bg-muted/20 border-border hover:bg-accent hover:text-accent-foreground transition-all rounded-md" data-api-unique-id='backendpasswordresetrequestview-r6b3676e8e44bf8db-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                                <SelectValue placeholder="Select system role" data-api-unique-id='backendpasswordresetrequestview-r49ef77b2a0228b87-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-md border-border shadow-md" data-api-unique-id='backendpasswordresetrequestview-re0ee5294655c774c-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                                {(Object.keys(systemRoleLabels) as SystemRole[]).map((roleKey, index) => <SelectItem key={roleKey} value={roleKey} className="text-sm cursor-pointer focus:bg-accent focus:text-accent-foreground rounded-sm m-1" data-api-unique-id='backendpasswordresetrequestview-rcf738a750f177069-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' data-api-in-loop='1'>
                                                        {systemRoleLabels[roleKey]}
                                                    </SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <Button suppressHydrationWarning type="submit" className="w-full h-10 mt-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase tracking-widest transition-all" disabled={isSubmitting} data-api-unique-id='backendpasswordresetrequestview-r8e47498931600782-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    {isSubmitting ? <span className="flex items-center gap-2" data-api-unique-id='backendpasswordresetrequestview-ra8e4e9c916a0d3ee-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" data-api-unique-id='backendpasswordresetrequestview-re66d8d47d8f3925c-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                            Processing Request
                                        </span> : <span className="flex items-center gap-2" data-api-unique-id='backendpasswordresetrequestview-r9c0d50dc5b1fa052-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                            <KeyRound className="w-3.5 h-3.5" data-api-unique-id='backendpasswordresetrequestview-r22e47debe3c74882-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                            Initialize Reset
                                        </span>}
                                </Button>
                            </form>}

                        {/* Success State */}
                        {status === 'SUCCESS' && <div className="flex flex-col items-center space-y-6 py-4 animate-in zoom-in-95 duration-500" data-api-unique-id='backendpasswordresetrequestview-r54cc3a97786aaa48-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                <div className="w-14 h-14 rounded-full bg-accent/50 flex items-center justify-center ring-4 ring-accent/20" data-api-unique-id='backendpasswordresetrequestview-r1ea7c00383b673d9-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    <CheckCircle2 className="w-8 h-8 text-primary" data-api-unique-id='backendpasswordresetrequestview-r8ae33be9ef1cac2c-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                </div>
                                <div className="text-center space-y-2" data-api-unique-id='backendpasswordresetrequestview-rbeb2b2ca4fa42992-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    <p className="text-sm font-medium text-foreground leading-relaxed" data-api-unique-id='backendpasswordresetrequestview-r46e5a122c4f0601a-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        Request Successfully Processed
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-relaxed max-w-[280px] mx-auto" data-api-unique-id='backendpasswordresetrequestview-r0bccfab82e5ff7fc-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        System administrators will review your credentials. Access instructions will be dispatched to your registered email.
                                    </p>
                                </div>
                                <Button suppressHydrationWarning onClick={navigateToLogin} className="w-full h-10 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold text-xs uppercase tracking-widest" data-api-unique-id='backendpasswordresetrequestview-re9db151ed75091ce-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    Return to Control Center
                                </Button>
                            </div>}

                        {/* Failed State */}
                        {status === 'FAILED' && <div className="flex flex-col items-center space-y-6 py-4 animate-in zoom-in-95 duration-500" data-api-unique-id='backendpasswordresetrequestview-r061e17f12fb86bb0-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center ring-4 ring-destructive/5" data-api-unique-id='backendpasswordresetrequestview-r9835f7413d61ccb0-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    <AlertCircle className="w-8 h-8 text-destructive" data-api-unique-id='backendpasswordresetrequestview-r08192a7cd4da23d5-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                </div>
                                <div className="text-center space-y-2" data-api-unique-id='backendpasswordresetrequestview-r9b475e358e26e01f-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    <p className="text-sm font-medium text-destructive leading-relaxed" data-api-unique-id='backendpasswordresetrequestview-r023ecbf51d2449d9-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        Authorization Refused
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-relaxed max-w-[280px] mx-auto" data-api-unique-id='backendpasswordresetrequestview-r394ea63ab0ae248a-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                        Identity verification failed. Please confirm your Account ID and registered email before retrying.
                                    </p>
                                </div>
                                <Button suppressHydrationWarning onClick={navigateToTryAgain} className="w-full h-10 bg-destructive text-destructive-foreground hover:bg-destructive/90 font-bold text-xs uppercase tracking-widest" data-api-unique-id='backendpasswordresetrequestview-r0576e3e7619a23ac-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                    Retry Authorization
                                </Button>
                            </div>}
                    </CardContent>

                    {isFormVisible && <CardFooter className="p-0 border-t border-muted/50" data-api-unique-id='backendpasswordresetrequestview-r65176950318e13c7-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                            <button onClick={navigateToLogin} className="w-full py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-muted/30 hover:text-foreground flex items-center justify-center gap-2 transition-all duration-300" data-api-unique-id='backendpasswordresetrequestview-r4c82e9de000a6a34-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                                <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" data-api-unique-id='backendpasswordresetrequestview-rd2abcab064d21d0b-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                                Back to Secure Login
                            </button>
                        </CardFooter>}
                </Card>

                {/* System Footnote */}
                <div className="mt-8 flex items-center gap-4 text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest" data-api-unique-id='backendpasswordresetrequestview-r275b09c09a05449a-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                    <span className="flex items-center gap-1.5" data-api-unique-id='backendpasswordresetrequestview-r6f0990b361b7966c-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        <span className="w-1 h-1 rounded-full bg-emerald-500" data-api-unique-id='backendpasswordresetrequestview-ra6209e797106e19f-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                        Infrastructure: Online
                    </span>
                    <Separator orientation="vertical" className="h-3 bg-muted" data-api-unique-id='backendpasswordresetrequestview-r7acf2c32782c5f98-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView' />
                    <span className="flex items-center gap-1.5" data-api-unique-id='backendpasswordresetrequestview-r37bd1c0a330b967b-s245914322' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView'>
                        v2.4.0 Build
                    </span>
                </div>
            </section>
        </div>;
};