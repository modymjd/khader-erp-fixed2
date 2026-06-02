'use client'
import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RawMaterialCreate, RawMaterialList, RawMaterialDetail } from '@/backend/route-params';
import type { 
  SupplierOption, 
  SupplierSnapshot, 
  SupplierStatus 
} from '@/backend/actions/RawMaterialCreate';
import { 
  getSuppliersForSelect, 
  getSupplierSnapshot, 
  getMaterialTypesForSelect, 
  getMeasurementUnitsForSelect, 
  createRawMaterial 
} from '@/backend/actions/RawMaterialCreate';
import { toast } from "sonner";

// ===== Types =====
interface FormState {
  name: string;
  materialType: string;
  measurementUnit: string;
  quantity: string;
  unitPrice: string;
  threshold: string;
  supplierId: string;
}

// Export States
export interface RawMaterialCreateState {
  /** 表单数据 */
  form: FormState;
  /** 是否正在提交主表单 */
  isSubmitting: boolean;
  /** 可选供应商列表 */
  suppliers: SupplierOption[];
  /** 可选原料类型列表（用于 datalist） */
  materialTypes: string[];
  /** 可选计量单位列表（用于 datalist） */
  measurementUnits: string[];
  /** 当前选定供应商的快照详情 */
  supplierSnapshot: SupplierSnapshot | null;
  /** 供应商详情加载状态 */
  isSnapshotLoading: boolean;
  /** 计算出的总资产价值（数量 * 单价） */
  totalAssetValue: string;
  /** 供应商状态枚举标签映射 */
  supplierStatusLabels: Record<SupplierStatus, string>;
}

// Export Handlers
export interface RawMaterialCreateHandlers {
  /** 处理表单字段变更 */
  handleFormChange: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  /** 处理提交动作（保存、保存并新增、保存并保留供应商） */
  handleActionCreate: (actionType: 'save' | 'save_and_add' | 'save_and_keep_supplier') => Promise<void>;
  /** 处理取消并返回列表 */
  handleCancel: () => void;
  /** 处理跳转到该供应商的物料库存列表 */
  handleViewSupplierInventory: () => void;
}

const SUPPLIER_STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export const useRawMaterialCreate = (): { 
  state: RawMaterialCreateState, 
  handlers: RawMaterialCreateHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = RawMaterialCreate.getParams(searchParams);

  // ===== State =====
  const [form, setForm] = useState<FormState>({
    name: '',
    materialType: '',
    measurementUnit: '',
    quantity: '',
    unitPrice: '',
    threshold: '',
    supplierId: params.supplierId || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [materialTypes, setMaterialTypes] = useState<string[]>([]);
  const [measurementUnits, setMeasurementUnits] = useState<string[]>([]);
  const [supplierSnapshot, setSupplierSnapshot] = useState<SupplierSnapshot | null>(null);
  const [isSnapshotLoading, setIsSnapshotLoading] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const suppliersData = await getSuppliersForSelect({});
        setSuppliers(suppliersData.list);

        const typesData = await getMaterialTypesForSelect();
        setMaterialTypes(typesData.list);

        const unitsData = await getMeasurementUnitsForSelect();
        setMeasurementUnits(unitsData.list);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load initial form data');
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (!form.supplierId) {
      setSupplierSnapshot(null);
      return;
    }

    const fetchSnapshot = async () => {
      setIsSnapshotLoading(true);
      try {
        const snapshotData = await getSupplierSnapshot({ supplier_id: form.supplierId });
        setSupplierSnapshot(snapshotData.supplier);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load supplier details');
        setSupplierSnapshot(null);
      } finally {
        setIsSnapshotLoading(false);
      }
    };

    fetchSnapshot();
  }, [form.supplierId]);

  // ===== Computed =====
  const totalAssetValue = useMemo(() => {
    const q = parseFloat(form.quantity) || 0;
    const p = parseFloat(form.unitPrice) || 0;
    return (q * p).toFixed(2);
  }, [form.quantity, form.unitPrice]);

  // ===== Inner Logic =====
  const validateForm = (): boolean => {
    if (!form.name.trim()) {
      toast.error('Material name is required');
      return false;
    }
    if (!form.materialType.trim()) {
      toast.error('Material type is required');
      return false;
    }
    if (!form.measurementUnit.trim()) {
      toast.error('Measurement unit is required');
      return false;
    }
    if (parseFloat(form.quantity) < 0) {
      toast.error('Opening quantity cannot be negative');
      return false;
    }
    if (parseFloat(form.unitPrice) < 0) {
      toast.error('Unit price cannot be negative');
      return false;
    }
    if (parseFloat(form.threshold) < 0) {
      toast.error('Low-stock threshold cannot be negative');
      return false;
    }
    return true;
  };

  // ===== Handlers =====
  const handleFormChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleActionCreate = async (actionType: 'save' | 'save_and_add' | 'save_and_keep_supplier') => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const q = parseFloat(form.quantity) || 0;
      const p = parseFloat(form.unitPrice) || 0;
      const t = parseFloat(form.threshold) || 0;

      const result = await createRawMaterial({
        rawmaterial_name: form.name.trim(),
        rawmaterial_materialType: form.materialType.trim(),
        rawmaterial_measurementUnit: form.measurementUnit.trim(),
        rawmaterial_quantity: q,
        rawmaterial_unitPrice: p,
        rawmaterial_lowStockThreshold: t,
        rawmaterial_supplierId: form.supplierId || null,
      });

      toast.success('Raw material created successfully');

      if (actionType === 'save') {
        RawMaterialDetail.navigateToWithId(router, { id: result.rawmaterial_id });
      } else if (actionType === 'save_and_keep_supplier') {
        RawMaterialCreate.navigateToWithSupplierId(router, { supplierId: form.supplierId });
      } else {
        RawMaterialCreate.navigateTo(router);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create raw material');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    RawMaterialList.navigateTo(router);
  };

  const handleViewSupplierInventory = () => {
    if (!supplierSnapshot) return;
    RawMaterialList.navigateToWithFilters(router, { 
      materialType: '', 
      supplierId: supplierSnapshot.supplier_id, 
      stockStatus: '' 
    });
  };

  return {
    state: {
      form,
      isSubmitting,
      suppliers,
      materialTypes,
      measurementUnits,
      supplierSnapshot,
      isSnapshotLoading,
      totalAssetValue,
      supplierStatusLabels: SUPPLIER_STATUS_LABELS,
    },
    handlers: {
      handleFormChange,
      handleActionCreate,
      handleCancel,
      handleViewSupplierInventory,
    }
  };
};
