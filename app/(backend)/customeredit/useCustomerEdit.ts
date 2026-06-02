'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { CustomerEdit, CustomerList } from '@/backend/route-params';
import type { 
  CustomerStatus, 
  CustomerEditInfo 
} from '@/backend/actions/CustomerEdit';
import { 
  getCustomerEditInfo, 
  updateCustomer, 
  getCustomerCategories 
} from '@/backend/actions/CustomerEdit';

interface FormFields {
  customer_name: string;
  customer_category: string;
  customer_phone: string;
  customer_email: string;
  customer_address: string;
  customer_notes: string;
  customer_status: CustomerStatus;
}

// Export States
export interface CustomerEditState {
  /** 页面是否正在加载初始数据 */
  isPageLoading: boolean;
  /** 是否正在执行保存操作 */
  isSaving: boolean;
  /** 是否加载出错 */
  isError: boolean;
  /** 客户详细信息（只读/展示用） */
  customerInfo: CustomerEditInfo | null;
  /** 可选的客户分类列表 */
  categories: string[];
  /** 表单受控状态 */
  form: FormFields;
}

// Export Handlers
export interface CustomerEditHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 放弃修改并返回列表 */
  handleDiscard: () => void;
  /** 提交保存客户信息 */
  handleSave: () => Promise<void>;
}

export const useCustomerEdit = (): {
  state: CustomerEditState;
  handlers: CustomerEditHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customerId } = CustomerEdit.getParams(searchParams);

  // ===== State =====
  const [isPageLoading, setIsPageLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  
  const [customerInfo, setCustomerInfo] = useState<CustomerEditInfo | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  
  const [form, setForm] = useState<FormFields>({
    customer_name: '',
    customer_category: '',
    customer_phone: '',
    customer_email: '',
    customer_address: '',
    customer_notes: '',
    customer_status: 'ACTIVE'
  });

  // ===== Logic =====
  const loadData = useCallback(async (id: string) => {
    try {
      setIsPageLoading(true);
      setIsError(false);

      const [infoResult, categoryResult] = await Promise.all([
        getCustomerEditInfo({ customer_id: id }),
        getCustomerCategories()
      ]);

      const data = infoResult.customer;
      
      setCustomerInfo(data);
      setCategories(categoryResult.categories);
      
      setForm({
        customer_name: data.customer_name,
        customer_category: data.customer_category ?? '',
        customer_phone: data.customer_phone ?? '',
        customer_email: data.customer_email ?? '',
        customer_address: data.customer_address ?? '',
        customer_notes: data.customer_notes ?? '',
        customer_status: data.customer_status
      });
      
    } catch (error) {
      setIsError(true);
    } finally {
      setIsPageLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!customerId) {
      CustomerList.navigateTo(router);
      return;
    }
    loadData(customerId);
  }, [customerId, loadData, router]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDiscard = () => {
    CustomerList.navigateTo(router);
  };

  const handleSave = async () => {
    if (!form.customer_name.trim()) {
      toast.error('Customer Name is required');
      return;
    }

    try {
      setIsSaving(true);
      await updateCustomer({
        customer_id: customerId,
        customer_name: form.customer_name.trim(),
        customer_category: form.customer_category.trim() || null,
        customer_phone: form.customer_phone.trim() || null,
        customer_email: form.customer_email.trim() || null,
        customer_address: form.customer_address.trim() || null,
        customer_notes: form.customer_notes.trim() || null,
        customer_status: form.customer_status
      });
      
      toast.success('Customer profile updated successfully');
      
      await loadData(customerId);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to update customer profile');
      }
    } finally {
      setIsSaving(false);
    }
  };

  return {
    state: {
      isPageLoading,
      isSaving,
      isError,
      customerInfo,
      categories,
      form
    },
    handlers: {
      handleFormFieldChange,
      handleDiscard,
      handleSave
    }
  };
};
