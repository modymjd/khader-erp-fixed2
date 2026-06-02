'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderEdit, OrderList, OrderDetail } from '@/backend/route-params';
import type { OrderStatus, OrderPaymentStatus, CustomerOption, ProductOption, OrderDetailsStruct, UpdateOrderInput, UpdateOrderInputItem } from '@/backend/actions/OrderEdit';
import { getCustomerOptions, getProductOptions, getOrderDetails, updateSalesOrder } from '@/backend/actions/OrderEdit';
import { toast } from "sonner";

// ===== UI Components (Functional Use Only) =====
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// ===== Enums Mapping =====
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
const PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

// ===== Date Helper =====
const extractDateForInput = (isoString?: string | null) => {
  if (!isoString) return '';
  return isoString.slice(0, 10);
};
export default function OrderEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    salesorderId
  } = OrderEdit.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [orderData, setOrderData] = useState<OrderDetailsStruct | null>(null);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [formState, setFormState] = useState<UpdateOrderInput | null>(null);

  // ===== Initialization Effect =====
  useEffect(() => {
    if (!salesorderId) {
      OrderList.navigateTo(router);
      return;
    }
    const initData = async () => {
      try {
        const [custRes, prodRes, orderRes] = await Promise.all([getCustomerOptions(), getProductOptions(), getOrderDetails(salesorderId)]);
        setCustomers(custRes.list);
        setProducts(prodRes.list);
        setOrderData(orderRes);
        setFormState({
          order_id: orderRes.order_id,
          customer_id: orderRes.customer_id,
          order_date: extractDateForInput(orderRes.order_date),
          delivery_date: extractDateForInput(orderRes.delivery_date),
          invoice_number: orderRes.invoice_number || '',
          notes: orderRes.notes || '',
          internal_memo: orderRes.internal_memo || '',
          items: orderRes.items.map((item, index) => ({
            product_id: item.product_id,
            quantity: item.quantity,
            unit_price: item.unit_price,
            discount_amount: item.discount_amount,
            tax_amount: item.tax_amount
          }))
        });
      } catch (error) {
        // Framework RPC catches and toasts errors (403, 404, 500)
        console.error("Failed to load order data:", error);
      } finally {
        setLoading(false);
      }
    };
    initData();
  }, [salesorderId, router]);

  // ===== Derived State =====
  const isEditable = useMemo(() => {
    return orderData?.status === 'DRAFT' || orderData?.status === 'PENDING';
  }, [orderData?.status]);
  const selectedCustomer = useMemo(() => {
    if (!formState?.customer_id) return null;
    return customers.find(c => c.customer_id === formState.customer_id) || null;
  }, [formState?.customer_id, customers]);
  const financialTotals = useMemo(() => {
    if (!formState || !orderData) {
      return {
        subtotal: 0,
        discount: 0,
        tax: 0,
        grandTotal: 0,
        paid: 0,
        remaining: 0
      };
    }
    let sub = 0;
    let disc = 0;
    let tax = 0;
    formState.items.forEach(item => {
      sub += item.quantity * item.unit_price;
      disc += item.discount_amount;
      tax += item.tax_amount;
    });
    const grandTotal = sub - disc + tax;
    const paid = orderData.paid_amount;
    const remaining = grandTotal - paid;
    return {
      subtotal: sub,
      discount: disc,
      tax: tax,
      grandTotal: grandTotal,
      paid: paid,
      remaining: remaining
    };
  }, [formState, orderData]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof UpdateOrderInput,>(field: K, value: UpdateOrderInput[K]) => {
    setFormState(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  }, []);
  const handleItemChange = useCallback((index: number, field: keyof UpdateOrderInputItem, value: string | number) => {
    setFormState(prev => {
      if (!prev) return prev;
      const newItems = [...prev.items];
      let finalVal: string | number = value;
      if (['quantity', 'unit_price', 'discount_amount', 'tax_amount'].includes(field)) {
        finalVal = Number(value) || 0;
      }
      newItems[index] = {
        ...newItems[index],
        [field]: finalVal
      };

      // Auto-populate unit price when product is selected
      if (field === 'product_id') {
        const prod = products.find(p => p.product_id === value);
        if (prod) {
          newItems[index].unit_price = prod.unit_price;
        }
      }
      return {
        ...prev,
        items: newItems
      };
    });
  }, [products]);
  const handleAddItem = useCallback(() => {
    setFormState(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        items: [...prev.items, {
          product_id: '',
          quantity: 1,
          unit_price: 0,
          discount_amount: 0,
          tax_amount: 0
        }]
      };
    });
  }, []);
  const handleRemoveItem = useCallback((index: number) => {
    setFormState(prev => {
      if (!prev) return prev;
      const newItems = [...prev.items];
      newItems.splice(index, 1);
      return {
        ...prev,
        items: newItems
      };
    });
  }, []);
  const handleSave = async () => {
    if (!formState) return;
    if (formState.items.length === 0) {
      toast("Order must contain at least one item.");
      return;
    }

    // Ensure all items have a product selected
    const hasEmptyProduct = formState.items.some(item => !item.product_id);
    if (hasEmptyProduct) {
      toast("Please select a product for all line items.");
      return;
    }
    try {
      setSaving(true);
      // Clean up empty string values back to null for optional fields before submitting
      const payload: UpdateOrderInput = {
        ...formState,
        delivery_date: formState.delivery_date || null,
        invoice_number: formState.invoice_number || null,
        notes: formState.notes || null,
        internal_memo: formState.internal_memo || null
      };
      await updateSalesOrder(payload);
      toast("Order saved successfully");
      OrderDetail.navigateToWithOrderId(router, {
        orderId: formState.order_id
      });
    } catch (error) {
      // Errors handled by framework
    } finally {
      setSaving(false);
    }
  };
  const handleCancel = () => {
    OrderDetail.navigateToWithOrderId(router, {
      orderId: salesorderId
    });
  };

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='ordereditview-skeleton-with-logic-rc611c126320a0b1d-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Loading order data...</div>;
  }
  if (!orderData || !formState) {
    return <div data-api-unique-id='ordereditview-skeleton-with-logic-rc5f5eaa89dd23179-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Order data could not be loaded.</div>;
  }
  return <main data-api-unique-id='ordereditview-skeleton-with-logic-rc580f23d30b06d36-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
      {/* Read-Only Notice Banner */}
      {!isEditable && <section data-api-unique-id='ordereditview-skeleton-with-logic-r1671b23a6301fd5a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <div data-api-unique-id='ordereditview-skeleton-with-logic-rccbbaf4ad48c993c-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            Warning: This order is currently in <strong data-api-unique-id='ordereditview-skeleton-with-logic-r0ca6ede351b5c615-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{ORDER_STATUS_LABELS[orderData.status]}</strong> status. 
            It is locked for editing and presented in read-only mode.
          </div>
        </section>}

      {/* Page Header Area */}
      <header data-api-unique-id='ordereditview-skeleton-with-logic-r8e6942433fa5bbb5-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
        <div data-api-unique-id='ordereditview-skeleton-with-logic-rbdc81e0acc00be05-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <h2 data-api-unique-id='ordereditview-skeleton-with-logic-r25262a327aeed306-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Edit Sales Order: {orderData.order_code}</h2>
          <div data-api-unique-id='ordereditview-skeleton-with-logic-r3f99a76e21596a97-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <Badge variant="outline" data-api-unique-id='ordereditview-skeleton-with-logic-rfbe7569144c4fc6d-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{ORDER_STATUS_LABELS[orderData.status]}</Badge>
            <Badge variant="outline" data-api-unique-id='ordereditview-skeleton-with-logic-rf9f919ddd92e2302-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS[orderData.payment_status]}</Badge>
          </div>
        </div>
        <div data-api-unique-id='ordereditview-skeleton-with-logic-rdf4dfddaa2c1274d-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleCancel} data-api-unique-id='ordereditview-skeleton-with-logic-r49f32c869acf4e7a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Cancel</Button>
          <Button variant="default" onClick={handleSave} disabled={!isEditable || saving} data-api-unique-id='ordereditview-skeleton-with-logic-r1c73cfcb16d6c786-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            Save Changes
          </Button>
        </div>
      </header>

      {/* Module A: Order Information & Customer Context */}
      <section data-api-unique-id='ordereditview-skeleton-with-logic-rb691f408239de310-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
        <header data-api-unique-id='ordereditview-skeleton-with-logic-r7762c82c56f50cd1-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <h3 data-api-unique-id='ordereditview-skeleton-with-logic-ra2b66f8ecba9cef4-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Order Information</h3>
        </header>
        <div data-api-unique-id='ordereditview-skeleton-with-logic-r3ab1c6d84df8fbea-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <div data-api-unique-id='ordereditview-skeleton-with-logic-r613fc84495461596-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <label data-api-unique-id='ordereditview-skeleton-with-logic-raf4fc1577c0e8681-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Customer</label>
            <Select value={formState.customer_id} onValueChange={val => handleFormChange('customer_id', val)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r01da06e1870e39bb-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='ordereditview-skeleton-with-logic-r42a2dc5fe4452566-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <SelectValue placeholder="Select Customer" data-api-unique-id='ordereditview-skeleton-with-logic-r634bc8a61dcfc9cc-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='ordereditview-skeleton-with-logic-r27eda0c1ae05b5e1-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                {customers.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} data-api-unique-id='ordereditview-skeleton-with-logic-r4645cf7499bd9894-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_code`} data-api-map-var-name='c'>
                    {c.customer_code} - {c.customer_name}
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          
          <div data-api-unique-id='ordereditview-skeleton-with-logic-r6595c980e9127106-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <label data-api-unique-id='ordereditview-skeleton-with-logic-rcdf01150abc2c6cc-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Customer Quick Info</label>
            <div data-api-unique-id='ordereditview-skeleton-with-logic-rbd56b1426f590d24-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <span data-api-unique-id='ordereditview-skeleton-with-logic-r3656c6e0c5602c89-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Outstanding Balance: {selectedCustomer?.remaining_balance ?? '-'}</span>
              <br data-api-unique-id='ordereditview-skeleton-with-logic-r7b8212ae4f8ec17c-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
              <span data-api-unique-id='ordereditview-skeleton-with-logic-r36a7820192ccfb83-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Category: {selectedCustomer?.category ?? 'N/A'}</span>
            </div>
          </div>

          <div data-api-unique-id='ordereditview-skeleton-with-logic-r263787fd3f2efba1-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <label data-api-unique-id='ordereditview-skeleton-with-logic-rabaf2c38074a782c-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Order Date</label>
            <Input type="date" value={formState.order_date} onChange={e => handleFormChange('order_date', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r5d7703e908eed8cc-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
          </div>

          <div data-api-unique-id='ordereditview-skeleton-with-logic-ra24a30f63410be22-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <label data-api-unique-id='ordereditview-skeleton-with-logic-r5cafb957211ac219-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Delivery Date</label>
            <Input type="date" value={formState.delivery_date || ''} onChange={e => handleFormChange('delivery_date', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rd4b8bc3cd08e13d0-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
          </div>

          <div data-api-unique-id='ordereditview-skeleton-with-logic-rcb6531cfbe7281ff-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <label data-api-unique-id='ordereditview-skeleton-with-logic-r7b89ce741dfb39ef-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Invoice Number</label>
            <Input type="text" placeholder="Optional invoice number" value={formState.invoice_number || ''} onChange={e => handleFormChange('invoice_number', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rcf95feb051abc541-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
          </div>
        </div>
      </section>

      {/* Module B: Line Items Matrix */}
      <section data-api-unique-id='ordereditview-skeleton-with-logic-rfb678fac5397466b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
        <header data-api-unique-id='ordereditview-skeleton-with-logic-r5ebcc9b7760704ad-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <h3 data-api-unique-id='ordereditview-skeleton-with-logic-r5b93708d25426dfd-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Order Items</h3>
        </header>
        <div data-api-unique-id='ordereditview-skeleton-with-logic-r8fa77e9f24836a9a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          <Table data-api-unique-id='ordereditview-skeleton-with-logic-r0b4920baeab0aa95-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='ordereditview-skeleton-with-logic-re4139e4022efb0d4-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <TableRow data-api-unique-id='ordereditview-skeleton-with-logic-rd7bd23004782607b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-rd700ec93c6c2b607-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Product</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-ref27d65ccca5846a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Stock</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-rc6905c4e7046a1d8-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Quantity</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-ra23b0934b2c8ac60-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Unit Price</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-r813d7fc3e03ad8aa-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Discount</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-rafd9e2a1fe78fa3e-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Tax</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-ra2903f545aa44db2-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Line Total</TableHead>
                <TableHead data-api-unique-id='ordereditview-skeleton-with-logic-rc5d1e35a996f8995-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='ordereditview-skeleton-with-logic-r9fb66d4968c4ad0a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              {formState.items.map((item, index) => {
              const selectedProduct = products.find(p => p.product_id === item.product_id);
              const lineTotal = item.quantity * item.unit_price - item.discount_amount + item.tax_amount;
              return <TableRow key={index} data-api-unique-id='ordereditview-skeleton-with-logic-rc69393e6b2bd9bf2-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-r5f78ec87b3ae5796-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Select value={item.product_id} onValueChange={val => handleItemChange(index, 'product_id', val)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-re8fb12742c546edf-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                        <SelectTrigger data-api-unique-id='ordereditview-skeleton-with-logic-rd4e5c0021054a4ed-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                          <SelectValue placeholder="Select Product" data-api-unique-id='ordereditview-skeleton-with-logic-rf2db7756c9573fe4-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='ordereditview-skeleton-with-logic-ra4cf3484b5c81e23-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                          {products.map((p, index1) => <SelectItem key={p.product_id} value={p.product_id} data-api-unique-id='ordereditview-skeleton-with-logic-r730e60caa3efeb27-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formState.items-${index}-products-${index1}-product_code`} data-api-map-var-name='p'>
                              {p.product_code} - {p.product_name}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-re61d8a5ece192cad-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      {selectedProduct ? selectedProduct.stock_quantity : '-'}
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-rf400aa87521583f7-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="1" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r9be8f2b83555a9d3-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-re6744fb195b6b5da-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.unit_price} onChange={e => handleItemChange(index, 'unit_price', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rdfac3c237470c973-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-r53de26febfb1014b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.discount_amount} onChange={e => handleItemChange(index, 'discount_amount', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r4dbd5618ae4e539b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-raffaad34b3708d2a-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.tax_amount} onChange={e => handleItemChange(index, 'tax_amount', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r41968a48d6ad4af5-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-r6e90d274868d3315-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      {lineTotal.toFixed(2)}
                    </TableCell>
                    <TableCell data-api-unique-id='ordereditview-skeleton-with-logic-r57c46529201a291f-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="destructive" size="sm" onClick={() => handleRemoveItem(index)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-r891667f313ca87f2-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>;
            })}
              {formState.items.length === 0 && <TableRow data-api-unique-id='ordereditview-skeleton-with-logic-r4cba44bfbe15ef60-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                  <TableCell colSpan={8} data-api-unique-id='ordereditview-skeleton-with-logic-r1cd73283acfcba18-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                    No items added.
                  </TableCell>
                </TableRow>}
            </TableBody>
          </Table>
          
          <div data-api-unique-id='ordereditview-skeleton-with-logic-rcf7ee46b19310c85-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <Button variant="outline" onClick={handleAddItem} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rc5836733782d8726-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              Add Product Row
            </Button>
          </div>
        </div>
      </section>

      {/* Module C: Summary, Financials & Notes */}
      <section data-api-unique-id='ordereditview-skeleton-with-logic-rb4b315605ed83896-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
        <div data-api-unique-id='ordereditview-skeleton-with-logic-r60dcdc36c933d6bd-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
          {/* Notes Column */}
          <div data-api-unique-id='ordereditview-skeleton-with-logic-rf6f40eb31f4cb722-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <div data-api-unique-id='ordereditview-skeleton-with-logic-r8ccbf78f6dc5c887-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='ordereditview-skeleton-with-logic-r31eef290677f1ef9-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Order Notes (Customer Facing)</label>
              <Textarea placeholder="Terms or delivery instructions..." value={formState.notes || ''} onChange={e => handleFormChange('notes', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rf978e7e038322ec0-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='ordereditview-skeleton-with-logic-rff83ed457fc1dd83-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='ordereditview-skeleton-with-logic-rdd0938f7311f4b15-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Internal Memo</label>
              <Textarea placeholder="Factory operational notes..." value={formState.internal_memo || ''} onChange={e => handleFormChange('internal_memo', e.target.value)} disabled={!isEditable} data-api-unique-id='ordereditview-skeleton-with-logic-rbc86cd2cae56d444-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
            </div>
          </div>

          {/* Financials Column */}
          <div data-api-unique-id='ordereditview-skeleton-with-logic-r9e2af2647906914e-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
            <h3 data-api-unique-id='ordereditview-skeleton-with-logic-r8a13c57e51367a4c-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Financial Summary</h3>
            <ul data-api-unique-id='ordereditview-skeleton-with-logic-r66c8f5fc1c1a6be7-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
              <li data-api-unique-id='ordereditview-skeleton-with-logic-rd210683340f7297e-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-re7693fdb70e79693-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Subtotal Amount:</span>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-r4e6a6bb3e03a80c8-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.subtotal.toFixed(2)}</span>
              </li>
              <li data-api-unique-id='ordereditview-skeleton-with-logic-r63a4ab10b11db103-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-rc99836ecc53f6349-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Total Discount:</span>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-rdfcb1bffb24d1d9b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.discount.toFixed(2)}</span>
              </li>
              <li data-api-unique-id='ordereditview-skeleton-with-logic-r77940249645104be-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-r1ca97e813c16f7c9-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Total Tax:</span>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-r0fdbb1d0aee99e8f-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.tax.toFixed(2)}</span>
              </li>
              <hr data-api-unique-id='ordereditview-skeleton-with-logic-rc784e44b47120cd2-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic' />
              <li data-api-unique-id='ordereditview-skeleton-with-logic-r0e244fe61f7d9e6e-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <strong data-api-unique-id='ordereditview-skeleton-with-logic-r6f2d9af02f43da86-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Grand Total:</strong>
                <strong data-api-unique-id='ordereditview-skeleton-with-logic-r225bb429f2916de8-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.grandTotal.toFixed(2)}</strong>
              </li>
              <li data-api-unique-id='ordereditview-skeleton-with-logic-r719ad6ea28dd0320-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-r8474abe5bc547e94-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Paid Amount:</span>
                <span data-api-unique-id='ordereditview-skeleton-with-logic-r6be559bb38a99d5b-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.paid.toFixed(2)}</span>
              </li>
              <li data-api-unique-id='ordereditview-skeleton-with-logic-rbc6fc1e2a452e3a8-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>
                <strong data-api-unique-id='ordereditview-skeleton-with-logic-r4a8e9921c890aea9-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>Remaining Balance:</strong>
                <strong data-api-unique-id='ordereditview-skeleton-with-logic-r3cb872b1e1d221f6-s2600939716' data-api-unique-page-name='src/backend/components/OrderEditView_skeleton_with_logic'>{financialTotals.remaining.toFixed(2)}</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>;
}