'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { RevenueList } from '@/backend/route-params';
import type { RevenuePaymentMethod } from '@/backend/actions/ManualRevenueCreate';
import { createManualRevenue } from '@/backend/actions/ManualRevenueCreate';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ===== Enums Mapping =====
const PAYMENT_METHOD_LABELS: Record<RevenuePaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// ===== Types =====
interface FormFields {
  description: string;
  amount: string;
  paymentMethod: RevenuePaymentMethod | '';
  date: string;
  notes: string;
}

// ===== Helpers =====
const getLocalDateString = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
export default function ManualRevenueCreatePage() {
  // ===== State =====
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormFields>({
    description: '',
    amount: '',
    paymentMethod: '',
    date: getLocalDateString(),
    // Defaults to current local date
    notes: ''
  });

  // ===== Handlers =====
  // Scene B: onChange only updates local state, no external side-effects, so no IME ref needed.
  const handleFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validation
    if (!formData.description.trim()) {
      toast.error('Description is required');
      return;
    }
    const numAmount = Number(formData.amount);
    if (!formData.amount || isNaN(numAmount) || numAmount <= 0) {
      toast.error('A valid amount greater than zero is required');
      return;
    }
    if (!formData.paymentMethod) {
      toast.error('Payment method is required');
      return;
    }
    if (!formData.date) {
      toast.error('Revenue date is required');
      return;
    }
    setIsSubmitting(true);
    try {
      // Data format: new Date("YYYY-MM-DD").toISOString() generates a UTC midnight ISO string, 
      // accurately aligning with business day handling rules.
      const isoDate = new Date(formData.date).toISOString();

      // 2. API Call
      await createManualRevenue({
        revenue_description: formData.description,
        revenue_amount: numAmount,
        revenue_paymentMethod: formData.paymentMethod as RevenuePaymentMethod,
        revenue_date: isoDate,
        revenue_notes: formData.notes
      });

      // 3. Success Feedback & Redirect
      toast.success('Manual revenue created successfully');
      RevenueList.navigateTo(router);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create manual revenue');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <form onSubmit={handleSubmit} data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r968d3550a548af1c-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
      <section data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rc5a676fbd4923466-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r44f07d2b0fdf4035-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Primary Details</h2>
        
        <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rc9ebd76ef4e11703-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          <label data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-re0c50d466f1a3d95-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Description</label>
          <Input value={formData.description} onChange={e => handleFieldChange('description', e.target.value)} placeholder="e.g., Consulting services, Scrap material sale" disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r9785361435ec382f-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rb071bc5630fe98d6-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          <label data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r30ad8519341416b4-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Revenue Date</label>
          <Input type="date" value={formData.date} onChange={e => handleFieldChange('date', e.target.value)} disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r0c213f3c3da49f78-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' />
        </div>
      </section>

      <section data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r0db1f87d769d40c2-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-re40a4e0a8e0ec498-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Financial Data</h2>

        <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-reb6badf2e98e8267-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          <label data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r4f21b8bf1b3ef6a4-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Amount</label>
          <Input type="number" min="0.01" step="0.01" value={formData.amount} onChange={e => handleFieldChange('amount', e.target.value)} placeholder="0.00" disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-red3ad965bbad4830-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rf7e8f293a0061afa-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          <label data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rda3af8f320016395-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Payment Method</label>
          <Select value={formData.paymentMethod} onValueChange={v => handleFieldChange('paymentMethod', v as RevenuePaymentMethod)} disabled={isSubmitting} required data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r7b1d1e852849b93a-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r8b61a4b3e51b5103-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
              <SelectValue placeholder="Select payment method" data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r811135f0485d9093-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r0eb6248487e8e7b5-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
              {Object.entries(PAYMENT_METHOD_LABELS).map(([value, label], index) => <SelectItem key={value} value={value} data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r69f9a3ee5266b18c-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' data-api-in-loop='1'>
                  {label}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </section>

      <section data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r9003c46009ea33dd-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r412262f61d2518d4-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Additional Documentation</h2>
        
        <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r16abbd6a6ec7351b-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          <label data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r7cf12215a3b13231-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>Revenue Purpose / Notes</label>
          <Textarea value={formData.notes} onChange={e => handleFieldChange('notes', e.target.value)} placeholder="Provide any extended details, reference numbers, or context..." disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r77730aefb8fb9ee0-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic' />
        </div>
      </section>

      <div data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-rb77c7ab1911ca4d0-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
        <Button type="button" variant="outline" onClick={() => RevenueList.navigateTo(router)} disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r21bb4b66c98736a3-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} data-api-unique-id='manualrevenuecreateview-skeleton-with-logic-r8d16b68470f50ec8-s3413970727' data-api-unique-page-name='src/backend/components/ManualRevenueCreateView_skeleton_with_logic'>
          Create Revenue
        </Button>
      </div>
    </form>;
}