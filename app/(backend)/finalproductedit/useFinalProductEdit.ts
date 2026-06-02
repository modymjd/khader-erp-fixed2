'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { FinalProductEdit, FinalProductList, FinalProductDetail } from '@/backend/route-params';
import type { 
  FinalProductStatus, 
  UpdateFinalProductInput 
} from '@/backend/actions/FinalProductEdit';
import { 
  getFinalProductForEdit, 
  updateFinalProduct 
} from '@/backend/actions/FinalProductEdit';

// Inner Types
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

export interface FinalProductEditState {
  /** 加载状态 */
  isLoading: boolean;
  /** 保存状态 */
  isSaving: boolean;
  /** 表单数据 */
  formData: FormFields | null;
  /** 只读数据 */
  readOnlyData: ReadOnlyFields | null;
  /** 格式化后的更新时间 */
  formattedUpdatedAt: string;
  /** 状态枚举映射标签 */
  statusLabels: Record<FinalProductStatus, string>;
}

export interface FinalProductEditHandlers {
  /** 字段变更处理 */
  handleFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 表单保存处理 */
  handleSave: (e: React.FormEvent) => Promise<void>;
  /** 取消编辑 */
  handleCancel: () => void;
  /** 查看历史记录 */
  handleViewHistory: () => void;
}

export const useFinalProductEdit = (): { state: FinalProductEditState, handlers: FinalProductEditHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { productId } = FinalProductEdit.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<FormFields | null>(null);
  const [readOnlyData, setReadOnlyData] = useState<ReadOnlyFields | null>(null);

  const statusLabels: Record<FinalProductStatus, string> = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    DISCONTINUED: 'Discontinued'
  };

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
        const data = await getFinalProductForEdit({ finalproduct_id: productId });
        
        if (isMounted) {
          setFormData({
            finalproduct_productCode: data.product.finalproduct_productCode,
            finalproduct_name: data.product.finalproduct_name,
            finalproduct_category: data.product.finalproduct_category || '',
            finalproduct_unitPrice: data.product.finalproduct_unitPrice,
            finalproduct_lowStockThreshold: data.product.finalproduct_lowStockThreshold,
            finalproduct_status: data.product.finalproduct_status,
          });
          setReadOnlyData({
            finalproduct_id: data.product.finalproduct_id,
            finalproduct_quantity: data.product.finalproduct_quantity,
            finalproduct_totalValue: data.product.finalproduct_totalValue,
            finalproduct_updatedAt: data.product.finalproduct_updatedAt,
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
  const handleFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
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
        finalproduct_status: formData.finalproduct_status,
      };

      await updateFinalProduct(payload);
      toast.success('Product updated');
      FinalProductDetail.navigateToWithId(router, { id: productId });
    } catch (error) {
      toast.error((error as Error).message || 'Failed to update product');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = useCallback(() => {
    if (productId) {
      FinalProductDetail.navigateToWithId(router, { id: productId });
    } else {
      FinalProductList.navigateTo(router);
    }
  }, [productId, router]);

  const handleViewHistory = useCallback(() => {
    if (productId) {
      FinalProductDetail.navigateToWithId(router, { id: productId });
    }
  }, [productId, router]);

  // ===== Memos =====
  const formattedUpdatedAt = useMemo(() => {
    if (!readOnlyData?.finalproduct_updatedAt) return '';
    return new Date(readOnlyData.finalproduct_updatedAt).toLocaleString('en-US');
  }, [readOnlyData?.finalproduct_updatedAt]);

  const state: FinalProductEditState = {
    isLoading,
    isSaving,
    formData,
    readOnlyData,
    formattedUpdatedAt,
    statusLabels
  };

  const handlers: FinalProductEditHandlers = {
    handleFieldChange,
    handleSave,
    handleCancel,
    handleViewHistory
  };

  return { state, handlers };
};
