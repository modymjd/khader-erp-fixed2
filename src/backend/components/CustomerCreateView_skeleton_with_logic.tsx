'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { CustomerList, CustomerDetail } from '@/backend/route-params';
import { createCustomer, getCustomerCategories } from '@/backend/actions/CustomerCreate';
import type { CustomerStatus, CreateCustomerInput } from '@/backend/actions/CustomerCreate';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

// ===== Enum Mappings =====
const STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== Interfaces =====
interface FormFields {
  name: string;
  category: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  status: CustomerStatus;
  openingBalance: string;
}
export default function CustomerCreatePage() {
  const router = useRouter();

  // ===== State =====
  const [formFields, setFormFields] = useState<FormFields>({
    name: '',
    category: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
    status: 'ACTIVE',
    openingBalance: '0'
  });
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== Effects =====
  const fetchCategories = useCallback(async () => {
    try {
      setIsLoadingCategories(true);
      const data = await getCustomerCategories();
      setCategories(data.categories || []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load categories');
    } finally {
      setIsLoadingCategories(false);
    }
  }, []);
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // ===== Handlers =====
  const handleFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleCancel = () => {
    CustomerList.navigateTo(router);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFields.name.trim()) {
      toast.error('Customer name is required');
      return;
    }
    const parsedBalance = parseFloat(formFields.openingBalance);
    if (isNaN(parsedBalance) || parsedBalance < 0) {
      toast.error('Opening balance must be a valid non-negative number');
      return;
    }
    try {
      setIsSubmitting(true);
      const payload: CreateCustomerInput = {
        name: formFields.name.trim(),
        category: formFields.category.trim() || null,
        phone: formFields.phone.trim() || null,
        email: formFields.email.trim() || null,
        address: formFields.address.trim() || null,
        notes: formFields.notes.trim() || null,
        status: formFields.status,
        openingBalance: parsedBalance
      };
      const result = await createCustomer(payload);
      toast.success('Customer created successfully');
      CustomerDetail.navigateToWithCustomerId(router, {
        customerId: result.customer_id
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create customer');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <form onSubmit={handleSubmit} data-api-unique-id='customercreateview-skeleton-with-logic-r13dc9cdce653b4f1-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
      <header data-api-unique-id='customercreateview-skeleton-with-logic-r8bcec5cc9b84e511-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
        <p data-api-unique-id='customercreateview-skeleton-with-logic-rd823e763ab6df986-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Customers &gt; Create New Customer</p>
        <h2 data-api-unique-id='customercreateview-skeleton-with-logic-rf132235b00f5cefe-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Create New Customer</h2>
        <div data-api-unique-id='customercreateview-skeleton-with-logic-r20131744917fa693-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
          <Button type="button" variant="secondary" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-ra5f0dc0567c9100d-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting || isLoadingCategories} data-api-unique-id='customercreateview-skeleton-with-logic-r4a23cc79c7773cfd-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            {isSubmitting ? 'Saving...' : 'Save Customer'}
          </Button>
        </div>
      </header>

      <div data-api-unique-id='customercreateview-skeleton-with-logic-r5aab4d168b9c01f8-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
        {/* Left Column */}
        <section data-api-unique-id='customercreateview-skeleton-with-logic-rccaf2051af84eeb6-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
          <article data-api-unique-id='customercreateview-skeleton-with-logic-r8175c5799ffd0771-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='customercreateview-skeleton-with-logic-r1cd9574402e83c28-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Basic Details</h3>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r4adae680f5e6490f-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <div data-api-unique-id='customercreateview-skeleton-with-logic-r736f44a43aba861b-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <Label htmlFor="customer-name" data-api-unique-id='customercreateview-skeleton-with-logic-r8251c324e155f19c-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Customer Name *</Label>
                <Input id="customer-name" value={formFields.name} onChange={e => handleFieldChange('name', e.target.value)} placeholder="Enter customer name" disabled={isSubmitting} required data-api-unique-id='customercreateview-skeleton-with-logic-rdb5a384e04c4f549-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='customercreateview-skeleton-with-logic-r6d6be35ddd2c8c0a-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <Label htmlFor="customer-category" data-api-unique-id='customercreateview-skeleton-with-logic-rd77b8d66a2ae1fa7-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Customer Category</Label>
                <Select value={formFields.category} onValueChange={value => handleFieldChange('category', value)} disabled={isLoadingCategories || isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-r740bb8c64a348b07-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                  <SelectTrigger id="customer-category" data-api-unique-id='customercreateview-skeleton-with-logic-r5e5d5e34f5a577b0-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                    <SelectValue placeholder={isLoadingCategories ? 'Loading...' : 'Select a category'} data-api-unique-id='customercreateview-skeleton-with-logic-rdb055f12430d174c-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='customercreateview-skeleton-with-logic-r44aca61cdec6d762-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                    {categories.length === 0 ? <SelectItem value="_empty" disabled data-api-unique-id='customercreateview-skeleton-with-logic-rdd67c76edf2fb7aa-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                        No categories found
                      </SelectItem> : categories.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='customercreateview-skeleton-with-logic-r3eb71bd05b41bdee-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categories-${index}-$item`} data-api-map-var-name='cat'>
                          {cat}
                        </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div data-api-unique-id='customercreateview-skeleton-with-logic-rdd1ee045a53a5206-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <Label htmlFor="customer-phone" data-api-unique-id='customercreateview-skeleton-with-logic-r5ed3d6b412436664-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Phone Number</Label>
                <Input id="customer-phone" type="tel" value={formFields.phone} onChange={e => handleFieldChange('phone', e.target.value)} placeholder="Enter phone number" disabled={isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-ra15088090350afc4-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='customercreateview-skeleton-with-logic-r4b3db2b6e07d6e75-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <Label htmlFor="customer-email" data-api-unique-id='customercreateview-skeleton-with-logic-r7667b8f349ceb53a-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Email Address</Label>
                <Input id="customer-email" type="email" value={formFields.email} onChange={e => handleFieldChange('email', e.target.value)} placeholder="Enter email address" disabled={isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-r9f2f8a3e1991a83e-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
              </div>
            </div>
          </article>

          <article data-api-unique-id='customercreateview-skeleton-with-logic-r1f30595239f0034f-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='customercreateview-skeleton-with-logic-rd78c56c3242331a9-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Address Information</h3>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r74ebf170de8a364a-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <Label htmlFor="customer-address" data-api-unique-id='customercreateview-skeleton-with-logic-r80dad812b6d82538-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Physical Address</Label>
              <Textarea id="customer-address" value={formFields.address} onChange={e => handleFieldChange('address', e.target.value)} placeholder="Enter complete physical address" disabled={isSubmitting} rows={3} data-api-unique-id='customercreateview-skeleton-with-logic-ra79e5dac0f7be9a5-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
            </div>
          </article>

          <article data-api-unique-id='customercreateview-skeleton-with-logic-rfd8f82a56b9a3d1c-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='customercreateview-skeleton-with-logic-r0027e88e562bb9c6-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Internal Notes</h3>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r1668a5a501d9b809-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <Label htmlFor="customer-notes" data-api-unique-id='customercreateview-skeleton-with-logic-r8645d48e57b85a31-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Notes</Label>
              <Textarea id="customer-notes" value={formFields.notes} onChange={e => handleFieldChange('notes', e.target.value)} placeholder="Enter any internal notes or sales references" disabled={isSubmitting} rows={4} data-api-unique-id='customercreateview-skeleton-with-logic-r8b261a84da2416f1-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
            </div>
          </article>
        </section>

        {/* Right Column */}
        <aside data-api-unique-id='customercreateview-skeleton-with-logic-r483bae6d29f9fd77-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
          <article data-api-unique-id='customercreateview-skeleton-with-logic-r62150fb86c74864d-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='customercreateview-skeleton-with-logic-r9ef4ae37c42002e9-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>System Status</h3>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r0327988327b2d6b1-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <Label htmlFor="customer-status" data-api-unique-id='customercreateview-skeleton-with-logic-r2537062806f13cd6-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Account Status</Label>
              <Select value={formFields.status} onValueChange={(value: CustomerStatus) => handleFieldChange('status', value)} disabled={isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-r5fa21b7bbc7e1526-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <SelectTrigger id="customer-status" data-api-unique-id='customercreateview-skeleton-with-logic-r0fafca8562902b9d-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                  <SelectValue placeholder="Select status" data-api-unique-id='customercreateview-skeleton-with-logic-ra84a396d7a525766-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customercreateview-skeleton-with-logic-rf5b16cc9f0c1607a-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                  <SelectItem value="ACTIVE" data-api-unique-id='customercreateview-skeleton-with-logic-ra6f16fb2fcc8680f-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</SelectItem>
                  <SelectItem value="INACTIVE" data-api-unique-id='customercreateview-skeleton-with-logic-r1df8ed728e439c7b-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r85c9c1d6ac5deffd-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <p data-api-unique-id='customercreateview-skeleton-with-logic-rd21e64e635d1e378-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                Note: INACTIVE customers remain searchable in the system but cannot be assigned to new sales orders.
              </p>
            </div>
          </article>

          <article data-api-unique-id='customercreateview-skeleton-with-logic-rca224877ecbf8114-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='customercreateview-skeleton-with-logic-r8d547ca50b53b83e-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Opening Financial State</h3>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-r2b8005e8e37526d3-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <p data-api-unique-id='customercreateview-skeleton-with-logic-r3bde28fa1eba8354-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
                <strong data-api-unique-id='customercreateview-skeleton-with-logic-r6eba1671a6b9ff04-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Credit Overview Note:</strong> Saving will create a customer master record with zero opening debt
                unless an opening balance is explicitly entered below.
              </p>
            </div>
            <div data-api-unique-id='customercreateview-skeleton-with-logic-rb5b9d895aba9a53e-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>
              <Label htmlFor="customer-balance" data-api-unique-id='customercreateview-skeleton-with-logic-r7f8dd8d1f5695941-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic'>Opening Balance</Label>
              <Input id="customer-balance" type="number" step="0.01" min="0" value={formFields.openingBalance} onChange={e => handleFieldChange('openingBalance', e.target.value)} placeholder="0.00" disabled={isSubmitting} data-api-unique-id='customercreateview-skeleton-with-logic-r8e82ffa666eb1e8f-s45846743' data-api-unique-page-name='src/backend/components/CustomerCreateView_skeleton_with_logic' />
            </div>
          </article>
        </aside>
      </div>
    </form>;
}