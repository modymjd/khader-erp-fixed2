'use client';

import React from 'react';
import { ChevronRight, Save, XCircle, ArrowLeft, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { ManualRevenueCreateState, ManualRevenueCreateHandlers } from '@/backend/hooks/useManualRevenueCreate';
interface Props {
  state: ManualRevenueCreateState;
  handlers: ManualRevenueCreateHandlers;
}

/**
 * ManualRevenueCreateView
 * A high-density, industrially rigorous interface for manual revenue entry.
 * Built with Next.js, Tailwind CSS, and shadcn/ui.
 */
export const ManualRevenueCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    formData,
    isSubmitting,
    paymentMethodLabels
  } = state;
  const {
    handleFieldChange,
    handleSubmit,
    handleCancel
  } = handlers;
  return <form onSubmit={handleSubmit} className="min-h-screen flex flex-col bg-background text-foreground font-body selection:bg-accent selection:text-accent-foreground" data-api-unique-id='manualrevenuecreateview-r5bd73d3a4873da10-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
      {/* HEADER SECTION */}
      <section className="w-full bg-card border-b border-border" data-controller-name="Header Navigation" data-api-unique-id='manualrevenuecreateview-r47238b4e97750292-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='manualrevenuecreateview-r3c7e32caa6b3702a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
          <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground mb-4 font-display font-bold" data-api-unique-id='manualrevenuecreateview-r21ac5639ed16655f-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
            <span data-api-unique-id='manualrevenuecreateview-r26707e1febd9553c-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>Finance</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='manualrevenuecreateview-r9460b81c01dc8109-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
            <span data-api-unique-id='manualrevenuecreateview-r1c3237f40e1a6151-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>Revenue</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='manualrevenuecreateview-ra776fef62af4d528-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
            <span className="text-primary" data-api-unique-id='manualrevenuecreateview-rc80c9574ac1bc4b3-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>New Entry</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-api-unique-id='manualrevenuecreateview-r9234fd816777c057-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
            <div className="space-y-1" data-api-unique-id='manualrevenuecreateview-r7f3f5e0de2c0c09a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <h1 className="text-4xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='manualrevenuecreateview-r42974f96d3a97180-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                Manual Revenue Entry
              </h1>
              <p className="text-muted-foreground text-sm max-w-2xl" data-api-unique-id='manualrevenuecreateview-rb192d208eaac706c-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                Record specialized revenue streams, consulting fees, or secondary sales. Ensure all ledger entries comply with internal audit standards.
              </p>
            </div>
            <Button type="button" variant="outline" className="h-10 border-border hover:bg-secondary hover:text-secondary-foreground transition-all flex items-center gap-2 px-4 shrink-0" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-red625f64798981fb-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <ArrowLeft className="w-4 h-4" data-api-unique-id='manualrevenuecreateview-r15378a039372234d-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
              Back to Records
            </Button>
          </div>
        </div>
      </section>

      {/* FORM CONTENT SECTION */}
      <section className="w-full flex-grow" data-controller-name="Revenue Creation Form" data-api-unique-id='manualrevenuecreateview-r4121c0c948a2b4cf-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='manualrevenuecreateview-r154a22e1914e72e6-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='manualrevenuecreateview-r51910a5c63b99451-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
            
            {/* Left Column: Transactional Data */}
            <div className="lg:col-span-8 space-y-6" data-api-unique-id='manualrevenuecreateview-r0789c6ff8941c0c0-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='manualrevenuecreateview-rf9030cebe47d1e17-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4" data-api-unique-id='manualrevenuecreateview-rf5ba9f311fd66a41-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <CardTitle className="text-base font-header font-bold uppercase tracking-tight flex items-center gap-2" data-api-unique-id='manualrevenuecreateview-r10f8f0d966a8b509-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <span className="w-1.5 h-4 bg-primary rounded-full" data-api-unique-id='manualrevenuecreateview-r07562a391baf31d8-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    Transaction Identification
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='manualrevenuecreateview-rc2ea5c6a6cfc2d0d-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='manualrevenuecreateview-r38909b6c1e864863-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <div className="space-y-2.5" data-api-unique-id='manualrevenuecreateview-r280376a94a040991-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      <Label htmlFor="description" className="text-sm font-semibold text-secondary-foreground" data-api-unique-id='manualrevenuecreateview-r5f43e8acec7bfd23-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        Description <span className="text-destructive" data-api-unique-id='manualrevenuecreateview-r9c3cd21cc9c4b06a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>*</span>
                      </Label>
                      <Input id="description" value={formData.description} onChange={e => handleFieldChange('description', e.target.value)} placeholder="e.g. Q3 Strategic Consulting Services" className="h-10 px-3 bg-background border-input focus:ring-ring transition-shadow" disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-r11dd3b4fe41c30bf-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='manualrevenuecreateview-r9d6f667dffa0ab5a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      <Label htmlFor="revenue-date" className="text-sm font-semibold text-secondary-foreground" data-api-unique-id='manualrevenuecreateview-re80bdcd4598754dc-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        Posting Date <span className="text-destructive" data-api-unique-id='manualrevenuecreateview-ra78b1b0af45c8948-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>*</span>
                      </Label>
                      <Input id="revenue-date" type="date" value={formData.date} onChange={e => handleFieldChange('date', e.target.value)} className="h-10 px-3 bg-background border-input focus:ring-ring transition-shadow" disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-r2813bf7a535717b5-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='manualrevenuecreateview-r1658667e29566520-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4" data-api-unique-id='manualrevenuecreateview-r813aa71916c5ced5-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <CardTitle className="text-base font-header font-bold uppercase tracking-tight flex items-center gap-2" data-api-unique-id='manualrevenuecreateview-rc234bf28f71ada45-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <span className="w-1.5 h-4 bg-primary rounded-full" data-api-unique-id='manualrevenuecreateview-r69c388716fa4dc44-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    Financial Valuation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='manualrevenuecreateview-r2719055c0e726fc3-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='manualrevenuecreateview-rc83c7736f4beef6e-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <div className="space-y-2.5" data-api-unique-id='manualrevenuecreateview-r149ad5b4ee2fbf1b-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      <Label htmlFor="amount" className="text-sm font-semibold text-secondary-foreground" data-api-unique-id='manualrevenuecreateview-rfc0db38505512db1-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        Gross Amount (USD) <span className="text-destructive" data-api-unique-id='manualrevenuecreateview-re7590290dcc44428-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>*</span>
                      </Label>
                      <div className="relative" data-api-unique-id='manualrevenuecreateview-r6b4a07f0d156cfcd-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        <Input id="amount" type="number" min="0.01" step="0.01" value={formData.amount} onChange={e => handleFieldChange('amount', e.target.value)} placeholder="0.00" className="h-10 px-3 bg-background border-input focus:ring-ring transition-shadow font-mono text-lg font-medium" disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-r6bcc138359213128-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                      </div>
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='manualrevenuecreateview-r13afcdf9cc70ad91-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      <Label htmlFor="payment-method" className="text-sm font-semibold text-secondary-foreground" data-api-unique-id='manualrevenuecreateview-rfcd0b50aae155c70-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        Settlement Method <span className="text-destructive" data-api-unique-id='manualrevenuecreateview-r62fb1f7c383b00eb-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>*</span>
                      </Label>
                      <Select value={formData.paymentMethod} onValueChange={v => handleFieldChange('paymentMethod', v as any)} disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-r3cb73d317008c5f3-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                        <SelectTrigger className="h-10 px-3 bg-background border-input focus:ring-ring transition-shadow" data-api-unique-id='manualrevenuecreateview-r024806fd2cc823ad-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                          <SelectValue placeholder="Select method" data-api-unique-id='manualrevenuecreateview-r09b6f830218f4e3a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                        </SelectTrigger>
                        <SelectContent className="border-border rounded-md" data-api-unique-id='manualrevenuecreateview-rbfd4cdb2a70b3970-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                          {Object.entries(paymentMethodLabels).map(([value, label], index) => <SelectItem key={value} value={value} className="py-2 cursor-pointer" data-api-unique-id='manualrevenuecreateview-r5556032fbbee7ea8-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' data-api-in-loop='1'>
                              {label}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Documentation & Meta */}
            <div className="lg:col-span-4 space-y-6" data-api-unique-id='manualrevenuecreateview-r5ccc8a110782b2ae-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <Card className="border-border shadow-xs h-full flex flex-col overflow-hidden" data-api-unique-id='manualrevenuecreateview-r32ed502e771e341d-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-4" data-api-unique-id='manualrevenuecreateview-ref385435fbc6f30e-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <CardTitle className="text-base font-header font-bold uppercase tracking-tight" data-api-unique-id='manualrevenuecreateview-r137b3d53c63dc11c-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    Audit Documentation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6 flex-grow" data-api-unique-id='manualrevenuecreateview-r217d4a8fac3bfd39-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                  <div className="space-y-2.5" data-api-unique-id='manualrevenuecreateview-re20ab1adbffd787c-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <Label htmlFor="notes" className="text-sm font-semibold text-secondary-foreground" data-api-unique-id='manualrevenuecreateview-r67b11397f17717f0-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      Transaction Narrative
                    </Label>
                    <Textarea id="notes" value={formData.notes} onChange={e => handleFieldChange('notes', e.target.value)} placeholder="Enter detailed justification or internal reference numbers..." className="min-h-[220px] px-3 py-2 bg-background border-input focus:ring-ring resize-none leading-relaxed" disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-r07a7c703efb643fa-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                  </div>

                  <Alert className="bg-accent/30 border-accent text-accent-foreground py-3" data-api-unique-id='manualrevenuecreateview-rf4293350a97210c5-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <Info className="h-4 w-4" data-api-unique-id='manualrevenuecreateview-rb7519c69dcd091d8-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    <AlertDescription className="text-[11px] leading-snug" data-api-unique-id='manualrevenuecreateview-re90d65ad5e707b97-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                      Data entered here is final once submitted. Ensure all decimal points and dates are verified against bank statements or physical invoices.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY ACTION BAR */}
      <section className="w-full border-t border-border bg-card/80 backdrop-blur-sm sticky bottom-0 z-50" data-controller-name="Form Action Bar" data-api-unique-id='manualrevenuecreateview-rb140446b9c587700-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='manualrevenuecreateview-ra2c8d6be6104feb0-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='manualrevenuecreateview-rc505bc93e6a5ce1f-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
            <div className="flex items-center gap-3" data-api-unique-id='manualrevenuecreateview-re2a1a458130e01ca-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <div className={`w-2 h-2 rounded-full ${isSubmitting ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} data-api-unique-id='manualrevenuecreateview-r7ef7de16e76157af-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
              <span className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground" data-api-unique-id='manualrevenuecreateview-r691aac6ccc674bce-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                {isSubmitting ? 'Syncing Ledger Data...' : 'System Ready for Entry'}
              </span>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto" data-api-unique-id='manualrevenuecreateview-r503219861a07fbaf-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
              <Button type="button" variant="ghost" className="h-11 px-6 font-semibold hover:bg-destructive hover:text-destructive-foreground transition-colors" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-r19d367e19742284a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                <XCircle className="w-4 h-4 mr-2" data-api-unique-id='manualrevenuecreateview-r08bd0bc1dc3a0395-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                Cancel Entry
              </Button>
              <Button type="submit" className="h-11 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-header font-bold shadow-md transition-all active:scale-[0.98] disabled:opacity-70" disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-r623feaf18a18d567-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                {isSubmitting ? <div className="flex items-center gap-2" data-api-unique-id='manualrevenuecreateview-rb2f87f550ff6d021-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" data-api-unique-id='manualrevenuecreateview-rfc0b454f878b6913-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    Verifying...
                  </div> : <div className="flex items-center gap-2" data-api-unique-id='manualrevenuecreateview-r98263d0ee2ab95d3-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView'>
                    <Save className="w-4 h-4" data-api-unique-id='manualrevenuecreateview-r9fe6250cef3f312a-s1575166559' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView' />
                    Commit Revenue Record
                  </div>}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </form>;
};
export default ManualRevenueCreateView;