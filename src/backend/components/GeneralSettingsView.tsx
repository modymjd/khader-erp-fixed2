'use client';

import React from 'react';
import { Save, RotateCcw, ShieldCheck, Building2, Globe2, Clock, AlertTriangle, PackageSearch, Trash2, Upload, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import EditableImg from '@/@base/EditableImg';
import type { SystemLanguage } from '@/backend/actions/GeneralSettings';
import type { GeneralSettingsState, GeneralSettingsHandlers } from '@/backend/hooks/useGeneralSettings';
interface Props {
  state: GeneralSettingsState;
  handlers: GeneralSettingsHandlers;
}
export const GeneralSettingsView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    saving,
    formData,
    calculatedWorkingHours,
    languageLabels,
    currencyOptions,
    numberFormatOptions,
    dateTimeFormatOptions
  } = state;
  const {
    handleFormChange,
    handleLogoUpload,
    handleRemoveLogo,
    handleDiscard,
    handleSave,
    navigateToSecuritySettings
  } = handlers;
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background font-body" data-api-unique-id='generalsettingsview-r9c20763b0e47ea7b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
        <Loader2 className="h-10 w-10 animate-spin text-primary" data-api-unique-id='generalsettingsview-r2c8b12571f210f70-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
        <p className="mt-4 text-sm font-medium text-muted-foreground tracking-tight" data-api-unique-id='generalsettingsview-r57044ba4f3aa2414-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Initializing Industrial Systems...</p>
      </div>;
  }
  if (!formData) {
    return <div className="flex items-center justify-center min-h-screen w-full bg-background font-body p-8" data-api-unique-id='generalsettingsview-r02e51f98d64208ce-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
        <Alert variant="destructive" className="max-w-md" data-api-unique-id='generalsettingsview-rb1c58ca7b9c0d7c5-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
          <AlertCircle className="h-4 w-4" data-api-unique-id='generalsettingsview-r81b42104a699ca12-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
          <AlertTitle data-api-unique-id='generalsettingsview-r3ad6acfd4f58a421-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>System Configuration Error</AlertTitle>
          <AlertDescription data-api-unique-id='generalsettingsview-rdae3268423bc619b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
            The general settings manifest could not be retrieved. Please verify your connection or contact technical support.
          </AlertDescription>
        </Alert>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='generalsettingsview-r4b5d14811eb5ba47-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
      {/* --- Global Action Header --- */}
      <section data-controller-name="Global Actions Header" className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm" data-api-unique-id='generalsettingsview-r6db1eea250fc94bf-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='generalsettingsview-rd48a4e394b2e5323-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" data-api-unique-id='generalsettingsview-rcdc3506c0b868c2b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
            <div className="space-y-1" data-api-unique-id='generalsettingsview-rf9251158730cda2e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground" data-api-unique-id='generalsettingsview-r33d8454fc195e75c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>General Settings</h1>
              <p className="text-sm text-muted-foreground max-w-2xl" data-api-unique-id='generalsettingsview-r47c934e3bc78986b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                Configure core factory identity, regional localization parameters, and global operational thresholds.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='generalsettingsview-r2790c1f8aed03ddb-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
              <Button variant="outline" size="sm" onClick={navigateToSecuritySettings} className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border h-9" data-api-unique-id='generalsettingsview-rc2cd0bea05e0351b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <ShieldCheck className="mr-2 h-4 w-4" data-api-unique-id='generalsettingsview-r0f154dc74a453838-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                Security
              </Button>
              <Button variant="outline" size="sm" disabled={saving} onClick={handleDiscard} className="bg-secondary text-secondary-foreground hover:bg-destructive hover:text-destructive-foreground border-border h-9" data-api-unique-id='generalsettingsview-r294293d897f42c8e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <RotateCcw className="mr-2 h-4 w-4" data-api-unique-id='generalsettingsview-r21484bb6acce21f5-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                Discard
              </Button>
              <Button size="sm" disabled={saving} onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-6 font-semibold" data-api-unique-id='generalsettingsview-r9403a477c0097d4c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                {saving ? <div className="flex items-center gap-2" data-api-unique-id='generalsettingsview-ra7e742406ca9a81f-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <Loader2 className="h-4 w-4 animate-spin" data-api-unique-id='generalsettingsview-r5223b615ab7768db-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    Committing Changes...
                  </div> : <div className="flex items-center gap-2" data-api-unique-id='generalsettingsview-raca94c2dc0d27f13-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <Save className="h-4 w-4" data-api-unique-id='generalsettingsview-rc37f5d6a82e1f462-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    Save Configuration
                  </div>}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- Settings Matrix --- */}
      <section data-controller-name="Settings Configuration Matrix" className="w-full" data-api-unique-id='generalsettingsview-r1b0e027a9ffaddb8-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='generalsettingsview-rb1abd023d5866583-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
          <form className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" onSubmit={e => e.preventDefault()} data-api-unique-id='generalsettingsview-r74af6852799453e7-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
            
            {/* Column 1: Core Identity & Localization */}
            <div className="grid gap-8" data-api-unique-id='generalsettingsview-r78475942ffbc144d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
              
              {/* Card: Factory Profile */}
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='generalsettingsview-ra2f30c6a7cc5549e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <CardHeader className="border-b border-border/60 bg-muted/20 py-4 px-6" data-api-unique-id='generalsettingsview-r93475a5dbf17239e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='generalsettingsview-r6fa6d51645a4d9b8-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='generalsettingsview-r90095cf864338869-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Building2 className="h-5 w-5 text-primary" data-api-unique-id='generalsettingsview-re64ee306ce57f77b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div data-api-unique-id='generalsettingsview-r89bc4e2dfc91df27-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <CardTitle className="font-header text-lg font-bold" data-api-unique-id='generalsettingsview-r0748a34145adf48b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Factory Identity</CardTitle>
                      <CardDescription className="text-xs" data-api-unique-id='generalsettingsview-r16cafefda60c86a3-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Official branding and contact specifications.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='generalsettingsview-rfe0da9bdbea4dabc-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  {/* Logo Management */}
                  <div className="flex items-start gap-6 pb-6 border-b border-border/40" data-api-unique-id='generalsettingsview-r180d6674511bb868-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="relative group" data-api-unique-id='generalsettingsview-rcde5d541a4e0f1ba-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <div className="h-28 w-28 rounded-lg border-2 border-dashed border-border bg-muted flex items-center justify-center overflow-hidden transition-colors group-hover:border-primary/50" data-api-unique-id='generalsettingsview-ra3cf94eab14909b9-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        {formData.factory_logo ? <EditableImg propKey="factory_logo" keywords={formData.factory_logo} className="w-full h-full object-contain" data-api-unique-id='generalsettingsview-r185cba6994b99d9c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' /> : <Building2 className="h-10 w-10 text-muted-foreground/30" data-api-unique-id='generalsettingsview-rdedfde5d2940cf48-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-3 justify-center" data-api-unique-id='generalsettingsview-r4d54654b39d3f377-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='generalsettingsview-rc2e9ca85b04a3deb-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>System Logo</Label>
                      <div className="flex gap-2" data-api-unique-id='generalsettingsview-rc4da442639ae5e5f-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        {formData.factory_logo ? <Button variant="destructive" size="sm" onClick={handleRemoveLogo} className="h-8 px-4 bg-destructive text-destructive-foreground hover:bg-destructive/90" data-api-unique-id='generalsettingsview-r55c76cbbf991bc9a-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                            <Trash2 className="mr-2 h-3.5 w-3.5" data-api-unique-id='generalsettingsview-r7e933914592ed780-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                            Remove
                          </Button> : <div className="relative" data-api-unique-id='generalsettingsview-r144a96ab9851ed04-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                            <input type="file" id="logo-upload" className="hidden" accept="image/*" onChange={handleLogoUpload} data-api-unique-id='generalsettingsview-rff9b06ae516a81db-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                            <Button variant="secondary" size="sm" asChild className="h-8 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border-border" data-api-unique-id='generalsettingsview-rfd0ef9d58598e885-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                              <label htmlFor="logo-upload" className="cursor-pointer" data-api-unique-id='generalsettingsview-re1ffcac0bcbccda9-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                                <Upload className="mr-2 h-3.5 w-3.5" data-api-unique-id='generalsettingsview-re652a4c3815b58ba-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                                Upload Asset
                              </label>
                            </Button>
                          </div>}
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-tight max-w-[180px]" data-api-unique-id='generalsettingsview-r243bc7d861e24104-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        Prefer SVG or transparent PNG. High-density display recommended.
                      </p>
                    </div>
                  </div>

                  {/* Identity Fields */}
                  <div className="grid gap-5" data-api-unique-id='generalsettingsview-rbc6f7a6b9786187d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-rac51483ede1776ea-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label htmlFor="factory_name" className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r6d1b365c2342f268-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Factory Legal Name</Label>
                      <Input id="factory_name" value={formData.factory_name} onChange={e => handleFormChange('factory_name', e.target.value)} placeholder="Industrial Entity Name" className="h-10 px-3 bg-background border-input ring-offset-background focus:ring-2 focus:ring-ring" data-api-unique-id='generalsettingsview-r25d5dd86f9766a2a-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id='generalsettingsview-rf12e16490b121462-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <div className="space-y-2" data-api-unique-id='generalsettingsview-rd4395018d39815d7-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <Label htmlFor="factory_phone" className="text-sm font-semibold" data-api-unique-id='generalsettingsview-rcbb8ceb8c566ba4e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Primary Contact Phone</Label>
                        <Input id="factory_phone" type="tel" value={formData.factory_phone} onChange={e => handleFormChange('factory_phone', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r908c0897749dc157-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                      </div>
                      <div className="space-y-2" data-api-unique-id='generalsettingsview-ra500d2ecfe3bfcfa-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <Label htmlFor="factory_email" className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r010e42b22136c5fc-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Official Admin Email</Label>
                        <Input id="factory_email" type="email" value={formData.factory_email} onChange={e => handleFormChange('factory_email', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r9d5576a0969a8170-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                      </div>
                    </div>

                    <div className="space-y-2" data-api-unique-id='generalsettingsview-rb306419e16c5b7a8-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label htmlFor="factory_address" className="text-sm font-semibold" data-api-unique-id='generalsettingsview-raece01d01b73981c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Physical Facility Location</Label>
                      <Textarea id="factory_address" value={formData.factory_address} onChange={e => handleFormChange('factory_address', e.target.value)} className="min-h-[90px] px-3 py-2 bg-background border-input resize-none" data-api-unique-id='generalsettingsview-ra61224968826b5da-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card: Localization */}
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='generalsettingsview-rd76256690f39c1c0-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <CardHeader className="border-b border-border/60 bg-muted/20 py-4 px-6" data-api-unique-id='generalsettingsview-r21e34c7c80a48535-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='generalsettingsview-r3b7eae39ccd953bd-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='generalsettingsview-ra5ac34719dfba013-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Globe2 className="h-5 w-5 text-primary" data-api-unique-id='generalsettingsview-rceb543394c28d785-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='generalsettingsview-r184ab88d5ba3d2fd-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Regional Standards</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='generalsettingsview-r0242fcb1de2eb140-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='generalsettingsview-ra762420fac7e9716-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r1ba8d45274340419-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r4b0fc12f2b25980c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>System Language</Label>
                      <Select value={formData.default_language} onValueChange={val => handleFormChange('default_language', val as SystemLanguage)} data-api-unique-id='generalsettingsview-rca0ce321765372d1-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <SelectTrigger className="h-10 px-3 bg-background border-input" data-api-unique-id='generalsettingsview-re99ecd3fe5df6de4-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <SelectValue placeholder="Select Language" data-api-unique-id='generalsettingsview-rb252dfdf44c6d9de-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='generalsettingsview-r963a043ef778cb4b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <SelectItem value="en" data-api-unique-id='generalsettingsview-r1793274da606cd28-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>{languageLabels.en}</SelectItem>
                          <SelectItem value="ar" data-api-unique-id='generalsettingsview-rc7a0f06b2e73f665-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>{languageLabels.ar}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r2b15c1739d368264-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r034c5bba31c8895c-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Base Currency (Accounting)</Label>
                      <Select value={formData.base_currency} onValueChange={val => handleFormChange('base_currency', val)} data-api-unique-id='generalsettingsview-rb34f43333fc52403-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <SelectTrigger className="h-10 px-3 bg-background border-input" data-api-unique-id='generalsettingsview-r76bfe866c581f68b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <SelectValue placeholder="Select Currency" data-api-unique-id='generalsettingsview-re1d1bd7a41fec5a6-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='generalsettingsview-r7773ea3114419491-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          {currencyOptions.map((currency, index) => <SelectItem key={currency} value={currency} data-api-unique-id='generalsettingsview-rd345b30868bf78db-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' data-api-in-loop='1' data-api-bind-info={`currencyOptions-${index}-$item`} data-api-map-var-name='currency'>{currency}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r414c2dfc86ea29e5-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r9aa6a880d8f4a233-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Numeric Representation</Label>
                      <Select value={formData.number_format} onValueChange={val => handleFormChange('number_format', val)} data-api-unique-id='generalsettingsview-rc5eec7c51e5eb58a-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <SelectTrigger className="h-10 px-3 bg-background border-input" data-api-unique-id='generalsettingsview-r90dfb0e816ad3dce-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <SelectValue placeholder="Select Format" data-api-unique-id='generalsettingsview-r04cdf25f4951368d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='generalsettingsview-rb4812b41bec48c15-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          {numberFormatOptions.map((format, index) => <SelectItem key={format} value={format} data-api-unique-id='generalsettingsview-r64d5f93832f3b915-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' data-api-in-loop='1' data-api-bind-info={`numberFormatOptions-${index}-$item`} data-api-map-var-name='format'>{format}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r4614e81e6a6c482d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-rf3e0800b3a08e1b6-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Date & Chronological Format</Label>
                      <Select value={formData.date_time_format} onValueChange={val => handleFormChange('date_time_format', val)} data-api-unique-id='generalsettingsview-r1b45ae9dde205db4-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <SelectTrigger className="h-10 px-3 bg-background border-input" data-api-unique-id='generalsettingsview-r025d779b6d95b030-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <SelectValue placeholder="Select Format" data-api-unique-id='generalsettingsview-r0cf10d57ab63a277-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='generalsettingsview-r9c9feb2ec507c33b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          {dateTimeFormatOptions.map((format, index) => <SelectItem key={format} value={format} data-api-unique-id='generalsettingsview-r50850612e82b0e1e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' data-api-in-loop='1' data-api-bind-info={`dateTimeFormatOptions-${index}-$item`} data-api-map-var-name='format'>{format}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Column 2: Operational Parameters */}
            <div className="grid gap-8" data-api-unique-id='generalsettingsview-r650848ccac4f4c10-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
              
              {/* Card: Standard Shift */}
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='generalsettingsview-rd27e3442a1f7c5b9-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <CardHeader className="border-b border-border/60 bg-muted/20 py-4 px-6" data-api-unique-id='generalsettingsview-r89e654c75657570e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='generalsettingsview-r58a6c1c9788ecab8-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='generalsettingsview-r6822a6d7a1eb6d98-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Clock className="h-5 w-5 text-primary" data-api-unique-id='generalsettingsview-r8426a74b47e596a2-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='generalsettingsview-rbdb5f95bd881dce6-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Chronological Logistics</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='generalsettingsview-r2754038543ddeb1f-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <Alert className="bg-amber-50 border-amber-200 text-amber-800" data-api-unique-id='generalsettingsview-r80d0dd2ea1bc530b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <AlertTriangle className="h-4 w-4 text-amber-600" data-api-unique-id='generalsettingsview-r94bd01ed24d0345d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    <AlertTitle className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='generalsettingsview-rd5acdf1dfaee4ba4-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Shift Modification Warning</AlertTitle>
                    <AlertDescription className="text-xs" data-api-unique-id='generalsettingsview-r042fc732b3f47c9d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      Updates to working hours will trigger a recalculation of active attendance logs from the next cycle.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5" data-api-unique-id='generalsettingsview-r765c64719c54017d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r9c253948c5b2d31b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r0f4eb3bf3505bca3-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Shift Identification</Label>
                      <Input value={formData.shift_name} onChange={e => handleFormChange('shift_name', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r084abf263e2b2fda-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r945ac0946be26d86-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-rea09393ebda2f445-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Shift Index Code</Label>
                      <Input value={formData.shift_code} onChange={e => handleFormChange('shift_code', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r4b465e8066c04556-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-radcec854ad77b4fa-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-rfb6982d204990386-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Operating Commencement</Label>
                      <Input type="time" value={formData.shift_start_time} onChange={e => handleFormChange('shift_start_time', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r4a946f1081a1fb47-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r69ceb5d7d81b48f5-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r6f813c7b157d2a8d-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Operating Conclusion</Label>
                      <Input type="time" value={formData.shift_end_time} onChange={e => handleFormChange('shift_end_time', e.target.value)} className="h-10 px-3" data-api-unique-id='generalsettingsview-r1c0b3968b9a65eab-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r8225dccb07c0d656-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r7f0a762b9cb1bd8a-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Late Arrivals Grace (Min)</Label>
                      <Input type="number" min={0} value={formData.shift_late_grace_period} onChange={e => handleFormChange('shift_late_grace_period', Number(e.target.value))} className="h-10 px-3" data-api-unique-id='generalsettingsview-r12e11ff6e3e918a2-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r2d46b2bf2716b47b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-rc0263370915c36b5-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Early Departure Limit (Min)</Label>
                      <Input type="number" min={0} value={formData.shift_early_leave_allowance} onChange={e => handleFormChange('shift_early_leave_allowance', Number(e.target.value))} className="h-10 px-3" data-api-unique-id='generalsettingsview-rfb6544f558396eb4-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                  </div>

                  <div className="pt-4 mt-2" data-api-unique-id='generalsettingsview-r0b785b60f1e99360-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/10" data-api-unique-id='generalsettingsview-r7186f4b1a3dfb3f1-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <div data-api-unique-id='generalsettingsview-rba8577065db72ec4-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70" data-api-unique-id='generalsettingsview-r516a87472ab82b55-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Calculated Intensity</p>
                        <p className="text-sm font-medium text-muted-foreground" data-api-unique-id='generalsettingsview-r14a6063a8050cd49-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Standard Net Working Hours</p>
                      </div>
                      <div className="text-right" data-api-unique-id='generalsettingsview-rb09e1bdb297463fe-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <span className="text-3xl font-display font-bold text-primary" data-api-unique-id='generalsettingsview-r449a20e53db91204-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>{calculatedWorkingHours}</span>
                        <span className="ml-1 text-xs font-semibold text-primary/60" data-api-unique-id='generalsettingsview-r7bec40ae5fa2b200-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>HRS/SHFT</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card: Inventory Thresholds */}
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='generalsettingsview-ref7b944898554edf-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                <CardHeader className="border-b border-border/60 bg-muted/20 py-4 px-6" data-api-unique-id='generalsettingsview-r73eb6ce452dc1ac0-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='generalsettingsview-rc8c96aa7ca71d11f-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="p-2 bg-primary/10 rounded-md" data-api-unique-id='generalsettingsview-r3b8c64bb21f9c1db-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <PackageSearch className="h-5 w-5 text-primary" data-api-unique-id='generalsettingsview-r8c5453dbe00fa5da-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='generalsettingsview-ra024405031db3baa-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>System Global Thresholds</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='generalsettingsview-re5579b54c9f2cb20-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-api-unique-id='generalsettingsview-r14563a5eff7a0a25-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    Set the fallback alert levels for inventory assets when item-specific thresholds are not configured.
                  </p>

                  <div className="grid gap-6" data-api-unique-id='generalsettingsview-r0ef002177256f297-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                    <div className="space-y-2" data-api-unique-id='generalsettingsview-r7784ff401529bf36-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r8ca23d42fff200fc-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Default Low-Stock (Raw Materials)</Label>
                      <div className="relative group" data-api-unique-id='generalsettingsview-rf8b57af57e43980e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <Input type="number" step={0.001} value={formData.default_low_stock_raw_material} onChange={e => handleFormChange('default_low_stock_raw_material', Number(e.target.value))} className="h-10 px-3 pr-20 bg-background" data-api-unique-id='generalsettingsview-r2dcad9c0089a497b-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none" data-api-unique-id='generalsettingsview-rc10c24d88a167f87-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border" data-api-unique-id='generalsettingsview-r796de697ef3d5d1e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>UNITS</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2" data-api-unique-id='generalsettingsview-rb6cf531db496d862-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                      <Label className="text-sm font-semibold" data-api-unique-id='generalsettingsview-r302d7f916c2e05a1-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>Default Low-Stock (Final Goods)</Label>
                      <div className="relative group" data-api-unique-id='generalsettingsview-r62f7024001458241-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                        <Input type="number" step={0.001} value={formData.default_low_stock_final_product} onChange={e => handleFormChange('default_low_stock_final_product', Number(e.target.value))} className="h-10 px-3 pr-20 bg-background" data-api-unique-id='generalsettingsview-ref1bce3243c0a8c3-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView' />
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none" data-api-unique-id='generalsettingsview-rc53e8fc7977e6c3e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>
                          <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border" data-api-unique-id='generalsettingsview-rc493c6e917031a4e-s2326460267' data-api-unique-page-name='src/backend/components/GeneralSettingsView'>UNITS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </section>
    </div>;
};
export default GeneralSettingsView;