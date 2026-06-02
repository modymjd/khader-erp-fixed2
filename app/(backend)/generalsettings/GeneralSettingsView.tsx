'use client'

import React from 'react'
import { 
  Save, 
  RotateCcw, 
  ShieldCheck, 
  Building2, 
  Globe2, 
  Clock, 
  AlertTriangle, 
  PackageSearch, 
  Trash2, 
  Upload,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import EditableImg from '@/@base/EditableImg'
import type { SystemLanguage } from '@/backend/actions/GeneralSettings'
import type { GeneralSettingsState, GeneralSettingsHandlers } from '@/backend/hooks/useGeneralSettings'

interface Props {
  state: GeneralSettingsState
  handlers: GeneralSettingsHandlers
}

export const GeneralSettingsView = ({ state, handlers }: Props) => {
  const { 
    loading, 
    saving, 
    formData, 
    calculatedWorkingHours,
    languageLabels,
    currencyOptions,
    numberFormatOptions,
    dateTimeFormatOptions
  } = state

  const {
    handleFormChange,
    handleLogoUpload,
    handleRemoveLogo,
    handleDiscard,
    handleSave,
    navigateToSecuritySettings
  } = handlers

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full bg-background text-muted-foreground font-body">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium">Loading industrial configuration...</p>
        </div>
      </div>
    )
  }

  if (!formData) {
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full bg-background font-body">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Data Error</AlertTitle>
          <AlertDescription>No configuration data found. Please contact system administrator.</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-body">
      {/* --- Sticky Header Section --- */}
      <section 
        data-controller-name="General Settings Header"
        className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md"
      >
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">General Settings</h1>
              <p className="text-sm text-muted-foreground">
                Manage factory profile, localization, operational schedules, and system thresholds.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={navigateToSecuritySettings}
                className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border"
              >
                <ShieldCheck className="mr-2 h-4 w-4" />
                Security Settings
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                disabled={saving} 
                onClick={handleDiscard}
                className="bg-secondary text-secondary-foreground hover:bg-destructive hover:text-destructive-foreground border-border"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Discard
              </Button>
              <Button 
                size="sm" 
                disabled={saving} 
                onClick={handleSave}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {saving ? (
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Saving...
                  </div>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Configuration
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- Main Content Grid --- */}
      <section data-controller-name="Settings Grid Configuration" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* Column 1: Identity & Localization */}
            <div className="grid gap-8" data-controller-name="Identity and Localization">
              
              {/* Card A: Factory Profile */}
              <Card className="border-border bg-card shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Company Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {/* Logo Upload Area */}
                  <div className="space-y-3">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Factory Logo</Label>
                    <div className="flex items-center gap-6">
                      <div className="h-24 w-24 rounded-md border border-border bg-muted overflow-hidden relative">
                        {formData.factory_logo ? (
                          <EditableImg 
                            propKey="factory_logo"
                            keywords={formData.factory_logo}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Building2 className="h-10 w-10 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        {formData.factory_logo ? (
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            onClick={handleRemoveLogo}
                            className="h-8 px-3"
                          >
                            <Trash2 className="mr-2 h-3.5 w-3.5" />
                            Remove Logo
                          </Button>
                        ) : (
                          <div className="relative">
                            <input 
                              type="file" 
                              id="logo-upload"
                              className="hidden" 
                              accept="image/*" 
                              onChange={handleLogoUpload} 
                            />
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              asChild
                              className="h-8 px-3 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                            >
                              <label htmlFor="logo-upload" className="cursor-pointer">
                                <Upload className="mr-2 h-3.5 w-3.5" />
                                Upload Logo
                              </label>
                            </Button>
                          </div>
                        )}
                        <p className="text-[10px] text-muted-foreground max-w-[150px]">
                          Recommended: Square PNG or SVG, max 2MB.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="factory_name">Factory Name</Label>
                      <Input 
                        id="factory_name"
                        value={formData.factory_name} 
                        onChange={(e) => handleFormChange('factory_name', e.target.value)}
                        placeholder="e.g. Al-Fahad Industrial Solutions"
                        className="bg-background border-input focus:ring-ring h-10 px-3"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="factory_phone">Official Phone</Label>
                        <Input 
                          id="factory_phone"
                          type="tel"
                          value={formData.factory_phone} 
                          onChange={(e) => handleFormChange('factory_phone', e.target.value)}
                          placeholder="+123 4567 890"
                          className="bg-background border-input h-10 px-3"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="factory_email">Contact Email</Label>
                        <Input 
                          id="factory_email"
                          type="email"
                          value={formData.factory_email} 
                          onChange={(e) => handleFormChange('factory_email', e.target.value)}
                          placeholder="admin@factory.com"
                          className="bg-background border-input h-10 px-3"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="factory_address">Physical Address</Label>
                      <Textarea 
                        id="factory_address"
                        value={formData.factory_address} 
                        onChange={(e) => handleFormChange('factory_address', e.target.value)}
                        placeholder="Detailed factory physical address..."
                        className="min-h-[100px] bg-background border-input resize-none p-3"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card B: Localization & Regional Settings */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="font-header text-lg">Language & Formatting</CardTitle>
                      <CardDescription className="text-xs">Global regional preferences for reports and portals.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>System Language</Label>
                      <Select 
                        value={formData.default_language} 
                        onValueChange={(val) => handleFormChange('default_language', val as SystemLanguage)}
                      >
                        <SelectTrigger className="h-10 bg-background border-input px-3">
                          <SelectValue placeholder="Select Language" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          <SelectItem value="en">{languageLabels.en}</SelectItem>
                          <SelectItem value="ar">{languageLabels.ar}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Base Currency</Label>
                      <Select 
                        value={formData.base_currency} 
                        onValueChange={(val) => handleFormChange('base_currency', val)}
                      >
                        <SelectTrigger className="h-10 bg-background border-input px-3">
                          <SelectValue placeholder="Select Currency" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          {currencyOptions.map(currency => (
                            <SelectItem key={currency} value={currency}>{currency}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Number Format</Label>
                      <Select 
                        value={formData.number_format} 
                        onValueChange={(val) => handleFormChange('number_format', val)}
                      >
                        <SelectTrigger className="h-10 bg-background border-input px-3">
                          <SelectValue placeholder="Select Format" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          {numberFormatOptions.map(format => (
                            <SelectItem key={format} value={format}>{format}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Date & Time Format</Label>
                      <Select 
                        value={formData.date_time_format} 
                        onValueChange={(val) => handleFormChange('date_time_format', val)}
                      >
                        <SelectTrigger className="h-10 bg-background border-input px-3">
                          <SelectValue placeholder="Select Format" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          {dateTimeFormatOptions.map(format => (
                            <SelectItem key={format} value={format}>{format}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase text-muted-foreground tracking-tight">Interface Preview</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-secondary border border-border text-secondary-foreground">
                        {formData.default_language === 'ar' ? 'RTL' : 'LTR'}
                      </span>
                    </div>
                    <div className="h-20 flex items-center justify-center border border-dashed border-border rounded bg-card/50 text-sm italic text-muted-foreground">
                      [ Preview reflecting {languageLabels[formData.default_language]} typography and layout ]
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Column 2: Operational Parameters */}
            <div className="grid gap-8" data-controller-name="Operational Parameters">
              
              {/* Card C: Default Working Hours & Shift */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Standard Shift Configuration</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <Alert className="bg-warning/10 border-warning/20 text-warning-foreground">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-sm font-semibold">Important Policy Notice</AlertTitle>
                    <AlertDescription className="text-xs opacity-90">
                      Changes affect future attendance tracking and payroll only. Historical records remain locked.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Shift Name</Label>
                      <Input 
                        value={formData.shift_name} 
                        onChange={(e) => handleFormChange('shift_name', e.target.value)}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Shift Code</Label>
                      <Input 
                        value={formData.shift_code} 
                        onChange={(e) => handleFormChange('shift_code', e.target.value)}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Start Time</Label>
                      <Input 
                        type="time"
                        value={formData.shift_start_time} 
                        onChange={(e) => handleFormChange('shift_start_time', e.target.value)}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Time</Label>
                      <Input 
                        type="time"
                        value={formData.shift_end_time} 
                        onChange={(e) => handleFormChange('shift_end_time', e.target.value)}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Late Grace (Mins)</Label>
                      <Input 
                        type="number"
                        min={0}
                        value={formData.shift_late_grace_period} 
                        onChange={(e) => handleFormChange('shift_late_grace_period', Number(e.target.value))}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Early Leave (Mins)</Label>
                      <Input 
                        type="number"
                        min={0}
                        value={formData.shift_early_leave_allowance} 
                        onChange={(e) => handleFormChange('shift_early_leave_allowance', Number(e.target.value))}
                        className="bg-background border-input h-10 px-3"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between p-3 rounded-md bg-muted/20 border border-border">
                      <Label className="text-sm font-medium">Total Calculated Working Hours</Label>
                      <span className="text-lg font-display font-bold text-primary">
                        {calculatedWorkingHours} <span className="text-xs font-normal text-muted-foreground ml-1">Hrs</span>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card D: System Default Thresholds */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2">
                    <PackageSearch className="h-5 w-5 text-primary" />
                    <CardTitle className="font-header text-lg">Inventory Alerts</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Global thresholds applied when specific material settings are undefined.
                  </p>

                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label>Default Low-Stock (Raw Materials)</Label>
                      <div className="relative">
                        <Input 
                          type="number"
                          step={0.001}
                          value={formData.default_low_stock_raw_material} 
                          onChange={(e) => handleFormChange('default_low_stock_raw_material', Number(e.target.value))}
                          className="bg-background border-input h-10 px-3 pr-16"
                        />
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-xs font-semibold text-muted-foreground">
                          UNITS
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Default Low-Stock (Final Products)</Label>
                      <div className="relative">
                        <Input 
                          type="number"
                          step={0.001}
                          value={formData.default_low_stock_final_product} 
                          onChange={(e) => handleFormChange('default_low_stock_final_product', Number(e.target.value))}
                          className="bg-background border-input h-10 px-3 pr-16"
                        />
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-xs font-semibold text-muted-foreground">
                          UNITS
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  )
}
