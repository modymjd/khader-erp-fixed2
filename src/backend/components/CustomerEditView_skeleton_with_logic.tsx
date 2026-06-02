'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { CustomerEdit, CustomerList } from '@/backend/route-params';
import type { CustomerStatus, CustomerPaymentStatus, CustomerEditInfo } from '@/backend/actions/CustomerEdit';
import { getCustomerEditInfo, updateCustomer, getCustomerCategories } from '@/backend/actions/CustomerEdit';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

// ===== Enums Mapping =====
const STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid'
};

// ===== Types =====
interface FormFields {
  customer_name: string;
  customer_category: string;
  customer_phone: string;
  customer_email: string;
  customer_address: string;
  customer_notes: string;
  customer_status: CustomerStatus;
}
export default function CustomerEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    customerId
  } = CustomerEdit.getParams(searchParams);

  // ===== State =====
  const [isPageLoading, setIsPageLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerEditInfo | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [form, setForm] = useState<FormFields>({
    customer_name: '',
    customer_category: '',
    customer_phone: '',
    customer_email: '',
    customer_address: '',
    customer_notes: '',
    customer_status: 'ACTIVE'
  });

  // ===== Effects =====
  const loadData = useCallback(async (id: string) => {
    try {
      setIsPageLoading(true);
      setIsError(false);
      const [infoResult, categoryResult] = await Promise.all([getCustomerEditInfo({
        customer_id: id
      }), getCustomerCategories()]);
      const data = infoResult.customer;
      setCustomerInfo(data);
      setCategories(categoryResult.categories);
      setForm({
        customer_name: data.customer_name,
        customer_category: data.customer_category ?? '',
        customer_phone: data.customer_phone ?? '',
        customer_email: data.customer_email ?? '',
        customer_address: data.customer_address ?? '',
        customer_notes: data.customer_notes ?? '',
        customer_status: data.customer_status
      });
    } catch (error) {
      setIsError(true);
    } finally {
      setIsPageLoading(false);
    }
  }, []);
  useEffect(() => {
    if (!customerId) {
      CustomerList.navigateTo(router);
      return;
    }
    loadData(customerId);
  }, [customerId, loadData, router]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleDiscard = () => {
    CustomerList.navigateTo(router);
  };
  const handleSave = async () => {
    if (!form.customer_name.trim()) {
      toast.error('Customer Name is required');
      return;
    }
    try {
      setIsSaving(true);
      await updateCustomer({
        customer_id: customerId,
        customer_name: form.customer_name.trim(),
        customer_category: form.customer_category.trim() || null,
        customer_phone: form.customer_phone.trim() || null,
        customer_email: form.customer_email.trim() || null,
        customer_address: form.customer_address.trim() || null,
        customer_notes: form.customer_notes.trim() || null,
        customer_status: form.customer_status
      });
      toast.success('Customer profile updated successfully');

      // Refresh read-only fields (like timestamps) and original form data base
      await loadData(customerId);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to update customer profile');
      }
    } finally {
      setIsSaving(false);
    }
  };

  // ===== Render =====
  if (isPageLoading) {
    return <div data-api-unique-id='customereditview-skeleton-with-logic-r0ec5eaa113b26909-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
        <span data-api-unique-id='customereditview-skeleton-with-logic-r7f16a3d7f3d41968-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Loading customer data...</span>
      </div>;
  }
  if (isError || !customerInfo) {
    return <div data-api-unique-id='customereditview-skeleton-with-logic-ra37fa0524375a933-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
        <h2 data-api-unique-id='customereditview-skeleton-with-logic-rc864f52d8a5fa127-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Error Loading Customer</h2>
        <p data-api-unique-id='customereditview-skeleton-with-logic-r1b7495318268f2dc-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Could not load the requested customer data. It might have been deleted or you lack permissions.</p>
        <Button onClick={handleDiscard} data-api-unique-id='customereditview-skeleton-with-logic-r06e1ea622835fc89-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Return to Customer List</Button>
      </div>;
  }
  return <div data-api-unique-id='customereditview-skeleton-with-logic-r28dd0413464f602b-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
      {/* 1. Global Page Header Context */}
      <header data-api-unique-id='customereditview-skeleton-with-logic-rd673f9a4495c46f3-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
        <div data-api-unique-id='customereditview-skeleton-with-logic-r6a79fa3102c880c7-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
          <h1 data-api-unique-id='customereditview-skeleton-with-logic-r6472a7962d21210f-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Edit Customer Profile</h1>
          <span data-api-unique-id='customereditview-skeleton-with-logic-r49a78d48963d5434-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{customerInfo.customer_code}</span>
          <span data-api-unique-id='customereditview-skeleton-with-logic-rcf44b7b727f1fe23-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{STATUS_LABELS[customerInfo.customer_status]}</span>
        </div>
        <div data-api-unique-id='customereditview-skeleton-with-logic-ra043b5272f409304-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
          <Button variant="outline" disabled={isSaving} onClick={handleDiscard} data-api-unique-id='customereditview-skeleton-with-logic-r080088a4141ff270-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            Discard Changes
          </Button>
          <Button disabled={isSaving} onClick={handleSave} data-api-unique-id='customereditview-skeleton-with-logic-r5962b63667270ba9-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            Save Configurations
          </Button>
        </div>
      </header>

      {/* 2. Main Content Container */}
      <main data-api-unique-id='customereditview-skeleton-with-logic-r8eb2971c01097bb4-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
        {/* Column A: Master Data Form */}
        <section data-api-unique-id='customereditview-skeleton-with-logic-rc3e970a5743872fd-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r3d6afd4a3a5bdf7c-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-r5d4cfd1ad902c01d-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Basic Information</legend>
            <div data-api-unique-id='customereditview-skeleton-with-logic-rd5f78ec92c1bd787-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r5143b8aeabbc3dbf-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Customer Name</Label>
              <Input value={form.customer_name} onChange={e => handleFormFieldChange('customer_name', e.target.value)} disabled={isSaving} placeholder="Enter customer name" data-api-unique-id='customereditview-skeleton-with-logic-rae5c3798eee1cb25-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-ra63bc7dfd060c78c-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-reac3628a1c6ba199-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Category</Label>
              <Select value={form.customer_category} onValueChange={v => handleFormFieldChange('customer_category', v)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-rf24e347efec985c3-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='customereditview-skeleton-with-logic-r63f26880e41daeb1-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                  <SelectValue placeholder="Select or leave empty" data-api-unique-id='customereditview-skeleton-with-logic-rf6231effc00df7fd-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='customereditview-skeleton-with-logic-r11f98950cb150138-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                  {categories.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='customereditview-skeleton-with-logic-r367871eeaef22b15-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categories-${index}-$item`} data-api-map-var-name='cat'>
                      {cat}
                    </SelectItem>)}
                  {/* Provide a dummy explicit value fallback if current selected category is not in list (legacy data scenario) */}
                  {form.customer_category && !categories.includes(form.customer_category) && <SelectItem value={form.customer_category} data-api-unique-id='customereditview-skeleton-with-logic-rcb4f59f73f343795-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                      {form.customer_category}
                    </SelectItem>}
                </SelectContent>
              </Select>
            </div>
          </fieldset>

          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r8728dd640a57f73f-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-r805bd4995eb6f6f5-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Contact Credentials</legend>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r2fa81dee8045df28-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r24b872cea9c82f38-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Phone Number</Label>
              <Input value={form.customer_phone} onChange={e => handleFormFieldChange('customer_phone', e.target.value)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-ra23a9d2a764e9a61-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r89202599920ab277-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r091e3ad3bbd31058-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Email Address</Label>
              <Input type="email" value={form.customer_email} onChange={e => handleFormFieldChange('customer_email', e.target.value)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-r6d536dcf74bbfb88-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r1bd949a73c2b3b57-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-rfcf142322a67a1dc-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Physical Address</legend>
            <div data-api-unique-id='customereditview-skeleton-with-logic-rf10a805816ded43b-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r50f8b40bb4a1eecf-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Address</Label>
              <Textarea value={form.customer_address} onChange={e => handleFormFieldChange('customer_address', e.target.value)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-r1b5d73f09ea95a81-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r925ad752662b7497-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-rbc7212f880373ff2-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Internal Notes</legend>
            <div data-api-unique-id='customereditview-skeleton-with-logic-rd5202c6a84792792-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-rc65f575a41a58d4f-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Notes</Label>
              <Textarea value={form.customer_notes} onChange={e => handleFormFieldChange('customer_notes', e.target.value)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-ra0f316a3fa51b3c7-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
              <p data-api-unique-id='customereditview-skeleton-with-logic-rcf00980a670f09c0-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Strictly for internal ERP users. Not visible on customer invoices.</p>
            </div>
          </fieldset>
        </section>

        {/* Column B: Status Control & Contextual Data */}
        <aside data-api-unique-id='customereditview-skeleton-with-logic-r1e34f54f53dbdb32-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r5c9edd91c49dc3a1-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-ra17c468d459b36f7-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Account State</legend>
            <Label data-api-unique-id='customereditview-skeleton-with-logic-r51b50fbbb589feee-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Customer Status</Label>
            <RadioGroup value={form.customer_status} onValueChange={(v: CustomerStatus) => handleFormFieldChange('customer_status', v)} disabled={isSaving} data-api-unique-id='customereditview-skeleton-with-logic-r9f84efb8eb4a45b6-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <div data-api-unique-id='customereditview-skeleton-with-logic-r52bb1bcac3a17425-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                <RadioGroupItem value="ACTIVE" id="status-active" data-api-unique-id='customereditview-skeleton-with-logic-r7cf623755e989631-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
                <Label htmlFor="status-active" data-api-unique-id='customereditview-skeleton-with-logic-rb6ba6b54db143fc7-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{STATUS_LABELS['ACTIVE']}</Label>
              </div>
              <div data-api-unique-id='customereditview-skeleton-with-logic-r7ec93e83ec0678a4-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                <RadioGroupItem value="INACTIVE" id="status-inactive" data-api-unique-id='customereditview-skeleton-with-logic-r0dbd085774f91eb5-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic' />
                <Label htmlFor="status-inactive" data-api-unique-id='customereditview-skeleton-with-logic-r5a32bf63ffd4a151-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{STATUS_LABELS['INACTIVE']}</Label>
              </div>
            </RadioGroup>
            
            {form.customer_status === 'INACTIVE' && <div data-api-unique-id='customereditview-skeleton-with-logic-rccb02079d566dfd7-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
                <strong data-api-unique-id='customereditview-skeleton-with-logic-r01113b52dde4918a-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Warning:</strong> Setting the status to INACTIVE immediately blocks the creation of new sales orders, but guarantees that all historical orders, payments, and existing debt calculations remain entirely unaffected and preserved.
              </div>}
          </fieldset>

          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-rd48c1000469af9f8-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-r7bdecc5eaf830bb2-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Current Financial Snapshot</legend>
            <p data-api-unique-id='customereditview-skeleton-with-logic-r1749f263cd4b39e1-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Data derived from latest transactions. Non-editable in this module.</p>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r561a71421999909b-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-rc562973518e8a2d0-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Payment Status</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r695e63b8ffe89554-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS[customerInfo.customer_payment_status]}</span>
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r6965201147ed9ed0-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r97dff800228b5f82-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Remaining Balance / Debt</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r6f2fe901c0faa271-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{customerInfo.customer_remaining_balance}</span>
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r3079c635c605740d-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-rd6af4cb6e2a4dd5b-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Total Sales Value</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r51bbfc0ae57efb3c-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{customerInfo.customer_total_sales_value}</span>
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r93806da3ba122bd2-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-rf242608611ab574f-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Total Paid</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r181a4e0527ac3ee3-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{customerInfo.customer_total_paid}</span>
            </div>
          </fieldset>

          <fieldset data-api-unique-id='customereditview-skeleton-with-logic-r7710170309b25bbc-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
            <legend data-api-unique-id='customereditview-skeleton-with-logic-r7481fa8348baf827-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>System Records</legend>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r7acab97ad17e8f7f-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-r98653807ccd0f0e9-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Profile Created At</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r1561885037a2998a-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{new Date(customerInfo.customer_created_at).toLocaleString('en-US')}</span>
            </div>
            <div data-api-unique-id='customereditview-skeleton-with-logic-r28a931c465885d3c-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>
              <Label data-api-unique-id='customereditview-skeleton-with-logic-rb584463263886b8d-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>Last Updated At</Label>
              <span data-api-unique-id='customereditview-skeleton-with-logic-r6f49351ab254308e-s1279023224' data-api-unique-page-name='src/backend/components/CustomerEditView_skeleton_with_logic'>{new Date(customerInfo.customer_updated_at).toLocaleString('en-US')}</span>
            </div>
          </fieldset>
        </aside>
      </main>
    </div>;
}