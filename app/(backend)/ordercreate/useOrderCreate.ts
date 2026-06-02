'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderCreate, OrderList, OrderDetail } from '@/backend/route-params';
import { toast } from "sonner";

import { searchCustomers, searchProducts, createSalesOrder } from '@/backend/actions/OrderCreate';
import type { PaymentMethod, CustomerOption, ProductOption, OrderItemInput } from '@/backend/actions/OrderCreate';

// Inner Types
export interface LocalItemRow {
  local_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  discount_amount: number;
  tax_amount: number;
}

// Export States
export interface OrderCreateState {
  /** 是否正在初始化数据 */
  isInitializing: boolean;
  /** 是否正在保存中 */
  isSaving: boolean;
  /** 客户选项列表 */
  customerOptions: CustomerOption[];
  /** 产品选项列表 */
  productOptions: ProductOption[];
  /** 选中的客户ID */
  customerId: string;
  /** 订单日期 (YYYY-MM-DD) */
  orderDate: string;
  /** 交付日期 (YYYY-MM-DD) */
  deliveryDate: string;
  /** 订单备注 */
  notes: string;
  /** 订单明细行 */
  items: LocalItemRow[];
  /** 是否记录初始付款 */
  recordPayment: boolean;
  /** 已付金额 */
  paidAmount: number;
  /** 付款方式 */
  paymentMethod: PaymentMethod;
  /** 付款参考/交易ID */
  reference: string;
  /** 订单金额汇总计算 */
  totals: {
    subtotal: number;
    discount: number;
    tax: number;
    grandTotal: number;
    remainingBalance: number;
  };
  /** 付款方式的显示标签映射 */
  paymentMethodLabels: Record<PaymentMethod, string>;
}

// Export Handlers
export interface OrderCreateHandlers {
  /** 设置客户ID */
  setCustomerId: (value: string) => void;
  /** 设置订单日期 */
  setOrderDate: (value: string) => void;
  /** 设置交付日期 */
  setDeliveryDate: (value: string) => void;
  /** 设置备注 */
  setNotes: (value: string) => void;
  /** 设置是否记录付款 */
  setRecordPayment: (value: boolean) => void;
  /** 设置实付金额 */
  setPaidAmount: (value: number) => void;
  /** 设置付款方式 */
  setPaymentMethod: (value: PaymentMethod) => void;
  /** 设置付款参考 */
  setReference: (value: string) => void;
  /** 添加新产品行 */
  handleAddItem: () => void;
  /** 移除指定产品行 */
  handleRemoveItem: (localId: string) => void;
  /** 修改产品行数据 */
  handleItemChange: <K extends keyof LocalItemRow>(localId: string, field: K, value: LocalItemRow[K]) => void;
  /** 执行保存或提交操作 */
  handleSave: (isSubmit: boolean) => Promise<void>;
  /** 取消并返回列表 */
  handleCancel: () => void;
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

export function useOrderCreate(): {
  state: OrderCreateState;
  handlers: OrderCreateHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customerId: initialCustomerId } = OrderCreate.getParams(searchParams);

  const [isInitializing, setIsInitializing] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [customerOptions, setCustomerOptions] = useState<CustomerOption[]>([]);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);

  const [customerId, setCustomerId] = useState<string>(initialCustomerId || '');
  const [orderDate, setOrderDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [items, setItems] = useState<LocalItemRow[]>([]);
  const [recordPayment, setRecordPayment] = useState<boolean>(false);
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH');
  const [reference, setReference] = useState<string>('');

  useEffect(() => {
    const initData = async () => {
      try {
        const [custRes, prodRes] = await Promise.all([
          searchCustomers({ limit: 100 }),
          searchProducts({ limit: 100 })
        ]);
        setCustomerOptions(custRes.customers);
        setProductOptions(prodRes.products);

        if (initialCustomerId && !custRes.customers.some(c => c.customer_id === initialCustomerId)) {
          const specificCustRes = await searchCustomers({ customer_id: initialCustomerId, limit: 1 });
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

    return { subtotal, discount, tax, grandTotal, remainingBalance };
  }, [items, recordPayment, paidAmount]);

  const handleAddItem = useCallback(() => {
    setItems(prev => [
      ...prev,
      {
        local_id: crypto.randomUUID(),
        product_id: '',
        quantity: 1,
        unit_price: 0,
        discount_amount: 0,
        tax_amount: 0
      }
    ]);
  }, []);

  const handleRemoveItem = useCallback((localId: string) => {
    setItems(prev => prev.filter(item => item.local_id !== localId));
  }, []);

  const handleItemChange = useCallback(<K extends keyof LocalItemRow>(localId: string, field: K, value: LocalItemRow[K]) => {
    setItems(prev => prev.map(item => {
      if (item.local_id !== localId) return item;
      
      const updatedItem = { ...item, [field]: value };
      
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
      const payloadItems: OrderItemInput[] = items.map(item => ({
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
      OrderDetail.navigateToWithOrderId(router, { orderId: response.order_id });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save order");
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    OrderList.navigateTo(router);
  };

  return {
    state: {
      isInitializing,
      isSaving,
      customerOptions,
      productOptions,
      customerId,
      orderDate,
      deliveryDate,
      notes,
      items,
      recordPayment,
      paidAmount,
      paymentMethod,
      reference,
      totals,
      paymentMethodLabels: PAYMENT_METHOD_LABELS
    },
    handlers: {
      setCustomerId,
      setOrderDate,
      setDeliveryDate,
      setNotes,
      setRecordPayment,
      setPaidAmount,
      setPaymentMethod,
      setReference,
      handleAddItem,
      handleRemoveItem,
      handleItemChange,
      handleSave,
      handleCancel
    }
  };
}
