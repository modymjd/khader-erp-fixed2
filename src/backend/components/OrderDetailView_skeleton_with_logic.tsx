'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { OrderDetail, OrderEdit, CustomerPaymentRegistration, ReturnDetail } from '@/backend/route-params';
import type { OrderStatus, OrderPaymentStatus, PaymentMethod, ReturnType, ReturnStatus, GetOrderDetailOutput } from '@/backend/actions/OrderDetail';
import { getOrderDetail, updateOrderStatus, generateInvoiceSnapshot, createCustomerReturnDraft } from '@/backend/actions/OrderDetail';

// Shadcn Components (Mocked structural imports based on typical setup)
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

// ===== Enum Mappings (en-US) =====
const ORDER_STATUS_MAP: Record<OrderStatus, string> = {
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
const ORDER_PAYMENT_STATUS_MAP: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
const PAYMENT_METHOD_MAP: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
const RETURN_TYPE_MAP: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return'
};
const RETURN_STATUS_MAP: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled'
};
const STATUS_SEQUENCE: OrderStatus[] = ['DRAFT', 'PENDING', 'CONFIRMED', 'IN_PRODUCTION', 'READY', 'DELIVERED', 'COMPLETED'];
export default function OrderDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    orderId
  } = OrderDetail.getParams(searchParams);

  // ===== State =====
  const [orderData, setOrderData] = useState<GetOrderDetailOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);
  const [statusConfirmDialog, setStatusConfirmDialog] = useState<{
    open: boolean;
    nextStatus: OrderStatus | null;
  }>({
    open: false,
    nextStatus: null
  });

  // ===== Actions / Effects =====
  const loadOrder = useCallback(async () => {
    if (!orderId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await getOrderDetail({
        orderId
      });
      setOrderData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load order details.');
      toast(err.message || 'Error loading order');
    } finally {
      setLoading(false);
    }
  }, [orderId]);
  useEffect(() => {
    if (orderId) {
      loadOrder();
    } else {
      setError("Valid Order ID is required.");
      setLoading(false);
    }
  }, [loadOrder, orderId]);

  // ===== Handlers =====
  const handleAdvanceStatus = async () => {
    const nextStatus = statusConfirmDialog.nextStatus;
    if (!nextStatus || !orderId) return;
    try {
      await updateOrderStatus({
        orderId,
        newStatus: nextStatus
      });
      toast("Order status updated successfully.");
      setStatusConfirmDialog({
        open: false,
        nextStatus: null
      });
      await loadOrder();
    } catch (err: any) {
      toast(err.message || 'Failed to update status');
    }
  };
  const handlePreviewInvoice = async () => {
    if (!orderId) return;
    if (!orderData?.invoiceSnapshot) {
      try {
        await generateInvoiceSnapshot({
          orderId
        });
        await loadOrder();
        setIsInvoiceDialogOpen(true);
      } catch (err: any) {
        toast(err.message || 'Failed to generate invoice');
      }
    } else {
      setIsInvoiceDialogOpen(true);
    }
  };
  const handleInitiateReturn = async () => {
    if (!orderId) return;
    try {
      const result = await createCustomerReturnDraft({
        orderId
      });
      toast("Return draft created successfully.");
      ReturnDetail.navigateToWithId(router, {
        id: result.returnDocId
      });
    } catch (err: any) {
      toast(err.message || 'Failed to initiate return');
    }
  };

  // ===== Computed Data =====
  const currentStatusIndex = useMemo(() => {
    if (!orderData) return -1;
    return STATUS_SEQUENCE.indexOf(orderData.status);
  }, [orderData]);
  const nextLinearStatus = useMemo(() => {
    if (currentStatusIndex >= 0 && currentStatusIndex < STATUS_SEQUENCE.length - 1) {
      return STATUS_SEQUENCE[currentStatusIndex + 1];
    }
    return null;
  }, [currentStatusIndex]);
  const canCancel = useMemo(() => {
    if (!orderData) return false;
    return ['DRAFT', 'PENDING', 'CONFIRMED', 'IN_PRODUCTION', 'READY'].includes(orderData.status);
  }, [orderData]);
  const totalQuantity = useMemo(() => {
    if (!orderData) return 0;
    return orderData.items.reduce((acc, item) => acc + item.quantity, 0);
  }, [orderData]);

  // ===== Renders =====
  if (loading) {
    return <div data-api-unique-id='orderdetailview-skeleton-with-logic-rf8222bfd588c1158-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Loading order details...</div>;
  }
  if (error || !orderData) {
    return <div data-api-unique-id='orderdetailview-skeleton-with-logic-r40a819287c89194b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{error || 'No data available'}</div>;
  }
  return <article data-api-unique-id='orderdetailview-skeleton-with-logic-r4c4598228dfaf2b0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
      {/* 1. Global Command Bar (Sticky Header Logic typically handled by layout, pure content here) */}
      <header data-api-unique-id='orderdetailview-skeleton-with-logic-rbf273c8476d6a0db-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
        <div data-api-unique-id='orderdetailview-skeleton-with-logic-rf421c3a8f200cb7b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <h1 data-api-unique-id='orderdetailview-skeleton-with-logic-r0d5fa2e6bb1e5b67-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.orderCode}</h1>
          <Badge variant="outline" data-api-unique-id='orderdetailview-skeleton-with-logic-r3bc671fe1b87a135-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{ORDER_STATUS_MAP[orderData.status]}</Badge>
          <Badge variant="secondary" data-api-unique-id='orderdetailview-skeleton-with-logic-r622e4e5d1a1336a2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{ORDER_PAYMENT_STATUS_MAP[orderData.paymentStatus]}</Badge>
        </div>
        <div data-api-unique-id='orderdetailview-skeleton-with-logic-r94e6c4b0d8d4c8cd-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <Button variant="outline" disabled={!['DRAFT', 'PENDING'].includes(orderData.status)} onClick={() => OrderEdit.navigateToWithSalesorderId(router, {
          salesorderId: orderData.id
        })} data-api-unique-id='orderdetailview-skeleton-with-logic-red2d0548fb9a76dd-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            Edit Order
          </Button>
          <Button variant="outline" onClick={() => window.print()} data-api-unique-id='orderdetailview-skeleton-with-logic-r3b726cf8a3e7b850-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            Export PDF
          </Button>
          <Button variant="default" onClick={handlePreviewInvoice} data-api-unique-id='orderdetailview-skeleton-with-logic-rb1172e88a1d75828-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            {orderData.invoiceSnapshot ? "Preview Invoice" : "Generate Invoice"}
          </Button>
        </div>
      </header>

      {/* 2. Strategic Context Layout (Top Section) */}
      <section data-api-unique-id='orderdetailview-skeleton-with-logic-r1e7625f36530a1e6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
        {/* Block A: Entity Snapshot */}
        <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r9db5b26702760e2b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r6511ca68795a94db-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-rf43fcb1c7a821de3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Customer & Context</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-r9b4c8112e130c775-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <dl data-api-unique-id='orderdetailview-skeleton-with-logic-ra9cf78bdb04c2717-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r69eecfbc05a56da9-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Customer:</dt>
              <dd data-api-unique-id='orderdetailview-skeleton-with-logic-rf05ea1ae7f3ecc6b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.customer.name} ({orderData.customer.customerCode}) - {orderData.customer.status}</dd>
              
              <dt data-api-unique-id='orderdetailview-skeleton-with-logic-racf3e86ffef517af-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Order Date:</dt>
              <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r783cc342300536a6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.orderDate.split('T')[0]}</dd>
              
              <dt data-api-unique-id='orderdetailview-skeleton-with-logic-rb68f6be3028a1377-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Delivery Date:</dt>
              <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r1506964852c07353-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.deliveryDate ? orderData.deliveryDate.split('T')[0] : 'N/A'}</dd>
              
              <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r31eaa976de79e7a5-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Invoice Number:</dt>
              <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r45c3471bca900998-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceNumber || 'Not Generated'}</dd>
            </dl>
          </CardContent>
        </Card>

        {/* Block B: Workflow & State Engine */}
        <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r5a22f76f5c832240-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-rea1183a0f5fb85b2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-ra3127593a6b75077-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Order Lifecycle</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-rebdff7ef5dcc9aa8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <ol data-api-unique-id='orderdetailview-skeleton-with-logic-r98301f61ddf4871b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              {STATUS_SEQUENCE.map((statusStep, index) => <li key={statusStep} data-api-unique-id='orderdetailview-skeleton-with-logic-r13f791ab66bfefd2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  {statusStep === orderData.status ? <strong data-api-unique-id='orderdetailview-skeleton-with-logic-rb38130713f338a42-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_MAP[statusStep]} (Current)</strong> : ORDER_STATUS_MAP[statusStep]}
                </li>)}
              {['CANCELLED', 'RETURNED'].includes(orderData.status) && <li data-api-unique-id='orderdetailview-skeleton-with-logic-r8fe9b9bc572a024e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-rb8dadfa9d3548d8d-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{ORDER_STATUS_MAP[orderData.status]} (Terminal)</strong></li>}
            </ol>
            
            <div data-api-unique-id='orderdetailview-skeleton-with-logic-r6256eaa6a315571b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              {nextLinearStatus && <Button onClick={() => setStatusConfirmDialog({
              open: true,
              nextStatus: nextLinearStatus
            })} data-api-unique-id='orderdetailview-skeleton-with-logic-ra4a625b8b979afc8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  Advance to {ORDER_STATUS_MAP[nextLinearStatus]}
                </Button>}
              {canCancel && <Button variant="destructive" onClick={() => setStatusConfirmDialog({
              open: true,
              nextStatus: 'CANCELLED'
            })} data-api-unique-id='orderdetailview-skeleton-with-logic-r1bed7a444d830935-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  Cancel Order
                </Button>}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 3. Core Data Layout (Main Body) */}
      <section data-api-unique-id='orderdetailview-skeleton-with-logic-r8d2632218e9ba7cf-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
        {/* Left Column: Primary Data Matrices */}
        <div data-api-unique-id='orderdetailview-skeleton-with-logic-r8a09d4e567c38b41-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          {/* Module 1: Order Items Matrix */}
          <Card data-api-unique-id='orderdetailview-skeleton-with-logic-rd4177b6d167c4253-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r68d710f12d484adc-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-r67068b6fbfe1cabb-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Order Items</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-r467891570d28e2f1-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <Table data-api-unique-id='orderdetailview-skeleton-with-logic-rf4a8685cf90f3ddb-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r5f2357917a7693f0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-rbe6b47a25f325730-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rdb1af1b255ad648f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Code</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r4348cc29393c25b6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Product</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-re8e66a20e98b821f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Unit Price</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r68c2377791720992-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Qty</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rbcc0ae9f5b688c4c-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Discount</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r90aab98dc51ae0dc-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Tax</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r0c226ec32c36a838-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Line Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='orderdetailview-skeleton-with-logic-rc1f3f75611998ed6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  {orderData.items.length === 0 ? <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-r5732914827225514-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      <TableCell colSpan={7} data-api-unique-id='orderdetailview-skeleton-with-logic-rea502c291c6d5482-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>No items found.</TableCell>
                    </TableRow> : orderData.items.map((item, index) => <TableRow key={item.id} data-api-unique-id='orderdetailview-skeleton-with-logic-r83cde322a9362f7f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r4a6b54f0ffaaccd3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.items-${index}-productCode`} data-api-map-var-name='item'>{item.productCode}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r9fb5f624f680f432-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.items-${index}-productName`} data-api-map-var-name='item'>{item.productName}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-rb330fdb80e3ea069-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.unitPrice.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r9ee4f36e52a4c7d0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.quantity.toFixed(3)}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-rda5e0acc71f6717f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.discountAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r1e9da06cf146b6db-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.taxAmount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r042bb7edcc476451-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.lineTotal.toFixed(2)}</TableCell>
                      </TableRow>)}
                </TableBody>
                {orderData.items.length > 0 && <TableBody data-api-unique-id='orderdetailview-skeleton-with-logic-r474a3669cbe51b08-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-r99b197a27e12551a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      <TableCell colSpan={3} data-api-unique-id='orderdetailview-skeleton-with-logic-r301565d3846db7e2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-ra397154707e6fb30-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Total Quantity</strong></TableCell>
                      <TableCell colSpan={4} data-api-unique-id='orderdetailview-skeleton-with-logic-r10001e58b97ef6b5-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-rbd954841158a7085-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{totalQuantity.toFixed(3)}</strong></TableCell>
                    </TableRow>
                  </TableBody>}
              </Table>
            </CardContent>
          </Card>

          {/* Module 2: Transaction Ledger */}
          <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r6842054949ea9714-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r8d1d5c1c6c0b8a19-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-ra364c1f536f204b1-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Transaction Ledger</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-r536959f9882af022-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <Tabs defaultValue="payments" data-api-unique-id='orderdetailview-skeleton-with-logic-rfa8a02524094a398-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <TabsList data-api-unique-id='orderdetailview-skeleton-with-logic-r9ce9483b0bd495ee-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <TabsTrigger value="payments" data-api-unique-id='orderdetailview-skeleton-with-logic-r1d3403296a92795a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Payment Records</TabsTrigger>
                  <TabsTrigger value="returns" data-api-unique-id='orderdetailview-skeleton-with-logic-rda89e9eefa1835d9-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Return Records</TabsTrigger>
                </TabsList>
                
                <TabsContent value="payments" data-api-unique-id='orderdetailview-skeleton-with-logic-r04e7131f55e6fd40-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <div data-api-unique-id='orderdetailview-skeleton-with-logic-r315068664a850b18-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <Button disabled={orderData.remainingAmount <= 0} onClick={() => CustomerPaymentRegistration.navigateToWithOrderId(router, {
                    orderId: orderData.id
                  })} data-api-unique-id='orderdetailview-skeleton-with-logic-r5a6cd1974ebb9773-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      Register Payment
                    </Button>
                  </div>
                  <Table data-api-unique-id='orderdetailview-skeleton-with-logic-r781cfe62e3e5acc7-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <TableHeader data-api-unique-id='orderdetailview-skeleton-with-logic-rbf14eb7d47fb16d2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-r1d0ab7b5f21ab141-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r24de97940e899b4a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Code</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rcd5dc566fafca98a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Date</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r4d4acac4e1d713c6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Method</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r7c3768809e4a582e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Amount</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r8f2732be1c2698ff-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Reference</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='orderdetailview-skeleton-with-logic-ra8d83c261d21bf44-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      {orderData.payments.length === 0 ? <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-rd4476e80faa7b78b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><TableCell colSpan={5} data-api-unique-id='orderdetailview-skeleton-with-logic-r206eda1878a5f0fa-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>No payment records.</TableCell></TableRow> : orderData.payments.map((payment, index) => <TableRow key={payment.id} data-api-unique-id='orderdetailview-skeleton-with-logic-r6ac2e3ecd2318f0f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r69baf2fd90f8c409-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.payments-${index}-paymentCode`} data-api-map-var-name='payment'>{payment.paymentCode}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r066038443b2df2d5-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.paymentDate.split('T')[0]}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-re6c6a6489aae96f0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_MAP[payment.paymentMethod]}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-rb0bde0135ea7f42e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.allocatedAmount.toFixed(2)}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r34d3773e4a2e537a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.reference || '-'}</TableCell>
                          </TableRow>)}
                    </TableBody>
                  </Table>
                </TabsContent>
                
                <TabsContent value="returns" data-api-unique-id='orderdetailview-skeleton-with-logic-r780b1f8977341a6a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <div data-api-unique-id='orderdetailview-skeleton-with-logic-r7955cb64951669b8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <Button disabled={!['DELIVERED', 'COMPLETED', 'RETURNED'].includes(orderData.status)} onClick={handleInitiateReturn} data-api-unique-id='orderdetailview-skeleton-with-logic-r8604273ed17660cf-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      Initiate Return
                    </Button>
                  </div>
                  <Table data-api-unique-id='orderdetailview-skeleton-with-logic-rc6fcb33723db55fc-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <TableHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r100fff6e30ed239f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-rf5041a92d963d3b6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rd4d0c4987f64fa4b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Code</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r528d514038fed9c3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Date</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r74aae7d72a3a9285-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Type</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r99383e4647155229-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Financial Impact</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r4fa3cc90637fcfd5-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Status</TableHead>
                        <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rd71549069957d3e4-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='orderdetailview-skeleton-with-logic-rd467ca76ce2c5b89-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                      {orderData.returns.length === 0 ? <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-r42ee764a04b7a806-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><TableCell colSpan={6} data-api-unique-id='orderdetailview-skeleton-with-logic-r297eb70a26b86fbc-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>No return records.</TableCell></TableRow> : orderData.returns.map((ret, index) => <TableRow key={ret.id} data-api-unique-id='orderdetailview-skeleton-with-logic-r62df8daa0f7bdd73-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-rdcc33a6a5932a2c8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.returns-${index}-returnCode`} data-api-map-var-name='ret'>{ret.returnCode}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r247f545cfa9accc8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{ret.returnDate.split('T')[0]}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r98d37508738766ca-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_TYPE_MAP[ret.type]}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r7390a995d6b70649-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{ret.financialImpact.toFixed(2)}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-rb0372151a4fda189-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_STATUS_MAP[ret.status]}</TableCell>
                            <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-ra8555ade3700d4ad-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                              <Button variant="secondary" size="sm" onClick={() => ReturnDetail.navigateToWithId(router, {
                          id: ret.id
                        })} data-api-unique-id='orderdetailview-skeleton-with-logic-r744560cf9e3e79fb-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                                View
                              </Button>
                            </TableCell>
                          </TableRow>)}
                    </TableBody>
                  </Table>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Aggregation & Meta Panel */}
        <aside data-api-unique-id='orderdetailview-skeleton-with-logic-rb43580ad5a998ae1-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          {/* Module 3: Financial Command Center */}
          <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r81391ac20b933874-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-rb3323ba64efc2cfe-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-rf74d73111dc7741e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Financial Summary</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-re43cd378b04ec79a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <dl data-api-unique-id='orderdetailview-skeleton-with-logic-r438a6a9ce4008be3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-re0dfab991a58450c-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Subtotal:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-r7e33125d9293c04c-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.subtotalAmount.toFixed(2)}</dd>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r78586a6e12c6e088-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Discount:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-r09cf59b2b6efe14b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.discountAmount.toFixed(2)}</dd>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r956ee624438a11fe-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Tax:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-r2ad669020a3a9f94-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.taxAmount.toFixed(2)}</dd>
                
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r5c3bd4e93ebc563a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-r5697c86272992d69-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Grand Total:</strong></dt>
                <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r3356f9f39f2497e0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-r6ee502ce509ab1b3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.totalAmount.toFixed(2)}</strong></dd>
                
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r3b57d642fc9bc76f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Paid Amount:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-rdb12db076b3b86ce-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.paidAmount.toFixed(2)}</dd>
                
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-ree970e51802537fe-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-r83fc84b6d7b46211-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Remaining Amount:</strong></dt>
                <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r4536e3f72a464d1b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-rba4f44d7ad969b92-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.remainingAmount.toFixed(2)}</strong></dd>
              </dl>
              {orderData.remainingAmount > 0 && <Button onClick={() => CustomerPaymentRegistration.navigateToWithOrderId(router, {
              orderId: orderData.id
            })} data-api-unique-id='orderdetailview-skeleton-with-logic-r14d75002ce1a358b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  Clear Balance
                </Button>}
            </CardContent>
          </Card>

          {/* Module 4: Internal Documentation */}
          <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r1ebf361ee3fb50ba-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r6b791fbcfe1914c7-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-rf84a2543ab021aac-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Internal Notes</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-r8763ad0610474121-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <p data-api-unique-id='orderdetailview-skeleton-with-logic-r3b7edf7f18d3daff-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.notes || 'No internal notes provided.'}</p>
            </CardContent>
          </Card>

          {/* Module 5: System Audit Snapshot */}
          <Card data-api-unique-id='orderdetailview-skeleton-with-logic-r618e278166cfc378-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r04ebaeea33600fc9-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='orderdetailview-skeleton-with-logic-rc9a303715b9230f0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Audit Data</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='orderdetailview-skeleton-with-logic-r262a95dbca09ed54-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <dl data-api-unique-id='orderdetailview-skeleton-with-logic-r70631e8aed597079-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-rf750cac46ab32ec8-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Created By:</dt>
                <dd data-api-unique-id='orderdetailview-skeleton-with-logic-rbc372b9dca98666d-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.audit.createdByName || 'System'}</dd>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r610ff6dde65aa570-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Created At:</dt>
                <dd data-api-unique-id='orderdetailview-skeleton-with-logic-rb7db0eca1b22d820-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{new Date(orderData.audit.createdAt).toLocaleString()}</dd>
                <dt data-api-unique-id='orderdetailview-skeleton-with-logic-reb5734afc3ec887a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Last Updated:</dt>
                <dd data-api-unique-id='orderdetailview-skeleton-with-logic-r4166b85e42d4636b-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{new Date(orderData.audit.updatedAt).toLocaleString()}</dd>
              </dl>
            </CardContent>
          </Card>
        </aside>
      </section>

      {/* Hidden Dialogs */}
      <Dialog open={statusConfirmDialog.open} onOpenChange={open => !open && setStatusConfirmDialog({
      open: false,
      nextStatus: null
    })} data-api-unique-id='orderdetailview-skeleton-with-logic-rf240e6fdf2cd3ea2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='orderdetailview-skeleton-with-logic-r47fc797defec1cb3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='orderdetailview-skeleton-with-logic-r0fcb07275fd85710-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='orderdetailview-skeleton-with-logic-ra8f7a1b50ccfc65e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Confirm Status Change</DialogTitle>
            <DialogDescription data-api-unique-id='orderdetailview-skeleton-with-logic-r1d267ba2cab39d04-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              Are you sure you want to change the order status to <strong data-api-unique-id='orderdetailview-skeleton-with-logic-reb46697e5605cb52-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{statusConfirmDialog.nextStatus ? ORDER_STATUS_MAP[statusConfirmDialog.nextStatus] : ''}</strong>?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='orderdetailview-skeleton-with-logic-r2a4a158596610071-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setStatusConfirmDialog({
            open: false,
            nextStatus: null
          })} data-api-unique-id='orderdetailview-skeleton-with-logic-r0928d616a566ef9a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Cancel</Button>
            <Button variant="default" onClick={handleAdvanceStatus} data-api-unique-id='orderdetailview-skeleton-with-logic-r61ff2a2f3c1269c4-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen} data-api-unique-id='orderdetailview-skeleton-with-logic-r3efad93d4cae11ee-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='orderdetailview-skeleton-with-logic-rf175477ac29a9ce4-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='orderdetailview-skeleton-with-logic-rd66e311781b09c38-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='orderdetailview-skeleton-with-logic-r8876cfb4a1cea0ce-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Invoice Preview</DialogTitle>
          </DialogHeader>
          {orderData.invoiceSnapshot ? <div data-api-unique-id='orderdetailview-skeleton-with-logic-r911a6cb33fc11742-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
              <section data-api-unique-id='orderdetailview-skeleton-with-logic-r9d103d32e81c9e7f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <h3 data-api-unique-id='orderdetailview-skeleton-with-logic-r04f4481c3e68a994-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Bill To</h3>
                <p data-api-unique-id='orderdetailview-skeleton-with-logic-re36b1207679afb2d-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.customer.name}</p>
                {orderData.invoiceSnapshot.customer.phone && <p data-api-unique-id='orderdetailview-skeleton-with-logic-r196f384deff98d1d-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.customer.phone}</p>}
                {orderData.invoiceSnapshot.customer.address && <p data-api-unique-id='orderdetailview-skeleton-with-logic-rf5891d840529a408-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.customer.address}</p>}
              </section>
              <Table data-api-unique-id='orderdetailview-skeleton-with-logic-rd6d13432ed26b85c-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='orderdetailview-skeleton-with-logic-rba8241b4a8f054cd-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='orderdetailview-skeleton-with-logic-raec9dc26b1ea99d9-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-rf475edc9e4121008-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Item</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r8d25a8065a198990-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Qty</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-r320353ea77458cf0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Price</TableHead>
                    <TableHead data-api-unique-id='orderdetailview-skeleton-with-logic-ra1503a108096493e-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='orderdetailview-skeleton-with-logic-r4a52d14743f8d7b6-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  {orderData.invoiceSnapshot.items.map((it, index) => <TableRow key={index} data-api-unique-id='orderdetailview-skeleton-with-logic-rc8bd333300a72d79-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r1984b26a14a403f7-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.invoiceSnapshot.items-${index}-productName`} data-api-map-var-name='it'>{it.productName}</TableCell>
                      <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r8a27d0caf8833082-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderData.invoiceSnapshot.items-${index}-quantity`} data-api-map-var-name='it'>{it.quantity}</TableCell>
                      <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-raee7b93be4b4a114-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{it.unitPrice.toFixed(2)}</TableCell>
                      <TableCell data-api-unique-id='orderdetailview-skeleton-with-logic-r51b5091b9046bc2a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{it.lineTotal.toFixed(2)}</TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
              <section data-api-unique-id='orderdetailview-skeleton-with-logic-r96c6324658982302-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                <dl data-api-unique-id='orderdetailview-skeleton-with-logic-rb249d3b501ffd067-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r85d8d4763f401089-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Subtotal:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-ra420c17fe54121d2-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.totals.subtotal.toFixed(2)}</dd>
                  <dt data-api-unique-id='orderdetailview-skeleton-with-logic-rdd82ebb82128cf0c-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Discount:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-r9fb3f3ffa2cc48ae-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.totals.discount.toFixed(2)}</dd>
                  <dt data-api-unique-id='orderdetailview-skeleton-with-logic-rd19e49301896bf72-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Tax:</dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-rf68bca30dd150b71-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.totals.tax.toFixed(2)}</dd>
                  <dt data-api-unique-id='orderdetailview-skeleton-with-logic-r02f02fcf48106d11-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-r1e215616bec9f108-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Total:</strong></dt><dd data-api-unique-id='orderdetailview-skeleton-with-logic-r0bcad71fb9ae476f-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'><strong data-api-unique-id='orderdetailview-skeleton-with-logic-r9ecc2e3eb888ad53-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.totals.total.toFixed(2)}</strong></dd>
                </dl>
              </section>
              {orderData.invoiceSnapshot.notes && <section data-api-unique-id='orderdetailview-skeleton-with-logic-rd9702bc1cd6283f3-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
                  <h3 data-api-unique-id='orderdetailview-skeleton-with-logic-r172e8c0d1a14c923-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Notes</h3>
                  <p data-api-unique-id='orderdetailview-skeleton-with-logic-r0a47bcc0f30bf1d0-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>{orderData.invoiceSnapshot.notes}</p>
                </section>}
            </div> : <DialogDescription data-api-unique-id='orderdetailview-skeleton-with-logic-r7d1b8b151286110a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>No invoice snapshot found.</DialogDescription>}
          <DialogFooter data-api-unique-id='orderdetailview-skeleton-with-logic-r97bde42fbdf32247-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>
            <Button onClick={() => setIsInvoiceDialogOpen(false)} data-api-unique-id='orderdetailview-skeleton-with-logic-r57a04dd7ab8e3ccf-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Close</Button>
            <Button variant="outline" onClick={() => window.print()} data-api-unique-id='orderdetailview-skeleton-with-logic-rce3c795bc963580a-s1444104672' data-api-unique-page-name='src/backend/components/OrderDetailView_skeleton_with_logic'>Print Invoice</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>;
}