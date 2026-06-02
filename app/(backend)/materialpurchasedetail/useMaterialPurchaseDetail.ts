'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import {
  MaterialPurchaseDetail,
  SupplierDetail,
  InventoryMovementLog
} from '@/backend/route-params';
import type {
  GetMaterialPurchaseDetailOutput,
  PurchasePaymentStatus,
  PaymentMethod,
  SupplierStatus
} from '@/backend/actions/MaterialPurchaseDetail';
import {
  getMaterialPurchaseDetail,
  registerSupplierPayment
} from '@/backend/actions/MaterialPurchaseDetail';

// Internal Interface
interface PaymentFormFields {
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate: string;
  reference: string;
  notes: string;
}

// Export Constants/Mappings
export const PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

export const SUPPLIER_STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

export interface MaterialPurchaseDetailState {
  /** 是否正在加载详情数据 */
  loading: boolean;
  /** 是否正在提交支付表单 */
  submitting: boolean;
  /** 采购单详细数据 */
  data: GetMaterialPurchaseDetailOutput | null;
  /** 支付弹窗是否打开 */
  isPaymentModalOpen: boolean;
  /** 支付表单字段数据 */
  paymentForm: PaymentFormFields;
}

export interface MaterialPurchaseDetailHandlers {
  /** 打印或导出 PDF */
  handlePrint: () => void;
  /** 更新支付表单字段 */
  handleFormChange: <K extends keyof PaymentFormFields>(field: K, value: PaymentFormFields[K]) => void;
  /** 提交支付注册 */
  handleRegisterPayment: () => Promise<void>;
  /** 设置支付弹窗开关状态 */
  setIsPaymentModalOpen: (open: boolean) => void;
  /** 跳转至物料库存审计记录 */
  handleNavigateToStockAudit: (rawMaterialId: string) => void;
  /** 跳转至供应商详情 */
  handleNavigateToSupplierProfile: (supplierId: string) => void;
  /** 跳转至完整的库存审计记录 */
  handleNavigateToGlobalAudit: () => void;
}

export const useMaterialPurchaseDetail = (): { 
  state: MaterialPurchaseDetailState, 
  handlers: MaterialPurchaseDetailHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => MaterialPurchaseDetail.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState<GetMaterialPurchaseDetailOutput | null>(null);
  
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState<PaymentFormFields>({
    amount: 0,
    paymentMethod: 'BANK_TRANSFER',
    paymentDate: '',
    reference: '',
    notes: ''
  });

  // ===== Data Fetching =====
  const loadData = useCallback(async () => {
    if (!params.purchaseId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const result = await getMaterialPurchaseDetail({ purchaseId: params.purchaseId });
      setData(result);
    } catch (error: Error | unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  }, [params.purchaseId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Reset form when modal opens
  useEffect(() => {
    if (isPaymentModalOpen && data) {
      const todayStr = new Date().toISOString().split('T')[0];
      setPaymentForm({
        amount: data.remaining_amount,
        paymentMethod: 'BANK_TRANSFER',
        paymentDate: todayStr,
        reference: '',
        notes: ''
      });
    }
  }, [isPaymentModalOpen, data]);

  // ===== Handlers =====
  const handlePrint = useCallback(() => {
    toast.info("Export to PDF functionality will be implemented.");
  }, []);

  const handleFormChange = useCallback(<K extends keyof PaymentFormFields>(field: K, value: PaymentFormFields[K]) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleRegisterPayment = async () => {
    if (!data) return;
    setSubmitting(true);
    try {
      await registerSupplierPayment({
        purchaseId: data.purchase_id,
        amount: paymentForm.amount,
        paymentMethod: paymentForm.paymentMethod,
        paymentDate: paymentForm.paymentDate,
        reference: paymentForm.reference || undefined,
        notes: paymentForm.notes || undefined
      });
      toast.success("Payment registered successfully.");
      setIsPaymentModalOpen(false);
      loadData();
    } catch (error: Error | unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleNavigateToStockAudit = useCallback((rawMaterialId: string) => {
    InventoryMovementLog.navigateToWithRawMaterialId(router, { rawMaterialId });
  }, [router]);

  const handleNavigateToSupplierProfile = useCallback((supplierId: string) => {
    SupplierDetail.navigateToWithSupplierId(router, { supplierId });
  }, [router]);

  const handleNavigateToGlobalAudit = useCallback(() => {
    InventoryMovementLog.navigateToWithMovementType(router, { movementType: 'PURCHASE' });
  }, [router]);

  return {
    state: {
      loading,
      submitting,
      data,
      isPaymentModalOpen,
      paymentForm
    },
    handlers: {
      handlePrint,
      handleFormChange,
      handleRegisterPayment,
      setIsPaymentModalOpen,
      handleNavigateToStockAudit,
      handleNavigateToSupplierProfile,
      handleNavigateToGlobalAudit
    }
  };
};
