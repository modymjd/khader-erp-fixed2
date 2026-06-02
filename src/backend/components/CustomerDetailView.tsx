'use client';

import React from 'react';
import { ChevronLeft, CreditCard, Edit3, History, FileText, Wallet, ArrowLeftRight, Calendar, ChevronRight, User, Phone, Mail, MapPin, Clock, Info } from 'lucide-react';
import type { CustomerStatus, CustomerPaymentStatus, OrderStatus, OrderPaymentStatus, PaymentMethod, ReturnStatus } from '@/backend/actions/CustomerDetail';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { CustomerDetailState, CustomerDetailHandlers } from '@/backend/hooks/useCustomerDetail';
interface Props {
  state: CustomerDetailState;
  handlers: CustomerDetailHandlers;
}

// Semantic Mapping for Industrial High-Contrast Theme
const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-primary text-primary-foreground hover:bg-primary/90",
  INACTIVE: "bg-muted text-muted-foreground border-border",
  FULLY_PAID: "bg-emerald-600 text-white hover:bg-emerald-700",
  PARTIALLY_PAID: "bg-amber-500 text-white hover:bg-amber-600",
  UNPAID: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  COMPLETED: "bg-emerald-600 text-white",
  CANCELLED: "bg-destructive text-destructive-foreground",
  PROCESSED: "bg-primary text-primary-foreground",
  DRAFT: "bg-secondary text-secondary-foreground border-border",
  READY: "bg-blue-500 text-white",
  DELIVERED: "bg-indigo-600 text-white"
};
const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const CUSTOMER_PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partial',
  UNPAID: 'Unpaid'
};
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};
const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partial',
  FULLY_PAID: 'Paid'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Wallet',
  OTHER: 'Other'
};
const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled'
};
export const CustomerDetailView = ({
  state,
  handlers
}: Props) => {
  if (!state.customerId) {
    return <div className="flex flex-col items-center justify-center min-h-[80vh] bg-background" data-api-unique-id='customerdetailview-r6d7b283be7f0cf1a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <div className="p-8 text-center space-y-6 max-w-md bg-card border border-border rounded-lg shadow-sm" data-api-unique-id='customerdetailview-rb987607c6ea70e00-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center" data-api-unique-id='customerdetailview-r122e1e3c84597dff-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            <Info className="w-6 h-6 text-muted-foreground" data-api-unique-id='customerdetailview-r0139769f07104e2f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
          </div>
          <div className="space-y-2" data-api-unique-id='customerdetailview-r4eab0ca403153be8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            <h2 className="text-xl font-display font-bold text-foreground" data-api-unique-id='customerdetailview-r2d0ead9e30c9c245-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Customer Not Found</h2>
            <p className="text-sm text-muted-foreground" data-api-unique-id='customerdetailview-r0bfd6a6e05290300-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>The requested customer ID is missing or invalid. Please return to the master list.</p>
          </div>
          <Button variant="outline" className="w-full h-11" onClick={() => window.history.back()} data-api-unique-id='customerdetailview-r97691e010cb13f44-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            <ChevronLeft className="w-4 h-4 mr-2" data-api-unique-id='customerdetailview-r0db0d6798386b409-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Back to Directory
          </Button>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-[#f8fafc] font-body text-foreground selection:bg-accent selection:text-accent-foreground" data-api-unique-id='customerdetailview-r986d4fe8ed78dd1a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
      {/* 1. Context Control Header */}
      <section data-controller-name="Customer Header Actions" className="w-full border-b border-border bg-white shadow-sm sticky top-0 z-50" data-api-unique-id='customerdetailview-rccbbec653282d54c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='customerdetailview-r4a34ca561eba1116-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id='customerdetailview-r7ea30a7a02ec688f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            <div className="space-y-2" data-api-unique-id='customerdetailview-r011aa75572eed218-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <nav className="flex items-center text-[10px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='customerdetailview-rd230d106a55ee211-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <span data-api-unique-id='customerdetailview-r79651636443e7afb-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Directory</span>
                <ChevronRight className="w-3 h-3 mx-2 opacity-50" data-api-unique-id='customerdetailview-rf9b3e26daa6d44b6-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                <span className="text-primary" data-api-unique-id='customerdetailview-r16b6d2ba38b98f7a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Profile Detail</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3" data-api-unique-id='customerdetailview-rb8c7eb1b208463d2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <h1 className="text-2xl font-display font-bold tracking-tight text-slate-900" data-api-unique-id='customerdetailview-re4b07a1188317234-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  {state.profile?.name || "Initializing..."}
                </h1>
                <Badge variant="outline" className="font-mono text-[10px] bg-slate-50 border-slate-200" data-api-unique-id='customerdetailview-r40b3f1614477fc6c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  {state.profile?.customerCode}
                </Badge>
                {state.profile && <>
                    <Badge className={`${STATUS_STYLES[state.profile.status]} text-[10px] border-none uppercase px-2 py-0.5`} data-api-unique-id='customerdetailview-rfb7d6c015a3198f1-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      {CUSTOMER_STATUS_LABELS[state.profile.status]}
                    </Badge>
                    <Badge className={`${STATUS_STYLES[state.profile.paymentStatus]} text-[10px] border-none uppercase px-2 py-0.5`} data-api-unique-id='customerdetailview-rde3a932ef4b0d428-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      {CUSTOMER_PAYMENT_STATUS_LABELS[state.profile.paymentStatus]}
                    </Badge>
                  </>}
              </div>
            </div>

            <div className="flex items-center gap-2" data-api-unique-id='customerdetailview-r391f9d90a9281fff-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <Button variant="outline" className="h-10 px-5 text-xs font-bold border-slate-200 hover:bg-slate-50 transition-colors" onClick={handlers.handleEditCustomer} disabled={state.profileLoading} data-api-unique-id='customerdetailview-r8ac7c6877580afdf-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <Edit3 className="w-3.5 h-3.5 mr-2 text-primary" data-api-unique-id='customerdetailview-r7e46ef68da42c122-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Edit Profile
              </Button>
              <Button className="h-10 px-5 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" onClick={handlers.handleRegisterPayment} disabled={state.profileLoading} data-api-unique-id='customerdetailview-r2d71c73ef775fc1c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <CreditCard className="w-3.5 h-3.5 mr-2" data-api-unique-id='customerdetailview-r5f221708d088a6d7-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Register Payment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Analytical Insights */}
      <section data-controller-name="Customer Intelligence" className="w-full" data-api-unique-id='customerdetailview-raea801f0109fe363-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='customerdetailview-re5473130c76a01c4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch" data-api-unique-id='customerdetailview-r0ea8b0ba15b1ba8e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            {/* Demographic Card */}
            <Card className="h-full border-slate-200 shadow-sm overflow-hidden flex flex-col" data-api-unique-id='customerdetailview-rdc757e78cb8c977b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <CardHeader className="bg-slate-50/80 border-b border-slate-100 py-3.5" data-api-unique-id='customerdetailview-r6101e83d8ef9d5d2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 flex items-center" data-api-unique-id='customerdetailview-r1fa2852a2a302b69-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <User className="w-3.5 h-3.5 mr-2 text-primary" data-api-unique-id='customerdetailview-rf183269e93cd8d36-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Core Demographics
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1" data-api-unique-id='customerdetailview-rc771f4df6afda8b3-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                {state.profileLoading ? <LoadingSkeleton count={4} data-api-unique-id='customerdetailview-r5d0de5c59ed9d8a2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> : <div className="space-y-4" data-api-unique-id='customerdetailview-r9307a2bf4b9ebf35-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <DataPoint icon={<Clock className="w-3.5 h-3.5" data-api-unique-id='customerdetailview-r4cb1793294ac190a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />} label="Category" value={state.profile?.category} data-api-unique-id='customerdetailview-r319f53a468cc1402-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <DataPoint icon={<Phone className="w-3.5 h-3.5" data-api-unique-id='customerdetailview-r994426cb1527da80-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />} label="Contact" value={state.profile?.phone} data-api-unique-id='customerdetailview-r0a92726396533bba-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <DataPoint icon={<Mail className="w-3.5 h-3.5" data-api-unique-id='customerdetailview-r59e2cb298bb3ba99-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />} label="Email" value={state.profile?.email} data-api-unique-id='customerdetailview-rf4aa39b1218b2eec-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <DataPoint icon={<MapPin className="w-3.5 h-3.5" data-api-unique-id='customerdetailview-rc97ba07ee0f3f675-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />} label="Location" value={state.profile?.address} data-api-unique-id='customerdetailview-r319e6ca8cbcd412d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <div className="pt-4 border-t border-slate-100 mt-4" data-api-unique-id='customerdetailview-r1d12551027888694-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2" data-api-unique-id='customerdetailview-r6b277ff3ee967377-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Internal Remarks</p>
                      <p className="text-xs leading-relaxed text-slate-600 line-clamp-3 italic" data-api-unique-id='customerdetailview-raef7b5a734531251-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                        {state.profile?.notes || 'System: No historical notes recorded for this entity.'}
                      </p>
                    </div>
                  </div>}
              </CardContent>
            </Card>

            {/* Fiscal Summary */}
            <Card className="h-full border-slate-200 shadow-sm flex flex-col" data-api-unique-id='customerdetailview-ra77095dbd8050189-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <CardHeader className="bg-slate-50/80 border-b border-slate-100 py-3.5" data-api-unique-id='customerdetailview-r9b3a8284824d1393-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 flex items-center" data-api-unique-id='customerdetailview-r640e110426ca348d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Wallet className="w-3.5 h-3.5 mr-2 text-primary" data-api-unique-id='customerdetailview-r4ce8ba7927e8e028-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Fiscal Ledger
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-between" data-api-unique-id='customerdetailview-r12971e5f93bd4453-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <div className="grid grid-cols-2 gap-6" data-api-unique-id='customerdetailview-r17ca69efc05ae7c4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <MetricUnit label="Volume (Qty)" value={state.profile?.totalPurchasedQuantity.toFixed(2)} data-api-unique-id='customerdetailview-r7fe9251ab6e28a6b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                  <MetricUnit label="Gross Value" value={state.profile?.totalSalesValue.toFixed(2)} prefix="$" data-api-unique-id='customerdetailview-rfbe8ef25855e05cb-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100" data-api-unique-id='customerdetailview-r324f95f9f59728ca-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <div className="flex justify-between items-end" data-api-unique-id='customerdetailview-r6840f6b1034a4b36-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <MetricUnit label="Outstanding Balance" value={state.profile?.remainingBalance.toFixed(2)} prefix="$" highlight data-api-unique-id='customerdetailview-rcb519f0b451b8ac5-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <div className="text-right" data-api-unique-id='customerdetailview-r14b39caa2012042b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1" data-api-unique-id='customerdetailview-rc5dd717b2e8df695-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Receipted Total</p>
                      <p className="text-xl font-display font-bold text-emerald-600" data-api-unique-id='customerdetailview-r58e35e455cf9646d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>${state.profile?.totalPaid.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risk & Aging */}
            <Card className="h-full border-slate-200 shadow-sm flex flex-col" data-api-unique-id='customerdetailview-rf94451ff6df67b51-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <CardHeader className="bg-slate-50/80 border-b border-slate-100 py-3.5" data-api-unique-id='customerdetailview-r0be5f2ae55a78705-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 flex items-center" data-api-unique-id='customerdetailview-r272805d9b94f549a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <History className="w-3.5 h-3.5 mr-2 text-primary" data-api-unique-id='customerdetailview-r92ac4b5e4db68d0b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Risk Analysis (Aging)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1" data-api-unique-id='customerdetailview-rae775e619603d2f9-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                {state.aging ? <div className="space-y-4" data-api-unique-id='customerdetailview-r71bb82a821b5569e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <RiskRow label="Current (Net 0)" value={state.aging.notOverdue} color="text-emerald-600" percent={calculatePercent(state.aging.notOverdue, state.profile?.remainingBalance)} data-api-unique-id='customerdetailview-r5009e5e11ad10fea-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <RiskRow label="1-30 Days Due" value={state.aging.overdue1To30} color="text-amber-600" percent={calculatePercent(state.aging.overdue1To30, state.profile?.remainingBalance)} data-api-unique-id='customerdetailview-r4368f268d1ffe559-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <RiskRow label="31-60 Days Due" value={state.aging.overdue31To60} color="text-rose-500" percent={calculatePercent(state.aging.overdue31To60, state.profile?.remainingBalance)} data-api-unique-id='customerdetailview-rb31b79108a848d13-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <RiskRow label="60+ Days Critical" value={state.aging.overdue60Plus} color="text-rose-700 font-bold" percent={calculatePercent(state.aging.overdue60Plus, state.profile?.remainingBalance)} data-api-unique-id='customerdetailview-r8dfce9f7db7a826d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex mt-8" data-api-unique-id='customerdetailview-rc595104605466ca0-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <div className="h-full bg-emerald-500 transition-all duration-500" style={{
                    width: `${calculatePercent(state.aging.notOverdue, state.profile?.remainingBalance)}%`
                  }} data-api-unique-id='customerdetailview-re36c59b33ac5432f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                      <div className="h-full bg-amber-500 transition-all duration-500" style={{
                    width: `${calculatePercent(state.aging.overdue1To30, state.profile?.remainingBalance)}%`
                  }} data-api-unique-id='customerdetailview-rea73e1565c32e203-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                      <div className="h-full bg-rose-500 transition-all duration-500" style={{
                    width: `${calculatePercent(state.aging.overdue31To60 + state.aging.overdue60Plus, state.profile?.remainingBalance)}%`
                  }} data-api-unique-id='customerdetailview-r389072190b2a691a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    </div>
                  </div> : <div className="flex items-center justify-center h-full text-slate-400 text-xs italic" data-api-unique-id='customerdetailview-rf59663822a1c61a8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Risk profile not computed</div>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Transactional Matrices */}
      <section data-controller-name="Transactional Data Ledger" className="w-full" data-api-unique-id='customerdetailview-r4122552d2134bf31-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='customerdetailview-rc2c9da6a2bb4f6ac-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          <Tabs value={state.activeTab} onValueChange={handlers.setActiveTab} className="w-full space-y-6" data-api-unique-id='customerdetailview-r9b2f2e717268328b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
            <TabsList className="flex w-fit bg-slate-100 p-1 border border-slate-200 rounded-md" data-api-unique-id='customerdetailview-rbb3accb5705858f9-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <TabsTrigger value="orders" className="text-xs font-bold px-6 py-2 transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary" data-api-unique-id='customerdetailview-r80cc47d5b73223a9-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <FileText className="w-3.5 h-3.5 mr-2" data-api-unique-id='customerdetailview-re9608cc309ae3baf-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Order Matrix
              </TabsTrigger>
              <TabsTrigger value="payments" className="text-xs font-bold px-6 py-2 transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary" data-api-unique-id='customerdetailview-r1f101910f908ab45-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <CreditCard className="w-3.5 h-3.5 mr-2" data-api-unique-id='customerdetailview-r81111f0a07ff59c2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Payment Ledger
              </TabsTrigger>
              <TabsTrigger value="returns" className="text-xs font-bold px-6 py-2 transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary" data-api-unique-id='customerdetailview-rd7e2b67f6f346a93-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <ArrowLeftRight className="w-3.5 h-3.5 mr-2" data-api-unique-id='customerdetailview-rda9af341f637b278-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /> Return History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="mt-0 focus-visible:ring-0 animate-in fade-in duration-300" data-api-unique-id='customerdetailview-r231c1b7764c1f482-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='customerdetailview-r09b55423fe7eed75-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-4 bg-white" data-api-unique-id='customerdetailview-r225c2c5d28f9e6c6-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Select value={state.orderFilter} onValueChange={(val: 'OPEN' | 'ALL') => handlers.setOrderFilter(val)} data-api-unique-id='customerdetailview-re827f91224c303fe-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <SelectTrigger className="w-[180px] h-9 text-xs font-medium border-slate-200 focus:ring-primary/20" data-api-unique-id='customerdetailview-rdb8924bf33d3f116-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <SelectValue placeholder="Scope Filter" data-api-unique-id='customerdetailview-r5ddfe582ea83630c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='customerdetailview-rccced324aa3530ab-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <SelectItem value="OPEN" className="text-xs" data-api-unique-id='customerdetailview-rd3a91cdb5d90af7a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Active Orders</SelectItem>
                      <SelectItem value="ALL" className="text-xs" data-api-unique-id='customerdetailview-raabd5b030aec5a4f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Full Archive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <MatrixContainer isLoading={state.ordersLoading} isEmpty={state.ordersData.length === 0} emptyMsg="No order records found in this scope." data-api-unique-id='customerdetailview-r3832d4687c3d29ca-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Table data-api-unique-id='customerdetailview-r50fa8ddcbfadd4ac-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <TableHeader className="bg-slate-50" data-api-unique-id='customerdetailview-rf7dbb8d00f286b77-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <TableRow className="hover:bg-transparent border-slate-100" data-api-unique-id='customerdetailview-r5dcf9614b116d721-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                        <TableHead className="w-[120px] text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-re8f2cc8e69b2de22-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>ID Reference</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r9d4a33259ea31745-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Date Issued</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-rd1b3c9d6e89995a2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Gross Total</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-re18842485e0ea89d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Receipted</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-rc765ff4e964cfa7d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Payable</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r48b73fa901c23be6-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Lifecycle</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-r843764570740e63c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Control</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='customerdetailview-r8d674323314d797c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      {state.ordersData.map((order, index) => <TableRow key={order.id} className="hover:bg-slate-50/50 border-slate-100 group transition-colors" data-api-unique-id='customerdetailview-r05f8828646bcec21-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                          <TableCell className="font-mono text-xs font-bold text-slate-900" data-api-unique-id='customerdetailview-rd6854e2de9be7bdb-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{order.orderCode}</TableCell>
                          <TableCell className="text-xs text-slate-600" data-api-unique-id='customerdetailview-rda19ca43a6629741-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{handlers.formatDate(order.orderDate)}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-slate-900" data-api-unique-id='customerdetailview-r8cf7989bfefd849e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>${order.totalAmount.toFixed(2)}</TableCell>
                          <TableCell className="text-xs font-medium text-right text-emerald-600" data-api-unique-id='customerdetailview-r844e0e5b0bc748fa-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>${order.paidAmount.toFixed(2)}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-rose-600" data-api-unique-id='customerdetailview-r8d1bd50339e64441-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>${order.remainingAmount.toFixed(2)}</TableCell>
                          <TableCell data-api-unique-id='customerdetailview-r56b262c390abaf74-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                            <Badge className={`${STATUS_STYLES[order.status] || "bg-slate-200"} text-[9px] uppercase border-none px-2 py-0`} data-api-unique-id='customerdetailview-re081e47d83e0d63d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                              {ORDER_STATUS_LABELS[order.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right" data-api-unique-id='customerdetailview-r2567b634034a4d5e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-8 px-3 text-[10px] font-bold text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => handlers.handleViewOrderDetail(order.id)} data-api-unique-id='customerdetailview-rf030bfb50189b160-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                              Details
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </MatrixContainer>
                <MatrixPagination page={state.orderPage} pageSize={state.ordersPageSize} total={state.ordersTotal} onPageChange={handlers.setOrderPage} data-api-unique-id='customerdetailview-rb0f4306f59e2260a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="mt-0 focus-visible:ring-0 animate-in fade-in duration-300" data-api-unique-id='customerdetailview-r9fd66effba12e18a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='customerdetailview-r914053abaaad345d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-4 bg-white" data-api-unique-id='customerdetailview-rc778946e8371985e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <div className="flex items-center gap-2" data-api-unique-id='customerdetailview-rb06d716edf32c817-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <Calendar className="w-4 h-4 text-slate-400" data-api-unique-id='customerdetailview-r99039c3beb235869-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <Input type="date" className="w-[160px] h-9 text-xs border-slate-200 focus:ring-primary/20" value={state.paymentStartDate} onChange={e => handlers.setPaymentStartDate(e.target.value)} data-api-unique-id='customerdetailview-re24fe84fdb21ed59-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    <span className="text-[10px] font-bold text-slate-400 uppercase mx-1" data-api-unique-id='customerdetailview-r373f87f1f59dc0c1-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>to</span>
                    <Input type="date" className="w-[160px] h-9 text-xs border-slate-200 focus:ring-primary/20" value={state.paymentEndDate} onChange={e => handlers.setPaymentEndDate(e.target.value)} data-api-unique-id='customerdetailview-r70cf046d68e93f89-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                  </div>
                </div>
                <MatrixContainer isLoading={state.paymentsLoading} isEmpty={state.paymentsData.length === 0} emptyMsg="No financial entries recorded in this window." data-api-unique-id='customerdetailview-r24248aa295172070-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Table data-api-unique-id='customerdetailview-rf77eaa89b038a237-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <TableHeader className="bg-slate-50" data-api-unique-id='customerdetailview-rd1d2052af40845f3-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <TableRow className="hover:bg-transparent border-slate-100" data-api-unique-id='customerdetailview-r1b6f58e8c4c158e2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-rcd1a6514e572dc79-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Entry ID</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r306560e8c905c55d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Clearance Date</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-r3e7b610e55ebfd91-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Amount Value</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-rb43982aafce1db4e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Method</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-rfa214ec478f3e663-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Ref Code</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r2856c2f0c0e50051-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Ledger Memo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='customerdetailview-r172915f6d173bc64-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      {state.paymentsData.map((payment, index) => <TableRow key={payment.id} className="hover:bg-slate-50/50 border-slate-100 group transition-colors" data-api-unique-id='customerdetailview-r04fde873f7099f5b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                          <TableCell className="font-mono text-xs font-bold text-slate-900" data-api-unique-id='customerdetailview-ra3e9ad75fa7801bd-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{payment.paymentCode}</TableCell>
                          <TableCell className="text-xs text-slate-600" data-api-unique-id='customerdetailview-r5433da1011f757d4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{handlers.formatDate(payment.paymentDate)}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-emerald-600 font-display text-lg" data-api-unique-id='customerdetailview-r777d7d1a151e198b-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>${payment.amount.toFixed(2)}</TableCell>
                          <TableCell className="text-xs" data-api-unique-id='customerdetailview-r61142e49b8fd6e32-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                            <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-[10px] font-bold text-slate-600 uppercase border border-slate-200" data-api-unique-id='customerdetailview-rcee7b41c39e4e690-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                              {PAYMENT_METHOD_LABELS[payment.paymentMethod]}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs font-mono text-slate-500" data-api-unique-id='customerdetailview-r2f6e8f481e1c7820-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{payment.reference || 'N/A'}</TableCell>
                          <TableCell className="text-xs text-slate-600 max-w-[200px] truncate italic" data-api-unique-id='customerdetailview-ra86fc4662a65ed39-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{payment.notes || '--'}</TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </MatrixContainer>
                <MatrixPagination page={state.paymentPage} pageSize={state.paymentsPageSize} total={state.paymentsTotal} onPageChange={handlers.setPaymentPage} data-api-unique-id='customerdetailview-re2c7b0e1238d9da8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
              </Card>
            </TabsContent>

            <TabsContent value="returns" className="mt-0 focus-visible:ring-0 animate-in fade-in duration-300" data-api-unique-id='customerdetailview-r2c48c71f3d43c834-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='customerdetailview-rebc80445b4aa51a5-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-4 bg-white" data-api-unique-id='customerdetailview-r8ac26fd9440e9a70-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Select value={state.returnStatusFilter} onValueChange={(val: ReturnStatus | 'ALL') => handlers.setReturnStatusFilter(val)} data-api-unique-id='customerdetailview-r2ec540c37fdd1ae8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <SelectTrigger className="w-[200px] h-9 text-xs font-medium border-slate-200 focus:ring-primary/20" data-api-unique-id='customerdetailview-ra375c4854f4aefc9-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <SelectValue placeholder="Status Filter" data-api-unique-id='customerdetailview-r8147eda986380b81-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='customerdetailview-r99fb48ca9d093431-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <SelectItem value="ALL" className="text-xs" data-api-unique-id='customerdetailview-rc99950749d5ef1e8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Full Inventory Return</SelectItem>
                      <SelectItem value="DRAFT" className="text-xs" data-api-unique-id='customerdetailview-rdf3c0763d3e96fd7-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Draft Adjustments</SelectItem>
                      <SelectItem value="PROCESSED" className="text-xs" data-api-unique-id='customerdetailview-r368e0c3b56514318-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Completed Logs</SelectItem>
                      <SelectItem value="CANCELLED" className="text-xs" data-api-unique-id='customerdetailview-r323f5abba67897bf-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Voided Records</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <MatrixContainer isLoading={state.returnsLoading} isEmpty={state.returnsData.length === 0} emptyMsg="No return requests or adjustments found." data-api-unique-id='customerdetailview-r9558e60f47cff96d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                  <Table data-api-unique-id='customerdetailview-r077c4842d800cace-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                    <TableHeader className="bg-slate-50" data-api-unique-id='customerdetailview-r6fb599932b1bd81d-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      <TableRow className="hover:bg-transparent border-slate-100" data-api-unique-id='customerdetailview-r1ca15010d5b6a274-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r23db58c362db0363-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Return Ref</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r5d1f400f9674452c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Log Date</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-ref6e1f26d79f353f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Order Origin</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-r4c65b1aee7ac43fa-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Debit Impact</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r730aede82e4e3d05-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Root Cause</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='customerdetailview-r10d499eef97d7ecf-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Status</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='customerdetailview-re13007f24cc9f5b2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Control</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='customerdetailview-rc5e3a7f1dedfb24c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
                      {state.returnsData.map((ret, index) => <TableRow key={ret.id} className="hover:bg-slate-50/50 border-slate-100 group transition-colors" data-api-unique-id='customerdetailview-r143061cfc09816ee-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                          <TableCell className="font-mono text-xs font-bold text-slate-900" data-api-unique-id='customerdetailview-r024f152967dcc71c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{ret.returnCode}</TableCell>
                          <TableCell className="text-xs text-slate-600" data-api-unique-id='customerdetailview-re79fa85b3040e32f-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{handlers.formatDate(ret.returnDate)}</TableCell>
                          <TableCell className="text-xs font-mono text-slate-500" data-api-unique-id='customerdetailview-rf67e9a7a58bbf555-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{ret.orderCode || 'Orphaned'}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-rose-600" data-api-unique-id='customerdetailview-r063b77ed6dfe2ea0-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>-${ret.financialImpact.toFixed(2)}</TableCell>
                          <TableCell className="text-xs text-slate-600 truncate max-w-[150px]" data-api-unique-id='customerdetailview-r31f781e3441f9364-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>{ret.reason}</TableCell>
                          <TableCell data-api-unique-id='customerdetailview-r5cea645d77773da6-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                            <Badge className={`${STATUS_STYLES[ret.status] || "bg-slate-200"} text-[9px] uppercase border-none px-2 py-0`} data-api-unique-id='customerdetailview-r2dfcfc256c4c4ce5-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                              {RETURN_STATUS_LABELS[ret.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right" data-api-unique-id='customerdetailview-r02946b0c75d53a64-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-8 px-3 text-[10px] font-bold text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => handlers.handleViewReturnDetail(ret.id)} data-api-unique-id='customerdetailview-r6a1eda77d35d6ff4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
                              Details
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </MatrixContainer>
                <MatrixPagination page={state.returnPage} pageSize={state.returnsPageSize} total={state.returnsTotal} onPageChange={handlers.setReturnPage} data-api-unique-id='customerdetailview-rdcb719b80c73dce8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' />
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>;
};

/** 
 * UI Component Helpers 
 */

const DataPoint = ({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | null;
}) => <div className="flex items-start gap-4 text-xs group" data-api-unique-id='customerdetailview-r695f50b24ab937e5-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
    <div className="mt-0.5 text-slate-300 group-hover:text-primary transition-colors" data-api-unique-id='customerdetailview-r02e34d33344361fa-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{icon}</div>
    <div className="space-y-0.5 flex-1 border-b border-slate-50 pb-2" data-api-unique-id='customerdetailview-r5b7ceed0fc0fe33e-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest" data-api-unique-id='customerdetailview-r2bdf5113ad99aae6-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{label}</p>
      <p className="text-slate-700 font-medium truncate" data-api-unique-id='customerdetailview-ra95f1330e78722b8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{value || 'Not Disclosed'}</p>
    </div>
  </div>;
const MetricUnit = ({
  label,
  value,
  prefix = "",
  highlight = false
}: {
  label: string;
  value?: string;
  prefix?: string;
  highlight?: boolean;
}) => <div className="flex flex-col space-y-1" data-api-unique-id='customerdetailview-r99a5b091385e949c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest" data-api-unique-id='customerdetailview-r7cb269a93f110e86-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{label}</span>
    <span className={`text-2xl font-display font-bold ${highlight ? 'text-primary' : 'text-slate-900'}`} data-api-unique-id='customerdetailview-rfdbe72189ab3dedc-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
      {prefix}{value || '0.00'}
    </span>
  </div>;
const RiskRow = ({
  label,
  value,
  color,
  percent
}: {
  label: string;
  value: number;
  color: string;
  percent: number;
}) => <div className="space-y-1" data-api-unique-id='customerdetailview-r804bc63c3cc72f68-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
    <div className="flex justify-between items-center text-[11px]" data-api-unique-id='customerdetailview-rb904e53f6afdfab2-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
      <span className="text-slate-500 font-medium" data-api-unique-id='customerdetailview-rb1a36be4e10c45d4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{label}</span>
      <span className={`font-mono font-bold ${color}`} data-api-unique-id='customerdetailview-r85d3c4fca4b944cc-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>${value.toLocaleString(undefined, {
        minimumFractionDigits: 2
      })}</span>
    </div>
    <div className="flex justify-end" data-api-unique-id='customerdetailview-r13adc99dcd5eccf4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <span className="text-[8px] font-bold text-slate-300 uppercase" data-api-unique-id='customerdetailview-r93530d390736fce8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{percent.toFixed(1)}% Weight</span>
    </div>
  </div>;
const LoadingSkeleton = ({
  count
}: {
  count: number;
}) => <div className="space-y-6 animate-pulse" data-api-unique-id='customerdetailview-rd0a69d09040f825c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
    {Array.from({
    length: count
  }).map((_, index) => <div key={index} className="space-y-2" data-api-unique-id='customerdetailview-rdcd94e2b82417356-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1'>
        <div className="h-2 bg-slate-100 rounded w-1/4" data-api-unique-id='customerdetailview-r5795346e1dbfbd7a-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1' />
        <div className="h-3 bg-slate-50 rounded w-3/4" data-api-unique-id='customerdetailview-rcfcec915bd66d8a1-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' data-api-in-loop='1' />
      </div>)}
  </div>;
const MatrixContainer = ({
  isLoading,
  isEmpty,
  emptyMsg,
  children
}: {
  isLoading: boolean;
  isEmpty: boolean;
  emptyMsg: string;
  children: React.ReactNode;
}) => {
  if (isLoading) return <div className="py-24 flex flex-col items-center justify-center gap-4 text-slate-400" data-api-unique-id='customerdetailview-r6371e7d377c5d944-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'><div className="w-8 h-8 border-2 border-slate-200 border-t-primary rounded-full animate-spin" data-api-unique-id='customerdetailview-r2f09f52a02dd6af1-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView' /><span className="text-xs font-bold uppercase tracking-widest" data-api-unique-id='customerdetailview-rad56c628be372597-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>Querying Ledger...</span></div>;
  if (isEmpty) return <div className="py-24 text-center text-slate-400 text-xs italic bg-slate-50/30" data-api-unique-id='customerdetailview-ra1671d79ab5cf60c-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{emptyMsg}</div>;
  return <div className="overflow-x-auto w-full" data-api-unique-id='customerdetailview-rf273256bc569d5d4-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{children}</div>;
};
const MatrixPagination = ({
  page,
  pageSize,
  total,
  onPageChange
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (fn: (p: number) => number) => void;
}) => {
  const totalPages = Math.ceil(total / pageSize) || 1;
  return <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30" data-api-unique-id='customerdetailview-r321b953cd1596e05-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest" data-api-unique-id='customerdetailview-rb0857b8cd0dd6f57-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        Showing Page <span className="text-slate-900" data-api-unique-id='customerdetailview-rb11b82c3431a08a8-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{page}</span> of <span className="text-slate-900" data-api-unique-id='customerdetailview-r815bae1919be94f1-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>{totalPages}</span>
      </p>
      <div className="flex gap-2" data-api-unique-id='customerdetailview-r2bcb2aca51253367-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
        <Button variant="outline" size="sm" className="h-8 px-3 text-[10px] font-bold border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 transition-all" disabled={page <= 1} onClick={() => onPageChange(p => p - 1)} data-api-unique-id='customerdetailview-r4ab2a872997c63d3-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          Previous
        </Button>
        <Button variant="outline" size="sm" className="h-8 px-3 text-[10px] font-bold border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 transition-all" disabled={page >= totalPages} onClick={() => onPageChange(p => p + 1)} data-api-unique-id='customerdetailview-r50f6b147ad19f856-s875852051' data-api-unique-page-name='src/backend/components/CustomerDetailView'>
          Next
        </Button>
      </div>
    </div>;
};
const calculatePercent = (val: number, total?: number) => {
  if (!total || total === 0) return 0;
  return val / total * 100;
};