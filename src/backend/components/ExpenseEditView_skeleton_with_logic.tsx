'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { ExpenseEdit, ExpenseList } from '@/backend/route-params';
import type { ExpenseDetailData, UpdateExpenseInput, ExpenseCategory, ExpenseSourceType, PaymentMethod } from '@/backend/actions/ExpenseEdit';
import { getExpenseDetail, updateExpense } from '@/backend/actions/ExpenseEdit';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';

// ===== Enums Mappings =====
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const EXPENSE_SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
export default function ExpenseEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => ExpenseEdit.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [expense, setExpense] = useState<ExpenseDetailData | null>(null);
  const [formData, setFormData] = useState<UpdateExpenseInput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (!routeParams.expenseId) {
      ExpenseList.navigateTo(router);
      return;
    }
    let isMounted = true;
    const fetchExpense = async () => {
      try {
        setLoading(true);
        const data = await getExpenseDetail({
          expenseId: routeParams.expenseId
        });
        if (isMounted) {
          setExpense(data);
          setFormData({
            expense_id: data.expense_id,
            expense_category: data.expense_category,
            expense_subCategory: data.expense_subCategory,
            expense_amount: data.expense_amount,
            expense_paymentMethod: data.expense_paymentMethod,
            expense_date: data.expense_date.split('T')[0],
            // Extract YYYY-MM-DD for input type="date"
            expense_description: data.expense_description,
            expense_notes: data.expense_notes
          });
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load expense details');
        ExpenseList.navigateTo(router);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchExpense();
    return () => {
      isMounted = false;
    };
  }, [routeParams.expenseId, router]);

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof UpdateExpenseInput,>(field: K, value: UpdateExpenseInput[K]) => {
    setFormData(prev => prev ? {
      ...prev,
      [field]: value
    } : null);
  }, []);
  const handleCancel = useCallback(() => {
    ExpenseList.navigateTo(router);
  }, [router]);
  const handleSaveChanges = useCallback(async () => {
    if (!formData) return;
    try {
      setSubmitting(true);

      // Ensure date is properly formatted back to ISO string if needed by backend, 
      // though the action accepts the string and constructs new Date().
      // Passing 'YYYY-MM-DD' is valid.
      const payload: UpdateExpenseInput = {
        ...formData,
        expense_subCategory: formData.expense_subCategory || null,
        expense_notes: formData.expense_notes || null
      };
      await updateExpense(payload);
      toast.success('Expense updated successfully');

      // Refresh data
      const updatedData = await getExpenseDetail({
        expenseId: formData.expense_id
      });
      setExpense(updatedData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update expense');
    } finally {
      setSubmitting(false);
    }
  }, [formData]);

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='expenseeditview-skeleton-with-logic-r948918c6e8ed2050-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Loading expense details...</div>;
  }
  if (!expense || !formData) {
    return <div data-api-unique-id='expenseeditview-skeleton-with-logic-r59c64ac8e73ff6d6-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Expense not found.</div>;
  }
  const isSystemGenerated = expense.expense_sourceType !== 'MANUAL';
  const isEditable = !isSystemGenerated;
  return <article data-api-unique-id='expenseeditview-skeleton-with-logic-r1834b5918b50daf9-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
      {/* System-Generated Alert */}
      {isSystemGenerated && <Alert variant="destructive" data-api-unique-id='expenseeditview-skeleton-with-logic-r8132498fbe3007ff-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
          <AlertTitle data-api-unique-id='expenseeditview-skeleton-with-logic-rb9774367feb2ff81-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>System Generated Record</AlertTitle>
          <AlertDescription data-api-unique-id='expenseeditview-skeleton-with-logic-r49d0f11ef41b5281-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            This expense is system-generated ({EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}) and read-only. Modifications must be made at the source.
          </AlertDescription>
        </Alert>}

      <section data-api-unique-id='expenseeditview-skeleton-with-logic-r26ce78f56771b15a-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
        {/* Left Column: Editable Form */}
        <div data-api-unique-id='expenseeditview-skeleton-with-logic-r512fcd2feb382b51-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
          <fieldset disabled={!isEditable} data-api-unique-id='expenseeditview-skeleton-with-logic-r1185fca4f297fc1e-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            <legend data-api-unique-id='expenseeditview-skeleton-with-logic-rdbb6999346b30f83-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Classification</legend>
            
            <div data-api-unique-id='expenseeditview-skeleton-with-logic-rd451a5d98f3d9a95-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-r26ef5673028d6312-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Expense Category</Label>
              <Select disabled={!isEditable} value={formData.expense_category} onValueChange={val => handleFieldChange('expense_category', val as ExpenseCategory)} data-api-unique-id='expenseeditview-skeleton-with-logic-rf25ae2350af1a2fc-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='expenseeditview-skeleton-with-logic-r774c823bc333665a-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                  <SelectValue placeholder="Select category" data-api-unique-id='expenseeditview-skeleton-with-logic-r53b2b6ca3eae86c8-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='expenseeditview-skeleton-with-logic-ra04a4e2755a39962-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                  {Object.entries(EXPENSE_CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='expenseeditview-skeleton-with-logic-r35d74f4f462659cf-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='expenseeditview-skeleton-with-logic-rac37cd90a61476e7-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-r6387fe96da9e5787-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Sub-Category</Label>
              <Input type="text" disabled={!isEditable} value={formData.expense_subCategory || ''} onChange={e => handleFieldChange('expense_subCategory', e.target.value)} placeholder="Optional sub-category" data-api-unique-id='expenseeditview-skeleton-with-logic-r7f78d3dde9e04c3f-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset disabled={!isEditable} data-api-unique-id='expenseeditview-skeleton-with-logic-r602c84179985e679-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            <legend data-api-unique-id='expenseeditview-skeleton-with-logic-rd90470b0e0c63d32-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Transaction Details</legend>
            
            <div data-api-unique-id='expenseeditview-skeleton-with-logic-ra67aae7e02367fd9-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-r89c67d794c89a80f-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Amount</Label>
              <Input type="number" step="0.01" min="0" disabled={!isEditable} value={formData.expense_amount} onChange={e => handleFieldChange('expense_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='expenseeditview-skeleton-with-logic-re00601db78a869d5-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='expenseeditview-skeleton-with-logic-rb839a9fb20d8c5b7-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-ree947d565ff1ebe4-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Payment Method</Label>
              <Select disabled={!isEditable} value={formData.expense_paymentMethod || ''} onValueChange={val => handleFieldChange('expense_paymentMethod', val ? val as PaymentMethod : null)} data-api-unique-id='expenseeditview-skeleton-with-logic-r390e7592bd0d13fd-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='expenseeditview-skeleton-with-logic-rf89602ffe7466c29-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                  <SelectValue placeholder="Select payment method" data-api-unique-id='expenseeditview-skeleton-with-logic-ra3a6ff421e07dc54-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='expenseeditview-skeleton-with-logic-r3ef8493d2ca40ecd-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
                  {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='expenseeditview-skeleton-with-logic-r74a476660f93886f-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='expenseeditview-skeleton-with-logic-rbc44de7eb573825c-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-rb04d72013c9ca176-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Expense Date</Label>
              <Input type="date" disabled={!isEditable} value={formData.expense_date} onChange={e => handleFieldChange('expense_date', e.target.value)} data-api-unique-id='expenseeditview-skeleton-with-logic-re73672e0429306ec-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset disabled={!isEditable} data-api-unique-id='expenseeditview-skeleton-with-logic-r104ed26ccb4d05df-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            <legend data-api-unique-id='expenseeditview-skeleton-with-logic-re81eb55a005ea685-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Description & Notes</legend>
            
            <div data-api-unique-id='expenseeditview-skeleton-with-logic-rf9a7f541f74f3775-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-r657c635d5ebfb523-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Description</Label>
              <Textarea disabled={!isEditable} value={formData.expense_description} onChange={e => handleFieldChange('expense_description', e.target.value)} placeholder="Required description" required data-api-unique-id='expenseeditview-skeleton-with-logic-r8fe201cedf4301c0-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='expenseeditview-skeleton-with-logic-r29ddae391af932fb-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <Label data-api-unique-id='expenseeditview-skeleton-with-logic-r0831fd203db1c576-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Internal Notes</Label>
              <Textarea disabled={!isEditable} value={formData.expense_notes || ''} onChange={e => handleFieldChange('expense_notes', e.target.value)} placeholder="Optional notes" data-api-unique-id='expenseeditview-skeleton-with-logic-rd8d27176d4e61694-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic' />
            </div>
          </fieldset>
        </div>

        {/* Right Column: Metadata & Audit */}
        <aside data-api-unique-id='expenseeditview-skeleton-with-logic-r3f96625f890c064f-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
          <section data-api-unique-id='expenseeditview-skeleton-with-logic-rb0e1e0c82f8eb8c2-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='expenseeditview-skeleton-with-logic-r96c8bfc05caafbc2-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>System Properties</h2>
            <dl data-api-unique-id='expenseeditview-skeleton-with-logic-r1f74393e51e77e7d-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r25f9034808d3e7cc-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Expense Code</dt>
              <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r6303192be1188a88-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{expense.expense_code}</dd>
              
              <dt data-api-unique-id='expenseeditview-skeleton-with-logic-re622e2576097c893-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Source Type</dt>
              <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r226db99c33a5e445-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}</dd>
              
              {expense.expense_purchaseId && <>
                  <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r99294cc2e0e4d8c5-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Linked Source ID (Purchase)</dt>
                  <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r0f22b8585de282f8-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{expense.expense_purchaseId}</dd>
                </>}
              {expense.expense_salaryPaymentId && <>
                  <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r0755777fbdda8763-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Linked Source ID (Salary)</dt>
                  <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r694ad1d2f4d14f79-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{expense.expense_salaryPaymentId}</dd>
                </>}
            </dl>
          </section>

          <section data-api-unique-id='expenseeditview-skeleton-with-logic-r23db2220a1eff362-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='expenseeditview-skeleton-with-logic-ra187ece1477dedee-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Audit History</h2>
            <dl data-api-unique-id='expenseeditview-skeleton-with-logic-r8d6c3e9333b6ba46-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
              <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r672565b647731e29-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Created By</dt>
              <dd data-api-unique-id='expenseeditview-skeleton-with-logic-rb8a4a43f6c81f627-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{expense.created_by_name || 'System'}</dd>
              
              <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r373d1c80a2ea321e-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Created At</dt>
              <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r65aaee9df8376e1b-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{new Date(expense.created_at).toLocaleString()}</dd>
              
              <dt data-api-unique-id='expenseeditview-skeleton-with-logic-r1d04ff2c4a69d90e-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>Last Updated</dt>
              <dd data-api-unique-id='expenseeditview-skeleton-with-logic-r5d5739fc04d072ba-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>{new Date(expense.updated_at).toLocaleString()}</dd>
            </dl>
          </section>
        </aside>
      </section>

      {/* Action Buttons */}
      <footer data-api-unique-id='expenseeditview-skeleton-with-logic-rdee3fcdb57046619-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
        <Button variant="outline" onClick={handleCancel} disabled={submitting} data-api-unique-id='expenseeditview-skeleton-with-logic-re373e38fc670bf74-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
          Cancel
        </Button>
        {isEditable && <Button onClick={handleSaveChanges} disabled={submitting || !formData.expense_description} data-api-unique-id='expenseeditview-skeleton-with-logic-r6b08f2459dbd2d45-s2736822327' data-api-unique-page-name='src/backend/components/ExpenseEditView_skeleton_with_logic'>
            {submitting ? 'Saving...' : 'Save Changes'}
          </Button>}
      </footer>
    </article>;
}