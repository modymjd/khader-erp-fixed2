'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SupplierEdit, SupplierList } from '@/backend/route-params';
import type { 
  SupplierDetail, 
  UpdateSupplierInput, 
  SupplierStatus 
} from '@/backend/actions/SupplierEdit';
import { 
  getSupplierDetail, 
  updateSupplier 
} from '@/backend/actions/SupplierEdit';
import { toast } from "sonner";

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

// ===== 枚举映射 =====
const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export interface SupplierEditState {
  /** 是否正在加载初始数据 */
  isLoading: boolean;
  /** 是否正在执行保存操作 */
  isSaving: boolean;
  /** 原始供应商详情数据 */
  detailData: SupplierDetail | null;
  /** 表单编辑中的实时数据 */
  formData: FormFields | null;
  /** 供应材料输入框的临时文字 */
  materialInput: string;
  /** 状态标签映射表 */
  STATUS_LABELS: Record<SupplierStatus, string>;
}

export interface SupplierEditHandlers {
  /** 处理通用表单字段变更 */
  handleFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 处理添加供应材料标签 */
  handleAddMaterial: () => void;
  /** 处理材料输入框的回车事件 */
  handleMaterialInputKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** 处理移除供应材料标签 */
  handleRemoveMaterial: (materialToRemove: string) => void;
  /** 执行保存供应商信息 */
  handleSave: () => Promise<void>;
  /** 取消编辑并返回列表页 */
  handleCancel: () => void;
  /** 更新材料输入框文字 */
  setMaterialInput: (val: string) => void;
}

export const useSupplierEdit = (): { state: SupplierEditState; handlers: SupplierEditHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { id } = SupplierEdit.getParams(searchParams);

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
        const data = await getSupplierDetail({ supplier_id: id });
        setDetailData(data);
        setFormData({
          supplier_name: data.supplier_name,
          supplier_status: data.supplier_status,
          supplier_phone: data.supplier_phone || '',
          supplier_email: data.supplier_email || '',
          supplier_address: data.supplier_address || '',
          supplier_materialTypes: data.supplier_materialTypes || [],
          supplier_paymentTerms: data.supplier_paymentTerms || '',
          supplier_notes: data.supplier_notes || '',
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
  const handleFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : prev);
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
      handleFieldChange(
        'supplier_materialTypes', 
        formData.supplier_materialTypes.filter(m => m !== materialToRemove)
      );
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
        supplier_notes: formData.supplier_notes || null,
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

  const state: SupplierEditState = {
    isLoading,
    isSaving,
    detailData,
    formData,
    materialInput,
    STATUS_LABELS,
  };

  const handlers: SupplierEditHandlers = {
    handleFieldChange,
    handleAddMaterial,
    handleMaterialInputKeyDown,
    handleRemoveMaterial,
    handleSave,
    handleCancel,
    setMaterialInput,
  };

  return { state, handlers };
};
