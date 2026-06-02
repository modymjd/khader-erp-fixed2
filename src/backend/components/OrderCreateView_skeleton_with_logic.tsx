'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderCreate, OrderList, OrderDetail } from '@/backend/route-params';
import { toast } from "sonner";
import { searchCustomers, searchProducts, createSalesOrder } from '@/backend/actions/OrderCreate';
import type { PaymentMethod, CustomerOption, ProductOption, OrderItemInput } from '@/backend/actions/OrderCreate';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from "@/components/ui/table";
import { Label } from "@/components/ui/label";

// ===== 枚举映射 =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// ===== 类型定义 =====
interface LocalItemRow {
  local_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  discount_amount: number;
  tax_amount: number;
}
export default function OrderCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    customerId: initialCustomerId
  } = OrderCreate.getParams(searchParams);

  // ===== State =====
  const [isInitializing, setIsInitializing] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [customerOptions, setCustomerOptions] = useState<CustomerOption[]>([]);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);

  // Form State - Header
  const [customerId, setCustomerId] = useState<string>(initialCustomerId || '');
  const [orderDate, setOrderDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Form State - Items
  const [items, setItems] = useState<LocalItemRow[]>([]);

  // Form State - Payment
  const [recordPayment, setRecordPayment] = useState<boolean>(false);
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH');
  const [reference, setReference] = useState<string>('');

  // ===== Effects =====
  useEffect(() => {
    const initData = async () => {
      try {
        const [custRes, prodRes] = await Promise.all([searchCustomers({
          limit: 100
        }), searchProducts({
          limit: 100
        })]);
        setCustomerOptions(custRes.customers);
        setProductOptions(prodRes.products);
        if (initialCustomerId && !custRes.customers.some(c => c.customer_id === initialCustomerId)) {
          // If a specific customer ID was passed but not in standard list, try fetching it directly
          const specificCustRes = await searchCustomers({
            customer_id: initialCustomerId,
            limit: 1
          });
          if (specificCustRes.customers.length > 0) {
            setCustomerOptions(prev => [...specificCustRes.customers, ...prev]);
          }
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load master data");
      } finally {
        setIsInitializing(false);
      }
    };
    initData();
  }, [initialCustomerId]);

  // ===== Calculations =====
  const totals = useMemo(() => {
    let subtotal = 0;
    let discount = 0;
    let tax = 0;
    items.forEach(item => {
      const lineSub = item.quantity * item.unit_price;
      subtotal += lineSub;
      discount += item.discount_amount;
      tax += item.tax_amount;
    });
    const grandTotal = subtotal - discount + tax;
    const remainingBalance = recordPayment ? Math.max(0, grandTotal - paidAmount) : grandTotal;
    return {
      subtotal,
      discount,
      tax,
      grandTotal,
      remainingBalance
    };
  }, [items, recordPayment, paidAmount]);

  // ===== Handlers =====
  const handleAddItem = useCallback(() => {
    setItems(prev => [...prev, {
      local_id: crypto.randomUUID(),
      product_id: '',
      quantity: 1,
      unit_price: 0,
      discount_amount: 0,
      tax_amount: 0
    }]);
  }, []);
  const handleRemoveItem = useCallback((localId: string) => {
    setItems(prev => prev.filter(item => item.local_id !== localId));
  }, []);
  const handleItemChange = useCallback(<K extends keyof LocalItemRow,>(localId: string, field: K, value: LocalItemRow[K]) => {
    setItems(prev => prev.map((item, index) => {
      if (item.local_id !== localId) return item;
      const updatedItem = {
        ...item,
        [field]: value
      };

      // Auto-fill price when product changes
      if (field === 'product_id' && typeof value === 'string') {
        const product = productOptions.find(p => p.product_id === value);
        if (product) {
          updatedItem.unit_price = product.unit_price;
        }
      }
      return updatedItem;
    }));
  }, [productOptions]);
  const handleSave = async (isSubmit: boolean) => {
    if (!customerId) {
      toast.error("Please select a customer");
      return;
    }
    if (items.length === 0) {
      toast.error("Please add at least one product line");
      return;
    }
    if (items.some(i => !i.product_id)) {
      toast.error("Please select a product for all lines");
      return;
    }
    if (recordPayment && paidAmount <= 0) {
      toast.error("Paid amount must be greater than zero if payment is recorded");
      return;
    }
    if (recordPayment && paidAmount > totals.grandTotal) {
      toast.error("Paid amount cannot exceed the grand total");
      return;
    }
    setIsSaving(true);
    try {
      const payloadItems: OrderItemInput[] = items.map((item, index) => ({
        product_id: item.product_id,
        quantity: item.quantity || 0,
        unit_price: item.unit_price || 0,
        discount_amount: item.discount_amount || 0,
        tax_amount: item.tax_amount || 0
      }));
      const response = await createSalesOrder({
        customer_id: customerId,
        order_date: new Date(orderDate).toISOString(),
        delivery_date: deliveryDate ? new Date(deliveryDate).toISOString() : undefined,
        notes: notes,
        items: payloadItems,
        is_submit: isSubmit,
        initial_payment: recordPayment ? {
          amount: paidAmount,
          payment_method: paymentMethod,
          reference: reference || undefined
        } : undefined
      });
      toast.success(isSubmit ? "Order submitted successfully" : "Draft saved successfully");
      OrderDetail.navigateToWithOrderId(router, {
        orderId: response.order_id
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save order");
      setIsSaving(false);
    }
  };
  const handleCancel = () => {
    OrderList.navigateTo(router);
  };

  // ===== Render =====
  if (isInitializing) {
    return <div data-api-unique-id='ordercreateview-skeleton-with-logic-rfd7a08fef91cfc4e-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Loading initial data...</div>;
  }
  return <main data-api-unique-id='ordercreateview-skeleton-with-logic-r9730f80dc0a23171-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
      {/* Action Toolbar */}
      <section data-api-unique-id='ordercreateview-skeleton-with-logic-r6a335685059e2087-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
        <div data-api-unique-id='ordercreateview-skeleton-with-logic-r4d154a8fe5d61be4-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <span data-api-unique-id='ordercreateview-skeleton-with-logic-r1a20d86b6cdf89d5-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Default Status: DRAFT</span>
        </div>
        <div data-api-unique-id='ordercreateview-skeleton-with-logic-re171455018095de6-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleCancel} disabled={isSaving} data-api-unique-id='ordercreateview-skeleton-with-logic-rb87cdd4242b682a6-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button variant="outline" onClick={() => handleSave(false)} disabled={isSaving} data-api-unique-id='ordercreateview-skeleton-with-logic-re4b29e73be977997-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            Save Draft
          </Button>
          <Button variant="default" onClick={() => handleSave(true)} disabled={isSaving} data-api-unique-id='ordercreateview-skeleton-with-logic-r5e5a73da3947c0ec-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            Submit Order
          </Button>
        </div>
      </section>

      {/* Section 1: Order Header */}
      <section data-api-unique-id='ordercreateview-skeleton-with-logic-rf1fe37b66e268ef1-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='ordercreateview-skeleton-with-logic-r95f2dac22251d331-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Customer & Order Details</h2>
        <div data-api-unique-id='ordercreateview-skeleton-with-logic-r2b93b2727aa28b9c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          {/* Customer Selection */}
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-r576d62de0297e54e-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <Label data-api-unique-id='ordercreateview-skeleton-with-logic-r8464616735c0869d-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Customer</Label>
            <Select value={customerId} onValueChange={setCustomerId} data-api-unique-id='ordercreateview-skeleton-with-logic-r5d7d26a0bf54c7c9-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='ordercreateview-skeleton-with-logic-r99d4ca15ac6ce756-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <SelectValue placeholder="Select Customer" data-api-unique-id='ordercreateview-skeleton-with-logic-rabfb4b6119a713d2-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='ordercreateview-skeleton-with-logic-r9b602d13ca360223-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                {customerOptions.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} data-api-unique-id='ordercreateview-skeleton-with-logic-rce5a0ba15d8bc440-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customerOptions-${index}-customer_name`} data-api-map-var-name='c'>
                    {c.customer_name} ({c.customer_code})
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Order Date */}
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-r7ad44060bbef3662-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <Label data-api-unique-id='ordercreateview-skeleton-with-logic-rc1f090bff74b03d5-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Order Date</Label>
            <Input type="date" value={orderDate} onChange={e => setOrderDate(e.target.value)} data-api-unique-id='ordercreateview-skeleton-with-logic-refe8751f48fffac3-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
          </div>

          {/* Delivery Date */}
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-r5bfb8d5a9587ca0a-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <Label data-api-unique-id='ordercreateview-skeleton-with-logic-r408803d6b0627a4e-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Delivery Date</Label>
            <Input type="date" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} data-api-unique-id='ordercreateview-skeleton-with-logic-r542d5d64849b9a5b-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
          </div>
        </div>
        
        <div data-api-unique-id='ordercreateview-skeleton-with-logic-racd9dc0f6cad64ad-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <Label data-api-unique-id='ordercreateview-skeleton-with-logic-r64f28934b9eb1c38-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Order Notes</Label>
          <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Additional information..." data-api-unique-id='ordercreateview-skeleton-with-logic-ra185a193ca578081-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
        </div>
      </section>

      {/* Section 2: Product Lines */}
      <section data-api-unique-id='ordercreateview-skeleton-with-logic-r5d620b7c43996e73-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
        <div data-api-unique-id='ordercreateview-skeleton-with-logic-rfd38faf3633f8a4e-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='ordercreateview-skeleton-with-logic-r4ee067d4a4be2de9-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Product Lines</h2>
          <Button variant="outline" onClick={handleAddItem} data-api-unique-id='ordercreateview-skeleton-with-logic-r8810e48b418d8a99-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Add Product Line</Button>
        </div>

        <Table data-api-unique-id='ordercreateview-skeleton-with-logic-ra6f1b33903cfed66-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='ordercreateview-skeleton-with-logic-r451968d6f56bc2dd-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <TableRow data-api-unique-id='ordercreateview-skeleton-with-logic-r24733ab78046f6f9-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-r076feb9d47e8896e-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Product</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-r50e3e5d87fa7aa60-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Quantity</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-r23a77b0d61d5f170-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Unit Price</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-rffbdd9ea1eb91eed-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Discount</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-r8c5b58179e96de57-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Tax</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-rb97d5322e05ca4d0-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Line Total</TableHead>
              <TableHead data-api-unique-id='ordercreateview-skeleton-with-logic-r11d0879693c7167a-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='ordercreateview-skeleton-with-logic-ra17d1ea0bfab4f25-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            {items.length === 0 ? <TableRow data-api-unique-id='ordercreateview-skeleton-with-logic-rc823a44cda4e3e3c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-r2f065601a9955111-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>No items added yet.</TableCell>
              </TableRow> : items.map((item, index) => {
            const lineTotal = item.quantity * item.unit_price - item.discount_amount + item.tax_amount;
            return <TableRow key={item.local_id} data-api-unique-id='ordercreateview-skeleton-with-logic-rb3d7619fd05efc5c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-ra3bb15b5e27cbde4-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Select value={item.product_id} onValueChange={val => handleItemChange(item.local_id, 'product_id', val)} data-api-unique-id='ordercreateview-skeleton-with-logic-r38563b48d8ea1af1-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <SelectTrigger data-api-unique-id='ordercreateview-skeleton-with-logic-rd44492537b476ddb-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                          <SelectValue placeholder="Select Product" data-api-unique-id='ordercreateview-skeleton-with-logic-red8c197fc1812684-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='ordercreateview-skeleton-with-logic-r63b02a9af8e34658-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                          {productOptions.map((p, index1) => <SelectItem key={p.product_id} value={p.product_id} data-api-unique-id='ordercreateview-skeleton-with-logic-r185c73902363d4ee-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`items-${index}-productOptions-${index1}-product_name`} data-api-map-var-name='p'>
                              {p.product_name} ({p.available_quantity} available)
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-ra8f1233ebc6d35f7-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.001" value={item.quantity} onChange={e => handleItemChange(item.local_id, 'quantity', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-skeleton-with-logic-r8665fe694423c77f-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-r46d52e18b226df21-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.unit_price} onChange={e => handleItemChange(item.local_id, 'unit_price', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-skeleton-with-logic-r41bc7b44128432bf-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-r40b58d08b11d7727-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.discount_amount} onChange={e => handleItemChange(item.local_id, 'discount_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-skeleton-with-logic-rf75efd91b4e9ef8c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-r2d79c23d17e6b1f1-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input type="number" min="0" step="0.01" value={item.tax_amount} onChange={e => handleItemChange(item.local_id, 'tax_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-skeleton-with-logic-rbeea2cb854ec914f-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-ra3bcc5efd5124561-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='ordercreateview-skeleton-with-logic-rdc96934c036973b5-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>{lineTotal.toFixed(2)}</span>
                    </TableCell>
                    <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-rf267e6d720d0f0c2-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="outline" onClick={() => handleRemoveItem(item.local_id)} data-api-unique-id='ordercreateview-skeleton-with-logic-rff12e5ac61a7f8ae-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>;
          })}
          </TableBody>
          <TableFooter data-api-unique-id='ordercreateview-skeleton-with-logic-r399a993fff626e50-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <TableRow data-api-unique-id='ordercreateview-skeleton-with-logic-rea5235c5b643c05a-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
              <TableCell data-api-unique-id='ordercreateview-skeleton-with-logic-re2cba0dc48e4742f-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <Button variant="outline" onClick={handleAddItem} data-api-unique-id='ordercreateview-skeleton-with-logic-rc2e55e2e71b2930b-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>+ Add Row</Button>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </section>

      {/* Section 3: Summary & Payment */}
      <section data-api-unique-id='ordercreateview-skeleton-with-logic-ra47b8aade3821745-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
        {/* Initial Payment Block */}
        <article data-api-unique-id='ordercreateview-skeleton-with-logic-r89efc37ebb6aa772-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='ordercreateview-skeleton-with-logic-rf59ebe7bba4e092c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Initial Payment</h2>
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-rc53efc9aeef3c031-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <Label data-api-unique-id='ordercreateview-skeleton-with-logic-re57f13252d0e48ad-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Record Initial Payment</Label>
            <Switch checked={recordPayment} onCheckedChange={setRecordPayment} data-api-unique-id='ordercreateview-skeleton-with-logic-r289f997338779b81-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
          </div>

          {recordPayment && <div data-api-unique-id='ordercreateview-skeleton-with-logic-r36b52a31c8bc2bad-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
              <div data-api-unique-id='ordercreateview-skeleton-with-logic-rcf7850cd731f6242-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='ordercreateview-skeleton-with-logic-r11b3e3080d389ac7-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Paid Amount</Label>
                <Input type="number" min="0" step="0.01" value={paidAmount} onChange={e => setPaidAmount(parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-skeleton-with-logic-rc044c21d9dca512b-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='ordercreateview-skeleton-with-logic-re8b4615f4b2322eb-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='ordercreateview-skeleton-with-logic-rf0206c73c947812d-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Payment Method</Label>
                <Select value={paymentMethod} onValueChange={(val: PaymentMethod) => setPaymentMethod(val)} data-api-unique-id='ordercreateview-skeleton-with-logic-ref1f2e46fa5e6ead-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='ordercreateview-skeleton-with-logic-r07ca7c8e4b295e96-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                    <SelectValue data-api-unique-id='ordercreateview-skeleton-with-logic-r15ab4f20e7146dcf-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='ordercreateview-skeleton-with-logic-r4146a6f8fb345a95-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                    {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} data-api-unique-id='ordercreateview-skeleton-with-logic-r3250f3d9d564b4bd-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        {PAYMENT_METHOD_LABELS[method]}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div data-api-unique-id='ordercreateview-skeleton-with-logic-r46c30ef3d0145bd3-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='ordercreateview-skeleton-with-logic-r0a8fe086359c7e55-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Reference/Transaction ID</Label>
                <Input type="text" value={reference} onChange={e => setReference(e.target.value)} data-api-unique-id='ordercreateview-skeleton-with-logic-r52e4a445414db4d9-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
              </div>
            </div>}
        </article>

        {/* Totals Summary */}
        <aside data-api-unique-id='ordercreateview-skeleton-with-logic-r1c0a7f5e3902c10c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-ra86300deb2e05375-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-r9bff73a6981b55d9-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Subtotal: </span>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-r2d2ec686d1c3312c-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>{totals.subtotal.toFixed(2)}</span>
          </div>
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-rbed67d04cb39f4db-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-rb8c7c2aea05cbb27-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Total Discount: </span>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-r415fbd6eaabd99ab-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>{totals.discount.toFixed(2)}</span>
          </div>
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-r85d66440e9cb3824-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-r8beacef9d0af7174-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Total Tax: </span>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-rfcf2c91dc5dfda1b-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>{totals.tax.toFixed(2)}</span>
          </div>
          <hr data-api-unique-id='ordercreateview-skeleton-with-logic-r3861619a7f8d83a0-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic' />
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-r952213d0bb8a0abf-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <strong data-api-unique-id='ordercreateview-skeleton-with-logic-rdb39a310726eeeab-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Grand Total: </strong>
            <strong data-api-unique-id='ordercreateview-skeleton-with-logic-r2bba19d3f8fdbdda-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>{totals.grandTotal.toFixed(2)}</strong>
          </div>
          <div data-api-unique-id='ordercreateview-skeleton-with-logic-re0db009c4d2d1d9a-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-r72c5b0b526892294-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>Remaining Balance: </span>
            <span data-api-unique-id='ordercreateview-skeleton-with-logic-rc94c267233daa941-s265542859' data-api-unique-page-name='src/backend/components/OrderCreateView_skeleton_with_logic'>{totals.remainingBalance.toFixed(2)}</span>
          </div>
        </aside>
      </section>
    </main>;
}