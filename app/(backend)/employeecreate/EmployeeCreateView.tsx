'use client'

import React from 'react'
import {
  ChevronRight,
  Save,
  PlusCircle,
  X,
  User,
  Briefcase,
  Wallet,
  Phone,
  ShieldCheck,
  Upload,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import EditableImg from '@/@base/EditableImg'
import type { EmployeeCreateState, EmployeeCreateHandlers } from '@/backend/hooks/useEmployeeCreate'

interface Props {
  state: EmployeeCreateState
  handlers: EmployeeCreateHandlers
}

export const EmployeeCreateView = ({ state, handlers }: Props) => {
  const { isFetching, isSaving, isUploading, form, shifts, departments } = state
  const { handleFieldChange, handleImageUpload, handleSave, scrollToSection, handleCancel } = handlers

  if (isFetching) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="font-header text-lg font-semibold text-muted-foreground">Initializing ERP Module...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1️⃣ Sticky Header Area */}
      <section 
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md"
        data-controller-name="Action Bar"
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-8">
          <div className="flex flex-col">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Employee Management</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary">Create Employee</span>
            </nav>
            <h1 className="font-header text-xl font-bold tracking-tight">Register New Employee</h1>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={handleCancel} 
              disabled={isSaving}
              className="h-9 px-4 hover:bg-destructive hover:text-destructive-foreground"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => handleSave(true)} 
              disabled={isSaving || isUploading}
              className="h-9 px-4 bg-secondary text-secondary-foreground hover:bg-accent"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Save & Create Another
            </Button>
            <Button 
              onClick={() => handleSave(false)} 
              disabled={isSaving || isUploading}
              className="h-9 px-4 bg-primary text-primary-foreground hover:opacity-90"
            >
              {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
              Save Employee & Generate Profile
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Main Content Area */}
      <section className="w-full bg-background" data-controller-name="Employee Form Container">
        <div className="container mx-auto flex gap-8 px-8 py-8">
          
          {/* Left Sidebar Navigation */}
          <aside className="sticky top-24 hidden h-fit w-64 flex-shrink-0 lg:block">
            <div className="rounded-lg border border-border bg-card p-2">
              <nav className="space-y-1">
                {[
                  { id: 'profile', label: 'Profile & Identity', icon: User },
                  { id: 'employment', label: 'Employment Details', icon: Briefcase },
                  { id: 'compensation', label: 'Compensation', icon: Wallet },
                  { id: 'contact', label: 'Contact Information', icon: Phone },
                  { id: 'system', label: 'System Access', icon: ShieldCheck },
                ].map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => scrollToSection(item.id)}
                    className="w-full justify-start font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Button>
                ))}
              </nav>
            </div>
            <div className="mt-6 rounded-lg bg-muted/30 p-4 border border-border/50">
              <p className="text-xs leading-relaxed text-muted-foreground">
                <span className="font-bold text-primary">Note:</span> Fields marked with * are mandatory for compliance in industrial records.
              </p>
            </div>
          </aside>

          {/* Right Area: Form Body */}
          <div className="flex-1 space-y-8 pb-20">
            
            {/* Card Module: Profile & Identity */}
            <Card id="profile" className="overflow-hidden border-border bg-card">
              <CardHeader className="bg-muted/30 px-6 py-4">
                <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* Media Upload */}
                  <div className="md:col-span-1 space-y-3">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Profile Image</Label>
                    <div className="relative group aspect-square w-full max-w-[160px] overflow-hidden rounded-md border-2 border-dashed border-border bg-muted/20 flex items-center justify-center transition-colors hover:border-primary/50">
                      {form.profileImageUrl ? (
                        <div className="h-full w-full">
                          <EditableImg 
                            propKey="employee_avatar" 
                            keywords={form.profileImageUrl}
                            description="employee profile picture"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <Upload className="h-6 w-6" />
                          <span className="text-[10px] text-center font-medium">JPG/PNG only</span>
                        </div>
                      )}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload} 
                        disabled={isUploading}
                        className="absolute inset-0 z-10 cursor-pointer opacity-0"
                      />
                      {isUploading && (
                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                          <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Full Name <span className="text-destructive">*</span></Label>
                      <Input 
                        value={form.fullName} 
                        onChange={e => handleFieldChange('fullName', e.target.value)} 
                        placeholder="e.g. Alexander Pierce"
                        className="bg-background focus:ring-primary h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">National ID <span className="text-destructive">*</span></Label>
                      <Input 
                        value={form.nationalId} 
                        onChange={e => handleFieldChange('nationalId', e.target.value)} 
                        placeholder="ID Card Number"
                        className="bg-background focus:ring-primary h-10 px-3"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card Module: Employment Details */}
            <Card id="employment" className="border-border bg-card">
              <CardHeader className="bg-muted/30 px-6 py-4">
                <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Job Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Department <span className="text-destructive">*</span></Label>
                    <Select 
                      value={form.department || ""} 
                      onValueChange={(val) => handleFieldChange('department', val)}
                    >
                      <SelectTrigger className="bg-background h-10 px-3">
                        <SelectValue placeholder="Choose Department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map(dept => (
                          <SelectItem key={dept} value={dept} className="rounded-md">
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Position <span className="text-destructive">*</span></Label>
                    <Input 
                      value={form.position} 
                      onChange={e => handleFieldChange('position', e.target.value)} 
                      placeholder="e.g. Senior Technician"
                      className="bg-background h-10 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Hire Date <span className="text-destructive">*</span></Label>
                    <Input 
                      type="date"
                      value={form.hireDate} 
                      onChange={e => handleFieldChange('hireDate', e.target.value)} 
                      className="bg-background h-10 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Shift Assignment</Label>
                    <Select 
                      value={form.shiftId || ""} 
                      onValueChange={(val) => handleFieldChange('shiftId', val)}
                    >
                      <SelectTrigger className="bg-background h-10 px-3">
                        <SelectValue placeholder="Select shift" />
                      </SelectTrigger>
                      <SelectContent>
                        {shifts.map(shift => (
                          <SelectItem key={shift.shift_id} value={shift.shift_id} className="rounded-md">
                            <div className="flex flex-col text-left">
                              <span className="font-medium">{shift.shift_name}</span>
                              <span className="text-[10px] text-muted-foreground">{shift.shift_time}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card Module: Compensation */}
            <Card id="compensation" className="border-border bg-card">
              <CardHeader className="bg-muted/30 px-6 py-4">
                <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-primary" />
                  Salary Information
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Base Salary <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        min="0"
                        step="0.01"
                        value={form.baseSalary.toString()} 
                        onChange={e => handleFieldChange('baseSalary', parseFloat(e.target.value) || 0)} 
                        className="bg-background h-10 px-3 pl-10"
                      />
                      <span className="absolute left-3 top-2.5 text-sm font-medium text-muted-foreground">$</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Allowances</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        min="0"
                        step="0.01"
                        value={form.allowances?.toString() || ''} 
                        onChange={e => handleFieldChange('allowances', parseFloat(e.target.value) || 0)} 
                        placeholder="0.00"
                        className="bg-background h-10 px-3 pl-10"
                      />
                      <span className="absolute left-3 top-2.5 text-sm font-medium text-muted-foreground">$</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card Module: Contact Information */}
            <Card id="contact" className="border-border bg-card">
              <CardHeader className="bg-muted/30 px-6 py-4">
                <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Contact & Location
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Primary Phone</Label>
                    <Input 
                      type="tel"
                      value={form.phoneNumber || ''} 
                      onChange={e => handleFieldChange('phoneNumber', e.target.value)} 
                      placeholder="+1 (555) 000-0000"
                      className="bg-background h-10 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Emergency Name</Label>
                    <Input 
                      value={form.emergencyContactName || ''} 
                      onChange={e => handleFieldChange('emergencyContactName', e.target.value)} 
                      placeholder="Contact person"
                      className="bg-background h-10 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Emergency Phone</Label>
                    <Input 
                      type="tel"
                      value={form.emergencyContactPhone || ''} 
                      onChange={e => handleFieldChange('emergencyContactPhone', e.target.value)} 
                      placeholder="+1 (555) 000-0000"
                      className="bg-background h-10 px-3"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Residential Address</Label>
                  <Textarea 
                    value={form.address || ''} 
                    onChange={e => handleFieldChange('address', e.target.value)} 
                    placeholder="Enter full physical address for logistics and compliance"
                    className="bg-background min-h-[100px] px-3 py-2 resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Card Module: System Access */}
            <Card id="system" className="border-border bg-card overflow-hidden">
              <CardHeader className="bg-muted/30 px-6 py-4">
                <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Account Linking
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 py-6">
                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-4">
                  <div className="space-y-1">
                    <p className="font-semibold">Enable ERP System Access</p>
                    <p className="text-xs text-muted-foreground">Automatically create a linked user account for portal login</p>
                  </div>
                  <Switch 
                    checked={form.enableSystemAccess || false}
                    onCheckedChange={(checked) => handleFieldChange('enableSystemAccess', checked)}
                  />
                </div>

                {form.enableSystemAccess && (
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Account Email <span className="text-destructive">*</span></Label>
                      <Input 
                        type="email"
                        value={form.accountEmail || ''} 
                        onChange={e => handleFieldChange('accountEmail', e.target.value)} 
                        placeholder="corporate@domain.com"
                        className="bg-background h-10 px-3"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Initial Password <span className="text-destructive">*</span></Label>
                      <Input 
                        type="password"
                        value={form.initialPassword || ''} 
                        onChange={e => handleFieldChange('initialPassword', e.target.value)} 
                        placeholder="••••••••"
                        className="bg-background h-10 px-3"
                      />
                    </div>

                    <div className="sm:col-span-2 flex items-center gap-4 pt-2">
                      <Separator className="flex-1" />
                      <div className="flex items-center gap-2">
                        <Label className="text-xs font-bold text-muted-foreground uppercase">Assigned Role</Label>
                        <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-mono">
                          EMPLOYEE
                        </Badge>
                      </div>
                      <Separator className="flex-1" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
