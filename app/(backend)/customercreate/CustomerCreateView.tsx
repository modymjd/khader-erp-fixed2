'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { ChevronRight, Save, X, Info, ShieldAlert } from 'lucide-react'
import type { CustomerCreateState, CustomerCreateHandlers } from '@/backend/hooks/useCustomerCreate'
import type { CustomerStatus } from '@/backend/actions/CustomerCreate'

interface Props {
  state: CustomerCreateState
  handlers: CustomerCreateHandlers
}

export const CustomerCreateView = ({ state, handlers }: Props) => {
  const { formFields, categories, isLoadingCategories, isSubmitting, STATUS_LABELS } = state
  const { handleFieldChange, handleCancel, handleSubmit } = handlers

  return (
    <form onSubmit={handleSubmit} className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Sticky Header Section */}
      <section data-controller-name="Page Action Header" className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              {/* Breadcrumbs - No hover as per instructions */}
              <nav className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <span>Customers</span>
                <ChevronRight className="mx-1 h-3 w-3" />
                <span className="text-foreground">Create New Customer</span>
              </nav>
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
                Create New Customer
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                type="button" 
                variant="secondary" 
                onClick={handleCancel} 
                disabled={isSubmitting}
                className="h-10 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting || isLoadingCategories}
                className="h-10 px-6 bg-primary text-primary-foreground hover:bg-blue-600"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Saving...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Save Customer
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Container */}
      <section data-controller-name="Customer Form Container" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* Left Column: Primary Data Entry (8/12) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Basic Details Card */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4 border-b border-border/50">
                  <CardTitle className="font-header text-lg font-semibold flex items-center gap-2">
                    Basic Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="customer-name" className="text-sm font-medium text-muted-foreground">
                        Customer Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="customer-name"
                        value={formFields.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Enter full legal business or individual name"
                        disabled={isSubmitting}
                        required
                        className="h-10 bg-muted border-input focus:ring-ring px-3"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-category" className="text-sm font-medium text-muted-foreground">
                        Customer Category
                      </Label>
                      <Select
                        value={formFields.category}
                        onValueChange={(value) => handleFieldChange('category', value)}
                        disabled={isLoadingCategories || isSubmitting}
                      >
                        <SelectTrigger id="customer-category" className="h-10 bg-muted border-input px-3">
                          <SelectValue placeholder={isLoadingCategories ? 'Loading...' : 'Select a category'} />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border rounded-md">
                          {categories.length === 0 ? (
                            <SelectItem value="_empty" disabled className="rounded-md">
                              No categories found
                            </SelectItem>
                          ) : (
                            categories.map((cat) => (
                              <SelectItem key={cat} value={cat} className="rounded-md">
                                {cat}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-phone" className="text-sm font-medium text-muted-foreground">
                        Phone Number
                      </Label>
                      <Input
                        id="customer-phone"
                        type="tel"
                        value={formFields.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+0 000 000 0000"
                        disabled={isSubmitting}
                        className="h-10 bg-muted border-input px-3"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="customer-email" className="text-sm font-medium text-muted-foreground">
                        Email Address
                      </Label>
                      <Input
                        id="customer-email"
                        type="email"
                        value={formFields.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="billing@customer.com"
                        disabled={isSubmitting}
                        className="h-10 bg-muted border-input px-3"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Address Setup Card */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4 border-b border-border/50">
                  <CardTitle className="font-header text-lg font-semibold">
                    Address Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6">
                  <div className="space-y-2">
                    <Label htmlFor="customer-address" className="text-sm font-medium text-muted-foreground">
                      Physical Address
                    </Label>
                    <Textarea
                      id="customer-address"
                      value={formFields.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      placeholder="Street address, City, State, Zip Code"
                      disabled={isSubmitting}
                      rows={3}
                      className="bg-muted border-input min-h-[100px] resize-none px-3 py-2"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Internal Notes Card */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4 border-b border-border/50">
                  <CardTitle className="font-header text-lg font-semibold">
                    Internal Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6">
                  <div className="space-y-2">
                    <Label htmlFor="customer-notes" className="text-sm font-medium text-muted-foreground">
                      Staff Reference
                    </Label>
                    <Textarea
                      id="customer-notes"
                      value={formFields.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      placeholder="Specific instructions for shipping or credit history references..."
                      disabled={isSubmitting}
                      rows={4}
                      className="bg-muted border-input min-h-[120px] resize-none px-3 py-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Settings & Financials (4/12) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Account Status Card */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4 border-b border-border/50">
                  <CardTitle className="font-header text-lg font-semibold">
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="customer-status" className="text-sm font-medium text-muted-foreground">
                      Account Status
                    </Label>
                    <Select
                      value={formFields.status}
                      onValueChange={(value: CustomerStatus) => handleFieldChange('status', value)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger id="customer-status" className="h-10 bg-muted border-input px-3">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border rounded-md">
                        <SelectItem value="ACTIVE" className="rounded-md">{STATUS_LABELS.ACTIVE}</SelectItem>
                        <SelectItem value="INACTIVE" className="rounded-md">{STATUS_LABELS.INACTIVE}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Alert className="bg-muted border-none p-4">
                    <Info className="h-4 w-4 text-info" />
                    <AlertTitle className="text-xs font-bold uppercase text-info-foreground mb-1">Status Policy</AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed">
                      INACTIVE customers remain searchable in the system but cannot be assigned to new sales orders or shipping labels.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Financial State Card */}
              <Card className="border-border bg-card shadow-xs">
                <CardHeader className="pb-4 border-b border-border/50">
                  <CardTitle className="font-header text-lg font-semibold">
                    Opening Financial State
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6 space-y-6">
                  <Alert className="bg-warning/10 border-warning/20 p-4">
                    <ShieldAlert className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-xs font-bold uppercase text-warning mb-1">Credit Overview Note</AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed">
                      Saving will create a customer master record with zero opening debt unless an opening balance is explicitly entered below.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2">
                    <Label htmlFor="customer-balance" className="text-sm font-medium text-muted-foreground">
                      Opening Balance
                    </Label>
                    <div className="relative">
                      <Input
                        id="customer-balance"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formFields.openingBalance}
                        onChange={(e) => handleFieldChange('openingBalance', e.target.value)}
                        placeholder="0.00"
                        disabled={isSubmitting}
                        className="h-10 bg-muted border-input px-3 font-mono"
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground italic">
                      Initial debt or credit to be recorded upon ledger creation.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </form>
  )
}
