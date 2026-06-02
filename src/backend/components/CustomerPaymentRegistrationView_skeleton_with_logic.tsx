'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerPaymentRegistration, CustomerDetail, OrderDetail } from '@/backend/route-params';
import type { CustomerOption, OpenOrderAllocationItem, CustomerFinancialContext, GetPaymentContextOutput, PaymentMethod, OrderStatus } from '@/backend/actions/CustomerPaymentRegistration';
import { searchCustomersForPayment, getPaymentContext, registerPayment } from '@/backend/actions/CustomerPaymentRegistration';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ===== 枚举映射 =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};

// ===== Types =====
interface FormFields {
  payment_amount: string;
  payment_method: PaymentMethod;
  payment_date: string;
  reference: string;
  notes: string;
}
export default function CustomerPaymentRegistrationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    customerId,
    orderId
  } = CustomerPaymentRegistration.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerContext, setCustomerContext] = useState<GetPaymentContextOutput | null>(null);
  const [allocations, setAllocations] = useState<Record<string, string>>({});
  const today = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }, []);
  const [form, setForm] = useState<FormFields>({
    payment_amount: '',
    payment_method: 'CASH',
    payment_date: today,
    reference: '',
    notes: ''
  });

  // Customer Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<CustomerOption[]>([]);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // ===== Derived State =====
  const totalAllocated = useMemo(() => {
    return Object.values(allocations).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
  }, [allocations]);
  const paymentAmountNum = useMemo(() => {
    return parseFloat(form.payment_amount) || 0;
  }, [form.payment_amount]);
  const unallocatedAmount = useMemo(() => {
    return paymentAmountNum - totalAllocated;
  }, [paymentAmountNum, totalAllocated]);
  const projectedRemainingDebt = useMemo(() => {
    if (!customerContext) return 0;
    return Math.max(0, customerContext.customer.current_total_debt - paymentAmountNum);
  }, [customerContext, paymentAmountNum]);
  const isBalanced = useMemo(() => {
    return paymentAmountNum > 0 && Math.abs(totalAllocated - paymentAmountNum) < 0.01;
  }, [paymentAmountNum, totalAllocated]);
  const tableTotals = useMemo(() => {
    let t = 0,
      p = 0,
      r = 0;
    if (customerContext) {
      customerContext.open_orders.forEach(o => {
        t += o.total_amount;
        p += o.paid_amount;
        r += o.remaining_amount;
      });
    }
    return {
      total: t,
      paid: p,
      remaining: r
    };
  }, [customerContext]);

  // ===== Handlers =====
  const loadContext = useCallback(async (cId?: string, oId?: string) => {
    if (!cId && !oId) return;
    setIsLoading(true);
    try {
      const data = await getPaymentContext({
        customer_id: cId,
        order_id: oId
      });
      setCustomerContext(data);
      if (data.prefill_order_id) {
        const order = data.open_orders.find(o => o.order_id === data.prefill_order_id);
        if (order) {
          setForm(prev => ({
            ...prev,
            payment_amount: order.remaining_amount.toString()
          }));
          setAllocations({
            [order.order_id]: order.remaining_amount.toString()
          });
        }
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load context');
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleSearchCustomers = async () => {
    setIsSearchLoading(true);
    try {
      const data = await searchCustomersForPayment({
        keyword: searchQuery
      });
      setSearchResults(data.customers);
      setHasSearched(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Search failed');
    } finally {
      setIsSearchLoading(false);
    }
  };
  const handleSelectCustomer = (id: string) => {
    loadContext(id, undefined);
  };
  const handleFormChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleAllocationChange = (orderId: string, value: string, maxAllowed: number) => {
    // Pure controlled input, logic handles math later
    setAllocations(prev => ({
      ...prev,
      [orderId]: value
    }));
  };
  const handleAutoAllocate = useCallback(() => {
    if (!customerContext || paymentAmountNum <= 0) return;
    let remainingToAllocate = paymentAmountNum;
    const newAllocations: Record<string, string> = {};
    for (const order of customerContext.open_orders) {
      if (remainingToAllocate <= 0) {
        newAllocations[order.order_id] = '';
        continue;
      }
      const alloc = Math.min(order.remaining_amount, remainingToAllocate);
      if (alloc > 0) {
        newAllocations[order.order_id] = alloc.toString();
        remainingToAllocate -= alloc;
      } else {
        newAllocations[order.order_id] = '';
      }
    }
    setAllocations(newAllocations);
  }, [customerContext, paymentAmountNum]);
  const handleSubmit = async () => {
    if (!customerContext) return;
    if (!isBalanced) {
      toast.error('Total allocated amount must exactly match the payment amount.');
      return;
    }
    setIsSubmitting(true);
    try {
      const allocationsList = Object.entries(allocations).map(([id, val], index) => ({
        order_id: id,
        allocated_amount: parseFloat(val) || 0
      })).filter(a => a.allocated_amount > 0);
      const isoDate = `${form.payment_date}T00:00:00.000Z`;
      await registerPayment({
        customer_id: customerContext.customer.customer_id,
        payment_amount: paymentAmountNum,
        payment_method: form.payment_method,
        payment_date: isoDate,
        reference: form.reference || undefined,
        notes: form.notes || undefined,
        allocations: allocationsList
      });
      toast.success('Payment registered successfully');
      CustomerDetail.navigateToWithCustomerId(router, {
        customerId: customerContext.customer.customer_id
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleCancel = () => {
    if (customerContext) {
      CustomerDetail.navigateToWithCustomerId(router, {
        customerId: customerContext.customer.customer_id
      });
    } else {
      router.back(); // Fallback if no context
    }
  };

  // ===== Effects =====
  useEffect(() => {
    if (customerId || orderId) {
      loadContext(customerId, orderId);
    }
  }, [customerId, orderId, loadContext]);

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rd3eaf5d0341b3460-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Loading payment context...</div>;
  }

  // State 1: Search Customer (No context loaded yet)
  if (!customerContext) {
    return <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r08aecc605337157f-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
        <Card data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r92a011ca7ed2fa41-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r04d94261e2385070-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r27a8edf4241a100e-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Select Customer for Payment</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3d05c47604edc17e-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3bf6d2352c4d2617-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by customer name or code..." data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r8f18da4a8651e618-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
              <Button onClick={handleSearchCustomers} disabled={isSearchLoading} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rba3fb69742d415de-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                {isSearchLoading ? 'Searching...' : 'Search'}
              </Button>
            </div>
            
            {hasSearched && searchResults.length === 0 && <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rd817d43d15db3cfb-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>No customers found.</div>}

            {searchResults.length > 0 && <Table data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc4396a6f5470d9db-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc9081586094f9ac9-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rb8bb2f7eb79acb42-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r54817753335baab8-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Code</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rd92af8ca1e776d56-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Name</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra2479f4d7a75c64d-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Contact</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r0a23cc08135e5722-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r261a53c084fcce42-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  {searchResults.map((cust, index) => <TableRow key={cust.customer_id} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r17713ef396bae2b4-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r9ac74b04c86b4507-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`searchResults-${index}-customer_code`} data-api-map-var-name='cust'>{cust.customer_code}</TableCell>
                      <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3d5f95dcc0077d93-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`searchResults-${index}-customer_name`} data-api-map-var-name='cust'>{cust.customer_name}</TableCell>
                      <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r65ddc5ba7411b375-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{cust.contact_info || 'N/A'}</TableCell>
                      <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3a9ccf88cfaca829-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button onClick={() => handleSelectCustomer(cust.customer_id)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rffd22d1c1d381529-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                          Select
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </CardContent>
        </Card>
      </div>;
  }

  // State 2: Main Registration Form
  return <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r2bd5b67348e0d4ea-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
      {/* Module A: Customer Context & Financial Summary */}
      <section data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r0c086d9b823c1124-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
        <Card data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r51e3f32b1577a1e4-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rb16a79481832d8b5-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r329384d4b9a5f4aa-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Customer & Financial Summary</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-reacf2df14bb800fe-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r567da571080d133f-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <h3 data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rdbba4fd9b4f2fb27-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Customer Details</h3>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r11196868ab6dc8b9-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Code: {customerContext.customer.customer_code}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r2e3825bf37824df5-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Name: {customerContext.customer.customer_name}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r0bf11eef98526964-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Contact: {customerContext.customer.primary_contact || 'N/A'}</p>
            </div>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r845c424213937766-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <h3 data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rf8c4e686f5676af5-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Financial Impact Dashboard</h3>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7a2b91d3406d2bf4-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Current Total Debt (Before): {customerContext.customer.current_total_debt.toFixed(2)}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rd3e5615a3700c95e-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Payment Amount: {paymentAmountNum.toFixed(2)}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rb02da5178ab6d5b1-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Projected Remaining Debt (After): {projectedRemainingDebt.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Module B: Payment Details Form */}
      <section data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r9926c11b7cb53f03-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
        <Card data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r4ac68d791bf00472-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rdadb71dfbb162373-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7ac97d6e87b73ef8-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Transaction Details</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r98b03aff82d9eaf8-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r5693bc483fdf8e50-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <label data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3df447e4c50669b7-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Payment Amount</label>
              <Input type="number" value={form.payment_amount} onChange={e => handleFormChange('payment_amount', e.target.value)} placeholder="0.00" min="0" step="0.01" data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r1535725d1f43c770-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r314d062288561551-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <label data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r6fda2f8840f2da59-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Payment Method</label>
              <Select value={form.payment_method} onValueChange={val => handleFormChange('payment_method', val as PaymentMethod)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r5c6ecf0c95a0b4b3-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r5ea3e1587b79deba-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  <SelectValue placeholder="Select method" data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r88b663643b8fcbe9-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r703f219baf161dd4-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3c7cd360f87fac20-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc18d9a5ca08d6b54-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <label data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r69b690933d6d027a-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Payment Date</label>
              <Input type="date" value={form.payment_date} onChange={e => handleFormChange('payment_date', e.target.value)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra3f6b10d9545afa0-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r208475c558168093-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <label data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7c516d1997a33938-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Reference / Receipt Number</label>
              <Input type="text" value={form.reference} onChange={e => handleFormChange('reference', e.target.value)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rf424ad2e87ba77e6-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-re315c4c67fd712f9-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <label data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r13f97ef3de1b82db-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Internal Notes</label>
              <Textarea value={form.notes} onChange={e => handleFormChange('notes', e.target.value)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rb345ce9953a23c63-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Module C: Order Allocation Matrix */}
      <section data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r42f8c6289db80359-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
        <Card data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra484f6ac0c9c4df3-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r2fcdc9b622b046ed-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r93d172db944e5b1c-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Open Order Allocation</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rf976ad9933e79cc6-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
            <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-raa2209add106522a-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc4f5a5e78ec193ea-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Total Payment: {paymentAmountNum.toFixed(2)}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r54b846e9fdb5fa44-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Total Allocated: {totalAllocated.toFixed(2)}</p>
              <p data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r49bd5e2dc3848573-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Unallocated: {unallocatedAmount.toFixed(2)}</p>
              <Button onClick={handleAutoAllocate} disabled={paymentAmountNum <= 0 || customerContext.open_orders.length === 0} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rb558651ae4055de1-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                Auto-Allocate
              </Button>
            </div>

            {customerContext.open_orders.length === 0 ? <div data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r4aa187dd90db3764-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>No open orders available for allocation.</div> : <Table data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r1227633260416c75-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r8075f1a4d082fa64-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-radcec6efd1ef6c45-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rca3a3b732836a842-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Order ID / Code</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r3aa37a4aec8034fd-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Order Date</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rf8fab7a20c76aabc-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Status</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r1b86585aa7472110-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Total Amount</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra2e4fcb95688f412-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Previously Paid</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r0d71a7664b7b3d16-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Remaining Balance</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7af86a30157716d0-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Allocation Amount</TableHead>
                    <TableHead data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r4545afbfc1609224-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>New Remaining</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r88005204fa00f514-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  {customerContext.open_orders.map((order, index) => {
                const allocVal = parseFloat(allocations[order.order_id]) || 0;
                const newRem = Math.max(0, order.remaining_amount - allocVal);
                return <TableRow key={order.order_id} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r054e2ef05088a5f2-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r533ea88a85c6d693-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="link" onClick={() => OrderDetail.navigateToWithOrderId(router, {
                      orderId: order.order_id
                    })} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r851d18d95d727dbe-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customerContext.open_orders-${index}-order_code`} data-api-map-var-name='order'>
                            {order.order_code}
                          </Button>
                        </TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7e1370052201b2c6-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{order.order_date.substring(0, 10)}</TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r4287d7dd5a25298e-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                          <Badge data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r8aada67fcbafe741-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[order.order_status]}</Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r0fbf590508c6d14b-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{order.total_amount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-re634b78b0679dc20-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{order.paid_amount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r6758df67fb3926f4-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{order.remaining_amount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7961381b9bd470e6-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>
                          <Input type="number" min="0" max={order.remaining_amount} step="0.01" value={allocations[order.order_id] ?? ''} onChange={e => handleAllocationChange(order.order_id, e.target.value, order.remaining_amount)} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra05b3b65e3d33082-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1' />
                        </TableCell>
                        <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r7d8883edb4378c13-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic' data-api-in-loop='1'>{newRem.toFixed(2)}</TableCell>
                      </TableRow>;
              })}
                </TableBody>
                <TableFooter data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-ra6ea1cbe217106f2-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc80c0b8e0812c447-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
                    <TableCell colSpan={3} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r2c1ce6ac8b016d9b-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>Aggregated Totals</TableCell>
                    <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rfb5932f1f724ff25-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>{tableTotals.total.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r372605e4b3d310e1-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>{tableTotals.paid.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r91ed6daf01edf83f-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>{tableTotals.remaining.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r5c55cb99cfadde20-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>{totalAllocated.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rd95fa21ba1f5e940-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'></TableCell>
                  </TableRow>
                </TableFooter>
              </Table>}
          </CardContent>
        </Card>
      </section>

      {/* Actions */}
      <section data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-rc82d677c4b75e737-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
        <Button variant="outline" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r9697fa5e1f463457-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={isSubmitting || !isBalanced || paymentAmountNum <= 0} data-api-unique-id='customerpaymentregistrationview-skeleton-with-logic-r62bb27b8bb0225e6-s3717377612' data-api-unique-page-name='src/backend/components/CustomerPaymentRegistrationView_skeleton_with_logic'>
          {isSubmitting ? 'Processing...' : 'Register & Post Payment'}
        </Button>
      </section>
    </div>;
}