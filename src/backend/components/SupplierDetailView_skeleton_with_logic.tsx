'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SupplierDetail, SupplierEdit, MaterialPurchaseDetail } from '@/backend/route-params';
import { getSupplierDetail, getSupplierPurchases, getSupplierPayments, getSupplierReturns, getSupplierStatement, getUnpaidPurchases, recordSupplierPayment } from '@/backend/actions/SupplierDetail';
import type { SemanticStatus, PurchasePaymentStatus, PaymentMethod, ReturnStatus, SupplierProfile, SupplierPurchaseItem, SupplierPaymentItem, SupplierReturnItem, StatementRecord, UnpaidPurchaseOption } from '@/backend/actions/SupplierDetail';
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<SemanticStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const PURCHASE_PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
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

// ===== 类型定义 =====
interface PaymentFormState {
  amount: string;
  payment_method: PaymentMethod | '';
  reference: string;
  payment_date: string;
  notes: string;
  purchase_id: string;
}
const PAGE_SIZE = 10;
export default function SupplierDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    supplierId
  } = SupplierDetail.getParams(searchParams);

  // ===== State: Detail =====
  const [detail, setDetail] = useState<SupplierProfile | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(true);

  // ===== State: Tabs =====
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

  // ===== State: Record Payment Modal =====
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

  // ===== Loaders =====
  const loadDetail = useCallback(async () => {
    try {
      setLoadingDetail(true);
      const data = await getSupplierDetail({
        supplier_id: supplierId
      });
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
      const data = await getSupplierPurchases({
        supplier_id: supplierId,
        page,
        page_size: PAGE_SIZE
      });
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
      const data = await getSupplierPayments({
        supplier_id: supplierId,
        page,
        page_size: PAGE_SIZE
      });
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
      const data = await getSupplierReturns({
        supplier_id: supplierId,
        page,
        page_size: PAGE_SIZE
      });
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
      const data = await getUnpaidPurchases({
        supplier_id: supplierId
      });
      setUnpaidPurchases(data.list);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load unpaid purchases');
    }
  }, [supplierId]);

  // ===== Effects =====
  useEffect(() => {
    if (supplierId) {
      loadDetail();
      loadPurchases(1);
      loadPayments(1);
      loadReturns(1);
    }
  }, [supplierId, loadDetail, loadPurchases, loadPayments, loadReturns]);

  // ===== Handlers =====
  const handleEditClick = () => {
    SupplierEdit.navigateToWithId(router, {
      id: supplierId
    });
  };
  const handleExportStatement = async () => {
    try {
      const data = await getSupplierStatement({
        supplier_id: supplierId
      });
      let csvContent = "Date,Type,Code,Amount,Description\n";
      data.records.forEach(r => {
        csvContent += `${r.date},${r.type},${r.code},${r.amount},"${r.description}"\n`;
      });
      const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;'
      });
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
  const handlePaymentFormChange = <K extends keyof PaymentFormState,>(field: K, value: PaymentFormState[K]) => {
    setPaymentForm(prev => ({
      ...prev,
      [field]: value
    }));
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
        purchase_id: paymentForm.purchase_id || undefined
      });
      toast.success("Payment recorded successfully");
      setIsPaymentModalOpen(false);

      // Refresh relevant data
      loadDetail();
      loadPayments(1);
      loadPurchases(1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to record payment');
    } finally {
      setSubmittingPayment(false);
    }
  };

  // ===== Render Helpers =====
  if (!supplierId) {
    return <div data-api-unique-id='supplierdetailview-skeleton-with-logic-redb1bb3ab016faf3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'><p data-api-unique-id='supplierdetailview-skeleton-with-logic-rf1846b5e21af3e56-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Missing Supplier ID. Please navigate from the Supplier List.</p></div>;
  }
  if (loadingDetail) {
    return <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r90df6e4243fe328a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'><p data-api-unique-id='supplierdetailview-skeleton-with-logic-r04b6c4baa4d94874-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Loading supplier details...</p></div>;
  }
  if (!detail) {
    return <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r50bab2b1643c49c9-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'><p data-api-unique-id='supplierdetailview-skeleton-with-logic-ra0136912c33e98f5-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Supplier not found or unable to load.</p></div>;
  }
  return <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rdc29ce19fce2b7ed-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
      {/* 1. Page Header Module */}
      <header data-api-unique-id='supplierdetailview-skeleton-with-logic-r9ad5c2c32af35fa7-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
        <nav data-api-unique-id='supplierdetailview-skeleton-with-logic-r762a5b5b3cbb1379-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <span data-api-unique-id='supplierdetailview-skeleton-with-logic-r07716f1ec20e3df1-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>System Root &gt; Supplier Management &gt; Supplier Profile</span>
        </nav>
        <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r891d943710114dbf-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <h1 data-api-unique-id='supplierdetailview-skeleton-with-logic-r3354946196c19cd1-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.supplier_name}</h1>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rbc71aa03fab09ef8-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <span data-api-unique-id='supplierdetailview-skeleton-with-logic-r6d646b3d41e9df8d-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>ID: {detail.supplier_code}</span> | 
            <span data-api-unique-id='supplierdetailview-skeleton-with-logic-r4166bb5e8502fd16-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Status: {STATUS_LABELS[detail.system_status]}</span>
          </p>
        </div>
        <menu data-api-unique-id='supplierdetailview-skeleton-with-logic-r1fc918386d8f4f92-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <Button onClick={handleEditClick} variant="outline" data-api-unique-id='supplierdetailview-skeleton-with-logic-r169c633611227429-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Edit Details</Button>
          <Button onClick={() => toast("Create Purchase Order functionality requires module routing")} variant="outline" data-api-unique-id='supplierdetailview-skeleton-with-logic-rc33599118cabf0d5-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Create PO</Button>
          <Button onClick={openPaymentModal} variant="default" data-api-unique-id='supplierdetailview-skeleton-with-logic-r60618e7240eef95b-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Record Payment</Button>
          <Button onClick={handleExportStatement} variant="secondary" data-api-unique-id='supplierdetailview-skeleton-with-logic-r2b9e1ddb067ac257-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Export Statement</Button>
        </menu>
      </header>

      <hr data-api-unique-id='supplierdetailview-skeleton-with-logic-r88c64bf4c2fa8569-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />

      {/* 2. KPI Ribbon */}
      <section data-api-unique-id='supplierdetailview-skeleton-with-logic-r002d92c0899b1f97-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
        <h2 data-api-unique-id='supplierdetailview-skeleton-with-logic-r67e5ec90875f72b2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Performance Metrics</h2>
        <dl data-api-unique-id='supplierdetailview-skeleton-with-logic-rb2eb219fbdeaa345-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r45cd594a2eec5d17-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='supplierdetailview-skeleton-with-logic-r5fcb40b92a29dd56-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Outstanding Balance</dt>
            <dd data-api-unique-id='supplierdetailview-skeleton-with-logic-r3798cb9b6222c57c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.outstanding_balance.toFixed(2)}</dd>
          </div>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r85488cb9276186f2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='supplierdetailview-skeleton-with-logic-rad4a6b02245a65cc-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Delivery Reliability</dt>
            <dd data-api-unique-id='supplierdetailview-skeleton-with-logic-rc211ad478332f164-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.delivery_reliability.toFixed(2)}%</dd>
          </div>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rdef273a40d100ca2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='supplierdetailview-skeleton-with-logic-rfbd7111a2d9dc3f7-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Average Lead Time</dt>
            <dd data-api-unique-id='supplierdetailview-skeleton-with-logic-r8e2bd1e851a90c05-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.average_lead_time_days} Days</dd>
          </div>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rcfc29e80beccc69e-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='supplierdetailview-skeleton-with-logic-r6798c500ad5c2a40-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Material Return Rate</dt>
            <dd data-api-unique-id='supplierdetailview-skeleton-with-logic-r217c9d963037cf79-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.return_rate.toFixed(2)}%</dd>
          </div>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r874e30d53dea6e64-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <dt data-api-unique-id='supplierdetailview-skeleton-with-logic-r1cc2bc297ca8feb3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Total Purchase Volume</dt>
            <dd data-api-unique-id='supplierdetailview-skeleton-with-logic-r3cc82beecc1387c3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>{detail.total_purchase_volume.toFixed(2)}</dd>
          </div>
        </dl>
      </section>

      <hr data-api-unique-id='supplierdetailview-skeleton-with-logic-r6817fe22c05d1c13-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />

      {/* 3. Core Profile & Commercial Data Grid */}
      <section data-api-unique-id='supplierdetailview-skeleton-with-logic-r6e8b850d1f111843-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
        <article data-api-unique-id='supplierdetailview-skeleton-with-logic-rf212f78a0609cc89-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='supplierdetailview-skeleton-with-logic-r44b76fb2abe9aee6-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Identity & Contact Info</h3>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rdf738ea7a59aa34c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Phone: {detail.phone || 'N/A'}</p>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r31b7aa3de0a00c00-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Email: {detail.email || 'N/A'}</p>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r5b42fb61679a4fed-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Address: {detail.address || 'N/A'}</p>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r5cb615f046a5b871-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Notes: {detail.notes || 'N/A'}</p>
        </article>

        <article data-api-unique-id='supplierdetailview-skeleton-with-logic-r9808070733200ece-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='supplierdetailview-skeleton-with-logic-rfa76965f6c3701c5-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Commercial & Contractual Terms</h3>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r14f6b40d2c299f57-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Terms: {detail.payment_terms || 'N/A'}</p>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rcb5000ad32b18cbe-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Account Created: {new Date(detail.created_at).toLocaleString()}</p>
          <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r91f9810a08cb5c42-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Last Updated: {new Date(detail.updated_at).toLocaleString()}</p>
        </article>

        <article data-api-unique-id='supplierdetailview-skeleton-with-logic-rb07faa26c5269333-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='supplierdetailview-skeleton-with-logic-r8755fd6fc81cd411-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Material Coverage Summary</h3>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rf672ef9dc47ff7e3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <h4 data-api-unique-id='supplierdetailview-skeleton-with-logic-rb6aa9253e9a8a8d1-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Approved Categories</h4>
            <ul data-api-unique-id='supplierdetailview-skeleton-with-logic-rba842c565f1a3f7a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              {detail.material_categories.length > 0 ? detail.material_categories.map((cat, index) => <li key={cat} data-api-unique-id='supplierdetailview-skeleton-with-logic-rd65087fff4399e26-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.material_categories-${index}-$item`} data-api-map-var-name='cat'>{cat}</li>) : <li data-api-unique-id='supplierdetailview-skeleton-with-logic-r6e1810cd16e23d23-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>No categories tagged</li>}
            </ul>
          </div>
          <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r2fd68b793b364891-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <h4 data-api-unique-id='supplierdetailview-skeleton-with-logic-r5768e4d50ee00dda-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Linked Raw Materials Catalog</h4>
            {detail.raw_materials.length > 0 ? <table data-api-unique-id='supplierdetailview-skeleton-with-logic-rf9b8012c46cc1822-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                <thead data-api-unique-id='supplierdetailview-skeleton-with-logic-r9bd2bfa529614b18-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <tr data-api-unique-id='supplierdetailview-skeleton-with-logic-rb548061cf4cec420-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r901270992c8ab7d3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Code</th>
                    <th data-api-unique-id='supplierdetailview-skeleton-with-logic-ra5df4cfb2c176bbb-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Name</th>
                    <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rbc007f61170e8280-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Type</th>
                    <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r5c95773f85ae0d79-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Current Inventory</th>
                    <th data-api-unique-id='supplierdetailview-skeleton-with-logic-ree87462bbebf04dd-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Low Threshold</th>
                  </tr>
                </thead>
                <tbody data-api-unique-id='supplierdetailview-skeleton-with-logic-rf39a80e8a08c34c9-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  {detail.raw_materials.map((rm, index) => <tr key={rm.material_id} data-api-unique-id='supplierdetailview-skeleton-with-logic-rffc849cd15ff1158-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r1510f59443fa2d9d-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-material_code`} data-api-map-var-name='rm'>{rm.material_code}</td>
                      <td data-api-unique-id='supplierdetailview-skeleton-with-logic-re122c75a8820d580-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-material_name`} data-api-map-var-name='rm'>{rm.material_name}</td>
                      <td data-api-unique-id='supplierdetailview-skeleton-with-logic-rd63ccc3e4482c593-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-material_type`} data-api-map-var-name='rm'>{rm.material_type}</td>
                      <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r9575fb61519b7e64-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-current_quantity`} data-api-map-var-name='rm'>{rm.current_quantity} {rm.measurement_unit}</td>
                      <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r66c3ff0d2d91c442-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-low_stock_threshold`} data-api-map-var-name='rm'>{rm.low_stock_threshold}</td>
                    </tr>)}
                </tbody>
              </table> : <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rc9521f907c982341-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>No raw materials linked.</p>}
          </div>
        </article>
      </section>

      <hr data-api-unique-id='supplierdetailview-skeleton-with-logic-r600c857b64a25191-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />

      {/* 4. Transactional Data Matrices */}
      <section data-api-unique-id='supplierdetailview-skeleton-with-logic-r0a326522c46146af-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
        <Tabs defaultValue="purchases" data-api-unique-id='supplierdetailview-skeleton-with-logic-r3ad6d97255936ac6-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <TabsList data-api-unique-id='supplierdetailview-skeleton-with-logic-r4390d749d4eb2e24-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <TabsTrigger value="purchases" data-api-unique-id='supplierdetailview-skeleton-with-logic-r440e7c7df5cfa93a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Purchase History</TabsTrigger>
            <TabsTrigger value="payments" data-api-unique-id='supplierdetailview-skeleton-with-logic-r7834a1eb1d976ac4-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Records</TabsTrigger>
            <TabsTrigger value="returns" data-api-unique-id='supplierdetailview-skeleton-with-logic-r39677d8f2521512f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Supplier Return Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="purchases" data-api-unique-id='supplierdetailview-skeleton-with-logic-r922b05501966d6b4-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            {loadingPurchases ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r1655887fa183716c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Loading purchases...</p> : purchases.length === 0 ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rf22280569611beb5-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>No purchase history found.</p> : <>
                <table data-api-unique-id='supplierdetailview-skeleton-with-logic-r4da950506d01e94a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <thead data-api-unique-id='supplierdetailview-skeleton-with-logic-r2b25367eeaa1fdd4-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    <tr data-api-unique-id='supplierdetailview-skeleton-with-logic-rd6e582423dff8221-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r9a7ef8a3a9fc3bbe-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Purchase Date</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r3890d7907b7dabe2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Purchase Code</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rbc48f7288011d925-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Total Value</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rfeb88e818666f52e-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Paid / Remaining</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r7a1ad8573de10f32-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Status</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-ra7e1c3210b284938-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Action</th>
                    </tr>
                  </thead>
                  <tbody data-api-unique-id='supplierdetailview-skeleton-with-logic-r87607628271d5f6a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    {purchases.map((p, index) => <tr key={p.purchase_id} data-api-unique-id='supplierdetailview-skeleton-with-logic-r5c9da73680553b82-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-ra7edadb55c00a3ac-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(p.purchase_date).toLocaleDateString()}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r9d562ddec1c2fc86-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchases-${index}-purchase_code`} data-api-map-var-name='p'>{p.purchase_code}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r360efc805d383c38-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{p.total_amount.toFixed(2)}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r7f3e92652762cffa-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{p.paid_amount.toFixed(2)} / {p.remaining_amount.toFixed(2)}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-ra56d69e7aaa150a8-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{PURCHASE_PAYMENT_STATUS_LABELS[p.payment_status]}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-rdbcba0bf5a2d55b0-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="link" onClick={() => MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
                      purchaseId: p.purchase_id
                    })} data-api-unique-id='supplierdetailview-skeleton-with-logic-r39e60e669476174a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            View Details
                          </Button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
                <nav data-api-unique-id='supplierdetailview-skeleton-with-logic-r7104584e28c631b1-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <Button disabled={purchasesPage <= 1} onClick={() => loadPurchases(purchasesPage - 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-rad0b37c455ca33b2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='supplierdetailview-skeleton-with-logic-rb25777a26b2d7b2a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Page {purchasesPage} (Total: {purchasesTotal})</span>
                  <Button disabled={purchasesPage * PAGE_SIZE >= purchasesTotal} onClick={() => loadPurchases(purchasesPage + 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-ra6d5172d79064418-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Next</Button>
                </nav>
              </>}
          </TabsContent>

          <TabsContent value="payments" data-api-unique-id='supplierdetailview-skeleton-with-logic-r4b9873cdc9331546-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            {loadingPayments ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r8a2d01f97b36c080-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Loading payments...</p> : payments.length === 0 ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-r0bd193913960a82d-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>No payment records found.</p> : <>
                <table data-api-unique-id='supplierdetailview-skeleton-with-logic-r791531ffcc1a4921-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <thead data-api-unique-id='supplierdetailview-skeleton-with-logic-r47f3d559cb0bc3ad-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    <tr data-api-unique-id='supplierdetailview-skeleton-with-logic-r5b24c40a6633a36b-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r39baa32d31a913b3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Date</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r7ad7589f11aa2081-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Code</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r2a5e73ca63832079-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Method</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rc214317671c4cc8f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Reference ID</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r7cbedc5dc0c2687c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Amount</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r8576495290da2f2d-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Linked Purchase</th>
                    </tr>
                  </thead>
                  <tbody data-api-unique-id='supplierdetailview-skeleton-with-logic-rf545760828dccbc4-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    {payments.map((p, index) => <tr key={p.payment_id} data-api-unique-id='supplierdetailview-skeleton-with-logic-re838289a237f5638-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-rac81d66edd3e39d0-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(p.payment_date).toLocaleDateString()}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r076c1c6a23ce5d20-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`payments-${index}-payment_code`} data-api-map-var-name='p'>{p.payment_code}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-rde551ca169b95a24-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[p.payment_method]}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r2946edff13df6f6b-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{p.reference || '-'}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-rf71680372c4d0c6a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{p.payment_amount.toFixed(2)}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r7cdaa70e73709325-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{p.linked_purchase_code || '-'}</td>
                      </tr>)}
                  </tbody>
                </table>
                <nav data-api-unique-id='supplierdetailview-skeleton-with-logic-r1d6b78fcaaa4d34a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <Button disabled={paymentsPage <= 1} onClick={() => loadPayments(paymentsPage - 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r2a3c65ae33b09bb6-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='supplierdetailview-skeleton-with-logic-r54c90df3084d73ca-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Page {paymentsPage} (Total: {paymentsTotal})</span>
                  <Button disabled={paymentsPage * PAGE_SIZE >= paymentsTotal} onClick={() => loadPayments(paymentsPage + 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r3f03696cfcd85b5e-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Next</Button>
                </nav>
              </>}
          </TabsContent>

          <TabsContent value="returns" data-api-unique-id='supplierdetailview-skeleton-with-logic-r6e9601d6d8bcac89-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            {loadingReturns ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-rf14c73eb7aeeffe2-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Loading returns...</p> : returns.length === 0 ? <p data-api-unique-id='supplierdetailview-skeleton-with-logic-re623b6d7299483f0-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>No return documents found.</p> : <>
                <table data-api-unique-id='supplierdetailview-skeleton-with-logic-r0a5d41850179f322-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <thead data-api-unique-id='supplierdetailview-skeleton-with-logic-r1a60761b356cee93-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    <tr data-api-unique-id='supplierdetailview-skeleton-with-logic-r8b5c7e733b4fc097-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rea201857fc7f716a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Return Date</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-re943b6e691288338-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Return Code</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-rffd544fd4354bb9f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Status</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r1b1382df96523faa-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Reason Category</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r387eab95c77d113c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Financial Impact</th>
                      <th data-api-unique-id='supplierdetailview-skeleton-with-logic-r90712debcc99827f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Action</th>
                    </tr>
                  </thead>
                  <tbody data-api-unique-id='supplierdetailview-skeleton-with-logic-raaaf81caeaefe74e-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                    {returns.map((r, index) => <tr key={r.return_id} data-api-unique-id='supplierdetailview-skeleton-with-logic-r2899fbadcc446528-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r853a4eba73bb5a7c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(r.return_date).toLocaleDateString()}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r9a9681f60c676e0a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returns-${index}-return_code`} data-api-map-var-name='r'>{r.return_code}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r5c56b7bc46313cbd-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_STATUS_LABELS[r.return_status]}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-re11c32459d8a9d3f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returns-${index}-reason_category`} data-api-map-var-name='r'>{r.reason_category}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-re7d7a775a5213cca-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{r.financial_impact.toFixed(2)}</td>
                        <td data-api-unique-id='supplierdetailview-skeleton-with-logic-r879e300c9087dad3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="link" onClick={() => toast("Return details view routing required")} data-api-unique-id='supplierdetailview-skeleton-with-logic-r647e92d83cc162ab-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            View Details
                          </Button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
                <nav data-api-unique-id='supplierdetailview-skeleton-with-logic-r4a60f30f874ea88c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <Button disabled={returnsPage <= 1} onClick={() => loadReturns(returnsPage - 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-reef4d16ef92a66f1-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Prev</Button>
                  <span data-api-unique-id='supplierdetailview-skeleton-with-logic-re3d80aaa38ceea39-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Page {returnsPage} (Total: {returnsTotal})</span>
                  <Button disabled={returnsPage * PAGE_SIZE >= returnsTotal} onClick={() => loadReturns(returnsPage + 1)} data-api-unique-id='supplierdetailview-skeleton-with-logic-rb373cdb55d638138-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Next</Button>
                </nav>
              </>}
          </TabsContent>
        </Tabs>
      </section>

      {/* Record Payment Dialog */}
      <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen} data-api-unique-id='supplierdetailview-skeleton-with-logic-rda8ecf7f9aa60ba9-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='supplierdetailview-skeleton-with-logic-rcc1fd6d7fb4c5b02-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='supplierdetailview-skeleton-with-logic-r16b20093748ed416-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='supplierdetailview-skeleton-with-logic-rd4be05a6808d6255-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Record Supplier Payment</DialogTitle>
          </DialogHeader>
          
          <fieldset disabled={submittingPayment} data-api-unique-id='supplierdetailview-skeleton-with-logic-r2598630e16584413-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rf38db8fbeffa6eb8-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-r22406760dcbf4127-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Amount</label>
              <Input type="number" min="0.01" step="0.01" value={paymentForm.amount} onChange={e => handlePaymentFormChange('amount', e.target.value)} placeholder="0.00" data-api-unique-id='supplierdetailview-skeleton-with-logic-r9536bc2321cd7751-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
            </div>
            
            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r3ebd1f6c4ad9789f-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-r2d0e09adb884f3ba-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Method</label>
              <Select value={paymentForm.payment_method} onValueChange={v => handlePaymentFormChange('payment_method', v as PaymentMethod)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r9d2d5acb2c02ddf3-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='supplierdetailview-skeleton-with-logic-r459b5e7fc8ef2b98-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Method" data-api-unique-id='supplierdetailview-skeleton-with-logic-rf5d5707ab1f2c622-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='supplierdetailview-skeleton-with-logic-rca45c8fcb2c2aec4-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='supplierdetailview-skeleton-with-logic-r84e1ce9e0a9cd14c-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            
            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r7c7f5aace7d07942-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-r9472ba050c39db3a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Payment Date</label>
              <Input type="date" value={paymentForm.payment_date} onChange={e => handlePaymentFormChange('payment_date', e.target.value)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r6bce15ee313e90a5-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r932c3b243238afde-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-rc1f822f5bf97d356-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>External Reference ID</label>
              <Input type="text" value={paymentForm.reference} onChange={e => handlePaymentFormChange('reference', e.target.value)} placeholder="Cheque No, Transfer Ref..." data-api-unique-id='supplierdetailview-skeleton-with-logic-r6bca48a2c0505e52-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-rca2da6cbf06ba342-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-r2af9b2e0dc51d3f8-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Allocate to Purchase (Optional)</label>
              <Select value={paymentForm.purchase_id} onValueChange={v => handlePaymentFormChange('purchase_id', v)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r2ac20694c21f67ed-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='supplierdetailview-skeleton-with-logic-r581660184eb56fec-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Unpaid Purchase" data-api-unique-id='supplierdetailview-skeleton-with-logic-r3b68564bace8dfcd-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='supplierdetailview-skeleton-with-logic-r1987feb5364c743b-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
                  <SelectItem value="" data-api-unique-id='supplierdetailview-skeleton-with-logic-r38c4418c2a9bca3d-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>-- None (General Account Payment) --</SelectItem>
                  {unpaidPurchases.map((p, index) => <SelectItem key={p.purchase_id} value={p.purchase_id} data-api-unique-id='supplierdetailview-skeleton-with-logic-rce3865633917dbc8-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`unpaidPurchases-${index}-purchase_code`} data-api-map-var-name='p'>
                      {p.purchase_code} (Remaining: {p.remaining_amount.toFixed(2)})
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='supplierdetailview-skeleton-with-logic-r6c16115b9e05e9b7-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              <label data-api-unique-id='supplierdetailview-skeleton-with-logic-r706ee9f10e9938ed-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Notes</label>
              <Textarea value={paymentForm.notes} onChange={e => handlePaymentFormChange('notes', e.target.value)} placeholder="Optional notes..." data-api-unique-id='supplierdetailview-skeleton-with-logic-rac2303dcf6502ad9-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic' />
            </div>
          </fieldset>

          <DialogFooter data-api-unique-id='supplierdetailview-skeleton-with-logic-rce290778e5059a96-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)} data-api-unique-id='supplierdetailview-skeleton-with-logic-r49b522d7d973ebe6-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>Cancel</Button>
            <Button variant="default" onClick={submitPayment} disabled={submittingPayment} data-api-unique-id='supplierdetailview-skeleton-with-logic-re556935115db6a2a-s3199620897' data-api-unique-page-name='src/backend/components/SupplierDetailView_skeleton_with_logic'>
              {submittingPayment ? 'Saving...' : 'Confirm Payment'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}