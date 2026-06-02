'use client';

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { SupplierCreate, SupplierList, SupplierDetail } from '@/backend/route-params';
import type { SupplierStatus, CreateSupplierInput } from '@/backend/actions/SupplierCreate';
import { createSupplier } from '@/backend/actions/SupplierCreate';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== State 接口 =====
type SupplierFormState = Omit<CreateSupplierInput, 'supplier_materialTypes'>;
export default function SupplierCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 解析页面入参
  const {
    status: initialStatusParam
  } = useMemo(() => SupplierCreate.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [formData, setFormData] = useState<SupplierFormState>(() => ({
    supplier_name: '',
    supplier_phone: '',
    supplier_email: '',
    supplier_address: '',
    supplier_paymentTerms: '',
    supplier_status: (initialStatusParam === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE') as SupplierStatus,
    supplier_notes: ''
  }));
  const [materialTypes, setMaterialTypes] = useState<string[]>([]);
  const [materialInput, setMaterialInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof SupplierFormState,>(field: K, value: SupplierFormState[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleAddMaterial = useCallback((e?: React.MouseEvent | React.KeyboardEvent) => {
    e?.preventDefault();
    const trimmed = materialInput.trim();
    if (trimmed && !materialTypes.includes(trimmed)) {
      setMaterialTypes(prev => [...prev, trimmed]);
    }
    setMaterialInput('');
  }, [materialInput, materialTypes]);
  const handleMaterialKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddMaterial(e);
    }
  }, [handleAddMaterial]);
  const handleRemoveMaterial = useCallback((material: string) => {
    setMaterialTypes(prev => prev.filter(m => m !== material));
  }, []);
  const handleCancel = useCallback(() => {
    SupplierList.navigateTo(router);
  }, [router]);
  const handleSave = useCallback(async () => {
    if (!formData.supplier_name.trim()) {
      toast.error("Supplier name is required.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: CreateSupplierInput = {
        ...formData,
        supplier_materialTypes: materialTypes
      };
      const result = await createSupplier(payload);
      toast.success("Supplier created successfully.");
      SupplierDetail.navigateToWithSupplierId(router, {
        supplierId: result.supplier_id
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("An unexpected error occurred.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, materialTypes, router]);

  // ===== Render =====
  return <main data-api-unique-id='suppliercreateview-skeleton-with-logic-rae8e63ba96936cc1-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
      <header data-api-unique-id='suppliercreateview-skeleton-with-logic-r1b966f4caf59c3c1-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
        <Button variant="outline" disabled={isSubmitting} onClick={handleCancel} data-api-unique-id='suppliercreateview-skeleton-with-logic-rf1363b0d172525e2-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
          Cancel
        </Button>
        <Button disabled={isSubmitting} onClick={handleSave} data-api-unique-id='suppliercreateview-skeleton-with-logic-r40dbdaea4657ef0c-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
          Save Supplier
        </Button>
      </header>

      <article data-api-unique-id='suppliercreateview-skeleton-with-logic-r78b6aedddf76e196-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
        <section data-api-unique-id='suppliercreateview-skeleton-with-logic-rbbd3f4f7077161bd-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
          <Card data-api-unique-id='suppliercreateview-skeleton-with-logic-r118ce383fd047c77-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='suppliercreateview-skeleton-with-logic-re6707bd7e1d1b852-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='suppliercreateview-skeleton-with-logic-r5c4018c1f2614349-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Supplier Details</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='suppliercreateview-skeleton-with-logic-r480e3a8d686504b2-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r9cc4c318f278dc89-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="supplier_name" data-api-unique-id='suppliercreateview-skeleton-with-logic-r920331bd445b97e1-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Supplier Name *</Label>
                <Input id="supplier_name" value={formData.supplier_name} onChange={e => handleFormFieldChange('supplier_name', e.target.value)} placeholder="Enter supplier name" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-re7ac97f09d2015d4-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r589b4d1e9ffd5d9b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="supplier_phone" data-api-unique-id='suppliercreateview-skeleton-with-logic-r1b8269ae51b8ef91-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Phone Number</Label>
                <Input id="supplier_phone" value={formData.supplier_phone || ''} onChange={e => handleFormFieldChange('supplier_phone', e.target.value)} placeholder="Enter phone number" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r82c4f3705dfbd4ef-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r3c2acbcaf9ec1335-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="supplier_email" data-api-unique-id='suppliercreateview-skeleton-with-logic-r07f685330610124a-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Email Address</Label>
                <Input id="supplier_email" type="email" value={formData.supplier_email || ''} onChange={e => handleFormFieldChange('supplier_email', e.target.value)} placeholder="Enter email address" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r2d0e1ae350f25a19-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r8dbb43e1302246ef-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="supplier_address" data-api-unique-id='suppliercreateview-skeleton-with-logic-rf974802fe5d1c417-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Physical Address</Label>
                <Textarea id="supplier_address" value={formData.supplier_address || ''} onChange={e => handleFormFieldChange('supplier_address', e.target.value)} placeholder="Enter full physical address" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r2f0d9809e452fa85-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          <Card data-api-unique-id='suppliercreateview-skeleton-with-logic-r38dc9ee054b47528-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='suppliercreateview-skeleton-with-logic-r5b1a394d93a97630-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='suppliercreateview-skeleton-with-logic-r6d81cdcdfb25b4b9-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Supply Profile</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='suppliercreateview-skeleton-with-logic-rad933dab3d0568ac-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r3c11572c89cffc0a-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="material_input" data-api-unique-id='suppliercreateview-skeleton-with-logic-r2724bd887dc4a125-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Supplied Material Types</Label>
                <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r53605962821d31f9-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                  <Input id="material_input" value={materialInput} onChange={e => setMaterialInput(e.target.value)} onKeyDown={handleMaterialKeyDown} placeholder="Type material and press Enter" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r363cb7ca802a4abe-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
                  <Button type="button" variant="secondary" onClick={handleAddMaterial} disabled={!materialInput.trim() || isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-rd87536e65654aad5-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                    Add
                  </Button>
                </div>
                <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r2bc90ea1bf56cc82-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                  {materialTypes.length === 0 ? <span data-api-unique-id='suppliercreateview-skeleton-with-logic-r72be4285f41e74ee-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>No materials added yet.</span> : materialTypes.map((material, index) => <Badge key={material} variant="default" onClick={() => !isSubmitting && handleRemoveMaterial(material)} data-api-unique-id='suppliercreateview-skeleton-with-logic-r89577eac8359e39e-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialTypes-${index}-$item`} data-api-map-var-name='material'>
                        {material} &times;
                      </Badge>)}
                </div>
              </div>

              <div data-api-unique-id='suppliercreateview-skeleton-with-logic-rc38df4110ddbda8d-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <Label htmlFor="supplier_paymentTerms" data-api-unique-id='suppliercreateview-skeleton-with-logic-r867181dacc16a16b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Payment Terms</Label>
                <Textarea id="supplier_paymentTerms" value={formData.supplier_paymentTerms || ''} onChange={e => handleFormFieldChange('supplier_paymentTerms', e.target.value)} placeholder="e.g., Net 30, Due on receipt" disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r465a84f6e3a5d6c4-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>
        </section>

        <aside data-api-unique-id='suppliercreateview-skeleton-with-logic-rad5134d6d7c95cfb-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
          <Card data-api-unique-id='suppliercreateview-skeleton-with-logic-r1896c4d252051071-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='suppliercreateview-skeleton-with-logic-r9dddfdac2d268cd0-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='suppliercreateview-skeleton-with-logic-r649242520c17a39a-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>System Status</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='suppliercreateview-skeleton-with-logic-r494d55ee45cda085-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <RadioGroup value={formData.supplier_status} onValueChange={val => handleFormFieldChange('supplier_status', val as SupplierStatus)} disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-r7dc43e11e04b5a4b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                <div data-api-unique-id='suppliercreateview-skeleton-with-logic-r0d0100fc824be41c-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                  <RadioGroupItem value="ACTIVE" id="status_active" data-api-unique-id='suppliercreateview-skeleton-with-logic-rcd9c3b3a2a93d61b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
                  <Label htmlFor="status_active" data-api-unique-id='suppliercreateview-skeleton-with-logic-r4bb049eced698bab-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</Label>
                </div>
                <div data-api-unique-id='suppliercreateview-skeleton-with-logic-rb9a88aac1a3220db-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
                  <RadioGroupItem value="INACTIVE" id="status_inactive" data-api-unique-id='suppliercreateview-skeleton-with-logic-re0962e21487b27b6-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
                  <Label htmlFor="status_inactive" data-api-unique-id='suppliercreateview-skeleton-with-logic-r08383271b89e2425-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          <Card data-api-unique-id='suppliercreateview-skeleton-with-logic-r5f84c036f603501f-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='suppliercreateview-skeleton-with-logic-r44c073f1960d293b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='suppliercreateview-skeleton-with-logic-rf0b617c12cf76253-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>Internal Notes</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='suppliercreateview-skeleton-with-logic-rb0232efd797800fc-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic'>
              <Textarea id="supplier_notes" value={formData.supplier_notes || ''} onChange={e => handleFormFieldChange('supplier_notes', e.target.value)} placeholder="Add any internal administrative notes here..." disabled={isSubmitting} data-api-unique-id='suppliercreateview-skeleton-with-logic-ra4aa1bca6fe66c3b-s2823313449' data-api-unique-page-name='src/backend/components/SupplierCreateView_skeleton_with_logic' />
            </CardContent>
          </Card>
        </aside>
      </article>
    </main>;
}