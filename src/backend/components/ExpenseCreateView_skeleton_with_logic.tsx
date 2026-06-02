'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ExpenseCreate, ExpenseList } from '@/backend/route-params';
import { getExpenseSubCategoryOptions, createExpense } from '@/backend/actions/ExpenseCreate';
import type { ExpenseCategory, PaymentMethod, CreateExpenseInput } from '@/backend/actions/ExpenseCreate';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// ===== 枚举映射 =====
const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
export default function ExpenseCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const {
    category: urlCategory
  } = useMemo(() => ExpenseCreate.getParams(searchParams), [searchParams]);

  // ===== 默认值推导 =====
  const defaultDate = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }, []);
  const initialCategory: ExpenseCategory = useMemo(() => {
    const validCategories: ExpenseCategory[] = ['RAW_MATERIAL', 'PAYROLL', 'EXTERNAL'];
    if (validCategories.includes(urlCategory as ExpenseCategory)) {
      return urlCategory as ExpenseCategory;
    }
    return 'EXTERNAL'; // Default to external for manual creation
  }, [urlCategory]);

  // ===== State =====
  const [form, setForm] = useState<CreateExpenseInput>({
    expense_category: initialCategory,
    expense_subCategory: '',
    expense_description: '',
    expense_amount: 0,
    expense_paymentMethod: undefined,
    expense_expenseDate: defaultDate,
    expense_notes: ''
  });
  const [subCategories, setSubCategories] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        const data = await getExpenseSubCategoryOptions({
          expense_category: form.expense_category
        });
        setSubCategories(data.expense_subCategories);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load sub-categories');
      }
    };
    fetchSubCategories();
  }, [form.expense_category]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof CreateExpenseInput,>(field: K, value: CreateExpenseInput[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleReset = () => {
    setForm({
      expense_category: initialCategory,
      expense_subCategory: '',
      expense_description: '',
      expense_amount: 0,
      expense_paymentMethod: undefined,
      expense_expenseDate: defaultDate,
      expense_notes: ''
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.expense_amount <= 0) {
      toast.error('Expense amount must be greater than 0');
      return;
    }
    if (!form.expense_description.trim()) {
      toast.error('Description is required');
      return;
    }
    if (!form.expense_expenseDate) {
      toast.error('Expense date is required');
      return;
    }
    setIsSubmitting(true);
    try {
      await createExpense(form);
      toast.success('Expense recorded successfully');
      ExpenseList.navigateTo(router);
    } catch (error: any) {
      toast.error(error.message || 'Failed to record expense');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='expensecreateview-skeleton-with-logic-r940669b6e2633bf1-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
      <article data-api-unique-id='expensecreateview-skeleton-with-logic-r62b2f257e0f09de9-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
        <form onSubmit={handleSubmit} data-api-unique-id='expensecreateview-skeleton-with-logic-r9d8c53fa8458be1b-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
          <fieldset disabled={isSubmitting} data-api-unique-id='expensecreateview-skeleton-with-logic-rb0c66729f763f854-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='expensecreateview-skeleton-with-logic-re16db8080f7cc481-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Classification</legend>
            <div data-api-unique-id='expensecreateview-skeleton-with-logic-r7b2be9af6c4ccf9a-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-re2b93742fe33aae6-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Category</label>
              <Select value={form.expense_category} onValueChange={val => handleFormFieldChange('expense_category', val as ExpenseCategory)} data-api-unique-id='expensecreateview-skeleton-with-logic-r3a466af1b0ada790-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='expensecreateview-skeleton-with-logic-r15edb78f4ab3699e-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                  <SelectValue placeholder="Select category" data-api-unique-id='expensecreateview-skeleton-with-logic-r11b979e03ff02214-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='expensecreateview-skeleton-with-logic-r727c83bcd4b49fed-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                  {(Object.keys(CATEGORY_LABELS) as ExpenseCategory[]).map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='expensecreateview-skeleton-with-logic-r9ad79d4c2f978966-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      {CATEGORY_LABELS[cat]}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='expensecreateview-skeleton-with-logic-rdbf1e55c93ec9e42-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-r78331e1e625c16cb-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Sub-Category</label>
              <Input list="sub-categories-list" placeholder="Select or type new sub-category" value={form.expense_subCategory || ''} onChange={e => handleFormFieldChange('expense_subCategory', e.target.value)} data-api-unique-id='expensecreateview-skeleton-with-logic-r88038a5b39cf447e-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
              <datalist id="sub-categories-list" data-api-unique-id='expensecreateview-skeleton-with-logic-r0d598f56d9f0c64c-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                {subCategories.map((sub, index) => <option key={index} value={sub} data-api-unique-id='expensecreateview-skeleton-with-logic-re578cf980d8b062f-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' data-api-in-loop='1' />)}
              </datalist>
            </div>
          </fieldset>

          <fieldset disabled={isSubmitting} data-api-unique-id='expensecreateview-skeleton-with-logic-rf3b22d170fe6c120-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='expensecreateview-skeleton-with-logic-r7f580e9d0b30edf3-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Financial Data</legend>
            <div data-api-unique-id='expensecreateview-skeleton-with-logic-rf741fb50049061aa-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-r22977917fa0e4c07-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Amount</label>
              <Input type="number" step="0.01" min="0" placeholder="0.00" value={form.expense_amount || ''} onChange={e => handleFormFieldChange('expense_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='expensecreateview-skeleton-with-logic-r3614baaee5f31c3e-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='expensecreateview-skeleton-with-logic-r80f3b37ba275b53d-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-rc097da23af16d8e5-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Payment Method</label>
              <Select value={form.expense_paymentMethod || ''} onValueChange={val => handleFormFieldChange('expense_paymentMethod', val as PaymentMethod)} data-api-unique-id='expensecreateview-skeleton-with-logic-r2f0485b5357ec1ad-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='expensecreateview-skeleton-with-logic-rcd36e6daf5074eb6-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                  <SelectValue placeholder="Select payment method" data-api-unique-id='expensecreateview-skeleton-with-logic-rd02731a77fc3fda1-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='expensecreateview-skeleton-with-logic-r9ec3ddf095776def-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
                  {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} data-api-unique-id='expensecreateview-skeleton-with-logic-re82b3bb3bbde8d34-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      {PAYMENT_METHOD_LABELS[method]}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </fieldset>

          <fieldset disabled={isSubmitting} data-api-unique-id='expensecreateview-skeleton-with-logic-r56cd3c03ecb05216-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='expensecreateview-skeleton-with-logic-r183788a884be85f1-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Chronology & Documentation</legend>
            <div data-api-unique-id='expensecreateview-skeleton-with-logic-rc89c1dc6b7d45d64-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-r5c4eaea18d5c95f1-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Expense Date</label>
              <Input type="date" value={form.expense_expenseDate} onChange={e => handleFormFieldChange('expense_expenseDate', e.target.value)} data-api-unique-id='expensecreateview-skeleton-with-logic-r3a29f608c3d978a5-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='expensecreateview-skeleton-with-logic-raa599c72beae8e0f-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-r52c91785729bf1f3-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Description</label>
              <Textarea placeholder="Public or vendor description" value={form.expense_description} onChange={e => handleFormFieldChange('expense_description', e.target.value)} data-api-unique-id='expensecreateview-skeleton-with-logic-rb4b1c5685f57b71b-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='expensecreateview-skeleton-with-logic-r85327369807c632d-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <label data-api-unique-id='expensecreateview-skeleton-with-logic-r3e3f89b77811189e-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Internal Notes</label>
              <Textarea placeholder="Internal audit or operational notes" value={form.expense_notes || ''} onChange={e => handleFormFieldChange('expense_notes', e.target.value)} data-api-unique-id='expensecreateview-skeleton-with-logic-r86ed1aa7604870a8-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic' />
            </div>
          </fieldset>

          <menu data-api-unique-id='expensecreateview-skeleton-with-logic-rc8f3f3ecf7c04e05-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <Button type="button" variant="outline" onClick={handleReset} disabled={isSubmitting} data-api-unique-id='expensecreateview-skeleton-with-logic-r852d2059804f494b-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              Reset Form
            </Button>
            <Button type="submit" disabled={isSubmitting} data-api-unique-id='expensecreateview-skeleton-with-logic-rb01dd2de3e409582-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              Commit Record
            </Button>
          </menu>
        </form>
      </article>

      <aside data-api-unique-id='expensecreateview-skeleton-with-logic-r5cf0a9f039ffbf32-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
        <Card data-api-unique-id='expensecreateview-skeleton-with-logic-r9b58c10f741354f8-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='expensecreateview-skeleton-with-logic-rd704ee0aa0420d1f-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='expensecreateview-skeleton-with-logic-r80c05d3ff763397b-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Expense Classification Guide</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='expensecreateview-skeleton-with-logic-r8570b59906211116-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            <dl data-api-unique-id='expensecreateview-skeleton-with-logic-rf6101284e97df206-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
              <dt data-api-unique-id='expensecreateview-skeleton-with-logic-rc3926bc265822dca-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>EXTERNAL Rule</dt>
              <dd data-api-unique-id='expensecreateview-skeleton-with-logic-rfbcc506ea661b12c-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Use for manual operational costs like rent, electricity, transportation, and advertising.</dd>
              
              <dt data-api-unique-id='expensecreateview-skeleton-with-logic-r14914ae568c6068e-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>System-Generated Rule</dt>
              <dd data-api-unique-id='expensecreateview-skeleton-with-logic-r158bd17597501fbc-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>RAW_MATERIAL and PAYROLL expenses are typically automated via Purchase and Salary modules. Manual entries here bypass standard workflow linkages.</dd>
            </dl>
          </CardContent>
        </Card>

        <Alert data-api-unique-id='expensecreateview-skeleton-with-logic-r0c4475b9dca6c385-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
          <AlertTitle data-api-unique-id='expensecreateview-skeleton-with-logic-r70ed408bd89e3757-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>Workflow Impact Alert</AlertTitle>
          <AlertDescription data-api-unique-id='expensecreateview-skeleton-with-logic-re65a4084fd28f6e2-s1480373198' data-api-unique-page-name='src/backend/components/ExpenseCreateView_skeleton_with_logic'>
            Saving a manual expense will instantly recalculate live profit metrics and update expense analytics across the platform. Ensure amounts and dates are accurate.
          </AlertDescription>
        </Alert>
      </aside>
    </main>;
}