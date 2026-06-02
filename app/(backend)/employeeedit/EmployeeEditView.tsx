'use client'

import React from 'react'
import { 
  ChevronRight, 
  Save, 
  XCircle, 
  User, 
  Building2, 
  Wallet, 
  PhoneCall, 
  ShieldCheck, 
  Clock, 
  History, 
  Info,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import EditableImg from '@/@base/EditableImg'
import type { EmployeeEditState, EmployeeEditHandlers } from '@/backend/hooks/useEmployeeEdit'
import type { EmployeeStatus } from '@/backend/actions/EmployeeEdit'

interface Props {
  state: EmployeeEditState
  handlers: EmployeeEditHandlers
}

export const EmployeeEditView = ({ state, handlers }: Props) => {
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
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="font-body text-muted-foreground animate-pulse">Initializing Industrial Ledger...</p>
        </div>
      </div>
    );
  }

  if (!initData || !formData) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-8">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>The requested employee record could not be retrieved or no longer exists.</AlertDescription>
        </Alert>
        <Button variant="outline" className="mt-6" onClick={handlers.handleBackToList}>
          Return to Directory
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground pb-20">
      {/* 1. Page Header Area (Sticky) */}
      <section data-controller-name="Global Command Center" className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <nav className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              <span>Human Resources</span>
              <ChevronRight className="mx-1 h-3 w-3" />
              <span>Employee Directory</span>
              <ChevronRight className="mx-1 h-3 w-3" />
              <span className="text-foreground">Edit Record</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
                {initData.employee_fullName}
              </h1>
              <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary">
                {initData.employee_employeeCode}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border"
              disabled={saving} 
              onClick={handlers.handleDiscard}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Discard Changes
            </Button>
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
              disabled={saving} 
              onClick={handlers.handleSave}
            >
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Layout Grid */}
      <section data-controller-name="Employee Configuration Matrix" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <form className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* 2.1. Left Column: Core Data Modules */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Module A: Personal Identity Matrix */}
              <Card className="bg-card border-border shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide">Personal Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Image Configuration Zone */}
                    <div className="w-full md:w-48 space-y-3">
                      <div className="aspect-square w-full rounded-lg border-2 border-dashed border-border overflow-hidden bg-muted/20 relative group">
                        <EditableImg 
                          propKey="employee_profile_preview"
                          keywords={formData.employee_profileImageUrl || "employee avatar"}
                          description={`${formData.employee_fullName} profile photo`}
                          className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs uppercase text-muted-foreground">Profile Image</Label>
                        <Input 
                          type="file" 
                          accept="image/*" 
                          disabled={saving} 
                          className="text-xs h-9 cursor-pointer file:mr-2 file:py-0 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                          onChange={handlers.handleImageUpload} 
                        />
                      </div>
                    </div>

                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-tight text-muted-foreground">Full Name</Label>
                        <Input 
                          className="bg-background border-input focus:ring-primary h-10 px-3"
                          value={formData.employee_fullName} 
                          disabled={saving}
                          placeholder="Legal full name"
                          onChange={e => handlers.handleFieldChange('employee_fullName', e.target.value)} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-tight text-muted-foreground">National ID</Label>
                        <Input 
                          className="bg-background border-input focus:ring-primary h-10 px-3 font-mono"
                          value={formData.employee_nationalId} 
                          disabled={saving}
                          placeholder="ID / Passport Number"
                          onChange={e => handlers.handleFieldChange('employee_nationalId', e.target.value)} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-tight text-muted-foreground">Phone Number</Label>
                        <Input 
                          className="bg-background border-input focus:ring-primary h-10 px-3"
                          value={formData.employee_phoneNumber || ''} 
                          disabled={saving}
                          placeholder="+X XXX XXX XXXX"
                          onChange={e => handlers.handleFieldChange('employee_phoneNumber', e.target.value)} 
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label className="text-xs uppercase tracking-tight text-muted-foreground">Physical Address</Label>
                        <Textarea 
                          className="bg-background border-input focus:ring-primary min-h-[80px] px-3 py-2 resize-none"
                          value={formData.employee_address || ''} 
                          disabled={saving}
                          placeholder="Residential address"
                          onChange={e => handlers.handleFieldChange('employee_address', e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Module B: Organizational Placement */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide">Corporate Assignment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Employee Code</Label>
                    <Input 
                      className="bg-background border-input focus:ring-primary h-10 px-3 font-mono"
                      value={formData.employee_employeeCode} 
                      disabled={saving}
                      onChange={e => handlers.handleFieldChange('employee_employeeCode', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Hire Date</Label>
                    <Input 
                      type="date" 
                      className="bg-background border-input focus:ring-primary h-10 px-3"
                      value={formData.employee_hireDate} 
                      disabled={saving}
                      onChange={e => handlers.handleFieldChange('employee_hireDate', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Department</Label>
                    <Select 
                      value={formData.employee_department} 
                      disabled={saving}
                      onValueChange={v => handlers.handleFieldChange('employee_department', v)}
                    >
                      <SelectTrigger className="bg-background border-input h-10 px-3 rounded-md">
                        <SelectValue placeholder="Select Department" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border bg-popover shadow-md">
                        {departments.map(d => (
                          <SelectItem key={d} value={d} className="rounded-md">{d}</SelectItem>
                        ))}
                        {!departments.includes(formData.employee_department) && formData.employee_department && (
                          <SelectItem value={formData.employee_department} className="rounded-md">{formData.employee_department}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Position</Label>
                    <Select 
                      value={formData.employee_position} 
                      disabled={saving}
                      onValueChange={v => handlers.handleFieldChange('employee_position', v)}
                    >
                      <SelectTrigger className="bg-background border-input h-10 px-3 rounded-md">
                        <SelectValue placeholder="Select Position" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border bg-popover shadow-md">
                        {positions.map(p => (
                          <SelectItem key={p} value={p} className="rounded-md">{p}</SelectItem>
                        ))}
                        {!positions.includes(formData.employee_position) && formData.employee_position && (
                          <SelectItem value={formData.employee_position} className="rounded-md">{formData.employee_position}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Module C: Compensation Parameters */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide">Payroll Configuration</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <Alert className="bg-info/10 border-info/20 text-info-foreground border">
                    <Info className="h-4 w-4" />
                    <AlertTitle className="text-xs font-bold uppercase tracking-wider text-info">System Policy</AlertTitle>
                    <AlertDescription className="text-sm">
                      Salary changes apply to future payroll and attendance calculations unless an effective date is specified.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-tight text-muted-foreground">Base Salary</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-mono">$</span>
                        <Input 
                          type="number" 
                          className="bg-background border-input focus:ring-primary h-10 pl-8 pr-3 font-mono"
                          value={formData.employee_baseSalary} 
                          disabled={saving}
                          onChange={e => handlers.handleFieldChange('employee_baseSalary', Number(e.target.value))} 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-tight text-muted-foreground">Allowances</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-mono">$</span>
                        <Input 
                          type="number" 
                          className="bg-background border-input focus:ring-primary h-10 pl-8 pr-3 font-mono"
                          value={formData.employee_allowances} 
                          disabled={saving}
                          onChange={e => handlers.handleFieldChange('employee_allowances', Number(e.target.value))} 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-tight text-muted-foreground">Effective Date</Label>
                      <Input 
                        type="date" 
                        className="bg-background border-input focus:ring-primary h-10 px-3"
                        value={formData.salary_effectiveDate || ''} 
                        disabled={saving}
                        onChange={e => handlers.handleFieldChange('salary_effectiveDate', e.target.value || null)} 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Module D: Emergency Protocol */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <PhoneCall className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide">Emergency Protocol</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Primary Contact Name</Label>
                    <Input 
                      className="bg-background border-input focus:ring-primary h-10 px-3"
                      value={formData.employee_emergencyContactName || ''} 
                      disabled={saving}
                      placeholder="Full Name"
                      onChange={e => handlers.handleFieldChange('employee_emergencyContactName', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Emergency Phone</Label>
                    <Input 
                      className="bg-background border-input focus:ring-primary h-10 px-3"
                      value={formData.employee_emergencyContactPhone || ''} 
                      disabled={saving}
                      placeholder="+X XXX XXX XXXX"
                      onChange={e => handlers.handleFieldChange('employee_emergencyContactPhone', e.target.value)} 
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 2.2. Right Column: Operational Controls & Meta */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Module E: Employment Status Control */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide text-foreground">Operational Status</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/20 border border-border rounded-lg">
                    <span className="text-xs uppercase text-muted-foreground font-semibold">Current State</span>
                    <Badge className="bg-primary text-primary-foreground font-semibold px-3">
                      {statusLabels[initData.employee_status]}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Transition to New Status</Label>
                    <Select 
                      value={formData.employee_status} 
                      disabled={saving}
                      onValueChange={v => handlers.handleFieldChange('employee_status', v as EmployeeStatus)}
                    >
                      <SelectTrigger className="bg-background border-input h-10 px-3 rounded-md">
                        <SelectValue placeholder="Update Status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border bg-popover shadow-md">
                        {(Object.keys(statusLabels) as EmployeeStatus[]).map(key => (
                          <SelectItem key={key} value={key} className="rounded-md">{statusLabels[key]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Module F: Shift & Attendance Assignment */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide text-foreground">Schedule Configuration</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-5">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Assigned Shift</Label>
                    <Select 
                      value={formData.employee_shiftId || "NONE"} 
                      disabled={saving}
                      onValueChange={v => handlers.handleFieldChange('employee_shiftId', v === "NONE" ? null : v)}
                    >
                      <SelectTrigger className="bg-background border-input h-10 px-3 rounded-md">
                        <SelectValue placeholder="Assign Working Shift" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md border-border bg-popover shadow-md">
                        <SelectItem value="NONE" className="rounded-md italic text-muted-foreground">No Active Shift</SelectItem>
                        {shifts.map(s => (
                          <SelectItem key={s.shift_id} value={s.shift_id} className="rounded-md">
                            {s.shift_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedShift ? (
                    <div className="p-4 bg-muted/40 rounded-lg border border-border space-y-2 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Inbound:</span>
                        <span className="text-foreground font-semibold">{selectedShift.shift_startTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Outbound:</span>
                        <span className="text-foreground font-semibold">{selectedShift.shift_endTime}</span>
                      </div>
                      <div className="pt-2 mt-2 border-t border-border flex justify-between">
                        <span className="text-muted-foreground">Cycle Duration:</span>
                        <span className="text-primary font-bold">{selectedShift.shift_workingHours} Hrs</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center justify-center">
                      <span className="text-xs text-destructive-foreground font-semibold">No shift assignment detected.</span>
                    </div>
                  )}

                  <Alert className="bg-warning/10 border-warning/20 text-warning-foreground border py-3">
                    <Info className="h-4 w-4 text-warning" />
                    <AlertDescription className="text-[11px] leading-tight opacity-90">
                      Attendance calculations are reactive to shift changes. Ensure effective date is correct.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-tight text-muted-foreground">Activation Date</Label>
                    <Input 
                      type="date" 
                      className="bg-background border-input focus:ring-primary h-10 px-3"
                      value={formData.shift_effectiveDate || ''} 
                      disabled={saving}
                      onChange={e => handlers.handleFieldChange('shift_effectiveDate', e.target.value || null)} 
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Module G: System Credentials & Artifacts */}
              <Card className="bg-card border-border shadow-xs">
                <CardHeader className="border-b border-border py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide text-foreground">System Identity</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">User Linking Status:</span>
                    {initData.has_linked_user ? (
                      <Badge variant="outline" className="text-success border-success/30 bg-success/5">Linked</Badge>
                    ) : (
                      <Badge variant="outline" className="text-warning border-warning/30 bg-warning/5">Not Linked</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">QR Provisioning:</span>
                    <span className="font-mono text-primary font-bold">{initData.employee_qrCode}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Module H: Audit Metadata */}
              <Card className="bg-card border-border shadow-xs border-l-4 border-l-primary/50">
                <CardHeader className="py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <History className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="font-header text-lg uppercase tracking-wide text-muted-foreground">Audit Log</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-6 pb-6 pt-2 space-y-3 font-mono text-[11px]">
                  <div className="flex justify-between border-b border-border/50 pb-2">
                    <span className="text-muted-foreground uppercase">Initial Record:</span>
                    <span className="text-foreground">{new Date(initData.employee_createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase">Last Modification:</span>
                    <span className="text-foreground font-bold">{new Date(initData.employee_updatedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

          </form>
        </div>
      </section>
    </div>
  );
}
