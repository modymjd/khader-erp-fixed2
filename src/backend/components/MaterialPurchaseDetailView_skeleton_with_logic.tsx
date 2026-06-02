'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { MaterialPurchaseDetail, SupplierDetail, InventoryMovementLog } from '@/backend/route-params';
import type { GetMaterialPurchaseDetailOutput, PurchasePaymentStatus, PaymentMethod, SupplierStatus, RegisterSupplierPaymentInput } from '@/backend/actions/MaterialPurchaseDetail';
import { getMaterialPurchaseDetail, registerSupplierPayment } from '@/backend/actions/MaterialPurchaseDetail';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// ===== Enums Mapping =====
const PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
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
const SUPPLIER_STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
interface PaymentFormFields {
  amount: number;
  paymentMethod: PaymentMethod;
  paymentDate: string;
  reference: string;
  notes: string;
}
export default function MaterialPurchaseDetailPage() {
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

  // ===== Effects =====
  const loadData = useCallback(async () => {
    if (!params.purchaseId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const result = await getMaterialPurchaseDetail({
        purchaseId: params.purchaseId
      });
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
  const handleFormChange = <K extends keyof PaymentFormFields,>(field: K, value: PaymentFormFields[K]) => {
    setPaymentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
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

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2722982838be9500-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
        <p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r6d73d47b6a5642d5-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Loading purchase details...</p>
      </div>;
  }
  if (!data) {
    return <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r453180ff33699f3d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
        <h2 data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re3fc94403f54d0cc-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Purchase Not Found</h2>
        <p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rbc641197d98f753c-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>The requested material purchase record could not be loaded or does not exist.</p>
      </div>;
  }
  return <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1538fe301a784432-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
      <header data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r315d3f1d12fc8708-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
        <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r55300fbb8a20e3cf-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <span data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r55820b85a3458701-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Material Purchases / Detail</span>
          <h1 data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r31b95c22cca32bb1-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.purchase_code}</h1>
          <Badge data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2776858765d6164a-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS[data.payment_status]}</Badge>
        </div>
        <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r45b6d94a0d06d4c1-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handlePrint} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rba0e1ed277de1c4a-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Print / Export PDF</Button>
          
          <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5e89e5c3a7519f46-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <DialogTrigger asChild data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rb057edea2275d4ec-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <Button disabled={data.payment_status === 'FULLY_PAID'} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1fe5733f220f8b4a-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                Register Payment
              </Button>
            </DialogTrigger>
            <DialogContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r9e67eb177ac6c19e-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <DialogHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rb18447b659455da7-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <DialogTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1686e005c5d3aade-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Register Supplier Payment</DialogTitle>
              </DialogHeader>
              <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3cf1afabea82fe99-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r47a05183aeda7a7e-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <Label data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1391135443a9a017-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Amount to Pay</Label>
                  <Input type="number" value={paymentForm.amount} onChange={e => handleFormChange('amount', parseFloat(e.target.value) || 0)} placeholder="Enter amount" max={data.remaining_amount} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd63dce5488514017-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' />
                  <span data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r9b1e7dfa1f716cad-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Remaining Balance: {data.remaining_amount.toFixed(2)}</span>
                </div>
                <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd6efff57eb960dac-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <Label data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rb93b6df69c96aed8-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Method</Label>
                  <Select value={paymentForm.paymentMethod} onValueChange={val => handleFormChange('paymentMethod', val as PaymentMethod)} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8da99c3a2de71c58-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rb8fe4d7fd2c16b5f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                      <SelectValue placeholder="Select method" data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r28f64dfdbbe4e880-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r143b20c27181dffb-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                      {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1cc2303370bc7a41-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          {PAYMENT_METHOD_LABELS[method]}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re342bbe9bf0b4ab6-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <Label data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1b2a54365b22b4fc-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Date</Label>
                  <Input type="date" value={paymentForm.paymentDate} onChange={e => handleFormChange('paymentDate', e.target.value)} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2bd37a993de3af0b-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r62364aacf28ebe4f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <Label data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r67ead7556a19c97f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Reference</Label>
                  <Input value={paymentForm.reference} onChange={e => handleFormChange('reference', e.target.value)} placeholder="e.g. Transaction ID, Check No." data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rad4606dae59d8070-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd650c24a7bef4ea4-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <Label data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r168095cb1caf5bee-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Notes</Label>
                  <Textarea value={paymentForm.notes} onChange={e => handleFormChange('notes', e.target.value)} placeholder="Add payment notes here..." data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra04c2b6d6eb8e7f8-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' />
                </div>
              </div>
              <DialogFooter data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r6d2ad059cce94174-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r9f850f31b4e422a9-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Cancel</Button>
                <Button onClick={handleRegisterPayment} disabled={submitting || paymentForm.amount <= 0} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd86db819eb360025-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  Confirm Payment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <section data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r47faa64168077795-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra9bfe0ee11526d31-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r129dbb372e90761a-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rce326513145b47c2-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Total Purchase Value</CardTitle></CardHeader>
          <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd18b1d4f90938f73-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re4e3cceab22151b6-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.total_amount.toFixed(2)}</p></CardContent>
        </Card>
        <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2818bf66fe00c640-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3d2f8a392234bc70-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf5ad5c6888d8571d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Amount Paid</CardTitle></CardHeader>
          <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r9be3a31270afabb0-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0613c1b4b4696840-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.paid_amount.toFixed(2)}</p></CardContent>
        </Card>
        <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r84ed8979c3b65e42-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r656356f499278c34-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r347e6c5f1dddfde7-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Remaining Balance</CardTitle></CardHeader>
          <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rdb2ad5b8095e0a68-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5a23fc33649c1f31-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.remaining_amount.toFixed(2)}</p></CardContent>
        </Card>
        <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf0a079e9e543cd1d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r7a619cbecddd1908-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rb9ad581431dab585-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Supplier Global Balance</CardTitle></CardHeader>
          <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r529b8b9433179128-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r65e4616c914bde31-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.supplier.outstanding_balance.toFixed(2)}</p></CardContent>
        </Card>
      </section>

      <div data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r4d4945524eb3bc96-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
        <main data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r20425ed552865b36-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd2528ad98c7af0f1-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r68f548f20fe80c78-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rce653338826fa6e0-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Material Lines</CardTitle>
              <p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0d127f2d5da04ed5-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Total Items: {data.items.length}</p>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5d1b79a7bdf51acc-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <Table data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5ddb0b688b3556eb-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r4f771f3205364656-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r321202c93aa68258-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd755ca98841fb511-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Material Code</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8dad9643b7d61429-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Material Name</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf34ffbd82e96fde7-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Unit</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3beb31f6ea5726bf-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Quantity</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5abfb42ad40e50f3-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Unit Price</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0c64cbf301dd7f5b-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Line Total</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rcf5f94a9e06bd721-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd15ae55ba17ac607-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  {data.items.length === 0 ? <TableRow data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1deff9165d635922-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                      <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rfa7f5f1989379f6a-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>No materials received</TableCell>
                    </TableRow> : data.items.map((item, index) => <TableRow key={item.item_id} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r23124d8a6d03e62f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0d4466f34e74702c-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-material_code`} data-api-map-var-name='item'>{item.material_code}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3b01cd185096c8f0-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-material_name`} data-api-map-var-name='item'>{item.material_name}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0347ecada339bfa1-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-measurement_unit`} data-api-map-var-name='item'>{item.measurement_unit}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re03f77e9f413b110-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.quantity.toFixed(3)}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r259b9f19685c6085-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8af7498dc452899f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.line_total.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8990f9bc4a790451-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="ghost" size="sm" onClick={() => InventoryMovementLog.navigateToWithRawMaterialId(router, {
                      rawMaterialId: item.raw_material_id
                    })} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2290aa20115deed5-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            View Stock Audit
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rfe572c7d3e7552e2-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3778490c3587d7d0-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3a64ed56994152b3-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Allocations</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r6fba4297873d88db-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <Table data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re535f9357ce541a9-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r776169814cf6ca7e-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd224c74ae71a70f4-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r310ec30471bcb319-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Code</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-raf4233350714c117-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Date</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r250a5c5badccc396-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Payment Method</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r23f946de9f4231f4-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Reference</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r97280b2c0470a2ff-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Amount Paid</TableHead>
                    <TableHead data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r015dd565cc085992-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Operator</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r3c1d015b7204d712-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  {data.payments.length === 0 ? <TableRow data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re632e1e064152ee9-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                      <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r12ee7a37820ae15b-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>No payment records found.</TableCell>
                    </TableRow> : data.payments.map((payment, index) => <TableRow key={payment.payment_id} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r79c71e29166a7b65-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2d2305821497653e-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.payments-${index}-payment_code`} data-api-map-var-name='payment'>{payment.payment_code}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r6e9755f4dec9e1e3-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(payment.payment_date).toLocaleDateString()}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r4bbd06eb05f56660-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_METHOD_LABELS[payment.payment_method]}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r7920380c1a00b661-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.reference || '-'}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rc6afeae28f5fef53-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.amount.toFixed(2)}</TableCell>
                        <TableCell data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-re09e9873deb4e1cf-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.created_by_name || '-'}</TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>

        <aside data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8d446256f51a4d04-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8bd1df35c96968cd-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r48000b7147c39e8b-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0c7d110aadbb0590-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Supplier Information</CardTitle>
              <Button variant="link" onClick={() => SupplierDetail.navigateToWithSupplierId(router, {
              supplierId: data.supplier.supplier_id
            })} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r278bceef15286b46-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                View Profile
              </Button>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r777827b5c6dd06f4-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <ul data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf82938d730d0c839-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5baf42ddde0f090b-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra5830acdaf0903b1-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Name:</strong> {data.supplier.supplier_name}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r58aba2a5271faee4-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r992623d03dfb4623-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Code:</strong> {data.supplier.supplier_code}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r75475e7ea6a44545-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r895a4acee532bf77-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Phone:</strong> {data.supplier.supplier_phone || 'N/A'}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r8bd2de39af6a020d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0594e3e08bf400fb-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Email:</strong> {data.supplier.supplier_email || 'N/A'}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra15c3e885c1e9537-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                  <strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r4edad0deb5a15efb-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Status:</strong> 
                  <Badge variant={data.supplier.supplier_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2ee53a252ff8f5d3-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                    {SUPPLIER_STATUS_LABELS[data.supplier.supplier_status]}
                  </Badge>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rbff2752088bddf5d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rd7d608293d5b5869-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra16bea56bdc4dc16-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Execution Details</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r6f963cbc0ac8d64c-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <ul data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r4e1c43219f240429-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra295e31caede7814-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r490e37e0e4df4ae7-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Purchase Date:</strong> {new Date(data.purchase_date).toLocaleDateString()}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r38453296ec395ffa-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rdcd4cce4344d4197-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>System Entry Date:</strong> {new Date(data.created_at).toLocaleString()}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra6892ffd73d58bd3-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r5ef0c3aa697d3756-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Registered By:</strong> {data.created_by_name || 'System'}</li>
                <li data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf66eb68da34ec882-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'><strong data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r7039bfb6b586be2e-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Last Updated:</strong> {new Date(data.updated_at).toLocaleString()}</li>
              </ul>
            </CardContent>
          </Card>

          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-ra0de0584f65cca8d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r52d766cf76432494-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf32a6fefe40720b0-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>Notes & Remarks</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf2400e650b15a6a2-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <p data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r0f3abd1954442fb2-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>{data.notes || 'No remarks provided for this purchase order.'}</p>
            </CardContent>
          </Card>

          <Card data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r1ab54077b8733a4c-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r822da9c79573f950-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-r2b17e2d53a758b0d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>System Audit Links</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rc28d3a64db70010f-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
              <Button variant="outline" onClick={() => InventoryMovementLog.navigateToWithMovementType(router, {
              movementType: 'PURCHASE'
            })} data-api-unique-id='materialpurchasedetailview-skeleton-with-logic-rf202c2df75fde61d-s2883833014' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView_skeleton_with_logic'>
                View Complete Inventory Audit Trail
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>;
}