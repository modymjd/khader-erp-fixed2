'use client';

import React from 'react';
import { ChevronRight, Search, Calculator, CreditCard, FileText, ArrowRight, History, CheckCircle2, AlertCircle, User, DollarSign, TrendingDown } from 'lucide-react';
import type { PaymentMethod } from '@/backend/actions/CustomerPaymentRegistration';
import type { CustomerPaymentRegistrationState, CustomerPaymentRegistrationHandlers } from '@/backend/hooks/useCustomerPaymentRegistration';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
interface Props {
  state: CustomerPaymentRegistrationState;
  handlers: CustomerPaymentRegistrationHandlers;
}
export const CustomerPaymentRegistrationView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    isSubmitting,
    customerContext,
    allocations,
    form,
    searchQuery,
    searchResults,
    isSearchLoading,
    hasSearched,
    totalAllocated,
    paymentAmountNum,
    unallocatedAmount,
    projectedRemainingDebt,
    isBalanced,
    tableTotals,
    PAYMENT_METHOD_LABELS,
    ORDER_STATUS_LABELS
  } = state;

  // Loading State
  if (isLoading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background space-y-6" data-api-unique-id='customerpaymentregistrationview-r4d1f5aa4d9d03583-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='customerpaymentregistrationview-rc2818d0b505955b7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" data-api-unique-id='customerpaymentregistrationview-rbc532445ceb3faa6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'></div>
          <div className="absolute h-8 w-8 rounded-full bg-primary/10" data-api-unique-id='customerpaymentregistrationview-rb6227b871b1068e2-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'></div>
        </div>
        <div className="text-center" data-api-unique-id='customerpaymentregistrationview-r4564c355ee440103-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <p className="text-lg font-header font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-rc55e8a7165feee1d-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Loading Financial Context</p>
          <p className="text-sm font-body text-muted-foreground" data-api-unique-id='customerpaymentregistrationview-r74254d2e9c7dfa65-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Preparing secure payment environment...</p>
        </div>
      </div>;
  }

  // --- Search View Implementation ---
  if (!customerContext) {
    return <div className="min-h-screen bg-background font-body flex flex-col" data-api-unique-id='customerpaymentregistrationview-r6370d883b7108417-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        {/* Header Section */}
        <section className="w-full bg-card border-b border-border" data-controller-name="Payment Module Header" data-api-unique-id='customerpaymentregistrationview-r4e8bef6039a54787-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <div className="container mx-auto px-8 py-6" data-api-unique-id='customerpaymentregistrationview-r4e681c3988f7957b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='customerpaymentregistrationview-r543c77c221904fe3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <div className="space-y-1" data-api-unique-id='customerpaymentregistrationview-rbabe6f1a171d0d66-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1" data-api-unique-id='customerpaymentregistrationview-re95e48a313ef27bd-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <span data-api-unique-id='customerpaymentregistrationview-r19e7bf19ccaa13e3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Home</span>
                  <ChevronRight className="w-3 h-3" data-api-unique-id='customerpaymentregistrationview-r03be43fdc2b350ec-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  <span data-api-unique-id='customerpaymentregistrationview-rd79e5824c5050dfb-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Customers</span>
                  <ChevronRight className="w-3 h-3" data-api-unique-id='customerpaymentregistrationview-rc1a10e4722bf52df-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  <span className="text-primary" data-api-unique-id='customerpaymentregistrationview-rf4126fd86afec71b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Payment Registration</span>
                </nav>
                <h1 className="text-3xl font-header font-bold text-foreground tracking-tight" data-api-unique-id='customerpaymentregistrationview-r1b9ad67f84d6f6a6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Register Payment</h1>
              </div>
              <Button variant="outline" onClick={handlers.handleCancel} className="h-10 px-6 border-border hover:bg-secondary hover:text-secondary-foreground" data-api-unique-id='customerpaymentregistrationview-rcc305a002f844af6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                Exit Session
              </Button>
            </div>
          </div>
        </section>

        {/* Customer Selection Section */}
        <section className="w-full flex-1" data-controller-name="Customer Search Interface" data-api-unique-id='customerpaymentregistrationview-rc93f4c44de09ac0b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <div className="container mx-auto px-8 py-10" data-api-unique-id='customerpaymentregistrationview-rfb610d162505eb7a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            <Card className="border-border shadow-sm overflow-hidden" data-api-unique-id='customerpaymentregistrationview-r2c2fa1d8bcf8eafa-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <CardHeader className="bg-secondary/30 border-b border-border py-6 px-8" data-api-unique-id='customerpaymentregistrationview-r72a7d31bb0fe0f06-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="flex items-center gap-3" data-api-unique-id='customerpaymentregistrationview-r7666a0388dbb8e09-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <div className="p-2 bg-primary text-primary-foreground rounded-md" data-api-unique-id='customerpaymentregistrationview-r1e8fd10ee8ee2670-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <User className="w-5 h-5" data-api-unique-id='customerpaymentregistrationview-red86bdaba13cf66b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  </div>
                  <div data-api-unique-id='customerpaymentregistrationview-r27f044888f70d786-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <CardTitle className="text-xl font-header" data-api-unique-id='customerpaymentregistrationview-r3912a19772136ae6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Select Customer</CardTitle>
                    <p className="text-sm text-muted-foreground" data-api-unique-id='customerpaymentregistrationview-r95a46f5eb35a4b31-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Identify the customer profile to initiate credit allocation.</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-8" data-api-unique-id='customerpaymentregistrationview-rf906bc5d21a5b52a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="flex flex-col md:flex-row gap-4 max-w-3xl" data-api-unique-id='customerpaymentregistrationview-rd6a06d808e63ed50-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <div className="flex-1" data-api-unique-id='customerpaymentregistrationview-r46fb06b9f7355f65-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <Input value={searchQuery} onChange={e => handlers.setSearchQuery(e.target.value)} placeholder="Search by customer name, code or tax ID..." className="h-11 px-4 bg-muted text-foreground border-border focus-visible:ring-primary" data-api-unique-id='customerpaymentregistrationview-rce28a8a8d43f1cbb-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  </div>
                  <Button onClick={handlers.handleSearchCustomers} disabled={isSearchLoading} className="h-11 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold" data-api-unique-id='customerpaymentregistrationview-rd9bbe993cc66343b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    {isSearchLoading ? 'Searching...' : 'Execute Search'}
                  </Button>
                </div>
                
                {hasSearched && searchResults.length === 0 && <Alert variant="destructive" className="bg-destructive text-destructive-foreground border-none" data-api-unique-id='customerpaymentregistrationview-rc935186c37f97d67-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <AlertCircle className="w-5 h-5" data-api-unique-id='customerpaymentregistrationview-r17d87d4f32ca473a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                    <AlertTitle className="font-header" data-api-unique-id='customerpaymentregistrationview-r052e2458fc3e3991-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>No Results Found</AlertTitle>
                    <AlertDescription data-api-unique-id='customerpaymentregistrationview-rdbffa373ebd53403-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>We couldn't find any customers matching "{searchQuery}". Please verify the search criteria.</AlertDescription>
                  </Alert>}

                {searchResults.length > 0 && <div className="rounded-lg border border-border overflow-hidden bg-card" data-api-unique-id='customerpaymentregistrationview-r9d54adf553e65161-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <Table data-api-unique-id='customerpaymentregistrationview-r9b00be676f9288d3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      <TableHeader className="bg-muted" data-api-unique-id='customerpaymentregistrationview-r0c738a127c8e5a00-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                        <TableRow className="hover:bg-transparent" data-api-unique-id='customerpaymentregistrationview-rcca70e9b30cf6846-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          <TableHead className="w-[180px] font-bold text-foreground py-4" data-api-unique-id='customerpaymentregistrationview-r1671643d42efe5af-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Customer Code</TableHead>
                          <TableHead className="font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r8c04d8da14ea1c9f-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Name / Entity</TableHead>
                          <TableHead className="font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r0df8ea8b8394df36-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Primary Contact</TableHead>
                          <TableHead className="text-right font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r6d1787b242143db0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='customerpaymentregistrationview-r23095a0b0bc4b297-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                        {searchResults.map((cust, index) => <TableRow key={cust.customer_id} className="hover:bg-accent hover:text-accent-foreground group transition-colors cursor-pointer" onClick={() => handlers.handleSelectCustomer(cust.customer_id)} data-api-unique-id='customerpaymentregistrationview-r9254c97f667a41c1-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                            <TableCell className="font-mono text-sm" data-api-unique-id='customerpaymentregistrationview-raf2dfe3e0d1bf641-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1' data-api-bind-info={`searchResults-${index}-customer_code`} data-api-map-var-name='cust'>{cust.customer_code}</TableCell>
                            <TableCell className="font-header font-semibold" data-api-unique-id='customerpaymentregistrationview-r0b416aef46c3961f-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1' data-api-bind-info={`searchResults-${index}-customer_name`} data-api-map-var-name='cust'>{cust.customer_name}</TableCell>
                            <TableCell className="text-muted-foreground" data-api-unique-id='customerpaymentregistrationview-r5e88a680f113394e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>{cust.contact_info || '—'}</TableCell>
                            <TableCell className="text-right" data-api-unique-id='customerpaymentregistrationview-r229826ba23431a62-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              <Button variant="secondary" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='customerpaymentregistrationview-r86fb04a89e86db6e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                                Select <ArrowRight className="w-4 h-4 ml-2" data-api-unique-id='customerpaymentregistrationview-r6b0c9f70018e47df-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1' />
                              </Button>
                            </TableCell>
                          </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>}
              </CardContent>
            </Card>
          </div>
        </section>
      </div>;
  }

  // --- Main Registration View Implementation ---
  return <div className="min-h-screen bg-background font-body" data-api-unique-id='customerpaymentregistrationview-r94a5e0e5df39290e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
      {/* Dynamic Module: Top Navigation & Control */}
      <section className="w-full bg-card border-b border-border sticky top-0 z-10" data-controller-name="Page Controller" data-api-unique-id='customerpaymentregistrationview-r6041d6e12d2d0035-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='customerpaymentregistrationview-r06651a864426a147-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4" data-api-unique-id='customerpaymentregistrationview-r1eb5acf974a4755e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            <div className="flex items-center gap-4" data-api-unique-id='customerpaymentregistrationview-r38104fbd252923af-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <div className="space-y-0.5" data-api-unique-id='customerpaymentregistrationview-r1119c0319931add7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <nav className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='customerpaymentregistrationview-r4447703fdac1053a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <span data-api-unique-id='customerpaymentregistrationview-r6b36e7b6890e4595-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>ERP</span>
                  <ChevronRight className="w-3 h-3" data-api-unique-id='customerpaymentregistrationview-r05174c67e63359c8-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  <span data-api-unique-id='customerpaymentregistrationview-rdccc6fdd15dbdf40-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Payments</span>
                  <ChevronRight className="w-3 h-3" data-api-unique-id='customerpaymentregistrationview-r716e457d4b8e76c0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  <span className="text-primary" data-api-unique-id='customerpaymentregistrationview-r59ec1bf04e2e3b88-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Registration</span>
                </nav>
                <div className="flex items-center gap-3" data-api-unique-id='customerpaymentregistrationview-r4e83905c761b2911-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <h1 className="text-2xl font-header font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r255d5f77a5a068af-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Payment Entry</h1>
                  <Badge variant="outline" className="border-primary text-primary font-mono text-xs" data-api-unique-id='customerpaymentregistrationview-r8101c21896db4bb5-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    {customerContext.customer.customer_code}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='customerpaymentregistrationview-r8cb9ea72d5e4708d-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <Button variant="outline" onClick={handlers.handleCancel} disabled={isSubmitting} className="h-10 px-5 border-border hover:bg-secondary text-foreground" data-api-unique-id='customerpaymentregistrationview-r6f3ccb8ef8572fd3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                Discard Changes
              </Button>
              <Button onClick={handlers.handleSubmit} disabled={isSubmitting || !isBalanced || paymentAmountNum <= 0} className={`h-10 px-8 font-bold shadow-md transition-all ${isBalanced && paymentAmountNum > 0 ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-muted text-muted-foreground'}`} data-api-unique-id='customerpaymentregistrationview-r79a10753c4ccbffe-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                {isSubmitting ? 'Finalizing...' : 'Register & Post Transaction'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Health Dashboard */}
      <section className="w-full bg-muted/20" data-controller-name="Financial Status Section" data-api-unique-id='customerpaymentregistrationview-raebf50a96a74d1b6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='customerpaymentregistrationview-r369fb43779d96f4a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <div className="grid grid-cols-12 gap-6 items-stretch" data-api-unique-id='customerpaymentregistrationview-r96a67ecd1b3b5b6c-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            {/* Customer Profile Card */}
            <Card className="col-span-12 lg:col-span-4 border-border shadow-sm flex flex-col" data-api-unique-id='customerpaymentregistrationview-r6ad2ce833bff950f-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <CardHeader className="bg-muted py-3 border-b" data-api-unique-id='customerpaymentregistrationview-rd7357233df1d1842-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <CardTitle className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-rd6582608c33d005a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <User className="w-3.5 h-3.5" data-api-unique-id='customerpaymentregistrationview-rb898da54acec7f4e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' /> Identity Context
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-center space-y-4" data-api-unique-id='customerpaymentregistrationview-rc0305b77b680e064-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div data-api-unique-id='customerpaymentregistrationview-rc14702fa67f27a89-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='customerpaymentregistrationview-r3e3a9ea8fac4c30e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Business Entity</label>
                  <p className="text-xl font-header font-bold text-foreground leading-tight truncate" data-api-unique-id='customerpaymentregistrationview-r2f2c5cf10f9d2ac5-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    {customerContext.customer.customer_name}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6 pt-2" data-api-unique-id='customerpaymentregistrationview-rd5d5a1d2f5021d75-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <div data-api-unique-id='customerpaymentregistrationview-rd18a7610c52de961-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-rddc2805cbf0346de-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Direct Contact</label>
                    <p className="text-sm font-semibold truncate" data-api-unique-id='customerpaymentregistrationview-r8b23d558b4fac7c7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>{customerContext.customer.primary_contact || 'None Listed'}</p>
                  </div>
                  <div data-api-unique-id='customerpaymentregistrationview-r96235ca80f2a2e4a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-rb1502876b04311fd-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Internal ID</label>
                    <p className="text-sm font-mono" data-api-unique-id='customerpaymentregistrationview-rd226fd8dc1c79d0e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>{customerContext.customer.customer_id.substring(0, 8)}...</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Matrix Data Display */}
            <Card className="col-span-12 lg:col-span-8 border-border shadow-sm overflow-hidden flex flex-col" data-api-unique-id='customerpaymentregistrationview-rd618bc326fdbf54d-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <CardHeader className="bg-muted py-3 border-b" data-api-unique-id='customerpaymentregistrationview-r97b989e3435134f2-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <CardTitle className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r1130bb2c5105f6e9-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <Calculator className="w-3.5 h-3.5" data-api-unique-id='customerpaymentregistrationview-r9c471013de301b87-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' /> Performance Impact Matrix
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-1" data-api-unique-id='customerpaymentregistrationview-re50641f2eb0e0358-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="grid grid-cols-1 md:grid-cols-3 h-full divide-y md:divide-y-0 md:divide-x divide-border" data-api-unique-id='customerpaymentregistrationview-r96b43148d8ade3af-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <div className="p-6 bg-card flex flex-col justify-center" data-api-unique-id='customerpaymentregistrationview-rf085783a337ce6c7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase mb-1" data-api-unique-id='customerpaymentregistrationview-r9c93a999040625c0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Current Ledger Debt</span>
                    <span className="text-2xl font-bold font-header tabular-nums text-foreground" data-api-unique-id='customerpaymentregistrationview-ra7c6f3f495ef1f84-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      ${customerContext.customer.current_total_debt.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>
                  <div className="p-6 bg-primary text-primary-foreground flex flex-col justify-center" data-api-unique-id='customerpaymentregistrationview-r7e205203880ffbc3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <span className="text-[10px] font-bold opacity-80 uppercase mb-1" data-api-unique-id='customerpaymentregistrationview-rf750853c75ffe1b5-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Incoming Payment</span>
                    <span className="text-3xl font-bold font-header tabular-nums" data-api-unique-id='customerpaymentregistrationview-rff2258faa0370630-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      ${paymentAmountNum.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>
                  <div className="p-6 bg-card flex flex-col justify-center" data-api-unique-id='customerpaymentregistrationview-r94b912a1a1fa000b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase mb-1" data-api-unique-id='customerpaymentregistrationview-r3a805ed04849dc01-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Post-Transaction Debt</span>
                    <span className="text-2xl font-bold font-header tabular-nums text-primary flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r44cc317fff7f9cd8-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      <TrendingDown className="w-5 h-5" data-api-unique-id='customerpaymentregistrationview-r02319b264d0bfc9d-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                      ${projectedRemainingDebt.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transaction Entry Form */}
      <section className="w-full" data-controller-name="Form Input Section" data-api-unique-id='customerpaymentregistrationview-rbf0823e6168d64f1-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='customerpaymentregistrationview-r952d9a910e5dab25-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <Card className="border-border shadow-sm" data-api-unique-id='customerpaymentregistrationview-r2f3854b16da366e6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            <CardHeader className="py-5 px-8 border-b bg-card" data-api-unique-id='customerpaymentregistrationview-ra1ae5cdf545194ad-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <CardTitle className="text-lg font-header font-bold flex items-center gap-3" data-api-unique-id='customerpaymentregistrationview-r9c2c959b1eadadca-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <CreditCard className="w-5 h-5 text-primary" data-api-unique-id='customerpaymentregistrationview-r3bf4cd5ce509f6fe-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                Transaction Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8" data-api-unique-id='customerpaymentregistrationview-re479042f6e9597f4-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8" data-api-unique-id='customerpaymentregistrationview-rbe91b995e2748d06-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="space-y-2" data-api-unique-id='customerpaymentregistrationview-re8451d0fbc0b4be1-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-xs font-bold text-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-rc7412d25ca3c961f-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Amount Received</label>
                  <div className="relative group" data-api-unique-id='customerpaymentregistrationview-re4df3c211c458b31-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <Input type="number" value={form.payment_amount} onChange={e => handlers.handleFormChange('payment_amount', e.target.value)} placeholder="0.00" className="h-11 px-4 bg-muted border-border font-bold text-primary text-lg" data-api-unique-id='customerpaymentregistrationview-rd0eb74fddab34d99-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  </div>
                </div>

                <div className="space-y-2" data-api-unique-id='customerpaymentregistrationview-rab8bfe5182931db4-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-xs font-bold text-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-r62a342403d02c71a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Payment Method</label>
                  <Select value={form.payment_method} onValueChange={val => handlers.handleFormChange('payment_method', val as PaymentMethod)} data-api-unique-id='customerpaymentregistrationview-r6068a3b0dbfe21e2-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <SelectTrigger className="h-11 bg-muted border-border font-semibold" data-api-unique-id='customerpaymentregistrationview-rfd35f31275ae16fb-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      <SelectValue placeholder="Method" data-api-unique-id='customerpaymentregistrationview-r85d94fc3b405bf7c-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='customerpaymentregistrationview-r973f46a10a88d875-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="cursor-pointer" data-api-unique-id='customerpaymentregistrationview-r43fd2eab20b98a3a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                          {label}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2" data-api-unique-id='customerpaymentregistrationview-r8805c3e297fced52-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-xs font-bold text-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-re33cdf8415a2611a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Processing Date</label>
                  <Input type="date" value={form.payment_date} onChange={e => handlers.handleFormChange('payment_date', e.target.value)} className="h-11 px-4 bg-muted border-border" data-api-unique-id='customerpaymentregistrationview-r14352070d761f9bf-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                </div>

                <div className="space-y-2" data-api-unique-id='customerpaymentregistrationview-r90c8eecea5bc51d4-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-xs font-bold text-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-r64319f5bebc5fb69-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Reference ID</label>
                  <Input type="text" value={form.reference} onChange={e => handlers.handleFormChange('reference', e.target.value)} placeholder="CHQ# / TRANS#" className="h-11 px-4 bg-muted border-border" data-api-unique-id='customerpaymentregistrationview-r9b929f2e02780da4-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                </div>

                <div className="md:col-span-4 space-y-2" data-api-unique-id='customerpaymentregistrationview-r3d8ccbcc245188e6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <label className="text-xs font-bold text-foreground uppercase" data-api-unique-id='customerpaymentregistrationview-rf4d3fdaec1791f38-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Transaction Memo / Internal Notes</label>
                  <Textarea value={form.notes} onChange={e => handlers.handleFormChange('notes', e.target.value)} placeholder="Detailed context for audit trails..." className="min-h-[100px] bg-muted border-border p-4 resize-none leading-relaxed" data-api-unique-id='customerpaymentregistrationview-rf732e8a2b1265e2c-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Credit Allocation Workspace */}
      <section className="w-full pb-20" data-controller-name="Allocation Table Section" data-api-unique-id='customerpaymentregistrationview-re76702fb32c24404-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
        <div className="container mx-auto px-8" data-api-unique-id='customerpaymentregistrationview-rce715e6873a226c3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
          <Card className="border-border shadow-sm overflow-hidden" data-api-unique-id='customerpaymentregistrationview-ra1d716f1ffe76377-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
            <CardHeader className="py-5 px-8 border-b bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-api-unique-id='customerpaymentregistrationview-rcad2ca518510d5db-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <div className="flex items-center gap-3" data-api-unique-id='customerpaymentregistrationview-r4413d61871dc6439-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="p-2 bg-secondary text-secondary-foreground rounded-full" data-api-unique-id='customerpaymentregistrationview-re1889fc9b9181390-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <History className="w-5 h-5" data-api-unique-id='customerpaymentregistrationview-rbf4aacb750628c04-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                </div>
                <CardTitle className="text-lg font-header font-bold" data-api-unique-id='customerpaymentregistrationview-r12364e8f385f26a4-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Outstanding Orders Allocation</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={handlers.handleAutoAllocate} disabled={paymentAmountNum <= 0 || customerContext.open_orders.length === 0} className="h-9 px-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r031de4f58daa15e3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <CheckCircle2 className="w-4 h-4" data-api-unique-id='customerpaymentregistrationview-re56cd6aec86c8152-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' /> Smart Allocate (FIFO)
              </Button>
            </CardHeader>
            
            <div className="bg-secondary/20 p-6 border-b border-border" data-api-unique-id='customerpaymentregistrationview-r2ac81c966d2bca24-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-api-unique-id='customerpaymentregistrationview-r6449724275d52f5b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                <div className="flex flex-col gap-1" data-api-unique-id='customerpaymentregistrationview-r9bafd173671bfa39-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerpaymentregistrationview-r27f19983d86112ce-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Available Credit</span>
                  <div className="flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r670e66f976b47ab8-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <div className="h-2 w-2 rounded-full bg-blue-500" data-api-unique-id='customerpaymentregistrationview-r7e0773007922d9e0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'></div>
                    <span className="text-2xl font-bold tabular-nums" data-api-unique-id='customerpaymentregistrationview-rfac1287897bcb460-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>${paymentAmountNum.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1" data-api-unique-id='customerpaymentregistrationview-r2d3244da23b4eba7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerpaymentregistrationview-r0b00d39b52a57d69-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Distributed Credit</span>
                  <div className="flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r0686ed1a37c4383e-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <div className="h-2 w-2 rounded-full bg-primary" data-api-unique-id='customerpaymentregistrationview-r8e9dc5ece3dd56ec-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'></div>
                    <span className="text-2xl font-bold tabular-nums text-primary" data-api-unique-id='customerpaymentregistrationview-rf29767e05a24c53a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>${totalAllocated.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1" data-api-unique-id='customerpaymentregistrationview-r47dae366cfb6e74d-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='customerpaymentregistrationview-r83d4dfac85aed202-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Residual Balance</span>
                  <div className="flex items-center gap-2" data-api-unique-id='customerpaymentregistrationview-r23a9862bf106086b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <div className={`h-2 w-2 rounded-full ${unallocatedAmount !== 0 ? 'bg-destructive animate-pulse' : 'bg-success'}`} data-api-unique-id='customerpaymentregistrationview-rb93fab3af20c4e95-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'></div>
                    <span className={`text-2xl font-bold tabular-nums ${unallocatedAmount !== 0 ? 'text-destructive' : 'text-success'}`} data-api-unique-id='customerpaymentregistrationview-rae79018661f28787-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      ${unallocatedAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-0" data-api-unique-id='customerpaymentregistrationview-rf7f4653ae7e490a7-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
              {customerContext.open_orders.length === 0 ? <div className="py-24 text-center" data-api-unique-id='customerpaymentregistrationview-r377fd82b5a6eefb1-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <div className="inline-flex p-4 rounded-full bg-muted mb-4" data-api-unique-id='customerpaymentregistrationview-r042276c985d6e0ec-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <CheckCircle2 className="w-10 h-10 text-muted-foreground/40" data-api-unique-id='customerpaymentregistrationview-r3c5c8dcdcfd602ac-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' />
                  </div>
                  <h3 className="text-lg font-header font-bold" data-api-unique-id='customerpaymentregistrationview-r3be17856786ee9cb-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Zero Outstanding Balance</h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto" data-api-unique-id='customerpaymentregistrationview-rc89c2120e2cf1c49-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>This customer has no open orders requiring payment allocation.</p>
                </div> : <div className="relative overflow-x-auto" data-api-unique-id='customerpaymentregistrationview-r2c9b717bf18dd052-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                  <Table data-api-unique-id='customerpaymentregistrationview-r10784c596e791e95-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                    <TableHeader className="bg-muted" data-api-unique-id='customerpaymentregistrationview-r99b58b905e5dfa27-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      <TableRow className="hover:bg-transparent" data-api-unique-id='customerpaymentregistrationview-rc269b3822325d3a9-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                        <TableHead className="font-bold text-foreground py-4" data-api-unique-id='customerpaymentregistrationview-reefdb02d4f95cf29-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Reference</TableHead>
                        <TableHead className="font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r8d2793fcbda1cc46-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Date</TableHead>
                        <TableHead className="font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-rc40c708de4df4dd6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Status</TableHead>
                        <TableHead className="text-right font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r6b3a7339f1eaebca-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Net Amount</TableHead>
                        <TableHead className="text-right font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r2ce65a3f248570f6-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Paid</TableHead>
                        <TableHead className="text-right font-bold text-primary bg-primary/5" data-api-unique-id='customerpaymentregistrationview-r8482ad465a95cae8-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Remaining</TableHead>
                        <TableHead className="w-[200px] font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r73e26416f1ea0ff3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Allocate Funds</TableHead>
                        <TableHead className="text-right font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-rd8b1e25a712707e0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>New Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='customerpaymentregistrationview-ra6ec9e26d1df45a3-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      {customerContext.open_orders.map((order, index) => {
                    const allocVal = parseFloat(allocations[order.order_id]) || 0;
                    const newRem = Math.max(0, order.remaining_amount - allocVal);
                    return <TableRow key={order.order_id} className="hover:bg-accent/5 transition-colors" data-api-unique-id='customerpaymentregistrationview-r7b4fdddf9c2596df-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                            <TableCell className="py-4" data-api-unique-id='customerpaymentregistrationview-r72fc09e618c05e81-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              <Button variant="link" onClick={() => handlers.navigateToOrderDetail(order.order_id)} className="h-auto p-0 font-bold text-primary hover:text-primary/80 transition-colors" data-api-unique-id='customerpaymentregistrationview-r938212ac8cd10c47-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1' data-api-bind-info={`customerContext.open_orders-${index}-order_code`} data-api-map-var-name='order'>
                                {order.order_code}
                              </Button>
                            </TableCell>
                            <TableCell className="text-muted-foreground font-mono text-xs" data-api-unique-id='customerpaymentregistrationview-r98059d42a372037b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              {new Date(order.order_date).toLocaleDateString()}
                            </TableCell>
                            <TableCell data-api-unique-id='customerpaymentregistrationview-r5235414437cdcb57-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-tight" data-api-unique-id='customerpaymentregistrationview-r05ec8c8a0b5cf4b0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                                {ORDER_STATUS_LABELS[order.order_status]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right tabular-nums font-semibold" data-api-unique-id='customerpaymentregistrationview-r29cc0deb67479545-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              {order.total_amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground" data-api-unique-id='customerpaymentregistrationview-r7f7a574d556f3c62-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              {order.paid_amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                            <TableCell className="text-right tabular-nums font-bold text-primary bg-primary/5" data-api-unique-id='customerpaymentregistrationview-rcf696916981c4522-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              {order.remaining_amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                            <TableCell data-api-unique-id='customerpaymentregistrationview-rf01d7a0b8206ea7c-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              <div className="relative" data-api-unique-id='customerpaymentregistrationview-r262afff90f495b8a-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-bold" data-api-unique-id='customerpaymentregistrationview-r849f6f68dcef3ddc-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>$</span>
                                <Input type="number" min="0" max={order.remaining_amount} step="0.01" value={allocations[order.order_id] ?? ''} onChange={e => handlers.handleAllocationChange(order.order_id, e.target.value, order.remaining_amount)} className="h-10 pl-7 pr-3 bg-card border-border font-bold text-right focus-visible:ring-primary" data-api-unique-id='customerpaymentregistrationview-rf81fad9d42e2f3ca-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1' />
                              </div>
                            </TableCell>
                            <TableCell className={`text-right tabular-nums font-bold ${newRem === 0 ? 'text-success' : 'text-foreground'}`} data-api-unique-id='customerpaymentregistrationview-r5ea396e1512a4915-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView' data-api-in-loop='1'>
                              {newRem.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                          </TableRow>;
                  })}
                    </TableBody>
                    <TableFooter className="bg-muted border-t-2 border-border" data-api-unique-id='customerpaymentregistrationview-r3d0ebe7f013e28bd-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                      <TableRow className="hover:bg-transparent" data-api-unique-id='customerpaymentregistrationview-reaba40c018126a18-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                        <TableCell colSpan={3} className="py-6 px-8 font-header font-bold text-lg" data-api-unique-id='customerpaymentregistrationview-rad533c15868b1d69-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>Ledger Summary</TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r74ccb4d39766b1e9-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          {tableTotals.total.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-foreground" data-api-unique-id='customerpaymentregistrationview-r03d4deec1069b113-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          {tableTotals.paid.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-primary bg-primary/5" data-api-unique-id='customerpaymentregistrationview-rb9569da0307c7cd0-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          {tableTotals.remaining.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-primary" data-api-unique-id='customerpaymentregistrationview-r46cfdd289434d98b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          {totalAllocated.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-header font-bold text-lg text-foreground" data-api-unique-id='customerpaymentregistrationview-rb55d15c6b876786b-s2935040207' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView'>
                          {(tableTotals.remaining - totalAllocated).toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>;
};