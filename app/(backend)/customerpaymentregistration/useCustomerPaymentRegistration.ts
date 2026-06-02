'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerPaymentRegistration, CustomerDetail, OrderDetail } from '@/backend/route-params';
import type { 
  CustomerOption, 
  OpenOrderAllocationItem, 
  CustomerFinancialContext, 
  GetPaymentContextOutput,
  PaymentMethod,
  OrderStatus
} from '@/backend/actions/CustomerPaymentRegistration';
import { 
  searchCustomersForPayment, 
  getPaymentContext, 
  registerPayment 
} from '@/backend/actions/CustomerPaymentRegistration';
import { toast } from "sonner";

// Internal Type
interface FormFields {
  payment_amount: string;
  payment_method: PaymentMethod;
  payment_date: string;
  reference: string;
  notes: string;
}

// Constants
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

export interface CustomerPaymentRegistrationState {
  /** 页面加载状态 */
  isLoading: boolean;
  /** 提交状态 */
  isSubmitting: boolean;
  /** 客户财务上下文数据 */
  customerContext: GetPaymentContextOutput | null;
  /** 订单分配金额映射（orderId -> string） */
  allocations: Record<string, string>;
  /** 表单字段数据 */
  form: FormFields;
  /** 客户搜索关键词 */
  searchQuery: string;
  /** 客户搜索结果列表 */
  searchResults: CustomerOption[];
  /** 搜索加载状态 */
  isSearchLoading: boolean;
  /** 是否执行过搜索 */
  hasSearched: boolean;
  /** 已分配总金额 */
  totalAllocated: number;
  /** 支付金额（数值型） */
  paymentAmountNum: number;
  /** 未分配金额 */
  unallocatedAmount: number;
  /** 预计剩余欠款 */
  projectedRemainingDebt: number;
  /** 分配是否平衡（分配总额等于支付总额） */
  isBalanced: boolean;
  /** 表格汇总数据（总额、已付、剩余） */
  tableTotals: { total: number, paid: number, remaining: number };
  /** 支付方式标签映射 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethod, string>;
  /** 订单状态标签映射 */
  ORDER_STATUS_LABELS: Record<OrderStatus, string>;
}

export interface CustomerPaymentRegistrationHandlers {
  /** 更新搜索关键词 */
  setSearchQuery: (query: string) => void;
  /** 执行客户搜索 */
  handleSearchCustomers: () => Promise<void>;
  /** 选择特定客户 */
  handleSelectCustomer: (id: string) => void;
  /** 更新表单字段 */
  handleFormChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 更新订单分配金额 */
  handleAllocationChange: (orderId: string, value: string, maxAllowed: number) => void;
  /** 自动分配支付金额到订单 */
  handleAutoAllocate: () => void;
  /** 提交支付注册 */
  handleSubmit: () => Promise<void>;
  /** 取消并返回 */
  handleCancel: () => void;
  /** 导航到订单详情 */
  navigateToOrderDetail: (orderId: string) => void;
}

export const useCustomerPaymentRegistration = (): {
  state: CustomerPaymentRegistrationState;
  handlers: CustomerPaymentRegistrationHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customerId, orderId } = CustomerPaymentRegistration.getParams(searchParams);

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
    let t = 0, p = 0, r = 0;
    if (customerContext) {
      customerContext.open_orders.forEach(o => {
        t += o.total_amount;
        p += o.paid_amount;
        r += o.remaining_amount;
      });
    }
    return { total: t, paid: p, remaining: r };
  }, [customerContext]);

  // ===== Handlers =====
  const loadContext = useCallback(async (cId?: string, oId?: string) => {
    if (!cId && !oId) return;
    setIsLoading(true);
    try {
      const data = await getPaymentContext({ customer_id: cId, order_id: oId });
      setCustomerContext(data);
      if (data.prefill_order_id) {
        const order = data.open_orders.find(o => o.order_id === data.prefill_order_id);
        if (order) {
          setForm(prev => ({ ...prev, payment_amount: order.remaining_amount.toString() }));
          setAllocations({ [order.order_id]: order.remaining_amount.toString() });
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
      const data = await searchCustomersForPayment({ keyword: searchQuery });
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

  const handleFormChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleAllocationChange = (orderId: string, value: string, maxAllowed: number) => {
    setAllocations(prev => ({ ...prev, [orderId]: value }));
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
      const allocationsList = Object.entries(allocations)
        .map(([id, val]) => ({ order_id: id, allocated_amount: parseFloat(val) || 0 }))
        .filter(a => a.allocated_amount > 0);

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
      CustomerDetail.navigateToWithCustomerId(router, { customerId: customerContext.customer.customer_id });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (customerContext) {
      CustomerDetail.navigateToWithCustomerId(router, { customerId: customerContext.customer.customer_id });
    } else {
      router.back();
    }
  };

  const navigateToOrderDetail = (orderId: string) => {
    OrderDetail.navigateToWithOrderId(router, { orderId });
  };

  useEffect(() => {
    if (customerId || orderId) {
      loadContext(customerId, orderId);
    }
  }, [customerId, orderId, loadContext]);

  return {
    state: {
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
    },
    handlers: {
      setSearchQuery,
      handleSearchCustomers,
      handleSelectCustomer,
      handleFormChange,
      handleAllocationChange,
      handleAutoAllocate,
      handleSubmit,
      handleCancel,
      navigateToOrderDetail
    }
  };
};
