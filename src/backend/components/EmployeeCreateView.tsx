'use client';

import React from 'react';
import { ChevronRight, Save, PlusCircle, X, User, Briefcase, Wallet, Phone, ShieldCheck, Upload, Loader2, FileText, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import EditableImg from '@/@base/EditableImg';
import type { EmployeeCreateState, EmployeeCreateHandlers } from '@/backend/hooks/useEmployeeCreate';
interface Props {
  state: EmployeeCreateState;
  handlers: EmployeeCreateHandlers;
}

/**
 * EmployeeCreateView
 * A production-grade ERP interface for employee onboarding.
 * Features strict grid discipline, industrial typography, and consistent contrast.
 */
export const EmployeeCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    isFetching,
    isSaving,
    isUploading,
    form,
    shifts,
    departments
  } = state;
  const {
    handleFieldChange,
    handleImageUpload,
    handleSave,
    scrollToSection,
    handleCancel
  } = handlers;
  if (isFetching) {
    return <div className="flex h-screen w-full items-center justify-center bg-background" data-api-unique-id='employeecreateview-r197d935597fc0109-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
        <div className="flex flex-col items-center gap-4" data-api-unique-id='employeecreateview-ra081bc4e33c3bcc0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
          <Loader2 className="h-12 w-12 animate-spin text-primary" data-api-unique-id='employeecreateview-r86c2614614950310-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
          <div className="text-center" data-api-unique-id='employeecreateview-r923cd834fc96b11c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
            <p className="font-header text-lg font-bold tracking-tight text-foreground" data-api-unique-id='employeecreateview-r18197921185451b1-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Initializing ERP Module</p>
            <p className="text-sm text-muted-foreground" data-api-unique-id='employeecreateview-r6a30d9a8ce5ff64e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Synchronizing manufacturing protocols...</p>
          </div>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary selection:text-primary-foreground" data-api-unique-id='employeecreateview-r71bd4fcd6a095485-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
      {/* 1️⃣ Navigation & Actions Bar */}
      <section className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md" data-controller-name="Action Bar" data-api-unique-id='employeecreateview-r694e959d0364c46b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
        <div className="container mx-auto flex h-16 items-center justify-between px-8" data-api-unique-id='employeecreateview-rcad495958283d71c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
          <div className="flex flex-col" data-api-unique-id='employeecreateview-rc38289a84aaf7dd7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
            <nav className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeecreateview-r4329a6be9b5743d4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <span className="cursor-default" data-api-unique-id='employeecreateview-r075e1701edbf2a79-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Employee Management</span>
              <ChevronRight className="h-3 w-3" data-api-unique-id='employeecreateview-r652287b6864a4583-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
              <span className="text-primary cursor-default" data-api-unique-id='employeecreateview-r993950ea77e958ef-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Registration</span>
            </nav>
            <h1 className="font-header text-xl font-extrabold tracking-tight text-foreground" data-api-unique-id='employeecreateview-r23893cf2aed0fdce-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              Create New Personnel Record
            </h1>
          </div>

          <div className="flex items-center gap-3" data-api-unique-id='employeecreateview-rb6faa201335c9ab1-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
            <Button variant="outline" onClick={handleCancel} disabled={isSaving} className="h-9 px-4 border-border hover:bg-destructive hover:text-destructive-foreground transition-colors" data-api-unique-id='employeecreateview-re60aff79d0d961a7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <X className="mr-2 h-4 w-4" data-api-unique-id='employeecreateview-rafef42a165334e2d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
              Discard
            </Button>
            <Button variant="secondary" onClick={() => handleSave(true)} disabled={isSaving || isUploading} className="h-9 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-none" data-api-unique-id='employeecreateview-r7e2c2090a40cddcc-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <PlusCircle className="mr-2 h-4 w-4" data-api-unique-id='employeecreateview-rf9352948ef6d7082-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
              Save & Next
            </Button>
            <Button onClick={() => handleSave(false)} disabled={isSaving || isUploading} className="h-9 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all" data-api-unique-id='employeecreateview-rfc32f96faf617aa7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" data-api-unique-id='employeecreateview-r2c82211b5e123e40-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' /> : <Save className="mr-2 h-4 w-4" data-api-unique-id='employeecreateview-radb9526454754df0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />}
              Complete Registration
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Main Viewport */}
      <section className="w-full" data-controller-name="Employee Form Workspace" data-api-unique-id='employeecreateview-ree92ddf225e61e83-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
        <div className="container mx-auto flex gap-10 px-8 py-8" data-api-unique-id='employeecreateview-r424223f1e5b5cc61-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
          
          {/* Side Navigation Rails */}
          <aside className="sticky top-24 hidden h-fit w-64 flex-shrink-0 lg:block" data-api-unique-id='employeecreateview-r7b8f4e17e77c41c1-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
            <div className="space-y-1 rounded-lg border border-border bg-card p-1.5 shadow-xs" data-api-unique-id='employeecreateview-r86c5cd7bab6c2d4d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              {[{
              id: 'profile',
              label: 'Identity Profile',
              icon: User
            }, {
              id: 'employment',
              label: 'Job Assignment',
              icon: Briefcase
            }, {
              id: 'compensation',
              label: 'Financial Matrix',
              icon: Wallet
            }, {
              id: 'contact',
              label: 'Logistics Info',
              icon: Phone
            }, {
              id: 'system',
              label: 'System Access',
              icon: ShieldCheck
            }].map((item, index) => <Button key={item.id} variant="ghost" onClick={() => scrollToSection(item.id)} className="w-full justify-start h-10 px-3 font-semibold text-muted-foreground hover:bg-accent hover:text-accent-foreground" data-api-unique-id='employeecreateview-r1379c204c99c8e9c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='item'>
                  <item.icon className="mr-2.5 h-4 w-4 shrink-0" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='item' data-api-unique-id='employeecreateview-r1c61a73ebfd663af-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1' />
                  {item.label}
                </Button>)}
            </div>
            
            <div className="mt-6 rounded-md border border-border bg-muted/20 p-4" data-api-unique-id='employeecreateview-rf2d97a4cb6e64103-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <div className="flex gap-2 mb-2" data-api-unique-id='employeecreateview-r1454b18d4bf2497b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <FileText className="h-4 w-4 text-primary shrink-0" data-api-unique-id='employeecreateview-r2ff0e393621d64e3-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                <span className="text-xs font-bold uppercase tracking-widest text-foreground" data-api-unique-id='employeecreateview-rfa0f76767efde04b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Compliance Note</span>
              </div>
              <p className="text-[12px] leading-relaxed text-muted-foreground" data-api-unique-id='employeecreateview-r3d146e4158c20041-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                All data entered here must match government-issued identification for legal industrial reporting.
              </p>
            </div>
          </aside>

          {/* Form Content Body */}
          <form className="flex-1 space-y-10 pb-24" onSubmit={e => e.preventDefault()} data-api-unique-id='employeecreateview-rc78c621902765110-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
            
            {/* Identity Profile Section */}
            <Card id="profile" className="overflow-hidden border-border bg-card shadow-sm" data-api-unique-id='employeecreateview-rbfc369ee3cbced89-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='employeecreateview-r3d97cb0bf2f77b27-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <CardTitle className="font-header text-base font-bold flex items-center gap-2" data-api-unique-id='employeecreateview-r3712325fc83b6ee5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary" data-api-unique-id='employeecreateview-r1449f765a3a8429e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <User className="h-4 w-4" data-api-unique-id='employeecreateview-r840b279a65cbaf90-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  Personal Identity
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-8" data-api-unique-id='employeecreateview-r9424636f0256e709-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10" data-api-unique-id='employeecreateview-r886e24827ee245e7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="md:col-span-1" data-api-unique-id='employeecreateview-r70506caf4b58b48e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="mb-3 block text-xs font-bold uppercase tracking-tighter text-muted-foreground" data-api-unique-id='employeecreateview-r63e2e33255b23f2e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Biometric Photo</Label>
                    <div className="group relative aspect-square w-full rounded-lg border-2 border-dashed border-border bg-muted/30 transition-all hover:border-primary/50 overflow-hidden" data-api-unique-id='employeecreateview-rf219a44a57b0bdff-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      {form.profileImageUrl ? <div className="h-full w-full" data-api-unique-id='employeecreateview-r52826e13cae7d4b5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                          <EditableImg propKey="employee_profile_img" keywords={form.profileImageUrl} description="Personnel official profile" className="h-full w-full object-cover" data-api-unique-id='employeecreateview-r4de99efc8f0698df-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                        </div> : <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground" data-api-unique-id='employeecreateview-rbee776e3f8c9a971-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                          <div className="rounded-full bg-background p-3 shadow-sm group-hover:scale-110 transition-transform" data-api-unique-id='employeecreateview-r4ccd1e28b6dc3138-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                            <Upload className="h-6 w-6" data-api-unique-id='employeecreateview-r7e0c15b4e3a7b189-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-widest" data-api-unique-id='employeecreateview-r0d5e4c732944889c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Upload Portrait</span>
                        </div>}
                      <input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} className="absolute inset-0 z-10 cursor-pointer opacity-0" data-api-unique-id='employeecreateview-rdb40fd62d0d35293-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                      {isUploading && <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/80 backdrop-blur-[2px]" data-api-unique-id='employeecreateview-r97b9bc1e529a117f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                          <Loader2 className="h-6 w-6 animate-spin text-primary" data-api-unique-id='employeecreateview-rd560ba213be50871-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                        </div>}
                    </div>
                  </div>

                  <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='employeecreateview-r3fc5b45199e50a55-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <div className="space-y-2" data-api-unique-id='employeecreateview-ra2ef92808a68cd25-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-rd59470e3783d105d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Full Legal Name <span className="text-destructive" data-api-unique-id='employeecreateview-r88609a626e8c4cec-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                      <Input value={form.fullName} onChange={e => handleFieldChange('fullName', e.target.value)} placeholder="Alexander S. Pierce" className="h-10 px-4 bg-background focus:ring-2 focus:ring-primary/20" data-api-unique-id='employeecreateview-rf3176a1d667c2d3f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='employeecreateview-r1f205242f74fb043-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-re7b378f1f35d21ce-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>National Identification <span className="text-destructive" data-api-unique-id='employeecreateview-r9d20a403ca6e9984-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                      <Input value={form.nationalId} onChange={e => handleFieldChange('nationalId', e.target.value)} placeholder="ID-8802-XXXX-XXXX" className="h-10 px-4 bg-background focus:ring-2 focus:ring-primary/20" data-api-unique-id='employeecreateview-r9aca31ec34e8d3c4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Employment Details Section */}
            <Card id="employment" className="border-border bg-card shadow-sm" data-api-unique-id='employeecreateview-r8b2f064babc178fa-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='employeecreateview-ra1f5d8e4f3656d8a-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <CardTitle className="font-header text-base font-bold flex items-center gap-2" data-api-unique-id='employeecreateview-r43d9ffc3c7092e32-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary" data-api-unique-id='employeecreateview-r709004aa1aa785fb-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Briefcase className="h-4 w-4" data-api-unique-id='employeecreateview-r09c51b40c17001ef-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  Industrial Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-8" data-api-unique-id='employeecreateview-r3a8250a80f7f61d4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='employeecreateview-r1d233fd362308aed-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-r9b7122fb97ec6d49-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-re76b802da590ac29-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Business Department <span className="text-destructive" data-api-unique-id='employeecreateview-rc4eb8cf708aa79e3-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                    <Select value={form.department || ""} onValueChange={val => handleFieldChange('department', val)} data-api-unique-id='employeecreateview-r1141eb93d825ce77-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <SelectTrigger className="h-10 px-4 bg-background border-border" data-api-unique-id='employeecreateview-r307283078f8f4527-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                        <SelectValue placeholder="Select Unit" data-api-unique-id='employeecreateview-r4f86840667b5d83b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-md" data-api-unique-id='employeecreateview-rca0536fd9f7ced5b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                        {departments.map((dept, index) => <SelectItem key={dept} value={dept} className="rounded-sm cursor-pointer" data-api-unique-id='employeecreateview-r0dd10bc641f2bea0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1' data-api-bind-info={`departments-${index}-$item`} data-api-map-var-name='dept'>
                            {dept}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-rf8d298bd09859f76-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r7b9cdab3d831883f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Functional Role <span className="text-destructive" data-api-unique-id='employeecreateview-rf08beddfbc6a7eb0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                    <Input value={form.position} onChange={e => handleFieldChange('position', e.target.value)} placeholder="Assembly Lead" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-r8aa3d59033287a9c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-r75d64d411f2215db-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-rd8ac2f4e88654c5d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Effective Hire Date <span className="text-destructive" data-api-unique-id='employeecreateview-r7b85daa9641048a0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                    <Input type="date" value={form.hireDate} onChange={e => handleFieldChange('hireDate', e.target.value)} className="h-10 px-4 bg-background uppercase" data-api-unique-id='employeecreateview-rf8f0fda308e71efe-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-rd4c5adbde0a46fc1-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" data-api-unique-id='employeecreateview-r4297f39623c62724-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Clock className="h-3 w-3" data-api-unique-id='employeecreateview-r16d1f23776768d64-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' /> Shift Protocol
                    </Label>
                    <Select value={form.shiftId || ""} onValueChange={val => handleFieldChange('shiftId', val)} data-api-unique-id='employeecreateview-r704dc43f3988c8f7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <SelectTrigger className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-r16be2f7c3924275f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                        <SelectValue placeholder="Protocol" data-api-unique-id='employeecreateview-r2f3d98a73e1399ba-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-md" data-api-unique-id='employeecreateview-r1ac42e6fa4f72e5a-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                        {shifts.map((shift, index) => <SelectItem key={shift.shift_id} value={shift.shift_id} className="rounded-sm cursor-pointer" data-api-unique-id='employeecreateview-rc953374a4dfe47cb-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1'>
                            <div className="flex flex-col gap-0.5" data-api-unique-id='employeecreateview-r895df384efe411ea-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1'>
                              <span className="font-bold leading-none" data-api-unique-id='employeecreateview-r5a008f933be325b5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_name`} data-api-map-var-name='shift'>{shift.shift_name}</span>
                              <span className="text-[10px] text-muted-foreground uppercase tracking-widest" data-api-unique-id='employeecreateview-r74ac7e23fc23221b-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_time`} data-api-map-var-name='shift'>{shift.shift_time}</span>
                            </div>
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compensation Section */}
            <Card id="compensation" className="border-border bg-card shadow-sm" data-api-unique-id='employeecreateview-r4d786647b18f49aa-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='employeecreateview-r0de3105a82614945-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <CardTitle className="font-header text-base font-bold flex items-center gap-2" data-api-unique-id='employeecreateview-r10f4bf8cffcd88a5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary" data-api-unique-id='employeecreateview-r0826fd1237ea3004-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Wallet className="h-4 w-4" data-api-unique-id='employeecreateview-r0f72e9fe0c7321eb-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  Payroll Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-8" data-api-unique-id='employeecreateview-red183871440d69a5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10" data-api-unique-id='employeecreateview-r7dd29f640a6b36f5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="space-y-3" data-api-unique-id='employeecreateview-rc0a1d84496c08d02-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <div className="flex items-center justify-between" data-api-unique-id='employeecreateview-r89ff2f2ca766fe22-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-rb15f66658f711a0a-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Core Monthly Salary <span className="text-destructive" data-api-unique-id='employeecreateview-r62804465c56a299d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                      <Badge variant="outline" className="text-[10px] font-bold border-primary/20 text-primary" data-api-unique-id='employeecreateview-r53575cb44e756cc8-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>USD ($)</Badge>
                    </div>
                    <Input type="number" min="0" step="0.01" value={form.baseSalary.toString()} onChange={e => handleFieldChange('baseSalary', parseFloat(e.target.value) || 0)} className="h-10 px-4 bg-background font-mono text-lg font-medium" data-api-unique-id='employeecreateview-r066d054f080f3800-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  <div className="space-y-3" data-api-unique-id='employeecreateview-reb0542d398ff0a0f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <div className="flex items-center justify-between" data-api-unique-id='employeecreateview-r807e17c05a12441a-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r9167b416fd4f00ed-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Operational Allowances</Label>
                      <Badge variant="outline" className="text-[10px] font-bold" data-api-unique-id='employeecreateview-r9a931468b22720c6-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>USD ($)</Badge>
                    </div>
                    <Input type="number" min="0" step="0.01" value={form.allowances?.toString() || ''} onChange={e => handleFieldChange('allowances', parseFloat(e.target.value) || 0)} placeholder="0.00" className="h-10 px-4 bg-background font-mono text-lg font-medium" data-api-unique-id='employeecreateview-r76b51e9c884f044a-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information Section */}
            <Card id="contact" className="border-border bg-card shadow-sm" data-api-unique-id='employeecreateview-rcb67d8d32e161222-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='employeecreateview-ra5b38ec93ef5163c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <CardTitle className="font-header text-base font-bold flex items-center gap-2" data-api-unique-id='employeecreateview-r14f4283a3675d8a4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary" data-api-unique-id='employeecreateview-rea2855b43456c87d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Phone className="h-4 w-4" data-api-unique-id='employeecreateview-r656eda747f77e1c9-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  Communications & Logistics
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-8 space-y-8" data-api-unique-id='employeecreateview-r0fd8639ae62de2f5-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-api-unique-id='employeecreateview-r8c4d4fae4d5d0ecf-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-r1d8653a3d8b2f1ad-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r03bd88bee39ff481-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Primary Phone Line</Label>
                    <Input type="tel" value={form.phoneNumber || ''} onChange={e => handleFieldChange('phoneNumber', e.target.value)} placeholder="+X XXX-XXX-XXXX" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-rcfbac2c67f64dd08-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-rf07143f58855f5b9-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-rf56a0119572f4314-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Emergency Liaison</Label>
                    <Input value={form.emergencyContactName || ''} onChange={e => handleFieldChange('emergencyContactName', e.target.value)} placeholder="Guardian Name" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-rc7e82e071b5c6b67-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='employeecreateview-r1523a72b18c3f6c4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r7a1584b27e2780b2-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Liaison Contact</Label>
                    <Input type="tel" value={form.emergencyContactPhone || ''} onChange={e => handleFieldChange('emergencyContactPhone', e.target.value)} placeholder="+X XXX-XXX-XXXX" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-rf58f968c9f9fea63-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                </div>
                <div className="space-y-2" data-api-unique-id='employeecreateview-r1ba375f7f49b8a7f-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <Label className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" data-api-unique-id='employeecreateview-rb4549451d05a409c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <MapPin className="h-3 w-3" data-api-unique-id='employeecreateview-red22f153d12966d8-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' /> Registered Residential Address
                  </Label>
                  <Textarea value={form.address || ''} onChange={e => handleFieldChange('address', e.target.value)} placeholder="Full street address, city, state and postal code for logistics compliance" className="min-h-[100px] px-4 py-3 bg-background resize-none text-sm border-border focus:ring-primary/20" data-api-unique-id='employeecreateview-refce559b25061000-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                </div>
              </CardContent>
            </Card>

            {/* System Access Section */}
            <Card id="system" className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='employeecreateview-r2e3d42cab2847ad4-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
              <CardHeader className="border-b border-border bg-muted/30 px-6 py-4" data-api-unique-id='employeecreateview-rbfd191626fa142ed-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <CardTitle className="font-header text-base font-bold flex items-center gap-2" data-api-unique-id='employeecreateview-r90a490bc59a42935-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary" data-api-unique-id='employeecreateview-ra79552cad7c6355c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <ShieldCheck className="h-4 w-4" data-api-unique-id='employeecreateview-re33f6b3a62206cee-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                  </div>
                  Digital Infrastructure Access
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-8" data-api-unique-id='employeecreateview-rb0ddd23c70a5a5ac-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/10 p-5 shadow-xs" data-api-unique-id='employeecreateview-r92a636c8cbe2d73c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                  <div className="space-y-1" data-api-unique-id='employeecreateview-r48065b9952a706a7-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <p className="text-sm font-extrabold text-foreground" data-api-unique-id='employeecreateview-rcd162f31bcdce5b2-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Activate ERP Portal Access</p>
                    <p className="text-xs text-muted-foreground leading-relaxed" data-api-unique-id='employeecreateview-r79322c92528ab9c0-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>System will auto-generate secure login credentials for this personnel</p>
                  </div>
                  <Switch checked={form.enableSystemAccess || false} onCheckedChange={checked => handleFieldChange('enableSystemAccess', checked)} className="data-[state=checked]:bg-primary" data-api-unique-id='employeecreateview-r0a19227e72771ae2-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                </div>

                {form.enableSystemAccess && <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 animate-in fade-in slide-in-from-top-4 duration-500" data-api-unique-id='employeecreateview-re8a3fa8f2108b26e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                    <div className="space-y-2" data-api-unique-id='employeecreateview-rf522f4e08203e7be-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r0e14c6095f4c2a82-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Corporate Email Address <span className="text-destructive" data-api-unique-id='employeecreateview-r5ae4781ab2f41143-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                      <Input type="email" value={form.accountEmail || ''} onChange={e => handleFieldChange('accountEmail', e.target.value)} placeholder="ldap@enterprise.corp" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-r8a99d842774c1d3e-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                    </div>

                    <div className="space-y-2" data-api-unique-id='employeecreateview-ra31bd8342bba0d65-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Label className="text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeecreateview-r27d256cc66fb98a2-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Temporary Passphrase <span className="text-destructive" data-api-unique-id='employeecreateview-r2da64a2c8060f60c-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>*</span></Label>
                      <Input type="password" value={form.initialPassword || ''} onChange={e => handleFieldChange('initialPassword', e.target.value)} placeholder="••••••••••••" className="h-10 px-4 bg-background" data-api-unique-id='employeecreateview-r844d2a70a9f1d9b3-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                    </div>

                    <div className="sm:col-span-2 flex items-center gap-5 pt-4" data-api-unique-id='employeecreateview-r3f25271165a7b9d1-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                      <Separator className="flex-1 border-border/50" data-api-unique-id='employeecreateview-r23560f87a11de399-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                      <div className="flex items-center gap-3 px-4 py-1.5 rounded-full border border-border bg-muted/30" data-api-unique-id='employeecreateview-r64b3e927e82303df-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                        <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='employeecreateview-rdddf0a6927e27916-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>Security Tier</Label>
                        <Badge variant="secondary" className="bg-primary text-primary-foreground font-mono text-[10px] tracking-widest px-2 py-0" data-api-unique-id='employeecreateview-r783ab64cd164c09d-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView'>
                          EMPLOYEE_LVL_1
                        </Badge>
                      </div>
                      <Separator className="flex-1 border-border/50" data-api-unique-id='employeecreateview-r5f0a82c945e29e71-s2536654840' data-api-unique-page-name='src/backend/components/EmployeeCreateView' />
                    </div>
                  </div>}
              </CardContent>
            </Card>
          </form>
        </div>
      </section>
    </div>;
};