'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SupplierEdit, SupplierList } from '@/backend/route-params';
import type { SupplierDetail, UpdateSupplierInput, SupplierStatus } from '@/backend/actions/SupplierEdit';
import { getSupplierDetail, updateSupplier } from '@/backend/actions/SupplierEdit';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== 类型定义 =====
interface FormFields {
  supplier_name: string;
  supplier_status: SupplierStatus;
  supplier_phone: string;
  supplier_email: string;
  supplier_address: string;
  supplier_materialTypes: string[];
  supplier_paymentTerms: string;
  supplier_notes: string;
}
export default function SupplierEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    id
  } = SupplierEdit.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [detailData, setDetailData] = useState<SupplierDetail | null>(null);
  const [formData, setFormData] = useState<FormFields | null>(null);
  const [materialInput, setMaterialInput] = useState<string>('');

  // ===== Effects =====
  useEffect(() => {
    if (!id) {
      toast.error('Supplier ID is required for editing.');
      SupplierList.navigateTo(router);
      return;
    }
    const fetchDetail = async () => {
      try {
        setIsLoading(true);
        const data = await getSupplierDetail({
          supplier_id: id
        });
        setDetailData(data);
        setFormData({
          supplier_name: data.supplier_name,
          supplier_status: data.supplier_status,
          supplier_phone: data.supplier_phone || '',
          supplier_email: data.supplier_email || '',
          supplier_address: data.supplier_address || '',
          supplier_materialTypes: data.supplier_materialTypes || [],
          supplier_paymentTerms: data.supplier_paymentTerms || '',
          supplier_notes: data.supplier_notes || ''
        });
      } catch (error: Error | unknown) {
        const msg = error instanceof Error ? error.message : 'Failed to load supplier details';
        toast.error(msg);
        SupplierList.navigateTo(router);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [id, router]);

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  }, []);
  const handleAddMaterial = useCallback(() => {
    if (materialInput.trim() && formData) {
      if (!formData.supplier_materialTypes.includes(materialInput.trim())) {
        handleFieldChange('supplier_materialTypes', [...formData.supplier_materialTypes, materialInput.trim()]);
      }
      setMaterialInput('');
    }
  }, [materialInput, formData, handleFieldChange]);
  const handleMaterialInputKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddMaterial();
    }
  }, [handleAddMaterial]);
  const handleRemoveMaterial = useCallback((materialToRemove: string) => {
    if (formData) {
      handleFieldChange('supplier_materialTypes', formData.supplier_materialTypes.filter(m => m !== materialToRemove));
    }
  }, [formData, handleFieldChange]);
  const handleSave = async () => {
    if (!formData || !id) return;
    try {
      setIsSaving(true);
      const payload: UpdateSupplierInput = {
        supplier_id: id,
        supplier_name: formData.supplier_name,
        supplier_status: formData.supplier_status,
        supplier_phone: formData.supplier_phone || null,
        supplier_email: formData.supplier_email || null,
        supplier_address: formData.supplier_address || null,
        supplier_materialTypes: formData.supplier_materialTypes,
        supplier_paymentTerms: formData.supplier_paymentTerms || null,
        supplier_notes: formData.supplier_notes || null
      };
      await updateSupplier(payload);
      toast.success('Supplier details updated successfully');
      SupplierList.navigateTo(router);
    } catch (error: Error | unknown) {
      const msg = error instanceof Error ? error.message : 'Failed to save supplier details';
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };
  const handleCancel = () => {
    SupplierList.navigateTo(router);
  };

  // ===== Render =====
  if (isLoading) {
    return <article data-api-unique-id='suppliereditview-skeleton-with-logic-rf96e1ba409dd379e-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
        <section data-api-unique-id='suppliereditview-skeleton-with-logic-r68ec1f3aa12f8c18-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Skeleton data-api-unique-id='suppliereditview-skeleton-with-logic-r08add2d4fed5db63-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='suppliereditview-skeleton-with-logic-r05396c2e6ce9ff56-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='suppliereditview-skeleton-with-logic-rce8f08243bda4a11-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </section>
      </article>;
  }
  if (!formData || !detailData) {
    return null;
  }
  return <article data-api-unique-id='suppliereditview-skeleton-with-logic-rc0d749cd46325f11-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
      {/* Left Column: Editable Form Sections */}
      <section data-api-unique-id='suppliereditview-skeleton-with-logic-r404bcf5658786066-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
        <div data-api-unique-id='suppliereditview-skeleton-with-logic-ra99cbb91d2f9e357-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r78ab67d82f1bac8b-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Supplier Code</Label>
          <Input value={detailData.supplier_code} disabled data-api-unique-id='suppliereditview-skeleton-with-logic-r253753e4168e4623-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r9cef1bb8b3c84907-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-rd26eb20e930f412d-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Supplier Name</Label>
          <Input value={formData.supplier_name} onChange={e => handleFieldChange('supplier_name', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-r3b4aa49c3675ce0e-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r37447b3410109ae3-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r4136ef78fa6f8b66-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Operational Status</Label>
          <RadioGroup value={formData.supplier_status} onValueChange={(val: SupplierStatus) => handleFieldChange('supplier_status', val)} data-api-unique-id='suppliereditview-skeleton-with-logic-r2ffeb6bc5d79f4d4-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
            <div data-api-unique-id='suppliereditview-skeleton-with-logic-r4013fbec11a365aa-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
              <RadioGroupItem value="ACTIVE" id="status-active" data-api-unique-id='suppliereditview-skeleton-with-logic-ra378c419f39373a7-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
              <Label htmlFor="status-active" data-api-unique-id='suppliereditview-skeleton-with-logic-r49b7dd593e463bf5-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</Label>
            </div>
            <div data-api-unique-id='suppliereditview-skeleton-with-logic-r6776b15e96d44a5b-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
              <RadioGroupItem value="INACTIVE" id="status-inactive" data-api-unique-id='suppliereditview-skeleton-with-logic-r2273ed424213bf31-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
              <Label htmlFor="status-inactive" data-api-unique-id='suppliereditview-skeleton-with-logic-r42239c6c3d96b5f6-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</Label>
            </div>
          </RadioGroup>
          {formData.supplier_status === 'INACTIVE' && <p data-api-unique-id='suppliereditview-skeleton-with-logic-rf8879bc133dd7c51-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Warning: Setting supplier status to INACTIVE strictly blocks the creation of new purchase documents.</p>}
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r202502c707c91740-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r6fcc2d453a1d2cb3-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Phone Number</Label>
          <Input type="tel" value={formData.supplier_phone} onChange={e => handleFieldChange('supplier_phone', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-rcf257b98acee646e-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r1e3c76b890a50352-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r7db7269887b59dbd-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Email Address</Label>
          <Input type="email" value={formData.supplier_email} onChange={e => handleFieldChange('supplier_email', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-r727991656665ff61-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r04ecc46042095379-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-rd05e8270c838fe3b-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Physical Address</Label>
          <Textarea value={formData.supplier_address} onChange={e => handleFieldChange('supplier_address', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-rf27000cb15c30286-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r507e759e8eab51ae-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r4c884c60a101c95b-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Supplied Material Types</Label>
          <div data-api-unique-id='suppliereditview-skeleton-with-logic-rfaffe4bd9f5a4d29-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
            <Input value={materialInput} onChange={e => setMaterialInput(e.target.value)} onKeyDown={handleMaterialInputKeyDown} placeholder="Type and press enter to add" data-api-unique-id='suppliereditview-skeleton-with-logic-rd3473006c31d4b97-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
            <Button variant="secondary" onClick={handleAddMaterial} type="button" data-api-unique-id='suppliereditview-skeleton-with-logic-r99b7b2acc7fdda3c-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Add</Button>
          </div>
          <div data-api-unique-id='suppliereditview-skeleton-with-logic-r6c1c53aef7fb29fe-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
            {formData.supplier_materialTypes.map((mat, index) => <Badge key={mat} variant="default" data-api-unique-id='suppliereditview-skeleton-with-logic-r0ee71178a4249adf-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.supplier_materialTypes-${index}-$item`} data-api-map-var-name='mat'>
                {mat}
                <button type="button" onClick={() => handleRemoveMaterial(mat)} data-api-unique-id='suppliereditview-skeleton-with-logic-r0faafa9368df9b56-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' data-api-in-loop='1'>x</button>
              </Badge>)}
          </div>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r2c934c915d8d5d92-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r855ddc2007e4220f-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Payment Terms</Label>
          <Textarea value={formData.supplier_paymentTerms} onChange={e => handleFieldChange('supplier_paymentTerms', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-ra13ac7d60474426e-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-rf265aa33bc0ab606-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r17606cd7cd0ba902-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Internal Notes</Label>
          <Textarea value={formData.supplier_notes} onChange={e => handleFieldChange('supplier_notes', e.target.value)} data-api-unique-id='suppliereditview-skeleton-with-logic-ra58778671bf21314-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic' />
        </div>
      </section>

      {/* Right Column: Contextual & Analytical Data (Read-Only) */}
      <aside data-api-unique-id='suppliereditview-skeleton-with-logic-rb5e295ad17435593-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
        <div data-api-unique-id='suppliereditview-skeleton-with-logic-rc3ad7e77f68d5ee4-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r3de93a96aa94b493-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Outstanding Balance</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-reb5e77b9756ef578-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{detailData.supplier_outstandingBalance}</p>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r70aa82de4d867355-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r277824fb7e2ab9f0-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Delivery Reliability</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-rb23a33004b07aa70-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{detailData.supplier_performanceMetrics?.deliveryReliability ?? 0}%</p>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r634dbce02bfdc8ab-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-ra6e3dda4794bf1b2-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Average Lead Time</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-r4a8ef49e3cd94b5b-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{detailData.supplier_performanceMetrics?.averageLeadTimeDays ?? 0} Days</p>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-rad21dc478dde5b8c-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-rbf4ebfc135bcaa5a-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Return Rate</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-r80750a7e58a2b333-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{detailData.supplier_performanceMetrics?.returnRate ?? 0}%</p>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-r640fd061b6d637d8-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-rf5496a8035fe1a58-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Record Created</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-r209ef5796b6a9da4-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{new Date(detailData.supplier_createdAt).toLocaleString()}</p>
        </div>

        <div data-api-unique-id='suppliereditview-skeleton-with-logic-rede4e6c2d18f7026-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
          <Label data-api-unique-id='suppliereditview-skeleton-with-logic-r2b44f7f87c93accf-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Last Updated</Label>
          <p data-api-unique-id='suppliereditview-skeleton-with-logic-r1112f5b1f896aafc-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>{new Date(detailData.supplier_updatedAt).toLocaleString()}</p>
        </div>
      </aside>

      {/* Actions */}
      <menu data-api-unique-id='suppliereditview-skeleton-with-logic-r004290af417c398d-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>
        <Button variant="outline" onClick={handleCancel} disabled={isSaving} data-api-unique-id='suppliereditview-skeleton-with-logic-r55c966bf9594c0b2-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Cancel</Button>
        <Button onClick={handleSave} disabled={isSaving} data-api-unique-id='suppliereditview-skeleton-with-logic-r7dd0ae2956fa45ad-s1477310801' data-api-unique-page-name='src/backend/components/SupplierEditView_skeleton_with_logic'>Save Changes</Button>
      </menu>
    </article>;
}