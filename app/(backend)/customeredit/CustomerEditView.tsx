'use client'

import React from 'react';
import type { 
  CustomerStatus, 
  CustomerPaymentStatus
} from '@/backend/actions/CustomerEdit';
import { 
  Save, 
  X, 
  ChevronRight, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  Activity, 
  CreditCard, 
  Clock,
  AlertCircle,
  Loader2
} from "lucide-react";

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import type { CustomerEditState, CustomerEditHandlers } from '@/backend/hooks/useCustomerEdit'

// ===== Enums Mapping =====
const STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

const PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid',
};

interface Props {
  state: CustomerEditState;
  handlers: CustomerEditHandlers;
}

export const CustomerEditView = ({ state, handlers }: Props) => {
  const { isPageLoading, isSaving, isError, customerInfo, categories, form } = state;
  const { handleFormFieldChange, handleDiscard, handleSave } = handlers;

  // Loading State
  if (isPageLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground space-y-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-sm font-medium animate-pulse text-muted-foreground uppercase tracking-widest">
          Synchronizing Customer Data...
        </p>
      </div>
    );
  }

  // Error State
  if (isError || !customerInfo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4">
        <Card className="max-w-md w-full border-destructive/50 bg-destructive/5">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <CardTitle className="text-xl text-destructive">Data Retrieval Failed</CardTitle>
            <CardDescription className="text-muted-foreground">
              The customer record could not be located or access permissions are restricted.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8">
            <Button variant="secondary" onClick={handleDiscard} className="gap-2">
              <ChevronRight className="w-4 h-4 rotate-180" />
              Return to Customer List
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground pb-20">
      {/* 1. Global Page Header (Sticky) */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex flex-col">
            <nav className="flex items-center space-x-2 text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">
              <span>Customer Management</span>
              <ChevronRight className="w-3 h-3" />
              <span>Customer List</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground">Edit Profile</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold font-header tracking-tight">Edit Customer Profile</h1>
              <Badge variant="outline" className="font-mono text-[10px] bg-muted/50 border-border">
                {customerInfo.customer_code}
              </Badge>
              <Badge 
                className={customerInfo.customer_status === 'ACTIVE' 
                  ? "bg-success text-success-foreground border-transparent" 
                  : "bg-destructive text-destructive-foreground border-transparent"}
              >
                {STATUS_LABELS[customerInfo.customer_status]}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm"
              disabled={isSaving} 
              onClick={handleDiscard}
              className="h-9 font-semibold border-input hover:bg-accent hover:text-accent-foreground"
            >
              <X className="w-4 h-4 mr-2" />
              Discard Changes
            </Button>
            <Button 
              size="sm"
              disabled={isSaving} 
              onClick={handleSave}
              className="h-9 font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              Save Configurations
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Main Content Container */}
      <main className="container mx-auto px-8 py-8" data-controller-name="Customer Profile Editor">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column A: Master Data Form (Left) */}
          <div className="lg:col-span-8 space-y-6">
            <form className="space-y-6">
              {/* Section A1: Core Identification */}
              <Card className="border-border shadow-xs">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Basic Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Customer Name</Label>
                    <Input 
                      value={form.customer_name} 
                      onChange={(e) => handleFormFieldChange('customer_name', e.target.value)} 
                      disabled={isSaving}
                      placeholder="Enter legal entity or individual name"
                      className="h-10 border-input bg-card focus-visible:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Category</Label>
                    <Select 
                      value={form.customer_category} 
                      onValueChange={(v) => handleFormFieldChange('customer_category', v)}
                      disabled={isSaving}
                    >
                      <SelectTrigger className="h-10 bg-card border-input">
                        <SelectValue placeholder="Categorize customer" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat} className="rounded-none">
                            {cat}
                          </SelectItem>
                        ))}
                        {form.customer_category && !categories.includes(form.customer_category) && (
                          <SelectItem value={form.customer_category} className="rounded-none">
                            {form.customer_category}
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Section A2: Contact Matrices */}
              <Card className="border-border shadow-xs">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Contact Credentials</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Phone Number</Label>
                    <div className="relative">
                      <Input 
                        value={form.customer_phone} 
                        onChange={(e) => handleFormFieldChange('customer_phone', e.target.value)} 
                        disabled={isSaving}
                        className="h-10 border-input bg-card pl-3"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Email Address</Label>
                    <div className="relative">
                      <Input 
                        type="email"
                        value={form.customer_email} 
                        onChange={(e) => handleFormFieldChange('customer_email', e.target.value)} 
                        disabled={isSaving}
                        placeholder="example@domain.com"
                        className="h-10 border-input bg-card pl-3"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Section A3: Location */}
              <Card className="border-border shadow-xs">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Physical Address</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">Full Address</Label>
                    <Textarea 
                      value={form.customer_address} 
                      onChange={(e) => handleFormFieldChange('customer_address', e.target.value)} 
                      disabled={isSaving}
                      placeholder="Street, City, State, Postal Code"
                      className="min-h-[100px] border-input bg-card resize-none"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Section A4: Administrative Notes */}
              <Card className="border-border shadow-xs bg-muted/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Internal Notes</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Textarea 
                      value={form.customer_notes} 
                      onChange={(e) => handleFormFieldChange('customer_notes', e.target.value)} 
                      disabled={isSaving}
                      placeholder="Enter internal references, credit terms, or history..."
                      className="min-h-[120px] border-input bg-card/50 resize-none focus-visible:ring-primary"
                    />
                  </div>
                  <div className="flex items-start gap-2 text-xs text-muted-foreground bg-background/40 p-3 rounded border border-border/50">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>System notice: These notes are strictly for internal ERP users and encrypted. They will not be visible on any customer-facing invoices or reports.</p>
                  </div>
                </CardContent>
              </Card>
            </form>
          </div>

          {/* Column B: Sidebar (Right) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Section B1: Operational Status */}
            <Card className="border-border shadow-xs overflow-hidden">
              <div className="h-1 bg-primary w-full" />
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Account State</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase text-muted-foreground">Status Control</Label>
                  <RadioGroup 
                    value={form.customer_status} 
                    onValueChange={(v: CustomerStatus) => handleFormFieldChange('customer_status', v)}
                    disabled={isSaving}
                    className="flex flex-col space-y-2"
                  >
                    <div className={`flex items-center space-x-3 rounded-md border p-3 transition-colors ${form.customer_status === 'ACTIVE' ? 'bg-success/5 border-success/30' : 'bg-card border-input'}`}>
                      <RadioGroupItem value="ACTIVE" id="status-active" />
                      <Label htmlFor="status-active" className="font-semibold cursor-pointer">Active</Label>
                    </div>
                    <div className={`flex items-center space-x-3 rounded-md border p-3 transition-colors ${form.customer_status === 'INACTIVE' ? 'bg-destructive/5 border-destructive/30' : 'bg-card border-input'}`}>
                      <RadioGroupItem value="INACTIVE" id="status-inactive" />
                      <Label htmlFor="status-inactive" className="font-semibold cursor-pointer">Inactive</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                {form.customer_status === 'INACTIVE' && (
                  <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive-foreground">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle className="text-xs font-bold uppercase mb-1">System Restriction</AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed opacity-90">
                      Setting status to INACTIVE blocks new sales orders. Historical data, payments, and debt calculations remain preserved for ERP reporting.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Section B2: Financial Snapshot */}
            <Card className="border-border shadow-xs bg-card">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-primary" />
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Financial Snapshot</CardTitle>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 italic italic">Real-time ledger data. Read-only.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border/40">
                  <span className="text-xs text-muted-foreground">Payment Status</span>
                  <Badge variant="outline" className="text-[10px] font-bold">
                    {PAYMENT_STATUS_LABELS[customerInfo.customer_payment_status]}
                  </Badge>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border/40">
                  <span className="text-xs text-muted-foreground">Remaining Debt</span>
                  <span className="text-sm font-mono font-bold text-destructive">
                    {customerInfo.customer_remaining_balance.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border/40">
                  <span className="text-xs text-muted-foreground">Total Sales</span>
                  <span className="text-sm font-mono font-bold">
                    {customerInfo.customer_total_sales_value.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-xs text-muted-foreground">Total Collected</span>
                  <span className="text-sm font-mono font-bold text-success">
                    {customerInfo.customer_total_paid.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Section B3: System Records */}
            <Card className="border-border shadow-xs bg-muted/10">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">System Records</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Profile Created At</Label>
                  <p className="text-xs font-mono bg-background p-2 rounded border border-border/30">
                    {new Date(customerInfo.customer_created_at).toLocaleString('en-US', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </p>
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Last Synchronization</Label>
                  <p className="text-xs font-mono bg-background p-2 rounded border border-border/30 text-primary">
                    {new Date(customerInfo.customer_updated_at).toLocaleString('en-US', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>

      {/* Footer Shadow/Spacer */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
};
