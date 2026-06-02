'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PayrollDetail as PayrollDetailRoute, EmployeeDetail } from '@/backend/route-params';
import { getPayrollDetail, markPayrollAsPaid } from '@/backend/actions/PayrollDetail';
import type { PayrollDetail, PayrollPaymentStatus, PaymentMethod, MarkPayrollAsPaidInput } from '@/backend/actions/PayrollDetail';
import { toast } from 'sonner';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Label } from '@/components/ui/label';

// ===== Enums Mapping =====
const PAY_STATUS_MAP: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid'
};
const PAY_METHOD_MAP: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// ===== Form Types =====
interface PayFormFields {
  payment_method: PaymentMethod;
  payment_date: string;
  reference: string;
  notes: string;
}
export default function PayrollDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    payrollId
  } = PayrollDetailRoute.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState<PayrollDetail | null>(null);
  const [payDialogOpen, setPayDialogOpen] = useState(false);
  const [submittingPay, setSubmittingPay] = useState(false);
  const [payForm, setPayForm] = useState<PayFormFields>({
    payment_method: 'CASH',
    payment_date: '',
    reference: '',
    notes: ''
  });

  // ===== Handlers =====
  const loadData = useCallback(async () => {
    if (!payrollId) return;
    try {
      setLoading(true);
      const data = await getPayrollDetail({
        payroll_id: payrollId
      });
      setDetail(data.detail);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load payroll details');
    } finally {
      setLoading(false);
    }
  }, [payrollId]);
  useEffect(() => {
    loadData();
  }, [loadData]);
  const handlePayFormChange = <K extends keyof PayFormFields,>(field: K, value: PayFormFields[K]) => {
    setPayForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleOpenPayDialog = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    setPayForm({
      payment_method: 'CASH',
      payment_date: today,
      reference: '',
      notes: ''
    });
    setPayDialogOpen(true);
  }, []);
  const handlePaySubmit = async () => {
    if (!payForm.payment_date) {
      toast.error('Payment date is required');
      return;
    }
    try {
      setSubmittingPay(true);
      const input: MarkPayrollAsPaidInput = {
        payroll_id: payrollId,
        payment_method: payForm.payment_method,
        payment_date: payForm.payment_date,
        reference: payForm.reference || undefined,
        notes: payForm.notes || undefined
      };
      await markPayrollAsPaid(input);
      toast.success('Payroll marked as paid successfully');
      setPayDialogOpen(false);
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to mark payroll as paid');
    } finally {
      setSubmittingPay(false);
    }
  };
  const handleExport = useCallback(() => {
    toast.info('Export to PDF not implemented yet');
  }, []);
  const handleViewEmployee = useCallback(() => {
    if (detail?.employee_id) {
      EmployeeDetail.navigateToWithEmployeeId(router, {
        employeeId: detail.employee_id
      });
    }
  }, [router, detail?.employee_id]);

  // ===== Render Variables =====
  const grossEarnings = useMemo(() => {
    if (!detail) return 0;
    return detail.base_salary + detail.allowances;
  }, [detail]);
  const totalDeductions = useMemo(() => {
    if (!detail) return 0;
    return detail.absence_deductions + detail.late_deductions;
  }, [detail]);
  const attendanceSummary = detail?.calculation_snapshot?.attendanceSummary;

  // ===== Render =====
  if (!payrollId) {
    return <main data-api-unique-id='payrolldetailview-skeleton-with-logic-r68a12801f93a6518-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
        <div data-api-unique-id='payrolldetailview-skeleton-with-logic-rb7836fc614b04b52-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Error: Payroll ID is missing in the URL</div>
      </main>;
  }
  if (loading) {
    return <main data-api-unique-id='payrolldetailview-skeleton-with-logic-r8f2210b83aa6e6fd-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
        <div data-api-unique-id='payrolldetailview-skeleton-with-logic-re98a305433e7c65b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Loading payroll details...</div>
      </main>;
  }
  if (!detail) {
    return <main data-api-unique-id='payrolldetailview-skeleton-with-logic-r92caf8d4cea74242-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
        <div data-api-unique-id='payrolldetailview-skeleton-with-logic-ra35330a4454b5a08-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>No data found or access denied.</div>
      </main>;
  }
  return <main data-api-unique-id='payrolldetailview-skeleton-with-logic-r64da6bf497f9177b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
      {/* 1. Page Header Module */}
      <header data-api-unique-id='payrolldetailview-skeleton-with-logic-rf09b61f489a79834-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
        <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r474387296d910d9e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='payrolldetailview-skeleton-with-logic-ra175c94cef1a7945-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payroll Period: {detail.period_year}-{detail.period_month} | {detail.employee_name}</h2>
          <Badge variant={detail.payment_status === 'PAID' ? 'default' : 'secondary'} data-api-unique-id='payrolldetailview-skeleton-with-logic-r52ab26583bbad081-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            {PAY_STATUS_MAP[detail.payment_status]}
          </Badge>
        </div>
        <div data-api-unique-id='payrolldetailview-skeleton-with-logic-rb4fc17a17c1278f4-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleExport} data-api-unique-id='payrolldetailview-skeleton-with-logic-r4b12028ffa57daa9-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Export to PDF</Button>
          {detail.payment_status === 'UNPAID' && <Dialog open={payDialogOpen} onOpenChange={setPayDialogOpen} data-api-unique-id='payrolldetailview-skeleton-with-logic-r1d142fd3430e018e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <DialogTrigger asChild data-api-unique-id='payrolldetailview-skeleton-with-logic-rf343c55c4f3f5d5b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <Button onClick={handleOpenPayDialog} data-api-unique-id='payrolldetailview-skeleton-with-logic-r45eab19730ced4e6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Mark as Paid</Button>
              </DialogTrigger>
              <DialogContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r19c3cad795aad15a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <DialogHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-r568893941fd4a078-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <DialogTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-rf16198d8677e857b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Mark Payroll as Paid</DialogTitle>
                </DialogHeader>
                <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r1cc1772f4e4627f6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r6910d67df6296415-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrolldetailview-skeleton-with-logic-r7aa995535a1a136d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Method</Label>
                    <Select value={payForm.payment_method} onValueChange={val => handlePayFormChange('payment_method', val as PaymentMethod)} data-api-unique-id='payrolldetailview-skeleton-with-logic-re075d629068511ac-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='payrolldetailview-skeleton-with-logic-r70cfc63816e52713-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                        <SelectValue placeholder="Select method" data-api-unique-id='payrolldetailview-skeleton-with-logic-rf5942509a0a0c887-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r6d738535d1a7d231-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                        {Object.entries(PAY_METHOD_MAP).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='payrolldetailview-skeleton-with-logic-r5531f67391adee11-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r00cfd777cafbe666-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrolldetailview-skeleton-with-logic-r0d853c8363549600-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Date</Label>
                    <Input type="date" value={payForm.payment_date} onChange={e => handlePayFormChange('payment_date', e.target.value)} data-api-unique-id='payrolldetailview-skeleton-with-logic-rf2823e825c03b006-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r5c928555bab55ba6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrolldetailview-skeleton-with-logic-r8386146b53c83781-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Reference</Label>
                    <Input value={payForm.reference} onChange={e => handlePayFormChange('reference', e.target.value)} placeholder="e.g. Txn-123456" data-api-unique-id='payrolldetailview-skeleton-with-logic-r0a3128e4a5f1a305-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='payrolldetailview-skeleton-with-logic-rfe63268917faf1e0-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    <Label data-api-unique-id='payrolldetailview-skeleton-with-logic-r1421e8c7345230bb-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Notes</Label>
                    <Textarea value={payForm.notes} onChange={e => handlePayFormChange('notes', e.target.value)} placeholder="Optional notes" data-api-unique-id='payrolldetailview-skeleton-with-logic-r0da3b059893b77a3-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' />
                  </div>
                </div>
                <DialogFooter data-api-unique-id='payrolldetailview-skeleton-with-logic-rea04d2d72e92c88c-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <Button variant="outline" onClick={() => setPayDialogOpen(false)} disabled={submittingPay} data-api-unique-id='payrolldetailview-skeleton-with-logic-r7ea392881a0abf00-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Cancel</Button>
                  <Button onClick={handlePaySubmit} disabled={submittingPay} data-api-unique-id='payrolldetailview-skeleton-with-logic-r282c72b83664ce20-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Confirm Payment</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>}
        </div>
      </header>

      <article data-api-unique-id='payrolldetailview-skeleton-with-logic-rcc187d6c03beacbc-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
        {/* 2. Context & Identity Matrix */}
        <section data-api-unique-id='payrolldetailview-skeleton-with-logic-rec3d6c7d07abc0b6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r1819ddda908db2e2-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-re28bfcf2d92ff1f8-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-r8b686d28c1fa4cd2-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Employee Context</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-re99c8f4a1bba30f1-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              {detail.employee_avatar && <img src={detail.employee_avatar} alt="Avatar" data-api-unique-id='payrolldetailview-skeleton-with-logic-rbe0160beacbf8da6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' />}
              <dl data-api-unique-id='payrolldetailview-skeleton-with-logic-r0a14131fffed716a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-reff05ae67e39851d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Name</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rb24be2d635251ad8-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.employee_name}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r02143cf3746b3103-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Code</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r9c831dcae8246e08-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.employee_code}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r78820cbf5d1addd1-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Department</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rddf29d86a12229ca-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.employee_department}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r3669059829778551-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Position</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r7c50ff24344d6bb4-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.employee_position}</dd>
              </dl>
              <Button variant="link" onClick={handleViewEmployee} data-api-unique-id='payrolldetailview-skeleton-with-logic-ree835178bcf9980b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>View Employee Profile</Button>
            </CardContent>
          </Card>

          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-rd6a8b008d3a6d35c-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-r9f5fad99bdbc7e9d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-ra277d77b6d63655c-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payroll Period</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r0715bdf5133cf2e6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <dl data-api-unique-id='payrolldetailview-skeleton-with-logic-r1ddd1e1cbde36253-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r5db195bcd7630a20-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Target Period</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r35b3747d1b7653a8-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.period_year}-{detail.period_month}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r70e2b7c044c426a3-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Generation Timestamp</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-re61f6cfbaf82d96b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{new Date(detail.created_at).toLocaleString()}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r368f0e1b9d6349bc-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Generated By</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r6123a6f210e0de89-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.generated_by_name || 'System'}</dd>
              </dl>
            </CardContent>
          </Card>

          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r1cbdd1dca32fb2f0-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-rd7b446eae8f0f309-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-r1e6fb5bf78f0d884-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Metadata</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r6a2896d42bfc7d1d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <dl data-api-unique-id='payrolldetailview-skeleton-with-logic-rc3a937132d1f9576-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r86bfc43e26d57b63-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Status</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rfa72ffcc0b024f34-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{PAY_STATUS_MAP[detail.payment_status]}</dd>
                {detail.payment_status === 'PAID' && detail.payment_date && <>
                    <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r6cfaa59156e838ab-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Date</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rb84540ce38f56b59-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{new Date(detail.payment_date).toLocaleDateString()}</dd>
                  </>}
                {detail.salary_payments.length > 0 && <>
                    <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r3f6cda38fb8aca75-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Latest Payment Method</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r6b538583814bc130-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{PAY_METHOD_MAP[detail.salary_payments[0].payment_method]}</dd>
                    <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-rc877d6ce63f5a87d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Reference</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rd8b9527e60609725-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.salary_payments[0].reference || 'N/A'}</dd>
                  </>}
              </dl>
            </CardContent>
          </Card>
        </section>

        {/* 3. Attendance & Timesheet Snapshot */}
        <section data-api-unique-id='payrolldetailview-skeleton-with-logic-re899f1b02328784f-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r4beaf0dd46fbb991-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-r28d14ed9bb8cbef2-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-r9804126d984ffa2b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Attendance Basis for Calculation</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-rdd3a6cf39ca0a9d1-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <dl data-api-unique-id='payrolldetailview-skeleton-with-logic-r2b4fc0ade390cce2-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r1defd62b322e747b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Total Working Hours</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r6ade9a73c1bb698a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.calculation_snapshot?.workingHours ?? 'N/A'}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-rea099b43bf81413a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Present Days</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-re4ed97187dea693a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{attendanceSummary?.presentDays ?? 'N/A'}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r59e232144673eae4-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Absence Days</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r97dc2f50a6ca9017-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.absence_days} (System counted: {attendanceSummary?.absenceDays ?? 'N/A'})</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r60bf51de8fa30d2a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Late Hours</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-rab217a7a96eaf38c-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{detail.late_hours}</dd>
                <dt data-api-unique-id='payrolldetailview-skeleton-with-logic-r41b6541ca46349a5-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Early Leave Days</dt> <dd data-api-unique-id='payrolldetailview-skeleton-with-logic-r3276c2c5fc50726f-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>{attendanceSummary?.earlyLeaveDays ?? 'N/A'}</dd>
              </dl>
            </CardContent>
          </Card>
        </section>

        {/* 4. Financial Breakdown & Formulas */}
        <section data-api-unique-id='payrolldetailview-skeleton-with-logic-r95202a7b51d45c2e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r662a75a9cec28850-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-r3f72783b9df951f4-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-r2082669489b49e1b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Ledger Details (Earnings & Deductions)</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-re359736e192892df-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <div data-api-unique-id='payrolldetailview-skeleton-with-logic-rf08bbd982bf3e857-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <h3 data-api-unique-id='payrolldetailview-skeleton-with-logic-r5f93147fbbe4bfed-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Earnings</h3>
                <ul data-api-unique-id='payrolldetailview-skeleton-with-logic-r35c4dee696b2f8a9-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-r97bc14347ac7dd48-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Base Salary: {detail.base_salary}</li>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-r2c80592282bd31ae-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Allowances: {detail.allowances}</li>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-r217a060b2d02093e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'><strong data-api-unique-id='payrolldetailview-skeleton-with-logic-rb580f402c9ab0885-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Gross Earnings: {grossEarnings}</strong></li>
                </ul>
              </div>
              <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r431c17f2a5d5d8b4-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                <h3 data-api-unique-id='payrolldetailview-skeleton-with-logic-rfa1a51fc205e909d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Deductions</h3>
                <ul data-api-unique-id='payrolldetailview-skeleton-with-logic-r8ede587f3a083f6c-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-rc0c08131eefd7fc5-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Absence Deductions: {detail.absence_deductions} <small data-api-unique-id='payrolldetailview-skeleton-with-logic-r6109a1b44b7f45ea-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>({detail.calculation_snapshot?.formula?.absence || 'Formula hidden'})</small></li>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-r1baf19bde3d72e66-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Late Deductions: {detail.late_deductions} <small data-api-unique-id='payrolldetailview-skeleton-with-logic-rea3eaaa1f26b2e44-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>({detail.calculation_snapshot?.formula?.late || 'Formula hidden'})</small></li>
                  <li data-api-unique-id='payrolldetailview-skeleton-with-logic-r689ce200d351537e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'><strong data-api-unique-id='payrolldetailview-skeleton-with-logic-redb1643fed9a5bf5-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Total Deductions: {totalDeductions}</strong></li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r413d662acce0d3a6-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-rfda4a9ae6953ccae-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-r836b82f5dc0ce706-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Final Settlement</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r535d5b8d89016425-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <h2 data-api-unique-id='payrolldetailview-skeleton-with-logic-r4327aeb357bc57e1-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Final Salary: {detail.final_salary}</h2>
              <p data-api-unique-id='payrolldetailview-skeleton-with-logic-r6e5a57957b8ae240-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Visual Math: {grossEarnings} (Gross) - {totalDeductions} (Deductions) = {detail.final_salary}</p>

              {detail.payment_status === 'PAID' && detail.linked_expenses.length > 0 && <div data-api-unique-id='payrolldetailview-skeleton-with-logic-r34e41e4efc401529-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <h3 data-api-unique-id='payrolldetailview-skeleton-with-logic-r2690a71f5ad7da0b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>System Audit Links</h3>
                  <ul data-api-unique-id='payrolldetailview-skeleton-with-logic-r297b9851ed61db17-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    {detail.linked_expenses.map((exp, index) => <li key={exp.expense_code} data-api-unique-id='payrolldetailview-skeleton-with-logic-r936d86e5018c1a04-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.linked_expenses-${index}-expense_code`} data-api-map-var-name='exp'>
                        Expense Code: {exp.expense_code} | Category: {exp.expense_category} | Source: {exp.expense_source_type}
                      </li>)}
                  </ul>
                </div>}
            </CardContent>
          </Card>
        </section>

        {/* 5. Linked Transactions */}
        <section data-api-unique-id='payrolldetailview-skeleton-with-logic-r36cf526fe202d504-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
          <Card data-api-unique-id='payrolldetailview-skeleton-with-logic-r3e44712bb07f2d86-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-r58ee354e6c56d219-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='payrolldetailview-skeleton-with-logic-rcaa582f701cc3d8b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Salary Payment Records</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='payrolldetailview-skeleton-with-logic-r75be79c4ff4a118a-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
              {detail.salary_payments.length === 0 ? <p data-api-unique-id='payrolldetailview-skeleton-with-logic-r33df0ea4263f95be-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>No payment records found.</p> : <Table data-api-unique-id='payrolldetailview-skeleton-with-logic-r1d341611a8ffcc3b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='payrolldetailview-skeleton-with-logic-ra740ede34c218303-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='payrolldetailview-skeleton-with-logic-r928010975252b7b3-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-r2e75973b35206ebc-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Code</TableHead>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-r4c7b1b3dfa859d52-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Payment Date</TableHead>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-rdcc95c1d62398419-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Method</TableHead>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-r83db77d84f7497cc-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Reference</TableHead>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-r1989aca2f1c30a7d-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Amount</TableHead>
                      <TableHead data-api-unique-id='payrolldetailview-skeleton-with-logic-r3c863f21b0e3c6af-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>Processed By</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='payrolldetailview-skeleton-with-logic-rdce82ef14624f8c9-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic'>
                    {detail.salary_payments.map((payment, index) => <TableRow key={payment.salary_payment_id} data-api-unique-id='payrolldetailview-skeleton-with-logic-r902f89ebc8a30d7e-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-rb0f164c0901a3eb5-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.salary_payments-${index}-payment_code`} data-api-map-var-name='payment'>{payment.payment_code}</TableCell>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-rf8f6258cea77ed0b-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(payment.payment_date).toLocaleDateString()}</TableCell>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-rcfae1d0b39bbdd14-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAY_METHOD_MAP[payment.payment_method]}</TableCell>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-r24a6c74816f59621-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.reference || '-'}</TableCell>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-r6e5a3eec099da521-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detail.salary_payments-${index}-amount`} data-api-map-var-name='payment'>{payment.amount}</TableCell>
                        <TableCell data-api-unique-id='payrolldetailview-skeleton-with-logic-rebaaf42a8f464661-s3520671018' data-api-unique-page-name='src/backend/components/PayrollDetailView_skeleton_with_logic' data-api-in-loop='1'>{payment.processed_by_name || 'System'}</TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>
        </section>
      </article>
    </main>;
}