'use client'

import React from 'react'
import { ChevronLeft, ChevronRight, Save, XCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import type { ManualRevenueCreateState, ManualRevenueCreateHandlers } from '@/backend/hooks/useManualRevenueCreate'

interface Props {
  state: ManualRevenueCreateState
  handlers: ManualRevenueCreateHandlers
}

/**
 * ManualRevenueCreateView - Industrial Dark ERP Interface
 * Follows strict grid discipline, high-contrast semantic coloring, and data-density standards.
 */
export const ManualRevenueCreateView = ({ state, handlers }: Props) => {
  const { formData, isSubmitting, paymentMethodLabels } = state
  const { handleFieldChange, handleSubmit, handleCancel } = handlers

  return (
    <form onSubmit={handleSubmit} className="min-h-screen bg-background text-foreground font-body">
      {/* SECTION: Page Header & Breadcrumbs */}
      <section className="w-full bg-card border-b border-border" data-controller-name="Page Navigation Header">
        <div className="container mx-auto px-8 py-6">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span>Financial Management</span>
            <ChevronRight className="w-4 h-4" />
            <span>Revenue</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">Create Manual Entry</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground">
                Create Manual Revenue
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Record manual revenue entries for consulting, services, or scrap sales.
              </p>
            </div>
            <Button 
              type="button" 
              variant="secondary" 
              className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground flex items-center gap-2 w-fit"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Revenue List
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION: Main Form Grid */}
      <section className="w-full" data-controller-name="Revenue Entry Form">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Primary & Financial Section - Left Side */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Card: Primary Details */}
              <Card className="bg-card border-border shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30">
                  <CardTitle className="text-lg font-header font-semibold">Primary Details</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm font-medium text-muted-foreground">
                        Description <span className="text-destructive">*</span>
                      </Label>
                      <Input 
                        id="description"
                        value={formData.description} 
                        onChange={(e) => handleFieldChange('description', e.target.value)} 
                        placeholder="e.g., Consulting services, Scrap material sale"
                        className="bg-background border-input focus:ring-ring px-3 h-10"
                        disabled={isSubmitting}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="revenue-date" className="text-sm font-medium text-muted-foreground">
                        Revenue Date <span className="text-destructive">*</span>
                      </Label>
                      <Input 
                        id="revenue-date"
                        type="date" 
                        value={formData.date} 
                        onChange={(e) => handleFieldChange('date', e.target.value)} 
                        className="bg-background border-input focus:ring-ring px-3 h-10"
                        disabled={isSubmitting}
                        required 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card: Financial Data */}
              <Card className="bg-card border-border shadow-xs overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30">
                  <CardTitle className="text-lg font-header font-semibold">Financial Data</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="amount" className="text-sm font-medium text-muted-foreground">
                        Amount (USD) <span className="text-destructive">*</span>
                      </Label>
                      <Input 
                        id="amount"
                        type="number" 
                        min="0.01" 
                        step="0.01" 
                        value={formData.amount} 
                        onChange={(e) => handleFieldChange('amount', e.target.value)} 
                        placeholder="0.00"
                        className="bg-background border-input focus:ring-ring px-3 h-10 font-mono"
                        disabled={isSubmitting}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="payment-method" className="text-sm font-medium text-muted-foreground">
                        Payment Method <span className="text-destructive">*</span>
                      </Label>
                      <Select 
                        value={formData.paymentMethod} 
                        onValueChange={(v) => handleFieldChange('paymentMethod', v as any)}
                        disabled={isSubmitting}
                        required
                      >
                        <SelectTrigger className="bg-background border-input h-10 px-3">
                          <SelectValue placeholder="Select payment method" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border rounded-none">
                          {Object.entries(paymentMethodLabels).map(([value, label]) => (
                            <SelectItem key={value} value={value} className="rounded-none">
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar: Additional Documentation - Right Side */}
            <div className="lg:col-span-4">
              <Card className="bg-card border-border shadow-xs overflow-hidden h-full">
                <CardHeader className="border-b border-border bg-muted/30">
                  <CardTitle className="text-lg font-header font-semibold">Additional Documentation</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-sm font-medium text-muted-foreground">
                      Revenue Purpose / Notes
                    </Label>
                    <Textarea 
                      id="notes"
                      value={formData.notes} 
                      onChange={(e) => handleFieldChange('notes', e.target.value)} 
                      placeholder="Provide extended details, reference numbers, or context..."
                      className="min-h-[200px] bg-background border-input focus:ring-ring resize-none px-3"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="p-4 bg-muted/20 border border-dashed border-border rounded-md">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Notes are stored for audit purposes. Ensure reference numbers match internal ledger standards for reconciliation.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: Form Action Bar */}
      <section className="w-full border-t border-border bg-card mt-auto sticky bottom-0 z-10" data-controller-name="Form Action Bar">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="hidden sm:block">
              <p className="text-xs text-muted-foreground">
                {isSubmitting ? 'Syncing with secure financial ledger...' : 'Unsaved changes will be discarded.'}
              </p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1 sm:flex-none border-border hover:bg-accent hover:text-accent-foreground text-foreground px-6 py-2 h-11"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Discard
              </Button>
              <Button 
                type="submit" 
                className="flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-2 h-11 shadow-sm"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Create Revenue Record
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </form>
  )
}
