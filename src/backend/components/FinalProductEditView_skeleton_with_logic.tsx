'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { FinalProductEdit, FinalProductList, FinalProductDetail } from '@/backend/route-params';
import type { FinalProductStatus, GetFinalProductForEditOutput, UpdateFinalProductInput } from '@/backend/actions/FinalProductEdit';
import { getFinalProductForEdit, updateFinalProduct } from '@/backend/actions/FinalProductEdit';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// ===== Enums Mapping =====
const STATUS_LABELS: Record<FinalProductStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued'
};

// ===== State Interfaces =====
interface FormFields {
  finalproduct_productCode: string;
  finalproduct_name: string;
  finalproduct_category: string;
  finalproduct_unitPrice: number;
  finalproduct_lowStockThreshold: number;
  finalproduct_status: FinalProductStatus;
}
interface ReadOnlyFields {
  finalproduct_id: string;
  finalproduct_quantity: number;
  finalproduct_totalValue: number;
  finalproduct_updatedAt: string;
}
export default function FinalProductEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    productId
  } = FinalProductEdit.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<FormFields | null>(null);
  const [readOnlyData, setReadOnlyData] = useState<ReadOnlyFields | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (!productId) {
      FinalProductList.navigateTo(router);
      return;
    }
    let isMounted = true;
    const loadData = async () => {
      try {
        setIsLoading(true);
        const data = await getFinalProductForEdit({
          finalproduct_id: productId
        });
        if (isMounted) {
          setFormData({
            finalproduct_productCode: data.product.finalproduct_productCode,
            finalproduct_name: data.product.finalproduct_name,
            finalproduct_category: data.product.finalproduct_category || '',
            finalproduct_unitPrice: data.product.finalproduct_unitPrice,
            finalproduct_lowStockThreshold: data.product.finalproduct_lowStockThreshold,
            finalproduct_status: data.product.finalproduct_status
          });
          setReadOnlyData({
            finalproduct_id: data.product.finalproduct_id,
            finalproduct_quantity: data.product.finalproduct_quantity,
            finalproduct_totalValue: data.product.finalproduct_totalValue,
            finalproduct_updatedAt: data.product.finalproduct_updatedAt
          });
        }
      } catch (error) {
        if (isMounted) {
          toast.error((error as Error).message || 'Failed to load product data');
          FinalProductList.navigateTo(router);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, [productId, router]);

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => prev ? {
      ...prev,
      [field]: value
    } : null);
  }, []);
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData || !productId) return;
    try {
      setIsSaving(true);
      const payload: UpdateFinalProductInput = {
        finalproduct_id: productId,
        finalproduct_productCode: formData.finalproduct_productCode,
        finalproduct_name: formData.finalproduct_name,
        finalproduct_category: formData.finalproduct_category.trim() !== '' ? formData.finalproduct_category : null,
        finalproduct_unitPrice: Number(formData.finalproduct_unitPrice),
        finalproduct_lowStockThreshold: Number(formData.finalproduct_lowStockThreshold),
        finalproduct_status: formData.finalproduct_status
      };
      await updateFinalProduct(payload);
      toast.success('Product updated');
      FinalProductDetail.navigateToWithId(router, {
        id: productId
      });
    } catch (error) {
      toast.error((error as Error).message || 'Failed to update product');
    } finally {
      setIsSaving(false);
    }
  };
  const handleCancel = useCallback(() => {
    if (productId) {
      FinalProductDetail.navigateToWithId(router, {
        id: productId
      });
    } else {
      FinalProductList.navigateTo(router);
    }
  }, [productId, router]);
  const handleViewHistory = useCallback(() => {
    if (productId) {
      FinalProductDetail.navigateToWithId(router, {
        id: productId
      });
    }
  }, [productId, router]);

  // ===== Memos =====
  const formattedUpdatedAt = useMemo(() => {
    if (!readOnlyData?.finalproduct_updatedAt) return '';
    return new Date(readOnlyData.finalproduct_updatedAt).toLocaleString('en-US');
  }, [readOnlyData?.finalproduct_updatedAt]);

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='finalproducteditview-skeleton-with-logic-ra9cd71f039873ae1-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Loading product data...</div>;
  }
  if (!formData || !readOnlyData) {
    return <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r4ab942d8d88cec20-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>No product data found.</div>;
  }
  return <main data-api-unique-id='finalproducteditview-skeleton-with-logic-r4fdbe4e0ead7e31e-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
      <form onSubmit={handleSave} data-api-unique-id='finalproducteditview-skeleton-with-logic-r8353156b8643b702-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
        <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r0cbd05dde56b16f4-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
          {/* Left Column: Master Data & Configurations */}
          <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r5f1c1250d198efc4-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproducteditview-skeleton-with-logic-r1183bd096f8d3b75-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='finalproducteditview-skeleton-with-logic-r7601b614c5455a96-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='finalproducteditview-skeleton-with-logic-r5468486fad6cc90e-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>General Information</CardTitle>
                <CardDescription data-api-unique-id='finalproducteditview-skeleton-with-logic-rc994052ea6d183d8-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Basic product details and identification.</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='finalproducteditview-skeleton-with-logic-r27e7f3bcc169c269-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r8fc95786033d236c-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label htmlFor="productCode" data-api-unique-id='finalproducteditview-skeleton-with-logic-r6abe33011490d5b7-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Product Code</Label>
                  <Input id="productCode" value={formData.finalproduct_productCode} onChange={e => handleFieldChange('finalproduct_productCode', e.target.value)} required data-api-unique-id='finalproducteditview-skeleton-with-logic-rd1a7af2c348e8415-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-rc7f3c37d65a8ca32-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label htmlFor="productName" data-api-unique-id='finalproducteditview-skeleton-with-logic-r23166e743ac52ddf-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Product Name</Label>
                  <Input id="productName" value={formData.finalproduct_name} onChange={e => handleFieldChange('finalproduct_name', e.target.value)} required data-api-unique-id='finalproducteditview-skeleton-with-logic-r6c42e5ee84f76217-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-rf9db3a9e73647528-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label htmlFor="category" data-api-unique-id='finalproducteditview-skeleton-with-logic-r990c6e3d3f278878-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Category</Label>
                  <Input id="category" value={formData.finalproduct_category} onChange={e => handleFieldChange('finalproduct_category', e.target.value)} placeholder="e.g. Beverages" data-api-unique-id='finalproducteditview-skeleton-with-logic-r8bee85f5b94bbd22-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                </div>
              </CardContent>
            </Card>

            <Card data-api-unique-id='finalproducteditview-skeleton-with-logic-rbc939e5dd5bfb7eb-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='finalproducteditview-skeleton-with-logic-ra95f958f547af94e-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='finalproducteditview-skeleton-with-logic-rea083193f778231d-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Pricing & Valuation</CardTitle>
                <CardDescription data-api-unique-id='finalproducteditview-skeleton-with-logic-rcf8ef4785cbcf7ca-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Financial metrics for the final product.</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='finalproducteditview-skeleton-with-logic-r61b5a647f78d7973-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r0c40139ad6a5fe59-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label htmlFor="unitPrice" data-api-unique-id='finalproducteditview-skeleton-with-logic-rbb8f5d29aad1cbad-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Unit Price</Label>
                  <Input id="unitPrice" type="number" step="0.01" min="0" value={formData.finalproduct_unitPrice} onChange={e => handleFieldChange('finalproduct_unitPrice', Number(e.target.value))} required data-api-unique-id='finalproducteditview-skeleton-with-logic-re04a2502e0f96354-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                </div>
              </CardContent>
            </Card>

            <Card data-api-unique-id='finalproducteditview-skeleton-with-logic-rc3582d55e0509d58-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='finalproducteditview-skeleton-with-logic-r6e021650570cce4d-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='finalproducteditview-skeleton-with-logic-r6675db5a722df656-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Inventory Control</CardTitle>
                <CardDescription data-api-unique-id='finalproducteditview-skeleton-with-logic-r4b2382dca5e998cc-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Threshold updates immediately trigger low-stock re-evaluation.</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='finalproducteditview-skeleton-with-logic-rdbd28d3f5765b442-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-raedb56dae94d8d5f-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label htmlFor="lowStockThreshold" data-api-unique-id='finalproducteditview-skeleton-with-logic-r7a8694b3fe0020e2-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Low Stock Threshold</Label>
                  <Input id="lowStockThreshold" type="number" step="0.001" min="0" value={formData.finalproduct_lowStockThreshold} onChange={e => handleFieldChange('finalproduct_lowStockThreshold', Number(e.target.value))} required data-api-unique-id='finalproducteditview-skeleton-with-logic-r9545886a7a2b373b-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Status Control & Contextual Data */}
          <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r33cb2a3244a91504-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproducteditview-skeleton-with-logic-r400c146bdb9cd7fb-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='finalproducteditview-skeleton-with-logic-redb010c6e33142ae-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='finalproducteditview-skeleton-with-logic-r3df7ad42e07e1601-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Commercial Control</CardTitle>
                <CardDescription data-api-unique-id='finalproducteditview-skeleton-with-logic-r72824f201f577e36-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Lifecycle status impacts sales orders availability.</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='finalproducteditview-skeleton-with-logic-r1a4314c98a716acc-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <Label data-api-unique-id='finalproducteditview-skeleton-with-logic-rf882bcac93ca7da8-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Status</Label>
                <RadioGroup value={formData.finalproduct_status} onValueChange={val => handleFieldChange('finalproduct_status', val as FinalProductStatus)} data-api-unique-id='finalproducteditview-skeleton-with-logic-re7ff521155634246-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-rebfdeba80f5dda01-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                    <RadioGroupItem value="ACTIVE" id="status-active" data-api-unique-id='finalproducteditview-skeleton-with-logic-rb01dd08c56b586ed-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                    <Label htmlFor="status-active" data-api-unique-id='finalproducteditview-skeleton-with-logic-ra5879b1160db811a-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</Label>
                  </div>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r5944cc82fd181a4d-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                    <RadioGroupItem value="INACTIVE" id="status-inactive" data-api-unique-id='finalproducteditview-skeleton-with-logic-r5eccf4a63cc43ef8-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                    <Label htmlFor="status-inactive" data-api-unique-id='finalproducteditview-skeleton-with-logic-r18572db684fa95f6-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</Label>
                  </div>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r999f943caf0f16bc-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                    <RadioGroupItem value="DISCONTINUED" id="status-discontinued" data-api-unique-id='finalproducteditview-skeleton-with-logic-rd26ebd1acd4ea0e5-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic' />
                    <Label htmlFor="status-discontinued" data-api-unique-id='finalproducteditview-skeleton-with-logic-rb78f74de0b534e55-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{STATUS_LABELS.DISCONTINUED}</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card data-api-unique-id='finalproducteditview-skeleton-with-logic-r79eda1b7540fbf63-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='finalproducteditview-skeleton-with-logic-r73a86ad9e5cd4440-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='finalproducteditview-skeleton-with-logic-r741f71ad1d49177c-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>System Controlled Inventory</CardTitle>
                <CardDescription data-api-unique-id='finalproducteditview-skeleton-with-logic-r67fd6165acb787ba-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Quantities are strictly controlled by transactions, not editable here.</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='finalproducteditview-skeleton-with-logic-rf439162aa43c51fa-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r5cdc72ac2004d074-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label data-api-unique-id='finalproducteditview-skeleton-with-logic-r66331a4bcee540a0-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Current Quantity</Label>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r16185f80d9086e02-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{readOnlyData.finalproduct_quantity}</div>
                </div>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-rd86836026a92bff4-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label data-api-unique-id='finalproducteditview-skeleton-with-logic-ra29a13561b816d16-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Total Inventory Value</Label>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r9c714285ebc6777f-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{readOnlyData.finalproduct_totalValue.toFixed(2)}</div>
                </div>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-rbf750966248737c4-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Label data-api-unique-id='finalproducteditview-skeleton-with-logic-r80d55080963e4077-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>Last Updated</Label>
                  <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r2276510031c09fdf-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>{formattedUpdatedAt}</div>
                </div>
                <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r74a2d473408fc7af-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                  <Button type="button" variant="outline" onClick={handleViewHistory} data-api-unique-id='finalproducteditview-skeleton-with-logic-rcd573c2443550662-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
                    View History
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div data-api-unique-id='finalproducteditview-skeleton-with-logic-r9117c82248979446-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
          <Button type="button" variant="secondary" onClick={handleCancel} disabled={isSaving} data-api-unique-id='finalproducteditview-skeleton-with-logic-r45d65a5308b79dc4-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving} data-api-unique-id='finalproducteditview-skeleton-with-logic-rfe5e631a0ff63cad-s3285602739' data-api-unique-page-name='src/backend/components/FinalProductEditView_skeleton_with_logic'>
            {isSaving ? 'Saving...' : 'Save Product'}
          </Button>
        </div>
      </form>
    </main>;
}