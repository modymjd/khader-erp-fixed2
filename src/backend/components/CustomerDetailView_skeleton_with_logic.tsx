'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { CustomerDetail, CustomerEdit, CustomerPaymentRegistration, OrderDetail, ReturnDetail } from '@/backend/route-params';
import type { CustomerStatus, CustomerPaymentStatus, OrderStatus, OrderPaymentStatus, PaymentMethod, ReturnStatus, CustomerProfileData, DebtAgingData, OrderListItem, PaymentListItem, ReturnListItem } from '@/backend/actions/CustomerDetail';
import { getCustomerDetail, getCustomerOrders, getCustomerPayments, getCustomerReturns } from '@/backend/actions/CustomerDetail';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// ===== 枚举映射 =====
const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const CUSTOMER_PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid'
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
const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled'
};
export default function CustomerDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    customerId
  } = CustomerDetail.getParams(searchParams);

  // ===== State =====
  const [profile, setProfile] = useState<CustomerProfileData | null>(null);
  const [aging, setAging] = useState<DebtAgingData | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('orders');

  // Orders Tab State
  const [orderFilter, setOrderFilter] = useState<'OPEN' | 'ALL'>('OPEN');
  const [orderPage, setOrderPage] = useState(1);
  const [ordersData, setOrdersData] = useState<OrderListItem[]>([]);
  const [ordersTotal, setOrdersTotal] = useState(0);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const ordersPageSize = 10;

  // Payments Tab State
  const [paymentStartDate, setPaymentStartDate] = useState<string>('');
  const [paymentEndDate, setPaymentEndDate] = useState<string>('');
  const [paymentPage, setPaymentPage] = useState(1);
  const [paymentsData, setPaymentsData] = useState<PaymentListItem[]>([]);
  const [paymentsTotal, setPaymentsTotal] = useState(0);
  const [paymentsLoading, setPaymentsLoading] = useState(false);
  const paymentsPageSize = 10;

  // Returns Tab State
  const [returnStatusFilter, setReturnStatusFilter] = useState<ReturnStatus | 'ALL'>('ALL');
  const [returnPage, setReturnPage] = useState(1);
  const [returnsData, setReturnsData] = useState<ReturnListItem[]>([]);
  const [returnsTotal, setReturnsTotal] = useState(0);
  const [returnsLoading, setReturnsLoading] = useState(false);
  const returnsPageSize = 10;

  // ===== Loaders =====
  const loadProfileData = useCallback(async () => {
    if (!customerId) return;
    try {
      setProfileLoading(true);
      const data = await getCustomerDetail({
        customerId
      });
      setProfile(data.profile);
      setAging(data.aging);
    } catch (error) {
      // Error handled by framework
    } finally {
      setProfileLoading(false);
    }
  }, [customerId]);
  const loadOrders = useCallback(async () => {
    if (!customerId) return;
    try {
      setOrdersLoading(true);
      const data = await getCustomerOrders({
        customerId,
        filter: orderFilter,
        page: orderPage,
        pageSize: ordersPageSize
      });
      setOrdersData(data.list);
      setOrdersTotal(data.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setOrdersLoading(false);
    }
  }, [customerId, orderFilter, orderPage]);
  const loadPayments = useCallback(async () => {
    if (!customerId) return;
    try {
      setPaymentsLoading(true);
      const data = await getCustomerPayments({
        customerId,
        startDate: paymentStartDate || undefined,
        endDate: paymentEndDate || undefined,
        page: paymentPage,
        pageSize: paymentsPageSize
      });
      setPaymentsData(data.list);
      setPaymentsTotal(data.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setPaymentsLoading(false);
    }
  }, [customerId, paymentStartDate, paymentEndDate, paymentPage]);
  const loadReturns = useCallback(async () => {
    if (!customerId) return;
    try {
      setReturnsLoading(true);
      const data = await getCustomerReturns({
        customerId,
        status: returnStatusFilter,
        page: returnPage,
        pageSize: returnsPageSize
      });
      setReturnsData(data.list);
      setReturnsTotal(data.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setReturnsLoading(false);
    }
  }, [customerId, returnStatusFilter, returnPage]);

  // ===== Effects =====
  useEffect(() => {
    loadProfileData();
  }, [loadProfileData]);
  useEffect(() => {
    if (activeTab === 'orders') {
      loadOrders();
    }
  }, [activeTab, loadOrders]);
  useEffect(() => {
    if (activeTab === 'payments') {
      loadPayments();
    }
  }, [activeTab, loadPayments]);
  useEffect(() => {
    if (activeTab === 'returns') {
      loadReturns();
    }
  }, [activeTab, loadReturns]);

  // ===== Formatters =====
  const formatDate = (isoString: string | null | undefined) => {
    if (!isoString) return '-';
    return isoString.substring(0, 10);
  };

  // ===== Render Guard =====
  if (!customerId) {
    return <section data-api-unique-id='customerdetailview-skeleton-with-logic-r01b94d42a1714af6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
        <h2 data-api-unique-id='customerdetailview-skeleton-with-logic-rb58c4c75758c79ad-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Invalid Context</h2>
        <p data-api-unique-id='customerdetailview-skeleton-with-logic-rf159ddfcfa432b62-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>No customer ID specified. Please access this page from the customer list.</p>
      </section>;
  }

  // ===== Render =====
  return <main data-api-unique-id='customerdetailview-skeleton-with-logic-r4e00c805a72f43e7-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
      {/* Command Toolbar */}
      <section data-api-unique-id='customerdetailview-skeleton-with-logic-rcc0e4249a8e0f25a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
        <Button onClick={() => CustomerPaymentRegistration.navigateToWithCustomerId(router, {
        customerId
      })} disabled={profileLoading} data-api-unique-id='customerdetailview-skeleton-with-logic-r3b115ef273323ac5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
          Register Payment
        </Button>
        <Button variant="outline" onClick={() => CustomerEdit.navigateToWithCustomerId(router, {
        customerId
      })} disabled={profileLoading} data-api-unique-id='customerdetailview-skeleton-with-logic-rb05c5bb68fd50d3e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
          Edit Customer
        </Button>
      </section>

      {/* Top Dashboard Grid */}
      <section data-api-unique-id='customerdetailview-skeleton-with-logic-rf58af0948e8a621c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
        {profileLoading ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-ra86c150d808b81a2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Loading customer profile...</div> : !profile ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-rcc282a4fe30a250a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Failed to load customer profile.</div> : <>
            <Card data-api-unique-id='customerdetailview-skeleton-with-logic-rda7dce59004d0e93-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdetailview-skeleton-with-logic-r9e96006a82cca9a1-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdetailview-skeleton-with-logic-r883395feed125ac6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Customer Profile</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdetailview-skeleton-with-logic-r844a2932ed3226d3-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r1a9e36f7b62c141b-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r7d14af7a8789d23e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Code:</strong> {profile.customerCode}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-ra71bb1294ae8a0fa-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r33610df2ead298ca-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Name:</strong> {profile.name}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-rfe5ffefbbbffc66b-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-red11e8eab2b552b5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Phone:</strong> {profile.phone || '-'}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r3b1aa5ee8980b4f3-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-raec12d58da91925e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Email:</strong> {profile.email || '-'}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r142c54e2519dc363-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r12208d4ffce5b96d-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Address:</strong> {profile.address || '-'}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-rd6fbdd16fd38539a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rb132fa0db6995812-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Category:</strong> {profile.category || '-'}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r1e226d6921f49464-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rb08c4df92d4a380c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Registered On:</strong> {formatDate(profile.registrationDate)}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r959053dbfeea84ce-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rc6e8cbee66925644-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Status:</strong> <Badge data-api-unique-id='customerdetailview-skeleton-with-logic-rc24b8b52a57fdfb8-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>{CUSTOMER_STATUS_LABELS[profile.status]}</Badge>
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-rd5f875bce158fb40-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rc52ddc8ec2f9b97b-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Notes:</strong> {profile.notes || '-'}
                </div>
              </CardContent>
            </Card>

            <Card data-api-unique-id='customerdetailview-skeleton-with-logic-rbb2105df4d81a4e9-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdetailview-skeleton-with-logic-re970e3bcf51379eb-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdetailview-skeleton-with-logic-r30f85f21cecfea78-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdetailview-skeleton-with-logic-r435baefe32e3e6b5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-re28174513c865ea5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r179de575cdddd328-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Total Purchased Quantity:</strong> {profile.totalPurchasedQuantity.toFixed(3)}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r1f2852a9e58f1753-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-ra3c39e47c9473a15-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Total Sales Value:</strong> {profile.totalSalesValue.toFixed(2)}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r4fc21d8260b0b7fd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rb553f05bf1b9a158-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Total Paid:</strong> {profile.totalPaid.toFixed(2)}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-rfce385001af45c07-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r9e3df333cffaea25-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Remaining Balance:</strong> {profile.remainingBalance.toFixed(2)}
                </div>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r1997f90dab16715c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r36cfaa596fa3b387-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Payment Status:</strong> <Badge data-api-unique-id='customerdetailview-skeleton-with-logic-ra30b9df715ae03fd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>{CUSTOMER_PAYMENT_STATUS_LABELS[profile.paymentStatus]}</Badge>
                </div>
              </CardContent>
            </Card>

            {aging && <Card data-api-unique-id='customerdetailview-skeleton-with-logic-r55a17bd27698362d-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='customerdetailview-skeleton-with-logic-r32ca607da7f78cb6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='customerdetailview-skeleton-with-logic-r55d589d36cb2f7d0-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Debt Aging</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='customerdetailview-skeleton-with-logic-r1fed8a60551a2451-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <div data-api-unique-id='customerdetailview-skeleton-with-logic-rfec3ccf389977fe4-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r0a028cd83c102a88-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Current:</strong> {aging.notOverdue.toFixed(2)}
                  </div>
                  <div data-api-unique-id='customerdetailview-skeleton-with-logic-r04adfe3481b22519-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <strong data-api-unique-id='customerdetailview-skeleton-with-logic-r4642c8512c15381f-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>1-30 Days:</strong> {aging.overdue1To30.toFixed(2)}
                  </div>
                  <div data-api-unique-id='customerdetailview-skeleton-with-logic-rdbe61e2330db035e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rd2e4ccae04978d1a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>31-60 Days:</strong> {aging.overdue31To60.toFixed(2)}
                  </div>
                  <div data-api-unique-id='customerdetailview-skeleton-with-logic-rd893aa4047cc24b8-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <strong data-api-unique-id='customerdetailview-skeleton-with-logic-rc1b45ba6b3ac1267-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>60+ Days:</strong> {aging.overdue60Plus.toFixed(2)}
                  </div>
                </CardContent>
              </Card>}
          </>}
      </section>

      {/* Relational Data Matrices */}
      <section data-api-unique-id='customerdetailview-skeleton-with-logic-r88041d42a43579b0-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
        <Tabs value={activeTab} onValueChange={setActiveTab} data-api-unique-id='customerdetailview-skeleton-with-logic-r5394df383506a39b-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
          <TabsList data-api-unique-id='customerdetailview-skeleton-with-logic-r92a3dae5e200b6c2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
            <TabsTrigger value="orders" data-api-unique-id='customerdetailview-skeleton-with-logic-rb33339bc1fa1049a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Order Lifecycle</TabsTrigger>
            <TabsTrigger value="payments" data-api-unique-id='customerdetailview-skeleton-with-logic-r9d0b0b79e0eddb81-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Payment Ledger</TabsTrigger>
            <TabsTrigger value="returns" data-api-unique-id='customerdetailview-skeleton-with-logic-r6d95ee48f3596535-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Return History</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" data-api-unique-id='customerdetailview-skeleton-with-logic-rc96b7ad503e52ee5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
            <div data-api-unique-id='customerdetailview-skeleton-with-logic-r1f978d3ee6f1b0d4-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
              <Select value={orderFilter} onValueChange={(val: 'OPEN' | 'ALL') => {
              setOrderFilter(val);
              setOrderPage(1);
            }} data-api-unique-id='customerdetailview-skeleton-with-logic-r71638cd74e48af0c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='customerdetailview-skeleton-with-logic-r0a24f9b82b04ed92-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Filter by status" data-api-unique-id='customerdetailview-skeleton-with-logic-re8b3eb1c6eecf1de-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customerdetailview-skeleton-with-logic-r9255707ff009a2e7-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <SelectItem value="OPEN" data-api-unique-id='customerdetailview-skeleton-with-logic-rccfde92161d598d0-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Open Orders</SelectItem>
                  <SelectItem value="ALL" data-api-unique-id='customerdetailview-skeleton-with-logic-rd9dc0967358c907d-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>All Orders</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {ordersLoading ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-ref332770fac1462e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Loading orders...</div> : ordersData.length === 0 ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-r742023305ce3a180-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>No orders found.</div> : <>
                <Table data-api-unique-id='customerdetailview-skeleton-with-logic-r46b518a5b3214a73-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='customerdetailview-skeleton-with-logic-rf6c73b9d348efd04-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='customerdetailview-skeleton-with-logic-r0b9f8e6fae7018ee-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rdf19836c98b07143-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Order Code</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r603c8901c433282c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Order Date</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r8d37f242e3793278-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Delivery Date</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r5f9621ffc6f2eadd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Total Amount</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r13c4aab6d9542beb-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Paid Amount</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r751d2af33cfbe05f-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Remaining Amount</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r307777f335cf42b6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Status</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r66f34907aa4dd18a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Payment Status</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r5156fce492678d20-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='customerdetailview-skeleton-with-logic-r154f51e4384d57ca-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    {ordersData.map((order, index) => <TableRow key={order.id} data-api-unique-id='customerdetailview-skeleton-with-logic-ra6ad49af2bd189bd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r24ed965e60cf0008-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`ordersData-${index}-orderCode`} data-api-map-var-name='order'>{order.orderCode}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r513aba38abe8f5a5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(order.orderDate)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-ra84f60d7ab5d4cb2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(order.deliveryDate)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-ra3927690cdf0d638-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{order.totalAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r08717753ae91fd37-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{order.paidAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r576a888b28ef9bff-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{order.remainingAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r952204272c7c0b24-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[order.status]}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r5d977c9f614bc5cb-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_PAYMENT_STATUS_LABELS[order.paymentStatus]}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-rd3b5253664566c05-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="ghost" size="sm" onClick={() => OrderDetail.navigateToWithOrderId(router, {
                      orderId: order.id
                    })} data-api-unique-id='customerdetailview-skeleton-with-logic-r933ec916cf983e38-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            View Detail
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-rb5b1275cc87ffc49-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <Button disabled={orderPage <= 1} onClick={() => setOrderPage(p => p - 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-rbe4f10b9ac0b62fd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='customerdetailview-skeleton-with-logic-r885812247f215000-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Page {orderPage} of {Math.ceil(ordersTotal / ordersPageSize) || 1}</span>
                  <Button disabled={orderPage * ordersPageSize >= ordersTotal} onClick={() => setOrderPage(p => p + 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-r726f08db9192d309-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Next</Button>
                </div>
              </>}
          </TabsContent>

          <TabsContent value="payments" data-api-unique-id='customerdetailview-skeleton-with-logic-rb6b2981369f2be4e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
            <div data-api-unique-id='customerdetailview-skeleton-with-logic-r69a55062b78c80ef-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
              <Input type="date" value={paymentStartDate} onChange={e => {
              setPaymentStartDate(e.target.value);
              setPaymentPage(1);
            }} placeholder="Start Date" data-api-unique-id='customerdetailview-skeleton-with-logic-r8b2c2dfaf9a080fd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' />
              <Input type="date" value={paymentEndDate} onChange={e => {
              setPaymentEndDate(e.target.value);
              setPaymentPage(1);
            }} placeholder="End Date" data-api-unique-id='customerdetailview-skeleton-with-logic-rb7f256ac2ad2b958-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' />
            </div>
            
            {paymentsLoading ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-r00d19bd066bff7bc-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Loading payments...</div> : paymentsData.length === 0 ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-r7c14940846caf0ac-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>No payments found.</div> : <>
                <Table data-api-unique-id='customerdetailview-skeleton-with-logic-ra7df963b39cdbbb3-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='customerdetailview-skeleton-with-logic-r3ed5379ace89b2aa-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='customerdetailview-skeleton-with-logic-r0c7c501fc62c00d5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r94df37373c1c9e80-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Payment Code</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rce10050c226625fa-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Payment Date</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r299d0d56df74bd77-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Amount</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r5494c507db770b4f-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Allocated</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r5e65d29a17b06eb2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Unallocated</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r0a2ffee223e42023-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Method</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r5b83d196a39b30ca-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Reference ID</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r7d55120295cf7d25-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='customerdetailview-skeleton-with-logic-rcfe16efb0ff8a8c2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    {paymentsData.map((payment, index) => <TableRow key={payment.id} data-api-unique-id='customerdetailview-skeleton-with-logic-r82c423487dc58dc4-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r5c8117830ea212d5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`paymentsData-${index}-paymentCode`} data-api-map-var-name='payment'>{payment.paymentCode}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r22a2850352104946-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(payment.paymentDate)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r0a8c7199be0fed56-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.amount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-ra825a54bf4b746d0-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.allocatedAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r0044a8372137c6f9-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.unallocatedAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r9dad6af3ad44425e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[payment.paymentMethod]}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r0cfd3be0b40b3aea-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.reference || '-'}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-ra1a13dc3ae96b6a4-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.notes || '-'}</TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r3472a31a55eabcb7-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <Button disabled={paymentPage <= 1} onClick={() => setPaymentPage(p => p - 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-rd6a392343197bcc9-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='customerdetailview-skeleton-with-logic-rbee531c66592e0b1-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Page {paymentPage} of {Math.ceil(paymentsTotal / paymentsPageSize) || 1}</span>
                  <Button disabled={paymentPage * paymentsPageSize >= paymentsTotal} onClick={() => setPaymentPage(p => p + 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-ra8b5bf8cc0d94467-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Next</Button>
                </div>
              </>}
          </TabsContent>

          <TabsContent value="returns" data-api-unique-id='customerdetailview-skeleton-with-logic-r018f84e34bcf0174-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
            <div data-api-unique-id='customerdetailview-skeleton-with-logic-r57042e17b80a278e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
              <Select value={returnStatusFilter} onValueChange={(val: ReturnStatus | 'ALL') => {
              setReturnStatusFilter(val);
              setReturnPage(1);
            }} data-api-unique-id='customerdetailview-skeleton-with-logic-r268689885cb19cc6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='customerdetailview-skeleton-with-logic-rc3be2fa172560b87-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Filter by status" data-api-unique-id='customerdetailview-skeleton-with-logic-r3a4b33952f794c3b-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customerdetailview-skeleton-with-logic-re3a63ba85591eccc-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='customerdetailview-skeleton-with-logic-r719504ce89805345-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>All Status</SelectItem>
                  <SelectItem value="DRAFT" data-api-unique-id='customerdetailview-skeleton-with-logic-r3615196d8ae88dbf-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>{RETURN_STATUS_LABELS['DRAFT']}</SelectItem>
                  <SelectItem value="PROCESSED" data-api-unique-id='customerdetailview-skeleton-with-logic-r2b5a446b1cd1f043-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>{RETURN_STATUS_LABELS['PROCESSED']}</SelectItem>
                  <SelectItem value="CANCELLED" data-api-unique-id='customerdetailview-skeleton-with-logic-r25b80328a1bb1468-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>{RETURN_STATUS_LABELS['CANCELLED']}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {returnsLoading ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-rc9bfefae73f1536e-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Loading returns...</div> : returnsData.length === 0 ? <div data-api-unique-id='customerdetailview-skeleton-with-logic-rf45bdc51ea339e20-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>No returns found.</div> : <>
                <Table data-api-unique-id='customerdetailview-skeleton-with-logic-r5f8fc021c5c6947d-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='customerdetailview-skeleton-with-logic-r42937fdc0c26471a-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='customerdetailview-skeleton-with-logic-rc23adaf2084391c2-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rd4e55f11823bac05-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Return Code</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r58a293acd1f9d639-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Return Date</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rfae444e5efeb26a4-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Linked Order</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rddf8721dc0c508bb-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Financial Impact</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r8ec0287e75589dcf-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Reason</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-r446f8dcd0a9beab6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Status</TableHead>
                      <TableHead data-api-unique-id='customerdetailview-skeleton-with-logic-rb5e1d4e4311d16a7-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='customerdetailview-skeleton-with-logic-rcb784fa2dffd2ccf-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                    {returnsData.map((ret, index) => <TableRow key={ret.id} data-api-unique-id='customerdetailview-skeleton-with-logic-r91273e284bac0af0-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r9e47a2d293cd2924-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returnsData-${index}-returnCode`} data-api-map-var-name='ret'>{ret.returnCode}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r06ec0d118e73f63c-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(ret.returnDate)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-rf116f9eff3f1fb07-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{ret.orderCode || '-'}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-ree7dc0b4d4e8a5fd-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{ret.financialImpact.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r9602957f980934d3-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returnsData-${index}-reason`} data-api-map-var-name='ret'>{ret.reason}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-rc3ad51a39e5fb240-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_STATUS_LABELS[ret.status]}</TableCell>
                        <TableCell data-api-unique-id='customerdetailview-skeleton-with-logic-r551ccdddf725c3e5-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="ghost" size="sm" onClick={() => ReturnDetail.navigateToWithId(router, {
                      id: ret.id
                    })} data-api-unique-id='customerdetailview-skeleton-with-logic-r13a24c4dd696c6ec-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            View Detail
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
                <div data-api-unique-id='customerdetailview-skeleton-with-logic-r7a1210ad017279f1-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>
                  <Button disabled={returnPage <= 1} onClick={() => setReturnPage(p => p - 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-r87eea644f230a889-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='customerdetailview-skeleton-with-logic-re76d66827133a8a6-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Page {returnPage} of {Math.ceil(returnsTotal / returnsPageSize) || 1}</span>
                  <Button disabled={returnPage * returnsPageSize >= returnsTotal} onClick={() => setReturnPage(p => p + 1)} data-api-unique-id='customerdetailview-skeleton-with-logic-r8f41f5ae2dd26d14-s4088701643' data-api-unique-page-name='src/backend/components/CustomerDetailView_skeleton_with_logic'>Next</Button>
                </div>
              </>}
          </TabsContent>
        </Tabs>
      </section>
    </main>;
}