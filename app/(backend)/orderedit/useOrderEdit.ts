'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderEdit, OrderList, OrderDetail } from '@/backend/route-params';
import type { 
  OrderStatus, 
  OrderPaymentStatus, 
  CustomerOption, 
  ProductOption, 
  OrderDetailsStruct, 
  UpdateOrderInput, 
  UpdateOrderInputItem 
} from '@/backend/actions/OrderEdit';
import { 
  getCustomerOptions, 
  getProductOptions, 
  getOrderDetails, 
  updateSalesOrder 
} from '@/backend/actions/OrderEdit';
import { toast } from "sonner";

// Inner Function
function extractDateForInput(isoString?: string | null) {
  if (!isoString) return '';
  return isoString.slice(0, 10);
}

// Enums Mapping (Internal for View display via state)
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

export interface OrderEditState {
  /** 加载中状态 */
  loading: boolean;
  /** 保存中状态 */
  saving: boolean;
  /** 原始订单数据 */
  orderData: OrderDetailsStruct | null;
  /** 客户选项列表 */
  customers: CustomerOption[];
  /** 产品选项列表 */
  products: ProductOption[];
  /** 表单编辑状态 */
  formState: UpdateOrderInput | null;
  /** 是否可编辑（基于订单状态） */
  isEditable: boolean;
  /** 当前选中的客户详情 */
  selectedCustomer: CustomerOption | null;
  /** 财务汇总计算结果 */
  financialTotals: {
    subtotal: number;
    discount: number;
    tax: number;
    grandTotal: number;
    paid: number;
    remaining: number;
  };
  /** 订单状态枚举标签映射 */
  orderStatusLabels: Record<OrderStatus, string>;
  /** 支付状态枚举标签映射 */
  paymentStatusLabels: Record<OrderPaymentStatus, string>;
}

export interface OrderEditHandlers {
  /** 处理基础字段表单变更 */
  handleFormChange: <K extends keyof UpdateOrderInput>(field: K, value: UpdateOrderInput[K]) => void;
  /** 处理订单项字段变更 */
  handleItemChange: (index: number, field: keyof UpdateOrderInputItem, value: string | number) => void;
  /** 添加新的订单项 */
  handleAddItem: () => void;
  /** 移除指定订单项 */
  handleRemoveItem: (index: number) => void;
  /** 保存订单 */
  handleSave: () => Promise<void>;
  /** 取消编辑并返回详情页 */
  handleCancel: () => void;
}

export const useOrderEdit = (): { state: OrderEditState, handlers: OrderEditHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { salesorderId } = OrderEdit.getParams(searchParams);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [orderData, setOrderData] = useState<OrderDetailsStruct | null>(null);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [formState, setFormState] = useState<UpdateOrderInput | null>(null);

  useEffect(() => {
    if (!salesorderId) {
      OrderList.navigateTo(router);
      return;
    }

    const initData = async () => {
      try {
        const [custRes, prodRes, orderRes] = await Promise.all([
          getCustomerOptions(),
          getProductOptions(),
          getOrderDetails(salesorderId)
        ]);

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
          items: orderRes.items.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
            unit_price: item.unit_price,
            discount_amount: item.discount_amount,
            tax_amount: item.tax_amount
          }))
        });
      } catch (error) {
        console.error("Failed to load order data:", error);
      } finally {
        setLoading(false);
      }
    };

    initData();
  }, [salesorderId, router]);

  const isEditable = useMemo(() => {
    return orderData?.status === 'DRAFT' || orderData?.status === 'PENDING';
  }, [orderData?.status]);

  const selectedCustomer = useMemo(() => {
    if (!formState?.customer_id) return null;
    return customers.find(c => c.customer_id === formState.customer_id) || null;
  }, [formState?.customer_id, customers]);

  const financialTotals = useMemo(() => {
    if (!formState || !orderData) {
      return { subtotal: 0, discount: 0, tax: 0, grandTotal: 0, paid: 0, remaining: 0 };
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

  const handleFormChange = useCallback(<K extends keyof UpdateOrderInput>(field: K, value: UpdateOrderInput[K]) => {
    setFormState(prev => prev ? { ...prev, [field]: value } : prev);
  }, []);

  const handleItemChange = useCallback((index: number, field: keyof UpdateOrderInputItem, value: string | number) => {
    setFormState(prev => {
      if (!prev) return prev;
      const newItems = [...prev.items];
      
      let finalVal: string | number = value;
      if (['quantity', 'unit_price', 'discount_amount', 'tax_amount'].includes(field)) {
        finalVal = Number(value) || 0;
      }
      
      newItems[index] = { ...newItems[index], [field]: finalVal };

      if (field === 'product_id') {
        const prod = products.find(p => p.product_id === value);
        if (prod) {
          newItems[index].unit_price = prod.unit_price;
        }
      }

      return { ...prev, items: newItems };
    });
  }, [products]);

  const handleAddItem = useCallback(() => {
    setFormState(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        items: [
          ...prev.items,
          { product_id: '', quantity: 1, unit_price: 0, discount_amount: 0, tax_amount: 0 }
        ]
      };
    });
  }, []);

  const handleRemoveItem = useCallback((index: number) => {
    setFormState(prev => {
      if (!prev) return prev;
      const newItems = [...prev.items];
      newItems.splice(index, 1);
      return { ...prev, items: newItems };
    });
  }, []);

  const handleSave = async () => {
    if (!formState) return;
    if (formState.items.length === 0) {
      toast("Order must contain at least one item.");
      return;
    }
    
    const hasEmptyProduct = formState.items.some(item => !item.product_id);
    if (hasEmptyProduct) {
      toast("Please select a product for all line items.");
      return;
    }

    try {
      setSaving(true);
      const payload: UpdateOrderInput = {
        ...formState,
        delivery_date: formState.delivery_date || null,
        invoice_number: formState.invoice_number || null,
        notes: formState.notes || null,
        internal_memo: formState.internal_memo || null,
      };

      await updateSalesOrder(payload);
      toast("Order saved successfully");
      OrderDetail.navigateToWithOrderId(router, { orderId: formState.order_id });
    } catch (error) {
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    OrderDetail.navigateToWithOrderId(router, { orderId: salesorderId });
  };

  return {
    state: {
      loading,
      saving,
      orderData,
      customers,
      products,
      formState,
      isEditable,
      selectedCustomer,
      financialTotals,
      orderStatusLabels: ORDER_STATUS_LABELS,
      paymentStatusLabels: PAYMENT_STATUS_LABELS
    },
    handlers: {
      handleFormChange,
      handleItemChange,
      handleAddItem,
      handleRemoveItem,
      handleSave,
      handleCancel
    }
  };
};
