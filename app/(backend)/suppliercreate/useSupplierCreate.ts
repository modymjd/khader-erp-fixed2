'use client'

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";

import { SupplierCreate, SupplierList, SupplierDetail } from '@/backend/route-params';
import type { SupplierStatus, CreateSupplierInput } from '@/backend/actions/SupplierCreate';
import { createSupplier } from '@/backend/actions/SupplierCreate';

// Inner Types
type SupplierFormState = Omit<CreateSupplierInput, 'supplier_materialTypes'>;

// Constants
const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export interface SupplierCreateState {
  /** 表单主要数据 */
  formData: SupplierFormState;
  /** 已添加的物料类型列表 */
  materialTypes: string[];
  /** 物料类型输入框当前值 */
  materialInput: string;
  /** 是否正在提交表单 */
  isSubmitting: boolean;
  /** 状态枚举对应的显示文本 */
  statusLabels: Record<SupplierStatus, string>;
}

export interface SupplierCreateHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof SupplierFormState>(field: K, value: SupplierFormState[K]) => void;
  /** 更新物料输入框内容 */
  setMaterialInput: (value: string) => void;
  /** 点击添加物料 */
  handleAddMaterial: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  /** 物料输入框按键处理（回车添加） */
  handleMaterialKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** 移除指定物料 */
  handleRemoveMaterial: (material: string) => void;
  /** 取消并返回列表页 */
  handleCancel: () => void;
  /** 提交保存供应商 */
  handleSave: () => Promise<void>;
}

export function useSupplierCreate(): {
  state: SupplierCreateState;
  handlers: SupplierCreateHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 解析页面入参
  const { status: initialStatusParam } = useMemo(() => SupplierCreate.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [formData, setFormData] = useState<SupplierFormState>(() => ({
    supplier_name: '',
    supplier_phone: '',
    supplier_email: '',
    supplier_address: '',
    supplier_paymentTerms: '',
    supplier_status: (initialStatusParam === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE') as SupplierStatus,
    supplier_notes: '',
  }));

  const [materialTypes, setMaterialTypes] = useState<string[]>([]);
  const [materialInput, setMaterialInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof SupplierFormState>(field: K, value: SupplierFormState[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleAddMaterial = useCallback((e?: React.MouseEvent | React.KeyboardEvent) => {
    e?.preventDefault();
    const trimmed = materialInput.trim();
    if (trimmed && !materialTypes.includes(trimmed)) {
      setMaterialTypes((prev) => [...prev, trimmed]);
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
    setMaterialTypes((prev) => prev.filter((m) => m !== material));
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
        supplier_materialTypes: materialTypes,
      };
      const result = await createSupplier(payload);
      toast.success("Supplier created successfully.");
      SupplierDetail.navigateToWithSupplierId(router, { supplierId: result.supplier_id });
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

  return {
    state: {
      formData,
      materialTypes,
      materialInput,
      isSubmitting,
      statusLabels: STATUS_LABELS
    },
    handlers: {
      handleFormFieldChange,
      setMaterialInput,
      handleAddMaterial,
      handleMaterialKeyDown,
      handleRemoveMaterial,
      handleCancel,
      handleSave
    }
  };
}
