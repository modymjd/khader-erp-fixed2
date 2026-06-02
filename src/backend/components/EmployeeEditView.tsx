'use client';

import React from 'react';
import { ChevronRight, Save, XCircle, User, Building2, Wallet, PhoneCall, ShieldCheck, Clock, History, Info, AlertCircle, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import EditableImg from '@/@base/EditableImg';
import type { EmployeeEditState, EmployeeEditHandlers } from '@/backend/hooks/useEmployeeEdit';
import type { EmployeeStatus } from '@/backend/actions/EmployeeEdit';
interface Props {
  state: EmployeeEditState;
  handlers: EmployeeEditHandlers;
}
export const EmployeeEditView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    saving,
    initData,
    shifts,
    departments,
    positions,
    formData,
    selectedShift,
    statusLabels
  } = state;
  if (loading) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background" data-api-unique-id='employeeeditview-rf9f57f538deb4194-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='employeeeditview-rbc212c9ad152e223-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" data-api-unique-id='employeeeditview-r5882546b96f6fda8-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
          <div className="absolute h-6 w-6 animate-pulse rounded-full bg-primary/10" data-api-unique-id='employeeeditview-rf323ebb5d6b3bf5d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
        </div>
        <p className="mt-4 font-header text-sm font-semibold tracking-widest text-muted-foreground uppercase" data-api-unique-id='employeeeditview-rfe7de72465a03163-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          Synchronizing Industrial Records...
        </p>
      </div>;
  }
  if (!initData || !formData) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-8" data-api-unique-id='employeeeditview-rc1c1dd44b0ffde19-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
        <Alert variant="destructive" className="max-w-md border-2" data-api-unique-id='employeeeditview-rae719fdf343a3b9a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          <AlertCircle className="h-5 w-5" data-api-unique-id='employeeeditview-r94f088ce8e71dc19-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
          <AlertTitle className="font-header font-bold uppercase tracking-tight" data-api-unique-id='employeeeditview-rad06d272f0558bd0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Access Restricted</AlertTitle>
          <AlertDescription className="font-body opacity-90" data-api-unique-id='employeeeditview-r5d2409550378492a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
            The requested employee dossier is unavailable or the record identifier is invalid in the central ledger.
          </AlertDescription>
        </Alert>
        <Button variant="outline" className="mt-8 px-8 h-11 border-border bg-card hover:bg-secondary" onClick={handlers.handleBackToList} data-api-unique-id='employeeeditview-r11644f916d13714e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          Return to Registry
        </Button>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/10" data-api-unique-id='employeeeditview-rb0add889cec40f82-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
      {/* SECTION: STICKY HEADER COMMAND CENTER */}
      <section data-controller-name="Global Command Center" className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl" data-api-unique-id='employeeeditview-r063ae583be2bf5a0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
        <div className="container mx-auto px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4" data-api-unique-id='employeeeditview-r221e0d1fda8c9a29-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          <div className="flex flex-col items-start gap-1" data-api-unique-id='employeeeditview-re9f13d474696ff98-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
            <nav className="flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='employeeeditview-r9bc9c4ea935b11d9-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              <span data-api-unique-id='employeeeditview-r8eb71e175eef882b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Resources</span>
              <ChevronRight className="mx-1.5 h-3 w-3 opacity-50" data-api-unique-id='employeeeditview-r467eb3320d1a4878-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
              <span data-api-unique-id='employeeeditview-rec0a8d2d1cb751c5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Dossiers</span>
              <ChevronRight className="mx-1.5 h-3 w-3 opacity-50" data-api-unique-id='employeeeditview-r97d51c19f6dbe94c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
              <span className="text-primary/80" data-api-unique-id='employeeeditview-r55eb5b444fc1888c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Modification Phase</span>
            </nav>
            <div className="flex items-center gap-4" data-api-unique-id='employeeeditview-r6843f2018e28c68f-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              <h1 className="font-header text-2xl font-extrabold tracking-tight text-foreground line-clamp-1" data-api-unique-id='employeeeditview-rbaf8968dcf7a5949-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                {initData.employee_fullName}
              </h1>
              <Badge variant="secondary" className="font-mono text-[11px] h-6 px-2.5 border border-primary/20 bg-primary/5 text-primary" data-api-unique-id='employeeeditview-rb9855a278eb615e3-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                ID: {initData.employee_employeeCode}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto" data-api-unique-id='employeeeditview-refbf749762c02ec4-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
            <Button variant="outline" className="flex-1 sm:flex-none h-10 border-border bg-card hover:bg-secondary text-secondary-foreground transition-all active:scale-95" disabled={saving} onClick={handlers.handleDiscard} data-api-unique-id='employeeeditview-r1f2ce8fc3bc0eb14-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              <XCircle className="mr-2 h-4 w-4" data-api-unique-id='employeeeditview-r62840051ed090df9-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
              Discard
            </Button>
            <Button className="flex-1 sm:flex-none h-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all active:scale-95" disabled={saving} onClick={handlers.handleSave} data-api-unique-id='employeeeditview-r5cce85ed10c3f521-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              <Save className="mr-2 h-4 w-4" data-api-unique-id='employeeeditview-rc5c936c2a8d129b0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
              {saving ? 'Syncing...' : 'Commit Changes'}
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION: MAIN CONFIGURATION MATRIX */}
      <section data-controller-name="Employee Data Configuration" className="w-full" data-api-unique-id='employeeeditview-r7207f6eb21e410fb-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='employeeeditview-r1a0a887f21c07b58-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          <form className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='employeeeditview-r7bd952e3600cfd02-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
            
            {/* LEFT COLUMN: CORE IDENTITY & ASSIGNMENT */}
            <div className="lg:col-span-8 space-y-8" data-api-unique-id='employeeeditview-r40179fea3f42f855-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              
              {/* CARD: PERSONAL IDENTITY */}
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='employeeeditview-r300b61c16910a25e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-rd924bca7db4d0540-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-rdb5c8a3a8bca8f6c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <User className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-rf413d9d1cf2d233d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-r2882dc5e5788d277-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Identity Parameters</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='employeeeditview-ra7079b0a69fbf271-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex flex-col md:flex-row gap-10" data-api-unique-id='employeeeditview-r49a6f431d9fed2e0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="w-full md:w-44 space-y-4 flex-shrink-0" data-api-unique-id='employeeeditview-rde9873145b7e3331-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <div className="aspect-[4/5] w-full rounded-md border border-border overflow-hidden bg-muted/10 relative group ring-1 ring-border/50 ring-offset-2" data-api-unique-id='employeeeditview-r8a16b1a259f43cf7-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <EditableImg propKey="employee_profile_preview" keywords={formData.employee_profileImageUrl || "industrial portrait"} description={`${formData.employee_fullName} primary portrait`} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500 ease-in-out" data-api-unique-id='employeeeditview-r37776c4cb68c234c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                      <div className="space-y-2" data-api-unique-id='employeeeditview-rcbf78720c47134c8-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80" data-api-unique-id='employeeeditview-r6d49993826017772-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Digital Artifact</Label>
                        <Input type="file" accept="image/*" disabled={saving} className="text-xs h-9 px-2 cursor-pointer border-dashed bg-muted/5 file:bg-primary file:text-primary-foreground file:text-[10px] file:uppercase file:font-bold file:border-0" onChange={handlers.handleImageUpload} data-api-unique-id='employeeeditview-r36087274c99795d5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                    </div>

                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6" data-api-unique-id='employeeeditview-rbd59e1e18d1134b8-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <div className="space-y-2.5" data-api-unique-id='employeeeditview-r6424f8bcf142baf2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-ra8cb084122f4553a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Full Legal Designation</Label>
                        <Input className="h-10 px-4 bg-background border-input focus:ring-2 focus:ring-primary/20" value={formData.employee_fullName} disabled={saving} onChange={e => handlers.handleFieldChange('employee_fullName', e.target.value)} data-api-unique-id='employeeeditview-r320225b2f164a8a5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                      <div className="space-y-2.5" data-api-unique-id='employeeeditview-rc98b969d12f88a16-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r1c505a7d37f7aa22-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>National Identifier</Label>
                        <Input className="h-10 px-4 bg-background border-input font-mono text-sm uppercase" value={formData.employee_nationalId} disabled={saving} onChange={e => handlers.handleFieldChange('employee_nationalId', e.target.value)} data-api-unique-id='employeeeditview-rd33323e0d954364b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                      <div className="space-y-2.5" data-api-unique-id='employeeeditview-r84db754628b00537-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r255ee6b5cd3df608-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Communication Terminal</Label>
                        <Input className="h-10 px-4 bg-background border-input" value={formData.employee_phoneNumber || ''} disabled={saving} placeholder="+000 0000 000" onChange={e => handlers.handleFieldChange('employee_phoneNumber', e.target.value)} data-api-unique-id='employeeeditview-rcf43d34406acfcc9-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                      <div className="md:col-span-2 space-y-2.5" data-api-unique-id='employeeeditview-rbb1df472231b0cb7-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r7e6b1560801b6d5d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Geographic Coordinates (Address)</Label>
                        <Textarea className="min-h-[100px] px-4 py-3 bg-background border-input resize-none" value={formData.employee_address || ''} disabled={saving} onChange={e => handlers.handleFieldChange('employee_address', e.target.value)} data-api-unique-id='employeeeditview-ra1538be208b5bab2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CARD: CORPORATE HIERARCHY */}
              <Card className="border-border shadow-xs" data-api-unique-id='employeeeditview-ra7c17bc2490da07d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-rf63185145e0e21fb-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-rb4fcee5be88f8f3f-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Building2 className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-r0e5c52e260e4cec4-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-r4b0e59354c1ef2ec-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Organizational Placement</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='employeeeditview-r7f16fb01135be459-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-rd07d2e4d295db8f2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-re9760ff71e9d2e4f-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Internal Access Code</Label>
                    <Input className="h-10 px-4 bg-background border-input font-mono" value={formData.employee_employeeCode} disabled={saving} onChange={e => handlers.handleFieldChange('employee_employeeCode', e.target.value)} data-api-unique-id='employeeeditview-r21acc19793b0b68a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-r6603e20583c9bc2b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r0e206cbbed066d3c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Hire Date (Induction)</Label>
                    <Input type="date" className="h-10 px-4 bg-background border-input" value={formData.employee_hireDate} disabled={saving} onChange={e => handlers.handleFieldChange('employee_hireDate', e.target.value)} data-api-unique-id='employeeeditview-rb6f9185c99177d7b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-r60c01d33ac91de38-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r15a68423067e595d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Departmental Sector</Label>
                    <Select value={formData.employee_department} disabled={saving} onValueChange={v => handlers.handleFieldChange('employee_department', v)} data-api-unique-id='employeeeditview-rcecbdbaccb08d8e2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <SelectTrigger className="h-10 px-4 bg-background border-input" data-api-unique-id='employeeeditview-r62fc019fcf5eaf6d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <SelectValue placeholder="Assign Sector" data-api-unique-id='employeeeditview-rdce0823345bcfaad-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='employeeeditview-re55332040d72fcab-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        {departments.map((d, index) => <SelectItem key={d} value={d} className="rounded-none py-2.5" data-api-unique-id='employeeeditview-r5ee46e23c5d16e30-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' data-api-in-loop='1' data-api-bind-info={`departments-${index}-$item`} data-api-map-var-name='d'>{d}</SelectItem>)}
                        {!departments.includes(formData.employee_department) && formData.employee_department && <SelectItem value={formData.employee_department} className="rounded-none py-2.5" data-api-unique-id='employeeeditview-r0c227b86b2e61542-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{formData.employee_department}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-rac63c7ca0c1bf80c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r94aad70100fc32a2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Functional Rank</Label>
                    <Select value={formData.employee_position} disabled={saving} onValueChange={v => handlers.handleFieldChange('employee_position', v)} data-api-unique-id='employeeeditview-rbf08a2a1f640276d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <SelectTrigger className="h-10 px-4 bg-background border-input" data-api-unique-id='employeeeditview-r62bfbb3e8e5fb4a0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <SelectValue placeholder="Assign Rank" data-api-unique-id='employeeeditview-r02954650f8b2a4bd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='employeeeditview-r6d24086551439c6a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        {positions.map((p, index) => <SelectItem key={p} value={p} className="rounded-none py-2.5" data-api-unique-id='employeeeditview-rd9a83a64ccf69066-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' data-api-in-loop='1' data-api-bind-info={`positions-${index}-$item`} data-api-map-var-name='p'>{p}</SelectItem>)}
                        {!positions.includes(formData.employee_position) && formData.employee_position && <SelectItem value={formData.employee_position} className="rounded-none py-2.5" data-api-unique-id='employeeeditview-r1678760aece27a4e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{formData.employee_position}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* CARD: PAYROLL & EMERGENCY */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='employeeeditview-r7eb228a932436312-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <Card className="border-border shadow-xs" data-api-unique-id='employeeeditview-rbce2e67b95dd70a5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-rde0dc4921587684b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-r839fe70a27f57be5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <Wallet className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-rbbf8c247a51746c4-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-rd869edd97a21e1fc-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Payroll Config</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6" data-api-unique-id='employeeeditview-r6cd415378bbe6a14-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="space-y-4" data-api-unique-id='employeeeditview-r1aa8101df792a463-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <div className="space-y-2" data-api-unique-id='employeeeditview-r66d072b0320764aa-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-rb57bcba0c8630549-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Base Compensation</Label>
                        <div className="relative group" data-api-unique-id='employeeeditview-r3cdfeed350e56c73-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground/60 pointer-events-none text-xs font-mono" data-api-unique-id='employeeeditview-ra3ad8d2f5c0ce699-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>$</div>
                          <Input type="number" className="h-10 pl-10 bg-background border-input font-mono" value={formData.employee_baseSalary} disabled={saving} onChange={e => handlers.handleFieldChange('employee_baseSalary', Number(e.target.value))} data-api-unique-id='employeeeditview-r60a7179cca418284-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                        </div>
                      </div>
                      <div className="space-y-2" data-api-unique-id='employeeeditview-rcc2dcbc9ee1d2fba-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r1c01b8db6e4509d4-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Allowances Total</Label>
                        <div className="relative group" data-api-unique-id='employeeeditview-rad98d19fc69f3f12-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground/60 pointer-events-none text-xs font-mono" data-api-unique-id='employeeeditview-r1004e57dec17ee43-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>$</div>
                          <Input type="number" className="h-10 pl-10 bg-background border-input font-mono" value={formData.employee_allowances} disabled={saving} onChange={e => handlers.handleFieldChange('employee_allowances', Number(e.target.value))} data-api-unique-id='employeeeditview-radebf1c26112c5dc-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border shadow-xs" data-api-unique-id='employeeeditview-rb82c946b963abc62-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-r9d3f2ea81bb95c6a-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-r1878a85d28ce0c19-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <PhoneCall className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-r1e6addffc23a0679-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-r3f1dac0feb5d89a0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Emergency Protocol</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6" data-api-unique-id='employeeeditview-rd9825ed408346767-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="space-y-4" data-api-unique-id='employeeeditview-r8963fc4bc300be86-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <div className="space-y-2" data-api-unique-id='employeeeditview-rdc573d7a03ca610f-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r584b646f11d31bf6-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Primary Guardian Contact</Label>
                        <Input className="h-10 bg-background border-input" value={formData.employee_emergencyContactName || ''} disabled={saving} placeholder="Legal Name" onChange={e => handlers.handleFieldChange('employee_emergencyContactName', e.target.value)} data-api-unique-id='employeeeditview-r0f0b623c6e7724e0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                      <div className="space-y-2" data-api-unique-id='employeeeditview-r4965c235ef040d7b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-re437200d74ece7d6-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Crisis Response Line</Label>
                        <Input className="h-10 bg-background border-input font-mono" value={formData.employee_emergencyContactPhone || ''} disabled={saving} placeholder="+0 000 000" onChange={e => handlers.handleFieldChange('employee_emergencyContactPhone', e.target.value)} data-api-unique-id='employeeeditview-r2c0aed2709468e6c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* RIGHT COLUMN: OPERATIONAL CONTROLS & AUDIT */}
            <div className="lg:col-span-4 space-y-8" data-api-unique-id='employeeeditview-r8f463ca53943d249-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              
              {/* CARD: EMPLOYMENT STATUS */}
              <Card className="border-border shadow-xs bg-muted/5" data-api-unique-id='employeeeditview-rf41c0b24687cbc1c-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-rae95853c9cbbdbe4-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-refbc3678de87e847-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <ShieldCheck className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-r39b136259d2d2cf0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-r88b690ab22edc26f-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>System Status</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='employeeeditview-r56d12f148857f511-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center justify-between p-4 bg-background border border-border/80 rounded-sm ring-1 ring-border/20" data-api-unique-id='employeeeditview-r8631ffaa2a5df349-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-rc937eb80acc531bd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Current State</span>
                    <Badge className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors h-7 px-4 text-[10px] font-black uppercase" data-api-unique-id='employeeeditview-r23298d077b92f0b9-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      {statusLabels[initData.employee_status]}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-rb982982f7827cdce-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-raac224a79fb32c6e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>State Transition</Label>
                    <Select value={formData.employee_status} disabled={saving} onValueChange={v => handlers.handleFieldChange('employee_status', v as EmployeeStatus)} data-api-unique-id='employeeeditview-rbc760fac0561a4ff-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <SelectTrigger className="h-10 bg-background border-input font-semibold" data-api-unique-id='employeeeditview-r9061fa1d72e4ecb0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <SelectValue placeholder="Select New State" data-api-unique-id='employeeeditview-r6fecfd5f70820da8-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='employeeeditview-raee42372f7fb61bf-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        {(Object.keys(statusLabels) as EmployeeStatus[]).map((key, index) => <SelectItem key={key} value={key} className="rounded-none py-2.5 font-medium" data-api-unique-id='employeeeditview-re5310f2c1883e7c0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' data-api-in-loop='1'>{statusLabels[key]}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* CARD: SCHEDULE MATRIX */}
              <Card className="border-border shadow-xs" data-api-unique-id='employeeeditview-ref3fada8216d4c36-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/20" data-api-unique-id='employeeeditview-rdad1d94e52ecf7b2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-ra59dc7b922a97bbd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Clock className="h-5 w-5 text-primary/70" data-api-unique-id='employeeeditview-r2696d544431c24be-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='employeeeditview-r1ed44ce58b6c4977-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Temporal Assignment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='employeeeditview-r128c818016f469c0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-r6a414bede85d0a07-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r359d908b3ab5a608-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Assigned Operational Shift</Label>
                    <Select value={formData.employee_shiftId || "NONE"} disabled={saving} onValueChange={v => handlers.handleFieldChange('employee_shiftId', v === "NONE" ? null : v)} data-api-unique-id='employeeeditview-r8a608c117da92865-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <SelectTrigger className="h-10 bg-background border-input" data-api-unique-id='employeeeditview-r079b3244bd88792b-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <SelectValue placeholder="Select Shift Cycle" data-api-unique-id='employeeeditview-r8698da3682d447cd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id='employeeeditview-r95bd5e7fcabfdd64-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <SelectItem value="NONE" className="rounded-none py-2.5 italic text-muted-foreground" data-api-unique-id='employeeeditview-r02b9aec684b72a3e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Unassigned / No Active Shift</SelectItem>
                        {shifts.map((s, index) => <SelectItem key={s.shift_id} value={s.shift_id} className="rounded-none py-2.5" data-api-unique-id='employeeeditview-ra0f9d8ccc12f3668-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_name`} data-api-map-var-name='s'>{s.shift_name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedShift ? <div className="p-4 bg-muted/30 border border-border/60 rounded-sm space-y-3 font-mono text-[11px] leading-relaxed" data-api-unique-id='employeeeditview-r05d8face4ccbc54d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <div className="flex justify-between items-center pb-2 border-b border-border/40" data-api-unique-id='employeeeditview-re3367b0629813162-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <span className="text-muted-foreground uppercase tracking-tighter" data-api-unique-id='employeeeditview-r6df32cedb1c7f608-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Inbound Trigger</span>
                        <span className="text-foreground font-bold" data-api-unique-id='employeeeditview-rea5c47be00e71f27-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{selectedShift.shift_startTime}</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-border/40" data-api-unique-id='employeeeditview-r4dc85721176682a2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <span className="text-muted-foreground uppercase tracking-tighter" data-api-unique-id='employeeeditview-r0c17a2755f79d1f2-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Outbound Limit</span>
                        <span className="text-foreground font-bold" data-api-unique-id='employeeeditview-r4cdb657eaee18376-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{selectedShift.shift_endTime}</span>
                      </div>
                      <div className="flex justify-between items-center" data-api-unique-id='employeeeditview-r2eacd83df9ae2367-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <span className="text-muted-foreground uppercase tracking-tighter" data-api-unique-id='employeeeditview-ra0bf4d8efbedb36e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Duty Hours</span>
                        <span className="text-primary font-black" data-api-unique-id='employeeeditview-r0b5c40e400d5a12e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{selectedShift.shift_workingHours} HR</span>
                      </div>
                    </div> : <Alert className="bg-destructive/5 border-destructive/20 py-3 rounded-sm" data-api-unique-id='employeeeditview-r164c530e0a96ff2e-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <AlertCircle className="h-4 w-4 text-destructive/60" data-api-unique-id='employeeeditview-r0de91053540b4fbe-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                      <AlertDescription className="text-[10px] font-bold uppercase text-destructive/70 tracking-tight" data-api-unique-id='employeeeditview-rc1b66d6b62d804dd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        Shift logic inactive. Attendance validation disabled.
                      </AlertDescription>
                    </Alert>}

                  <div className="space-y-2.5" data-api-unique-id='employeeeditview-rba4f05eb0927f4fb-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='employeeeditview-r879865bb9382e0bd-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Activation Threshold Date</Label>
                    <Input type="date" className="h-10 bg-background border-input" value={formData.shift_effectiveDate || ''} disabled={saving} onChange={e => handlers.handleFieldChange('shift_effectiveDate', e.target.value || null)} data-api-unique-id='employeeeditview-ra0becdaa413b86ce-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                  </div>
                </CardContent>
              </Card>

              {/* CARD: AUDIT & CREDENTIALS */}
              <Card className="border-border shadow-xs border-l-4 border-l-primary/30" data-api-unique-id='employeeeditview-rd377c7fb97e1cc24-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                <CardHeader className="py-4 px-6 bg-muted/10" data-api-unique-id='employeeeditview-r397aac38d07c1f58-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='employeeeditview-r597ae451c67ac4a7-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <History className="h-5 w-5 text-muted-foreground/60" data-api-unique-id='employeeeditview-r355cfd7aa0f259d1-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-wider text-muted-foreground/80" data-api-unique-id='employeeeditview-rbaffe8c1f5997a22-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Audit Repository</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-6 pb-6 pt-2 space-y-5" data-api-unique-id='employeeeditview-r17aa7719ab919960-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                  <div className="flex items-center justify-between text-[11px] pb-4 border-b border-border/50" data-api-unique-id='employeeeditview-r460ffa9f57a79332-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <span className="text-muted-foreground font-bold uppercase tracking-tight" data-api-unique-id='employeeeditview-r9f0ff5b3ecc66113-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>System Link</span>
                    {initData.has_linked_user ? <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-[9px] h-5" data-api-unique-id='employeeeditview-r621a9fa5519ada08-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>AUTHENTICATED</Badge> : <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-[9px] h-5" data-api-unique-id='employeeeditview-r8ed42f9484e2a451-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>UNLINKED</Badge>}
                  </div>
                  
                  <div className="space-y-4 font-mono text-[10px]" data-api-unique-id='employeeeditview-r8dc6be77f05073b3-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                    <div className="flex justify-between text-muted-foreground" data-api-unique-id='employeeeditview-rce959f6755237f39-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <span className="uppercase" data-api-unique-id='employeeeditview-r41475f97356846ba-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Initialized At</span>
                      <span className="text-foreground" data-api-unique-id='employeeeditview-rb5167732d595ff09-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{new Date(initData.employee_createdAt).toLocaleDateString('en-GB')} {new Date(initData.employee_createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground" data-api-unique-id='employeeeditview-r278868263d34f4f5-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                      <span className="uppercase" data-api-unique-id='employeeeditview-r5f233b46ca300850-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>Last Delta Sync</span>
                      <span className="text-foreground font-bold" data-api-unique-id='employeeeditview-rb5ced36979ef16a1-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{new Date(initData.employee_updatedAt).toLocaleDateString('en-GB')} {new Date(initData.employee_updatedAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col items-center gap-3 border-t border-border/50" data-api-unique-id='employeeeditview-r4ef06ed146497419-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                     <div className="w-full flex justify-between items-center" data-api-unique-id='employeeeditview-rc10b70fc0a3f7a75-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='employeeeditview-r13d4a809ad815fb0-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>QR Manifest</span>
                        <span className="font-mono text-xs font-black text-primary bg-primary/5 px-2 py-0.5 rounded-sm" data-api-unique-id='employeeeditview-rf07ed63dc2d4aaaf-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>{initData.employee_qrCode}</span>
                     </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>

      {/* FLOATING SYSTEM NOTIFICATION */}
      <section data-controller-name="Contextual Alert Provider" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] w-full max-w-xl px-4" data-api-unique-id='employeeeditview-rabd75c71dbf5f1b3-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
        <Alert className="bg-primary/95 text-primary-foreground border-none shadow-2xl backdrop-blur-md py-3 px-6 rounded-full flex items-center justify-between gap-4" data-api-unique-id='employeeeditview-r622881ee9b01b902-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
          <div className="flex items-center gap-3" data-api-unique-id='employeeeditview-r8c68dcf7520a6ab6-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
            <Info className="h-4 w-4 shrink-0" data-api-unique-id='employeeeditview-rd4c9c558631b9c1d-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] line-clamp-1" data-api-unique-id='employeeeditview-r9839675babd623e3-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView'>
              Live modification phase active for system node: {initData.employee_employeeCode}
            </span>
          </div>
          <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" data-api-unique-id='employeeeditview-rfdffc533e13415d8-s1276899447' data-api-unique-page-name='src/backend/components/EmployeeEditView' />
        </Alert>
      </section>
    </div>;
};