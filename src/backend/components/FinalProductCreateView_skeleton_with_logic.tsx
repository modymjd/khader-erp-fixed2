'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FinalProductList } from '@/backend/route-params';
import { createFinalProduct, getFinalProductCategories } from '@/backend/actions/FinalProductCreate';
import type { FinalProductStatus, CreateFinalProductInput } from '@/backend/actions/FinalProductCreate';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ===== Enums Mapping =====
const STATUS_LABELS: Record<FinalProductStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued'
};

// ===== Types =====
interface FormFields {
  code: string;
  name: string;
  category: string;
  status: FinalProductStatus;
  unitPrice: string;
  openingQuantity: string;
  lowStockThreshold: string;
}
export default function FinalProductCreatePage() {
  const router = useRouter();

  // ===== State =====
  const [form, setForm] = useState<FormFields>({
    code: '',
    name: '',
    category: '',
    status: 'ACTIVE',
    unitPrice: '0',
    openingQuantity: '0',
    lowStockThreshold: '0'
  });
  const [categories, setCategories] = useState<string[]>([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    const fetchCategories = async () => {
      try {
        setIsCategoriesLoading(true);
        const data = await getFinalProductCategories();
        if (mounted) {
          setCategories(data.categories);
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load categories');
      } finally {
        if (mounted) {
          setIsCategoriesLoading(false);
        }
      }
    };
    fetchCategories();
    return () => {
      mounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleFormChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleDiscard = useCallback(() => {
    FinalProductList.navigateTo(router);
  }, [router]);
  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error('Product Name is required');
      return;
    }
    const price = Number(form.unitPrice);
    const quantity = Number(form.openingQuantity);
    const threshold = Number(form.lowStockThreshold);
    if (isNaN(price) || price < 0) {
      toast.error('Unit Price must be a valid positive number');
      return;
    }
    if (isNaN(quantity) || quantity < 0) {
      toast.error('Opening Quantity must be a valid positive number');
      return;
    }
    if (isNaN(threshold) || threshold < 0) {
      toast.error('Low-Stock Threshold must be a valid positive number');
      return;
    }
    try {
      setIsSubmitting(true);
      const payload: CreateFinalProductInput = {
        finalproduct_code: form.code.trim() || undefined,
        finalproduct_name: form.name.trim(),
        finalproduct_category: form.category.trim() || undefined,
        finalproduct_status: form.status,
        finalproduct_unitPrice: price,
        finalproduct_openingQuantity: quantity,
        finalproduct_lowStockThreshold: threshold
      };
      await createFinalProduct(payload);
      toast.success('Final product created successfully');
      FinalProductList.navigateTo(router);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create final product');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Derived State (Memoized to prevent unnecessary re-evaluations) =====
  const previewData = useMemo(() => {
    const q = Number(form.openingQuantity) || 0;
    const p = Number(form.unitPrice) || 0;
    const t = Number(form.lowStockThreshold) || 0;
    return {
      quantity: q,
      price: p,
      threshold: t,
      total: q * p
    };
  }, [form.openingQuantity, form.unitPrice, form.lowStockThreshold]);

  // ===== Render =====
  return <section data-api-unique-id='finalproductcreateview-skeleton-with-logic-r3e2b030ba1bbca11-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
      {/* Top Command Axis */}
      <header data-api-unique-id='finalproductcreateview-skeleton-with-logic-rd1108b479e70f330-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
        <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r2c5c46d850b5b59d-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleDiscard} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-rdfc82b3f2b3b1a89-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            Cancel / Discard
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting || isCategoriesLoading} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r0371608d82376e6c-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            {isSubmitting ? 'Committing...' : 'Commit & Initialize'}
          </Button>
        </div>
      </header>

      {/* Main Matrix Container */}
      <article data-api-unique-id='finalproductcreateview-skeleton-with-logic-r6c7b0f42fc1e2acf-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
        
        {/* Left Split: Core Input Matrix */}
        <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-ra3e6b8e72078fa22-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
          {/* Panel A: Product Identification */}
          <fieldset data-api-unique-id='finalproductcreateview-skeleton-with-logic-r6799625dfe9aa3d6-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='finalproductcreateview-skeleton-with-logic-r56f03a76c1c13447-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Product Identification</legend>
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-rbcc1fd142affdcf2-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-r0cd659322bc6048d-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Product Code</Label>
              <Input value={form.code} onChange={e => handleFormChange('code', e.target.value)} placeholder="Auto-generated if blank" disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-raa4ad103feea4e5c-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            </div>
            
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-rb333c8a1c1bae28f-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-racee3bf99d228b3c-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Product Name</Label>
              <Input value={form.name} onChange={e => handleFormChange('name', e.target.value)} placeholder="Enter product name" disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-red02162f6e9f0337-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r0587eb1b0c20ca17-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-r282ddfa73d1ca792-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Category</Label>
              <div style={{
              display: 'flex',
              gap: '8px'
            }} data-api-unique-id='finalproductcreateview-skeleton-with-logic-rf2c04c485609d9ac-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                <Input value={form.category} onChange={e => handleFormChange('category', e.target.value)} placeholder="Type or select" disabled={isSubmitting || isCategoriesLoading} list="category-suggestions" data-api-unique-id='finalproductcreateview-skeleton-with-logic-reb8be4223822636b-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
                <datalist id="category-suggestions" data-api-unique-id='finalproductcreateview-skeleton-with-logic-rc7d578d397de8866-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                  {categories.map((cat, index) => <option key={cat} value={cat} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r99bc305310807c77-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' data-api-in-loop='1' />)}
                </datalist>
              </div>
            </div>

            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r3d1fd500515cb71a-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-r327869a13912900d-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Commercial Status</Label>
              <Select value={form.status} onValueChange={val => handleFormChange('status', val as FinalProductStatus)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r31116a172cd115d6-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='finalproductcreateview-skeleton-with-logic-rac0c6b90e7b57c3c-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Status" data-api-unique-id='finalproductcreateview-skeleton-with-logic-r7a162fc6ed86749e-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='finalproductcreateview-skeleton-with-logic-r9c96d61f4a446b42-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                  {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r3aaeafae3899da07-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      {label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </fieldset>

          <Separator data-api-unique-id='finalproductcreateview-skeleton-with-logic-r33c975fbf1170118-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />

          {/* Panel B: Inventory & Financial Metrics */}
          <fieldset data-api-unique-id='finalproductcreateview-skeleton-with-logic-rc0c16a50e70bacb4-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='finalproductcreateview-skeleton-with-logic-rda4b2cc73d89f323-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Inventory & Financial Metrics</legend>
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-rbcc31540adfd5860-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-ra8f717853439ae0a-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Unit Price</Label>
              <Input type="number" min="0" step="0.01" value={form.unitPrice} onChange={e => handleFormChange('unitPrice', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r1256b72f92cb530c-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r3b9fed208003c43e-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-r173b25a0e778a93d-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Opening Quantity</Label>
              <Input type="number" min="0" step="0.001" value={form.openingQuantity} onChange={e => handleFormChange('openingQuantity', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-rf09c5b3a02d2afb5-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-rc002098156053638-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='finalproductcreateview-skeleton-with-logic-redef6a4e9aa570c3-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Low-Stock Threshold</Label>
              <Input type="number" min="0" step="0.001" value={form.lowStockThreshold} onChange={e => handleFormChange('lowStockThreshold', e.target.value)} disabled={isSubmitting} data-api-unique-id='finalproductcreateview-skeleton-with-logic-r5532588c4245166f-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            </div>
          </fieldset>
        </div>

        {/* Right Split: Valuation & System Impact Preview */}
        <aside data-api-unique-id='finalproductcreateview-skeleton-with-logic-ree83429978d7360b-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
          {/* Panel C: Live Valuation Monitor */}
          <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r2eac19d301d4e662-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='finalproductcreateview-skeleton-with-logic-rb7534f5abe1a20c5-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Financial Preview</h3>
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r51149778e042c45e-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <span data-api-unique-id='finalproductcreateview-skeleton-with-logic-raa14820cab54d718-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Base Price</span>
              <span data-api-unique-id='finalproductcreateview-skeleton-with-logic-r72cb215af9a531e1-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>{previewData.price.toFixed(2)}</span>
            </div>
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r5bfd55be092c9647-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <span data-api-unique-id='finalproductcreateview-skeleton-with-logic-r87127a59c45d8109-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Opening Quantity</span>
              <span data-api-unique-id='finalproductcreateview-skeleton-with-logic-rf97a27c888f29e20-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>{previewData.quantity.toFixed(3)}</span>
            </div>
            <Separator data-api-unique-id='finalproductcreateview-skeleton-with-logic-r3a2250e284bf6f3a-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />
            <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r8eb638fe496f8973-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <strong data-api-unique-id='finalproductcreateview-skeleton-with-logic-rbd329dbf4d3d5f0b-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Total Opening Valuation</strong>
              <strong data-api-unique-id='finalproductcreateview-skeleton-with-logic-r371802caf6191667-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>{previewData.total.toFixed(2)}</strong>
            </div>
          </div>

          <Separator data-api-unique-id='finalproductcreateview-skeleton-with-logic-rf6980933d8f61a00-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic' />

          {/* Panel D: System Operation Log Preview */}
          <div data-api-unique-id='finalproductcreateview-skeleton-with-logic-r99a19c29ef006bb6-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='finalproductcreateview-skeleton-with-logic-rd6d87d405ee2fcc3-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Pending System Actions</h3>
            <ul data-api-unique-id='finalproductcreateview-skeleton-with-logic-r11e3f7ea213fbee8-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
              <li data-api-unique-id='finalproductcreateview-skeleton-with-logic-rb467f81fc2c8fc71-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Create new Master Record in Final Products.</li>
              {previewData.quantity > 0 && <li data-api-unique-id='finalproductcreateview-skeleton-with-logic-rf0026f89b69215f9-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>Generate <code data-api-unique-id='finalproductcreateview-skeleton-with-logic-rd45f1d4ca12689cb-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>OPENING_BALANCE</code> movement log for {previewData.quantity.toFixed(3)} units.</li>}
              <li data-api-unique-id='finalproductcreateview-skeleton-with-logic-r8052aa9c90e429ca-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>
                Flag for <code data-api-unique-id='finalproductcreateview-skeleton-with-logic-r2e6908b6bf2be4ac-s3571700571' data-api-unique-page-name='src/backend/components/FinalProductCreateView_skeleton_with_logic'>LOW_STOCK</code> notification monitoring at threshold {previewData.threshold.toFixed(3)}.
              </li>
            </ul>
          </div>
        </aside>

      </article>
    </section>;
}