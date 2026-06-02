'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DamagedInventoryList, InventoryMovementLog, DamagedInventoryCreate } from '@/backend/route-params';
import type { 
  InventoryItemType, 
  ItemOption, 
  EmployeeOption 
} from '@/backend/actions/DamagedInventoryCreate';
import { 
  getItemsForDamageForm, 
  getActiveEmployees, 
  createDamageRecord 
} from '@/backend/actions/DamagedInventoryCreate';
import { toast } from "sonner";

export interface FormFields {
  itemType: InventoryItemType;
  itemId: string;
  quantityLost: string;
  damageDate: string; // YYYY-MM-DD
  reason: string;
  responsibleEmployeeId: string;
  notes: string;
}

export interface DamagedInventoryCreateState {
  /** 表单字段数据 */
  formState: FormFields;
  /** 可选物品列表 */
  items: ItemOption[];
  /** 员工列表 */
  employees: EmployeeOption[];
  /** 页面初始数据加载状态 */
  isLoadingInitial: boolean;
  /** 物品列表加载状态 */
  isLoadingItems: boolean;
  /** 提交中状态 */
  isSubmitting: boolean;
  /** 当前选中的物品详情 */
  selectedItem: ItemOption | undefined;
  /** 财务与库存影响预览数据 */
  previewMetrics: {
    unitPrice: number;
    costImpact: number;
    currentStock: number;
    projectedStock: number;
    showLowStockWarning: boolean;
    measurementUnit: string;
  };
  /** 供日历组件使用的 Date 对象 */
  displayDateObj: Date | undefined;
  /** 物品类型映射标签 */
  ITEM_TYPE_LABELS: Record<InventoryItemType, string>;
  /** 损耗原因选项 */
  REASON_OPTIONS: string[];
}

export interface DamagedInventoryCreateHandlers {
  /** 通用表单字段变更处理 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 日历日期选择处理 */
  handleDateSelect: (d?: Date) => void;
  /** 提交表单 */
  handleSubmit: () => Promise<void>;
  /** 取消并返回列表页 */
  onCancel: () => void;
  /** 跳转至最近损耗列表 */
  onViewList: () => void;
  /** 跳转至库存变动日志 */
  onViewLogs: () => void;
}

export const useDamagedInventoryCreate = (): { 
  state: DamagedInventoryCreateState, 
  handlers: DamagedInventoryCreateHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const urlParams = DamagedInventoryCreate.getParams(searchParams);

  const initialItemType: InventoryItemType = 
    urlParams.itemType === 'FINAL_PRODUCT' ? 'FINAL_PRODUCT' : 'RAW_MATERIAL';
  const initialItemId = 
    urlParams.itemType === 'FINAL_PRODUCT' ? urlParams.finalProductId : urlParams.rawMaterialId;

  const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
    RAW_MATERIAL: 'Raw Material',
    FINAL_PRODUCT: 'Final Product',
  };

  const REASON_OPTIONS = [
    'Expired',
    'Spillage / Handling Error',
    'Manufacturing Defect',
    'Storage Damage (Water/Heat)',
    'Other'
  ];

  const [formState, setFormState] = useState<FormFields>({
    itemType: initialItemType,
    itemId: initialItemId || '',
    quantityLost: '',
    damageDate: (() => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })(),
    reason: '',
    responsibleEmployeeId: 'NONE',
    notes: ''
  });

  const [items, setItems] = useState<ItemOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchEmployees = async () => {
      try {
        const res = await getActiveEmployees();
        if (isMounted) {
          setEmployees(res.employees);
        }
      } catch (err) {
        toast.error((err as Error).message);
      } finally {
        if (isMounted) {
          setIsLoadingInitial(false);
        }
      }
    };
    fetchEmployees();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const fetchItems = async () => {
      setIsLoadingItems(true);
      try {
        const res = await getItemsForDamageForm({ item_type: formState.itemType });
        if (isMounted) {
          setItems(res.items);
          if (formState.itemId && !res.items.some(i => i.item_id === formState.itemId)) {
            setFormState(prev => ({ ...prev, itemId: '' }));
          }
        }
      } catch (err) {
        toast.error((err as Error).message);
      } finally {
        if (isMounted) {
          setIsLoadingItems(false);
        }
      }
    };
    fetchItems();
    return () => { isMounted = false; };
  }, [formState.itemType]);

  const selectedItem = useMemo(() => {
    return items.find(i => i.item_id === formState.itemId);
  }, [items, formState.itemId]);

  const previewMetrics = useMemo(() => {
    const qLost = parseFloat(formState.quantityLost) || 0;
    const unitPrice = selectedItem?.unit_price || 0;
    const currentStock = selectedItem?.current_quantity || 0;
    const threshold = selectedItem?.low_stock_threshold || 0;

    const costImpact = qLost * unitPrice;
    const projectedStock = currentStock - qLost;
    const showLowStockWarning = projectedStock < threshold;

    return {
      unitPrice,
      costImpact,
      currentStock,
      projectedStock,
      showLowStockWarning,
      measurementUnit: selectedItem?.measurement_unit || ''
    };
  }, [selectedItem, formState.quantityLost]);

  const displayDateObj = useMemo(() => {
    if (!formState.damageDate) return undefined;
    const [y, m, d] = formState.damageDate.split('-');
    return new Date(Number(y), Number(m) - 1, Number(d));
  }, [formState.damageDate]);

  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const handleDateSelect = (d?: Date) => {
    if (d) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      handleFormFieldChange('damageDate', `${yyyy}-${mm}-${dd}`);
    } else {
      handleFormFieldChange('damageDate', '');
    }
  };

  const handleSubmit = async (): Promise<void> => {
    if (!formState.itemId) {
      toast.error('Please select the damaged item.');
      return;
    }
    if (!formState.damageDate) {
      toast.error('Please specify the date of damage.');
      return;
    }
    if (!formState.reason) {
      toast.error('Please provide a reason for the damage.');
      return;
    }
    
    const quantityToDeduct = parseFloat(formState.quantityLost);
    if (isNaN(quantityToDeduct) || quantityToDeduct <= 0) {
      toast.error('Quantity lost must be a positive number.');
      return;
    }

    if (quantityToDeduct > previewMetrics.currentStock) {
      toast.error('Quantity lost cannot exceed the current stock level.');
      return;
    }

    setIsSubmitting(true);
    try {
      await createDamageRecord({
        item_type: formState.itemType,
        item_id: formState.itemId,
        quantity_lost: quantityToDeduct,
        damage_date: formState.damageDate,
        reason: formState.reason,
        responsible_employee_id: formState.responsibleEmployeeId !== 'NONE' ? formState.responsibleEmployeeId : undefined,
        notes: formState.notes
      });
      
      toast.success('Damage record successfully posted.');
      DamagedInventoryList.navigateTo(router);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    state: {
      formState,
      items,
      employees,
      isLoadingInitial,
      isLoadingItems,
      isSubmitting,
      selectedItem,
      previewMetrics,
      displayDateObj,
      ITEM_TYPE_LABELS,
      REASON_OPTIONS
    },
    handlers: {
      handleFormFieldChange,
      handleDateSelect,
      handleSubmit,
      onCancel: () => DamagedInventoryList.navigateTo(router),
      onViewList: () => DamagedInventoryList.navigateTo(router),
      onViewLogs: () => InventoryMovementLog.navigateTo(router)
    }
  };
};
