'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RawMaterialEdit, RawMaterialList } from '@/backend/route-params';
import type { 
  RawMaterialEditDetail, 
  SupplierOption, 
  UIStockStatus 
} from '@/backend/actions/RawMaterialEdit';
import { 
  getRawMaterialEditDetail, 
  getActiveSuppliers, 
  updateRawMaterial 
} from '@/backend/actions/RawMaterialEdit';
import { toast } from "sonner";

// ===== Types =====
interface FormFields {
  name: string;
  materialType: string;
  measurementUnit: string;
  unitPrice: number;
  lowStockThreshold: number;
  supplierId: string;
}

export interface RawMaterialEditState {
  /** 是否正在加载初始数据 */
  loading: boolean;
  /** 是否正在提交保存 */
  saving: boolean;
  /** 原材料详情数据 */
  detailData: RawMaterialEditDetail | null;
  /** 供应商选项列表 */
  suppliers: SupplierOption[];
  /** 表单数据状态 */
  formData: FormFields | null;
  /** 当前库存状态枚举 */
  stockStatus: UIStockStatus;
  /** 库存状态标签映射 */
  STOCK_STATUS_LABELS: Record<UIStockStatus, string>;
  /** 物料类型常量选项 */
  MATERIAL_TYPES: string[];
  /** 计量单位常量选项 */
  MEASUREMENT_UNITS: string[];
  /** 供应商空值常量 */
  EMPTY_SUPPLIER_VALUE: string;
}

export interface RawMaterialEditHandlers {
  /** 提交表单处理 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 取消并返回上一页 */
  handleCancel: () => void;
  /** 更新表单字段 */
  setFormData: (data: FormFields | null) => void;
}

export const useRawMaterialEdit = (): { state: RawMaterialEditState, handlers: RawMaterialEditHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { id } = useMemo(() => RawMaterialEdit.getParams(searchParams), [searchParams]);

  // ===== Constants =====
  const STOCK_STATUS_LABELS: Record<UIStockStatus, string> = {
    NORMAL: 'Normal',
    LOW_STOCK: 'Low Stock',
  };
  const MATERIAL_TYPES = ['Raw Material', 'Packaging', 'Chemical', 'Component', 'Other'];
  const MEASUREMENT_UNITS = ['kg', 'liters', 'units', 'meters', 'pieces'];
  const EMPTY_SUPPLIER_VALUE = "NONE";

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
        const [detailRes, suppliersRes] = await Promise.all([
          getRawMaterialEditDetail({ id }),
          getActiveSuppliers()
        ]);

        if (isMounted) {
          setDetailData(detailRes.detail);
          setSuppliers(suppliersRes.list);
          setFormData({
            name: detailRes.detail.name,
            materialType: detailRes.detail.materialType,
            measurementUnit: detailRes.detail.measurementUnit,
            unitPrice: detailRes.detail.unitPrice,
            lowStockThreshold: detailRes.detail.lowStockThreshold,
            supplierId: detailRes.detail.supplierId || EMPTY_SUPPLIER_VALUE,
          });
        }
      } catch (error) {
        toast.error('Failed to load material data');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();
    return () => { isMounted = false; };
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
        supplierId: formData.supplierId === EMPTY_SUPPLIER_VALUE ? null : formData.supplierId,
      });
      toast.success('Material updated successfully');
      router.back();
    } catch (error) {
      toast.error('Failed to update material');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const stockStatus: UIStockStatus = (detailData && detailData.quantity < detailData.lowStockThreshold) 
    ? 'LOW_STOCK' 
    : 'NORMAL';

  const state: RawMaterialEditState = {
    loading,
    saving,
    detailData,
    suppliers,
    formData,
    stockStatus,
    STOCK_STATUS_LABELS,
    MATERIAL_TYPES,
    MEASUREMENT_UNITS,
    EMPTY_SUPPLIER_VALUE
  };

  const handlers: RawMaterialEditHandlers = {
    handleSubmit,
    handleCancel,
    setFormData
  };

  return { state, handlers };
};
