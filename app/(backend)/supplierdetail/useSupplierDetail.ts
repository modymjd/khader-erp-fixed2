'use client'
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SupplierDetail, SupplierEdit } from '@/backend/route-params';
import {
  getSupplierDetail,
  getSupplierPurchases,
  getSupplierPayments,
  getSupplierReturns,
  getSupplierStatement,
  getUnpaidPurchases,
  recordSupplierPayment
} from '@/backend/actions/SupplierDetail';
import type {
  SemanticStatus,
  PurchasePaymentStatus,
  PaymentMethod,
  ReturnStatus,
  SupplierProfile,
  SupplierPurchaseItem,
  SupplierPaymentItem,
  SupplierReturnItem,
  UnpaidPurchaseOption
} from '@/backend/actions/SupplierDetail';
import { toast } from "sonner";

// Internal Type
interface PaymentFormState {
  amount: string;
  payment_method: PaymentMethod | '';
  reference: string;
  payment_date: string;
  notes: string;
  purchase_id: string;
}

const PAGE_SIZE = 10;

// Labels (Status mapping logic)
const STATUS_LABELS: Record<SemanticStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

const PURCHASE_PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid',
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
};

const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled',
};

export interface SupplierDetailState {
  /** 供应商 ID */
  supplierId: string;
  /** 供应商详情数据 */
  detail: SupplierProfile | null;
  /** 详情加载状态 */
  loadingDetail: boolean;
  /** 采购历史列表 */
  purchases: SupplierPurchaseItem[];
  /** 采购历史总数 */
  purchasesTotal: number;
  /** 采购历史当前页码 */
  purchasesPage: number;
  /** 采购历史加载状态 */
  loadingPurchases: boolean;
  /** 付款记录列表 */
  payments: SupplierPaymentItem[];
  /** 付款记录总数 */
  paymentsTotal: number;
  /** 付款记录当前页码 */
  paymentsPage: number;
  /** 付款记录加载状态 */
  loadingPayments: boolean;
  /** 退货单列表 */
  returns: SupplierReturnItem[];
  /** 退货单总数 */
  returnsTotal: number;
  /** 退货单当前页码 */
  returnsPage: number;
  /** 退货单加载状态 */
  loadingReturns: boolean;
  /** 支付弹窗显隐状态 */
  isPaymentModalOpen: boolean;
  /** 支付提交中状态 */
  submittingPayment: boolean;
  /** 未结清的采购单选项 */
  unpaidPurchases: UnpaidPurchaseOption[];
  /** 支付表单数据 */
  paymentForm: PaymentFormState;
  /** 状态标签映射 */
  STATUS_LABELS: Record<SemanticStatus, string>;
  /** 采购支付状态标签映射 */
  PURCHASE_PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string>;
  /** 支付方式标签映射 */
  PAYMENT_METHOD_LABELS: Record<PaymentMethod, string>;
  /** 退货状态标签映射 */
  RETURN_STATUS_LABELS: Record<ReturnStatus, string>;
  /** 分页大小 */
  PAGE_SIZE: number;
}

export interface SupplierDetailHandlers {
  /** 跳转至编辑页面 */
  handleEditClick: () => void;
  /** 导出对账单 */
  handleExportStatement: () => Promise<void>;
  /** 打开支付弹窗并初始化数据 */
  openPaymentModal: () => void;
  /** 切换支付弹窗状态 */
  setIsPaymentModalOpen: (open: boolean) => void;
  /** 更新支付表单字段 */
  handlePaymentFormChange: <K extends keyof PaymentFormState>(field: K, value: PaymentFormState[K]) => void;
  /** 提交支付记录 */
  submitPayment: () => Promise<void>;
  /** 加载采购历史分页数据 */
  loadPurchases: (page: number) => Promise<void>;
  /** 加载付款记录分页数据 */
  loadPayments: (page: number) => Promise<void>;
  /** 加载退货记录分页数据 */
  loadReturns: (page: number) => Promise<void>;
}

export const useSupplierDetail = (): { state: SupplierDetailState, handlers: SupplierDetailHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { supplierId } = SupplierDetail.getParams(searchParams);

  const [detail, setDetail] = useState<SupplierProfile | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(true);

  const [purchases, setPurchases] = useState<SupplierPurchaseItem[]>([]);
  const [purchasesTotal, setPurchasesTotal] = useState(0);
  const [purchasesPage, setPurchasesPage] = useState(1);
  const [loadingPurchases, setLoadingPurchases] = useState(false);

  const [payments, setPayments] = useState<SupplierPaymentItem[]>([]);
  const [paymentsTotal, setPaymentsTotal] = useState(0);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [loadingPayments, setLoadingPayments] = useState(false);

  const [returns, setReturns] = useState<SupplierReturnItem[]>([]);
  const [returnsTotal, setReturnsTotal] = useState(0);
  const [returnsPage, setReturnsPage] = useState(1);
  const [loadingReturns, setLoadingReturns] = useState(false);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [unpaidPurchases, setUnpaidPurchases] = useState<UnpaidPurchaseOption[]>([]);
  const [paymentForm, setPaymentForm] = useState<PaymentFormState>({
    amount: '',
    payment_method: '',
    reference: '',
    payment_date: new Date().toISOString().split('T')[0],
    notes: '',
    purchase_id: ''
  });

  const loadDetail = useCallback(async () => {
    try {
      setLoadingDetail(true);
      const data = await getSupplierDetail({ supplier_id: supplierId });
      setDetail(data.supplier);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load supplier detail');
    } finally {
      setLoadingDetail(false);
    }
  }, [supplierId]);

  const loadPurchases = useCallback(async (page: number) => {
    try {
      setLoadingPurchases(true);
      const data = await getSupplierPurchases({ supplier_id: supplierId, page, page_size: PAGE_SIZE });
      setPurchases(data.list);
      setPurchasesTotal(data.total);
      setPurchasesPage(page);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load purchases');
    } finally {
      setLoadingPurchases(false);
    }
  }, [supplierId]);

  const loadPayments = useCallback(async (page: number) => {
    try {
      setLoadingPayments(true);
      const data = await getSupplierPayments({ supplier_id: supplierId, page, page_size: PAGE_SIZE });
      setPayments(data.list);
      setPaymentsTotal(data.total);
      setPaymentsPage(page);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load payments');
    } finally {
      setLoadingPayments(false);
    }
  }, [supplierId]);

  const loadReturns = useCallback(async (page: number) => {
    try {
      setLoadingReturns(true);
      const data = await getSupplierReturns({ supplier_id: supplierId, page, page_size: PAGE_SIZE });
      setReturns(data.list);
      setReturnsTotal(data.total);
      setReturnsPage(page);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load returns');
    } finally {
      setLoadingReturns(false);
    }
  }, [supplierId]);

  const loadUnpaidPurchases = useCallback(async () => {
    try {
      const data = await getUnpaidPurchases({ supplier_id: supplierId });
      setUnpaidPurchases(data.list);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load unpaid purchases');
    }
  }, [supplierId]);

  useEffect(() => {
    if (supplierId) {
      loadDetail();
      loadPurchases(1);
      loadPayments(1);
      loadReturns(1);
    }
  }, [supplierId, loadDetail, loadPurchases, loadPayments, loadReturns]);

  const handleEditClick = () => {
    SupplierEdit.navigateToWithId(router, { id: supplierId });
  };

  const handleExportStatement = async () => {
    try {
      const data = await getSupplierStatement({ supplier_id: supplierId });
      let csvContent = "Date,Type,Code,Amount,Description\n";
      data.records.forEach(r => {
        csvContent += `${r.date},${r.type},${r.code},${r.amount},"${r.description}"\n`;
      });
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `Supplier_Statement_${supplierId}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to export statement');
    }
  };

  const openPaymentModal = () => {
    loadUnpaidPurchases();
    setPaymentForm({
      amount: '',
      payment_method: '',
      reference: '',
      payment_date: new Date().toISOString().split('T')[0],
      notes: '',
      purchase_id: ''
    });
    setIsPaymentModalOpen(true);
  };

  const handlePaymentFormChange = <K extends keyof PaymentFormState>(field: K, value: PaymentFormState[K]) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }));
  };

  const submitPayment = async () => {
    if (!paymentForm.amount || isNaN(Number(paymentForm.amount)) || Number(paymentForm.amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (!paymentForm.payment_method) {
      toast.error("Please select a payment method");
      return;
    }
    if (!paymentForm.payment_date) {
      toast.error("Please select a payment date");
      return;
    }

    try {
      setSubmittingPayment(true);
      await recordSupplierPayment({
        supplier_id: supplierId,
        amount: Number(paymentForm.amount),
        payment_method: paymentForm.payment_method as PaymentMethod,
        payment_date: new Date(paymentForm.payment_date).toISOString(),
        reference: paymentForm.reference || undefined,
        notes: paymentForm.notes || undefined,
        purchase_id: paymentForm.purchase_id || undefined,
      });
      toast.success("Payment recorded successfully");
      setIsPaymentModalOpen(false);
      loadDetail();
      loadPayments(1);
      loadPurchases(1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to record payment');
    } finally {
      setSubmittingPayment(false);
    }
  };

  const state: SupplierDetailState = {
    supplierId,
    detail,
    loadingDetail,
    purchases,
    purchasesTotal,
    purchasesPage,
    loadingPurchases,
    payments,
    paymentsTotal,
    paymentsPage,
    loadingPayments,
    returns,
    returnsTotal,
    returnsPage,
    loadingReturns,
    isPaymentModalOpen,
    submittingPayment,
    unpaidPurchases,
    paymentForm,
    STATUS_LABELS,
    PURCHASE_PAYMENT_STATUS_LABELS,
    PAYMENT_METHOD_LABELS,
    RETURN_STATUS_LABELS,
    PAGE_SIZE,
  };

  const handlers: SupplierDetailHandlers = {
    handleEditClick,
    handleExportStatement,
    openPaymentModal,
    setIsPaymentModalOpen,
    handlePaymentFormChange,
    submitPayment,
    loadPurchases,
    loadPayments,
    loadReturns,
  };

  return { state, handlers };
};
