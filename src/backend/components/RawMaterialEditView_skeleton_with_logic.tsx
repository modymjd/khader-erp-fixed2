'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RawMaterialEdit, RawMaterialList, RawMaterialDetail } from '@/backend/route-params';
import type { RawMaterialEditDetail, SupplierOption, UIStockStatus } from '@/backend/actions/RawMaterialEdit';
import { getRawMaterialEditDetail, getActiveSuppliers, updateRawMaterial } from '@/backend/actions/RawMaterialEdit';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

// ===== 枚举映射 =====
const STOCK_STATUS_LABELS: Record<UIStockStatus, string> = {
  NORMAL: 'Normal',
  LOW_STOCK: 'Low Stock'
};

// Default options for string-based fields that act as dropdowns
const MATERIAL_TYPES = ['Raw Material', 'Packaging', 'Chemical', 'Component', 'Other'];
const MEASUREMENT_UNITS = ['kg', 'liters', 'units', 'meters', 'pieces'];
const EMPTY_SUPPLIER_VALUE = "NONE";

// ===== Types =====
interface FormFields {
  name: string;
  materialType: string;
  measurementUnit: string;
  unitPrice: number;
  lowStockThreshold: number;
  supplierId: string;
}
export default function RawMaterialEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    id
  } = useMemo(() => RawMaterialEdit.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [detailData, setDetailData] = useState<RawMaterialEditDetail | null>(null);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [formData, setFormData] = useState<FormFields | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (!id) {
      toast.error('Material ID is required');
      RawMaterialList.navigateTo(router);
      return;
    }
    let isMounted = true;
    const loadData = async () => {
      try {
        setLoading(true);
        const [detailRes, suppliersRes] = await Promise.all([getRawMaterialEditDetail({
          id
        }), getActiveSuppliers()]);
        if (isMounted) {
          setDetailData(detailRes.detail);
          setSuppliers(suppliersRes.list);
          setFormData({
            name: detailRes.detail.name,
            materialType: detailRes.detail.materialType,
            measurementUnit: detailRes.detail.measurementUnit,
            unitPrice: detailRes.detail.unitPrice,
            lowStockThreshold: detailRes.detail.lowStockThreshold,
            supplierId: detailRes.detail.supplierId || EMPTY_SUPPLIER_VALUE
          });
        }
      } catch (error) {
        toast.error('Failed to load material data');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, [id, router]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !formData) return;
    try {
      setSaving(true);
      await updateRawMaterial({
        id,
        name: formData.name,
        materialType: formData.materialType,
        measurementUnit: formData.measurementUnit,
        unitPrice: formData.unitPrice,
        lowStockThreshold: formData.lowStockThreshold,
        supplierId: formData.supplierId === EMPTY_SUPPLIER_VALUE ? null : formData.supplierId
      });
      toast.success('Material updated successfully');
      router.back();
    } catch (error) {
      toast.error('Failed to update material');
    } finally {
      setSaving(false);
    }
  };
  if (loading || !formData || !detailData) {
    return <div className="p-8 text-center" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r70f3e267180df236-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Loading...</div>;
  }
  const stockStatus: UIStockStatus = detailData.quantity < detailData.lowStockThreshold ? 'LOW_STOCK' : 'NORMAL';
  return <div className="container mx-auto p-6 space-y-6" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r9075b06c2f5df5ea-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
      <div className="flex items-center justify-between" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r618f1a6c2bef404e-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
        <h1 className="text-3xl font-bold" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r5d5a91c647718edc-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Edit Raw Material</h1>
        <Badge variant={stockStatus === 'LOW_STOCK' ? 'destructive' : 'default'} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rf22946a25d505f82-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
          {STOCK_STATUS_LABELS[stockStatus]}
        </Badge>
      </div>

      <Card data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r4ee35c1e0fb22855-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r479793ae52cb8a8f-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r62b8db996c84fcb7-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Material Information: {detailData.materialCode}</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r49f5c17f352914e1-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
          <form onSubmit={handleSubmit} className="space-y-4" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r896b7d69fda29b8c-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
            <div className="grid grid-cols-2 gap-4" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r758dbcb6738ba5a5-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r3268f8ae0513093d-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rb6a6894e4a079540-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Material Name</Label>
                <Input value={formData.name} onChange={e => setFormData({
                ...formData,
                name: e.target.value
              })} required data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r14c70940b6ccbb12-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' />
              </div>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rf876d6e5db4e3133-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r0bbd421a4e201cf8-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Material Type</Label>
                <Select value={formData.materialType} onValueChange={v => setFormData({
                ...formData,
                materialType: v
              })} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-re11e5ef6f82015c2-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='rawmaterialeditview-skeleton-with-logic-redc10b428b86711f-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'><SelectValue data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r840730e1fc9ef45a-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' /></SelectTrigger>
                  <SelectContent data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r94c9693a03418591-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                    {MATERIAL_TYPES.map((t, index) => <SelectItem key={t} value={t} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r8db8a428e5fc1392-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`MATERIAL_TYPES-${index}-$item`} data-api-map-var-name='t'>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-re9151e1368dd7e58-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rd2e2af4e800a1ef0-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Measurement Unit</Label>
                <Select value={formData.measurementUnit} onValueChange={v => setFormData({
                ...formData,
                measurementUnit: v
              })} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rfaf8e9a72af2948e-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r0fb2968ddd7785bd-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'><SelectValue data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r3af5212b78ba491e-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' /></SelectTrigger>
                  <SelectContent data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rec3e95c4f92a0747-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                    {MEASUREMENT_UNITS.map((u, index) => <SelectItem key={u} value={u} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r0d56204c66497e6b-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`MEASUREMENT_UNITS-${index}-$item`} data-api-map-var-name='u'>{u}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r210491fb2009b5f7-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r152be7640f55075f-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Unit Price</Label>
                <Input type="number" step="0.01" value={formData.unitPrice} onChange={e => setFormData({
                ...formData,
                unitPrice: parseFloat(e.target.value)
              })} required data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rb8b033d2e879e145-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' />
              </div>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r99d4495e598c9504-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r532880db495e23ad-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Low Stock Threshold</Label>
                <Input type="number" step="0.001" value={formData.lowStockThreshold} onChange={e => setFormData({
                ...formData,
                lowStockThreshold: parseFloat(e.target.value)
              })} required data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r080dff10e5ff7396-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' />
              </div>
              <div className="space-y-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r60db44ffc6c23c88-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                <Label data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r2bfa16e2b237d1ed-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>Supplier</Label>
                <Select value={formData.supplierId} onValueChange={v => setFormData({
                ...formData,
                supplierId: v
              })} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r0013cc904337ef4c-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r22f8298cd4c42810-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'><SelectValue data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r75071473b95de5d6-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' /></SelectTrigger>
                  <SelectContent data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rf3ecc5bbfd72e214-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                    <SelectItem value={EMPTY_SUPPLIER_VALUE} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r947e7c2a9be0cc84-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>None</SelectItem>
                    {suppliers.map((s, index) => <SelectItem key={s.id} value={s.id} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r524acf8c80a381a1-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`suppliers-${index}-name`} data-api-map-var-name='s'>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="pt-4 flex gap-2" data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r239d08571a723608-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
              <Button type="submit" disabled={saving} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-r33f3feba6a1ee4e3-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()} data-api-unique-id='rawmaterialeditview-skeleton-with-logic-rcd6408fd24f0445f-s881483607' data-api-unique-page-name='src/backend/components/RawMaterialEditView_skeleton_with_logic'>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>;
}