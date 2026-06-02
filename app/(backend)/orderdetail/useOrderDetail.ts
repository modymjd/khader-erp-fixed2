'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { OrderDetail, OrderEdit, CustomerPaymentRegistration, ReturnDetail } from '@/backend/route-params';
import type { 
  OrderStatus, 
  OrderPaymentStatus, 
  PaymentMethod, 
  ReturnType, 
  ReturnStatus, 
  GetOrderDetailOutput 
} from '@/backend/actions/OrderDetail';
import { 
  getOrderDetail, 
  updateOrderStatus, 
  generateInvoiceSnapshot, 
  createCustomerReturnDraft 
} from '@/backend/actions/OrderDetail';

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
  RETURNED: 'Returned',
};

const ORDER_PAYMENT_STATUS_MAP: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid',
};

const PAYMENT_METHOD_MAP: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
};

const RETURN_TYPE_MAP: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return',
};

const RETURN_STATUS_MAP: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled',
};

const STATUS_SEQUENCE: OrderStatus[] = [
  'DRAFT',
  'PENDING',
  'CONFIRMED',
  'IN_PRODUCTION',
  'READY',
  'DELIVERED',
  'COMPLETED'
];

export interface OrderDetailState {
  /** 订单详细数据 */
  orderData: GetOrderDetailOutput | null;
  /** 加载状态 */
  loading: boolean;
  /** 错误信息 */
  error: string | null;
  /** 发票弹窗是否打开 */
  isInvoiceDialogOpen: boolean;
  /** 状态确认弹窗状态 */
  statusConfirmDialog: { open: boolean, nextStatus: OrderStatus | null };
  /** 当前状态在工作流中的索引 */
  currentStatusIndex: number;
  /** 下一个可推进的状态 */
  nextLinearStatus: OrderStatus | null;
  /** 是否可以取消订单 */
  canCancel: boolean;
  /** 商品总数量 */
  totalQuantity: number;
  /** 状态映射表 */
  ORDER_STATUS_MAP: Record<OrderStatus, string>;
  /** 支付状态映射表 */
  ORDER_PAYMENT_STATUS_MAP: Record<OrderPaymentStatus, string>;
  /** 支付方式映射表 */
  PAYMENT_METHOD_MAP: Record<PaymentMethod, string>;
  /** 退货类型映射表 */
  RETURN_TYPE_MAP: Record<ReturnType, string>;
  /** 退货状态映射表 */
  RETURN_STATUS_MAP: Record<ReturnStatus, string>;
  /** 订单状态流程序列 */
  STATUS_SEQUENCE: OrderStatus[];
}

export interface OrderDetailHandlers {
  /** 执行推进订单状态 */
  handleAdvanceStatus: () => Promise<void>;
  /** 预览或生成发票 */
  handlePreviewInvoice: () => Promise<void>;
  /** 发起退货流程 */
  handleInitiateReturn: () => Promise<void>;
  /** 设置发票弹窗开关 */
  setIsInvoiceDialogOpen: (open: boolean) => void;
  /** 设置状态确认弹窗状态 */
  setStatusConfirmDialog: (val: { open: boolean, nextStatus: OrderStatus | null }) => void;
  /** 跳转至编辑页面 */
  handleEditOrder: () => void;
  /** 跳转至支付注册页面 */
  handleRegisterPayment: () => void;
  /** 跳转至退货详情页面 */
  handleViewReturn: (returnId: string) => void;
  /** 打印文档 */
  handlePrint: () => void;
}

export function useOrderDetail(): { state: OrderDetailState, handlers: OrderDetailHandlers } {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { orderId } = OrderDetail.getParams(searchParams);

  const [orderData, setOrderData] = useState<GetOrderDetailOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);
  const [statusConfirmDialog, setStatusConfirmDialog] = useState<{ open: boolean, nextStatus: OrderStatus | null }>({
    open: false,
    nextStatus: null
  });

  const loadOrder = useCallback(async () => {
    if (!orderId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await getOrderDetail({ orderId });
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

  const handleAdvanceStatus = async () => {
    const nextStatus = statusConfirmDialog.nextStatus;
    if (!nextStatus || !orderId) return;
    
    try {
      await updateOrderStatus({ orderId, newStatus: nextStatus });
      toast("Order status updated successfully.");
      setStatusConfirmDialog({ open: false, nextStatus: null });
      await loadOrder();
    } catch (err: any) {
      toast(err.message || 'Failed to update status');
    }
  };

  const handlePreviewInvoice = async () => {
    if (!orderId) return;
    if (!orderData?.invoiceSnapshot) {
      try {
        await generateInvoiceSnapshot({ orderId });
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
      const result = await createCustomerReturnDraft({ orderId });
      toast("Return draft created successfully.");
      ReturnDetail.navigateToWithId(router, { id: result.returnDocId });
    } catch (err: any) {
      toast(err.message || 'Failed to initiate return');
    }
  };

  const handleEditOrder = () => {
    if (orderData) {
      OrderEdit.navigateToWithSalesorderId(router, { salesorderId: orderData.id });
    }
  };

  const handleRegisterPayment = () => {
    if (orderData) {
      CustomerPaymentRegistration.navigateToWithOrderId(router, { orderId: orderData.id });
    }
  };

  const handleViewReturn = (id: string) => {
    ReturnDetail.navigateToWithId(router, { id });
  };

  const handlePrint = () => {
    window.print();
  };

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

  return {
    state: {
      orderData,
      loading,
      error,
      isInvoiceDialogOpen,
      statusConfirmDialog,
      currentStatusIndex,
      nextLinearStatus,
      canCancel,
      totalQuantity,
      ORDER_STATUS_MAP,
      ORDER_PAYMENT_STATUS_MAP,
      PAYMENT_METHOD_MAP,
      RETURN_TYPE_MAP,
      RETURN_STATUS_MAP,
      STATUS_SEQUENCE,
    },
    handlers: {
      handleAdvanceStatus,
      handlePreviewInvoice,
      handleInitiateReturn,
      setIsInvoiceDialogOpen,
      setStatusConfirmDialog,
      handleEditOrder,
      handleRegisterPayment,
      handleViewReturn,
      handlePrint,
    }
  };
}
