'use client';

import React from 'react';
import type { CustomerStatus, CustomerPaymentStatus } from '@/backend/actions/CustomerEdit';
import { Save, X, ChevronRight, User, Phone, Mail, MapPin, FileText, Activity, CreditCard, Clock, AlertCircle, Loader2, History, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import type { CustomerEditState, CustomerEditHandlers } from '@/backend/hooks/useCustomerEdit';

// ===== Enums Mapping =====
const STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid'
};
interface Props {
  state: CustomerEditState;
  handlers: CustomerEditHandlers;
}
export const CustomerEditView = ({
  state,
  handlers
}: Props) => {
  const {
    isPageLoading,
    isSaving,
    isError,
    customerInfo,
    categories,
    form
  } = state;
  const {
    handleFormFieldChange,
    handleDiscard,
    handleSave
  } = handlers;

  // 1. Loading State - Industrial Centered
  if (isPageLoading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground space-y-6" data-api-unique-id='customereditview-ra408a912bb8a5253-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='customereditview-r41c3538a7ca47389-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
          <Loader2 className="w-12 h-12 text-primary animate-spin" data-api-unique-id='customereditview-rb2f37ce633187203-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
          <div className="absolute w-16 h-16 border-2 border-primary/20 rounded-full animate-pulse" data-api-unique-id='customereditview-r06aab2bb03ce142b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
        </div>
        <div className="text-center space-y-2" data-api-unique-id='customereditview-rd84729b183325e56-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
          <p className="text-sm font-bold font-header uppercase tracking-[0.2em] text-primary" data-api-unique-id='customereditview-r815dc7646321b63e-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            System Synchronizing
          </p>
          <p className="text-xs text-muted-foreground font-body" data-api-unique-id='customereditview-r8dac5053ccd8734e-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Retrieving encrypted customer ledger data...</p>
        </div>
      </div>;
  }

  // 2. Error State - Strictly Aligned Card
  if (isError || !customerInfo) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4" data-api-unique-id='customereditview-rbca7b324d4c9a4b2-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
        <Card className="max-w-md w-full border-destructive shadow-md overflow-hidden" data-api-unique-id='customereditview-r099dbdab73fd7fe0-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
          <div className="h-1.5 bg-destructive w-full" data-api-unique-id='customereditview-rae51478581230812-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
          <CardHeader className="text-center pt-8" data-api-unique-id='customereditview-r1d816ee5969b4650-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            <div className="mx-auto w-14 h-14 rounded-full bg-destructive flex items-center justify-center mb-6" data-api-unique-id='customereditview-r8740f7f97128e690-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <AlertCircle className="w-8 h-8 text-destructive-foreground" data-api-unique-id='customereditview-re87c97d81a941b6d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
            </div>
            <CardTitle className="text-xl font-header font-bold text-foreground" data-api-unique-id='customereditview-r4cec90fe1b8b7bec-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Access Denied / Not Found</CardTitle>
            <CardDescription className="text-muted-foreground font-body mt-2" data-api-unique-id='customereditview-r7003dfa8e311d124-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              The requested customer record ({customerInfo?.customer_code || 'NULL'}) is either restricted or does not exist in the master database.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8 pt-4" data-api-unique-id='customereditview-r2ecc158dd8f2bc5d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            <Button variant="secondary" onClick={handleDiscard} className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80" data-api-unique-id='customereditview-ra7873837c987b5ba-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <ChevronRight className="w-4 h-4 rotate-180" data-api-unique-id='customereditview-rf2f8c46a870beb76-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
              Return to Terminal
            </Button>
          </CardContent>
        </Card>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='customereditview-r9e0555f28a07b7ed-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
      {/* GLOBAL HEADER - STICKY CONTROL BAR */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm border-border" data-api-unique-id='customereditview-r7fdbd101d63c6625-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
        <div className="container mx-auto px-8 h-18 flex items-center justify-between" data-api-unique-id='customereditview-r652fc87bb5f2c000-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
          <div className="flex flex-col" data-api-unique-id='customereditview-rf17065fdac520d7d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            {/* Non-interactive Breadcrumb */}
            <div className="flex items-center space-x-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1" data-api-unique-id='customereditview-rebc474145f1a58d9-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <span data-api-unique-id='customereditview-rfcd750cfb01915c9-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>CRM</span>
              <ChevronRight className="w-3 h-3 text-muted-foreground/40" data-api-unique-id='customereditview-rf5f46df0b52948af-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
              <span data-api-unique-id='customereditview-re876004b58f1d989-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Accounts</span>
              <ChevronRight className="w-3 h-3 text-muted-foreground/40" data-api-unique-id='customereditview-rf36954c00402573f-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
              <span className="text-primary" data-api-unique-id='customereditview-rb2622f93c1de691c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Registry Edit</span>
            </div>
            <div className="flex items-center gap-4" data-api-unique-id='customereditview-r8720da52ae6f3656-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <h1 className="text-xl font-bold font-header tracking-tight text-foreground" data-api-unique-id='customereditview-r9c0169b15366e5d7-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                Edit Profile: {customerInfo.customer_name}
              </h1>
              <Badge variant="outline" className="font-mono text-[10px] bg-muted text-muted-foreground border-border px-2 py-0.5" data-api-unique-id='customereditview-r99070ec0e87e9910-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                ID: {customerInfo.customer_code}
              </Badge>
              <Badge className={customerInfo.customer_status === 'ACTIVE' ? "bg-primary text-primary-foreground text-[10px] px-2" : "bg-destructive text-destructive-foreground text-[10px] px-2"} data-api-unique-id='customereditview-r0c0f0018f4ed46c2-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                {STATUS_LABELS[customerInfo.customer_status]}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-3" data-api-unique-id='customereditview-ra047d5580c5e641c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            <Button variant="outline" disabled={isSaving} onClick={handleDiscard} className="h-9 px-4 text-xs font-bold uppercase tracking-wide border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-all" data-api-unique-id='customereditview-r192a9422e356b823-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <X className="w-4 h-4 mr-2" data-api-unique-id='customereditview-r15cd2ab013567f6b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
              Discard
            </Button>
            <Button disabled={isSaving} onClick={handleSave} className="h-9 px-6 text-xs font-bold uppercase tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm" data-api-unique-id='customereditview-r2d4844dc25857fda-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" data-api-unique-id='customereditview-r7a93cdc6dcfe102e-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' /> : <Save className="w-4 h-4 mr-2" data-api-unique-id='customereditview-r03fd7aa81887a3cc-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />}
              Commit Changes
            </Button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT SPACE */}
      <main className="container mx-auto px-8 py-8" data-controller-name="Customer Profile Editor" data-api-unique-id='customereditview-r99a61e22db5f907a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='customereditview-r0e271bdf4e9a1797-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
          
          {/* LEFT COLUMN: PRIMARY DATA MATRICES */}
          <div className="lg:col-span-8 space-y-6" data-api-unique-id='customereditview-r20d2da7806bd7932-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            <form className="space-y-6" onSubmit={e => e.preventDefault()} data-api-unique-id='customereditview-rc447dda10e60fff4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              
              {/* SECTION: IDENTITY */}
              <Card className="border-border shadow-xs" data-api-unique-id='customereditview-r05e5d0c7741cae9d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <CardHeader className="pb-5 border-b border-border/50 bg-muted/5" data-api-unique-id='customereditview-re7f60d03264de2a0-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='customereditview-r147e988659f517b5-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <div className="p-2 bg-accent rounded-md" data-api-unique-id='customereditview-r73f9d13497193e6b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <User className="w-4 h-4 text-accent-foreground" data-api-unique-id='customereditview-rc2b7ebb6c196b8c7-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    </div>
                    <div data-api-unique-id='customereditview-r8760ee50716c99d7-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <CardTitle className="text-sm font-bold uppercase tracking-wider" data-api-unique-id='customereditview-r2cdc1d74f1b99ef4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Entity Identification</CardTitle>
                      <CardDescription className="text-[11px]" data-api-unique-id='customereditview-re08765c0110c5b04-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Primary legal name and system categorization.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6" data-api-unique-id='customereditview-r4a06ed9a65f41544-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="space-y-2" data-api-unique-id='customereditview-rb62210da2347386f-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='customereditview-r4e69e14db7566ba0-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Legal Entity Name</Label>
                    <Input value={form.customer_name} onChange={e => handleFormFieldChange('customer_name', e.target.value)} disabled={isSaving} placeholder="Full Corporate or Individual Name" className="h-10 px-3 bg-card border-input focus:ring-2 focus:ring-primary/20 transition-all" data-api-unique-id='customereditview-r3820b79a3a137f55-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='customereditview-r8427ffe89f30bebd-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='customereditview-rc477ef078e7a15fe-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Customer Category</Label>
                    <Select value={form.customer_category} onValueChange={v => handleFormFieldChange('customer_category', v)} disabled={isSaving} data-api-unique-id='customereditview-r473b5389cc1d4de6-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <SelectTrigger className="h-10 bg-card border-input px-3" data-api-unique-id='customereditview-r8cd84465da38a761-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                        <SelectValue placeholder="Select Category" data-api-unique-id='customereditview-ra71235eabf726a8c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='customereditview-r002da83af381fc55-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                        {categories.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='customereditview-r2ac009a5561bdf23-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' data-api-in-loop='1' data-api-bind-info={`categories-${index}-$item`} data-api-map-var-name='cat'>{cat}</SelectItem>)}
                        {form.customer_category && !categories.includes(form.customer_category) && <SelectItem value={form.customer_category} data-api-unique-id='customereditview-rf5fb73f0fed72578-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>{form.customer_category}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* SECTION: CONTACT CHANNELS */}
              <Card className="border-border shadow-xs" data-api-unique-id='customereditview-r962831719afcaead-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <CardHeader className="pb-5 border-b border-border/50 bg-muted/5" data-api-unique-id='customereditview-rf748f544cc5183a3-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='customereditview-rce7be37b7b4d4e61-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <div className="p-2 bg-accent rounded-md" data-api-unique-id='customereditview-r114aa6d5fa401d5b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <Phone className="w-4 h-4 text-accent-foreground" data-api-unique-id='customereditview-r08feb9e9f6a5b6db-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    </div>
                    <div data-api-unique-id='customereditview-r704dd845ff34daa2-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <CardTitle className="text-sm font-bold uppercase tracking-wider" data-api-unique-id='customereditview-rb21747ebfcdc99cb-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Communication Matrix</CardTitle>
                      <CardDescription className="text-[11px]" data-api-unique-id='customereditview-rd72cece419cc325c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Secure contact credentials for billing and shipping.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6" data-api-unique-id='customereditview-re71690a4911ad875-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="space-y-2" data-api-unique-id='customereditview-r74682012d3cadf39-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='customereditview-r02ef1023c59c8709-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Verified Phone</Label>
                    <Input value={form.customer_phone} onChange={e => handleFormFieldChange('customer_phone', e.target.value)} disabled={isSaving} className="h-10 px-3 bg-card border-input" data-api-unique-id='customereditview-rcb0e037c3b188354-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='customereditview-rbff6a1a73f423168-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='customereditview-r70ab400cdf597080-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Email Endpoint</Label>
                    <Input type="email" value={form.customer_email} onChange={e => handleFormFieldChange('customer_email', e.target.value)} disabled={isSaving} placeholder="admin@entity.com" className="h-10 px-3 bg-card border-input" data-api-unique-id='customereditview-rde9fc66dbb97d6c2-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  </div>
                </CardContent>
              </Card>

              {/* SECTION: GEOGRAPHY */}
              <Card className="border-border shadow-xs" data-api-unique-id='customereditview-r0e3db5ba58e971d4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <CardHeader className="pb-5 border-b border-border/50 bg-muted/5" data-api-unique-id='customereditview-r9b14aa94a08d1b0e-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='customereditview-rb184e3929cfab41c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <div className="p-2 bg-accent rounded-md" data-api-unique-id='customereditview-rb574b9d55279dd2b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <MapPin className="w-4 h-4 text-accent-foreground" data-api-unique-id='customereditview-r13d32a5365c722f4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    </div>
                    <div data-api-unique-id='customereditview-rf7aecf74de9b9777-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <CardTitle className="text-sm font-bold uppercase tracking-wider" data-api-unique-id='customereditview-r824687ebbe7a5fe9-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Location Logistics</CardTitle>
                      <CardDescription className="text-[11px]" data-api-unique-id='customereditview-r38cf48dcd4042df1-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Registered physical address for legal documentation.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6" data-api-unique-id='customereditview-rb5849f63769e45b6-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="space-y-2" data-api-unique-id='customereditview-r3768fd3b0239abfc-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-tighter" data-api-unique-id='customereditview-r90e02a8f3922fa0d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Full Physical Address</Label>
                    <Textarea value={form.customer_address} onChange={e => handleFormFieldChange('customer_address', e.target.value)} disabled={isSaving} placeholder="Enter precise street address, building, and region codes..." className="min-h-[80px] px-3 bg-card border-input resize-none" data-api-unique-id='customereditview-r077b4b715c26aa70-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  </div>
                </CardContent>
              </Card>

              {/* SECTION: INTERNAL NOTES */}
              <Card className="border-border shadow-xs bg-muted/10" data-api-unique-id='customereditview-r4fdf9663b2a2daa4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <CardHeader className="pb-5" data-api-unique-id='customereditview-ra3ff6bfe724e240b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='customereditview-r9cca38d344d05166-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <div className="p-2 bg-muted rounded-md border border-border" data-api-unique-id='customereditview-r2369908bcf32cb1a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <FileText className="w-4 h-4 text-muted-foreground" data-api-unique-id='customereditview-rbefd530142e34ba3-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    </div>
                    <div data-api-unique-id='customereditview-r5543f4e8f25ef748-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='customereditview-r265a7cfadbbb202a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Internal Repository</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4" data-api-unique-id='customereditview-r664f038c65b07b1a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <Textarea value={form.customer_notes} onChange={e => handleFormFieldChange('customer_notes', e.target.value)} disabled={isSaving} placeholder="Document credit terms, risk assessment, or historical context..." className="min-h-[120px] px-3 bg-background border-input resize-none focus:ring-primary/20" data-api-unique-id='customereditview-rbb6113b8d2ea904d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  <Alert className="bg-background border-border py-3 px-4" data-api-unique-id='customereditview-r737d5968a329389a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <ShieldCheck className="w-4 h-4 text-primary" data-api-unique-id='customereditview-r3154644667f9ba14-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    <AlertTitle className="text-[10px] font-bold uppercase text-primary ml-2" data-api-unique-id='customereditview-r2a26d7da79637f1a-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Privacy Encryption Active</AlertTitle>
                    <AlertDescription className="text-[10px] text-muted-foreground ml-2" data-api-unique-id='customereditview-r928aa9aae5de67e5-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      Notes are sequestered from external reports, API responses, and invoice prints. Restricted to internal ERP authorized personnel only.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </form>
          </div>

          {/* RIGHT COLUMN: OPERATIONAL METRICS & STATUS */}
          <div className="lg:col-span-4 space-y-6" data-api-unique-id='customereditview-red561535bd7c2612-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
            
            {/* OPERATIONAL STATUS CONTROL */}
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='customereditview-rdab30a97a659a6ea-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <div className="h-1 bg-primary w-full" data-api-unique-id='customereditview-r049db8570544545b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
              <CardHeader className="pb-4 pt-6" data-api-unique-id='customereditview-r4f2674a424efc545-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <div className="flex items-center gap-2" data-api-unique-id='customereditview-r2aefcc4233f6ae41-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <Activity className="w-4 h-4 text-primary" data-api-unique-id='customereditview-r09c682f084e49b21-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  <CardTitle className="text-xs font-bold uppercase tracking-[0.1em]" data-api-unique-id='customereditview-ra3145724cdb32708-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Account Status</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6" data-api-unique-id='customereditview-rfc795f21fdf0cf5f-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <RadioGroup value={form.customer_status} onValueChange={(v: CustomerStatus) => handleFormFieldChange('customer_status', v)} disabled={isSaving} className="grid grid-cols-1 gap-2" data-api-unique-id='customereditview-rc5cc110ac75030d8-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className={`flex items-center space-x-3 rounded-md border p-4 transition-all cursor-pointer ${form.customer_status === 'ACTIVE' ? 'bg-accent/50 border-primary ring-1 ring-primary/20' : 'bg-card border-input'}`} data-api-unique-id='customereditview-r45b5ea31b27f9c16-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <RadioGroupItem value="ACTIVE" id="status-active" className="text-primary border-primary" data-api-unique-id='customereditview-r59ab7cadf86b2594-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    <div className="flex flex-col" data-api-unique-id='customereditview-r35ccc7a1018c6eab-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <Label htmlFor="status-active" className="font-bold text-sm cursor-pointer" data-api-unique-id='customereditview-r2c4ef1f9ee611f8b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Status: Active</Label>
                      <span className="text-[10px] text-muted-foreground" data-api-unique-id='customereditview-r93f51ba7373e7e47-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Permit all trade transactions</span>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-3 rounded-md border p-4 transition-all cursor-pointer ${form.customer_status === 'INACTIVE' ? 'bg-destructive/5 border-destructive ring-1 ring-destructive/20' : 'bg-card border-input'}`} data-api-unique-id='customereditview-r2c07c703e5e8d85e-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <RadioGroupItem value="INACTIVE" id="status-inactive" className="text-destructive border-destructive" data-api-unique-id='customereditview-rfb1114eb4917beae-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    <div className="flex flex-col" data-api-unique-id='customereditview-r8020912acf65847f-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      <Label htmlFor="status-inactive" className="font-bold text-sm cursor-pointer text-destructive" data-api-unique-id='customereditview-r1b8fc106c7e55676-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Status: Inactive</Label>
                      <span className="text-[10px] text-muted-foreground" data-api-unique-id='customereditview-r92a97487bee0b7c4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Suspend new order creation</span>
                    </div>
                  </div>
                </RadioGroup>
                
                {form.customer_status === 'INACTIVE' && <Alert variant="destructive" className="bg-destructive text-destructive-foreground border-transparent" data-api-unique-id='customereditview-r100d74a3d9961ab4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <AlertCircle className="h-4 w-4" data-api-unique-id='customereditview-r0b10c76905e4f795-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    <AlertTitle className="text-[10px] font-bold uppercase" data-api-unique-id='customereditview-r3806791fb1003f4d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>System Lockout</AlertTitle>
                    <AlertDescription className="text-[10px] leading-tight opacity-90" data-api-unique-id='customereditview-r06e1b5e6b15b30f2-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      Inactivity status strictly prevents the entry of new sales orders. Financial settlement modules remain operational for outstanding debt recovery.
                    </AlertDescription>
                  </Alert>}
              </CardContent>
            </Card>

            {/* FINANCIAL SNAPSHOT - READ ONLY LEDGER */}
            <Card className="border-border shadow-xs bg-card" data-api-unique-id='customereditview-r5f6f73b33a5b2401-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <CardHeader className="pb-4 pt-6 border-b border-border/50" data-api-unique-id='customereditview-r29ea4fa4220b1438-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <div className="flex items-center justify-between" data-api-unique-id='customereditview-r05757b80a404d548-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center gap-2" data-api-unique-id='customereditview-re475585dde6176a9-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <CreditCard className="w-4 h-4 text-primary" data-api-unique-id='customereditview-rce7a3770a858f8d5-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    <CardTitle className="text-xs font-bold uppercase tracking-[0.1em]" data-api-unique-id='customereditview-rd3c0082d2057b2dc-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Financial Ledger</CardTitle>
                  </div>
                  <Badge variant="secondary" className="text-[9px] font-mono px-1 bg-secondary text-secondary-foreground" data-api-unique-id='customereditview-r1b8b66e0b2f41a57-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>RO</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4" data-api-unique-id='customereditview-r4905a9348625b387-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <div className="flex items-center justify-between" data-api-unique-id='customereditview-rae29fac36d68041c-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <span className="text-xs text-muted-foreground font-medium" data-api-unique-id='customereditview-rf89ff6200e4b4d39-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Payment Health</span>
                  <Badge variant="outline" className="text-[10px] font-bold border-primary text-primary bg-primary/5" data-api-unique-id='customereditview-rf86dac8b4a3adbbf-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    {PAYMENT_STATUS_LABELS[customerInfo.customer_payment_status]}
                  </Badge>
                </div>
                <Separator className="bg-border/40" data-api-unique-id='customereditview-rdb7ac60b5c667a62-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                <div className="space-y-3" data-api-unique-id='customereditview-r3c73cb4e5f6f3e07-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <div className="flex items-center justify-between" data-api-unique-id='customereditview-r68f84ed78544ace9-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <span className="text-[11px] text-muted-foreground" data-api-unique-id='customereditview-r3a786d2754913db8-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Total Receivables</span>
                    <span className="text-sm font-mono font-bold text-foreground" data-api-unique-id='customereditview-re529fb4f44d51dd0-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      {customerInfo.customer_total_sales_value.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between" data-api-unique-id='customereditview-r4f9919f70fafcde4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <span className="text-[11px] text-muted-foreground" data-api-unique-id='customereditview-rb17fa25111cdb235-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Total Settled</span>
                    <span className="text-sm font-mono font-bold text-primary" data-api-unique-id='customereditview-rde3eaf5cdeaad87d-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      {customerInfo.customer_total_paid.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-destructive/5 border border-destructive/10" data-api-unique-id='customereditview-r63d78b76bf1b1cec-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <span className="text-[11px] font-bold text-destructive" data-api-unique-id='customereditview-r911077d35a64c9f6-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Outstanding Debt</span>
                    <span className="text-sm font-mono font-bold text-destructive" data-api-unique-id='customereditview-r32d08b2a71aabeab-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                      {customerInfo.customer_remaining_balance.toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SYSTEM AUDIT RECORDS */}
            <Card className="border-border shadow-xs bg-muted/5" data-api-unique-id='customereditview-rfdc1485b8d0f2dfa-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
              <CardHeader className="pb-4 pt-6" data-api-unique-id='customereditview-r1c1b36bdc0b8329b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <div className="flex items-center gap-2" data-api-unique-id='customereditview-rb1ad6f33ea97d1cc-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <Clock className="w-4 h-4 text-muted-foreground" data-api-unique-id='customereditview-r2be9f5bc3087c6ad-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                  <CardTitle className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground" data-api-unique-id='customereditview-r53a59368ddb31738-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>System Audit</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4" data-api-unique-id='customereditview-r396b23d8b15f5df4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                <div className="space-y-1.5" data-api-unique-id='customereditview-r6389ae1336496fd8-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground/60" data-api-unique-id='customereditview-rabf676dbd5a569b6-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Registry Created</Label>
                  <div className="flex items-center gap-2 text-[11px] font-mono bg-background px-2 py-1.5 rounded border border-border/50" data-api-unique-id='customereditview-r9e99c3577de82536-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <History className="w-3 h-3 text-muted-foreground" data-api-unique-id='customereditview-r42ed63faf562f5f8-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    {new Date(customerInfo.customer_created_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                  </div>
                </div>
                <div className="space-y-1.5" data-api-unique-id='customereditview-rac36543b3d63c1d0-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground/60" data-api-unique-id='customereditview-r886c6e2b5c3200f4-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>Last Master Sync</Label>
                  <div className="flex items-center gap-2 text-[11px] font-mono bg-primary/5 px-2 py-1.5 rounded border border-primary/20 text-primary" data-api-unique-id='customereditview-r701da21c9ad6f37b-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView'>
                    <ShieldCheck className="w-3 h-3" data-api-unique-id='customereditview-r8f5072b08c8fa106-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
                    {new Date(customerInfo.customer_updated_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>

      {/* FOOTER SPACER */}
      <footer className="h-20" data-api-unique-id='customereditview-r8659196d59950eaf-s2571546482' data-api-unique-page-name='src/backend/components/CustomerEditView' />
    </div>;
};