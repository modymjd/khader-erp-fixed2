'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  InventoryMovementLog, 
  RawMaterialDetail, 
  FinalProductDetail, 
  MaterialPurchaseDetail, 
  ProductionOrderDetail, 
  ReturnDetail 
} from '@/backend/route-params';

import type {
  InventoryItemType,
  InventoryMovementType,
  MovementLogItem,
  MovementLogSummary,
  GenericOption
} from '@/backend/actions/InventoryMovementLog';

import {
  getInventoryMovementLogList,
  getRawMaterialOptions,
  getFinalProductOptions,
  getUserOptions
} from '@/backend/actions/InventoryMovementLog';

// ===== 内部数据结构 =====
interface FormFields {
  keyword: string;
  startDate: string;
  endDate: string;
  itemType: InventoryItemType | 'ALL';
  movementType: InventoryMovementType | 'ALL';
  rawMaterialId: string;
  finalProductId: string;
  userId: string;
}

// ===== 内部常量声明 =====
export const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product',
};

export const MOVEMENT_TYPE_LABELS: Record<InventoryMovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment',
};

export interface InventoryMovementLogState {
  /** 筛选表单的当前输入值 */
  formValues: FormFields;
  /** 已应用的筛选条件 */
  filters: FormFields;
  /** 日志列表数据 */
  data: MovementLogItem[];
  /** 统计摘要数据 */
  summary: MovementLogSummary;
  /** 总条数 */
  total: number;
  /** 加载状态 */
  loading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 原材料下拉选项 */
  rawMaterialOptions: GenericOption[];
  /** 成品下拉选项 */
  finalProductOptions: GenericOption[];
  /** 用户/操作员下拉选项 */
  userOptions: GenericOption[];
  /** 总页数 */
  totalPages: number;
  /** 是否存在基于路由参数的活跃上下文过滤 */
  hasActiveContext: boolean;
}

export interface InventoryMovementLogHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 应用当前表单筛选并重置到第一页 */
  handleApplyFilters: () => void;
  /** 重置所有筛选条件 */
  handleResetFilters: () => void;
  /** 清除上下文（路由参数）并重置筛选 */
  handleClearContext: () => void;
  /** 设置当前页码 */
  setPage: (page: number) => void;
  /** 设置每页条数并重置到第一页 */
  handlePageSizeChange: (size: string) => void;
  /** 格式化库存变更数值显示 */
  formatChange: (before: number, after: number) => string;
  /** 跳转至原材料详情 */
  navigateToRawMaterial: (id: string) => void;
  /** 跳转至成品详情 */
  navigateToFinalProduct: (id: string) => void;
  /** 根据变动类型跳转至来源单据详情 */
  navigateToSource: (type: InventoryMovementType, sourceId: string) => void;
}

export const useInventoryMovementLog = (): { 
  state: InventoryMovementLogState, 
  handlers: InventoryMovementLogHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    itemType: urlItemType,
    movementType: urlMovementType,
    rawMaterialId: urlRawMaterialId,
    finalProductId: urlFinalProductId,
    userId: urlUserId
  } = InventoryMovementLog.getParams(searchParams);

  // ===== State =====
  const [filters, setFilters] = useState<FormFields>({
    keyword: '',
    startDate: '',
    endDate: '',
    itemType: (urlItemType as InventoryItemType) || 'ALL',
    movementType: (urlMovementType as InventoryMovementType) || 'ALL',
    rawMaterialId: urlRawMaterialId || '',
    finalProductId: urlFinalProductId || '',
    userId: urlUserId || '',
  });

  const [formValues, setFormValues] = useState<FormFields>(filters);
  const [data, setData] = useState<MovementLogItem[]>([]);
  const [summary, setSummary] = useState<MovementLogSummary>({
    totalTransactions: 0,
    totalInboundVolume: 0,
    totalOutboundVolume: 0,
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);

  const [rawMaterialOptions, setRawMaterialOptions] = useState<GenericOption[]>([]);
  const [finalProductOptions, setFinalProductOptions] = useState<GenericOption[]>([]);
  const [userOptions, setUserOptions] = useState<GenericOption[]>([]);

  // ===== Effects =====
  useEffect(() => {
    getRawMaterialOptions({}).then(setRawMaterialOptions).catch(console.error);
    getFinalProductOptions({}).then(setFinalProductOptions).catch(console.error);
    getUserOptions({}).then(setUserOptions).catch(console.error);
  }, []);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        keyword: filters.keyword || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
        itemType: filters.itemType === 'ALL' ? undefined : filters.itemType,
        movementTypes: filters.movementType === 'ALL' ? undefined : [filters.movementType],
        rawMaterialId: filters.rawMaterialId || undefined,
        finalProductId: filters.finalProductId || undefined,
        userId: filters.userId || undefined,
        page,
        pageSize,
      };
      const result = await getInventoryMovementLogList(payload);
      setData(result.list);
      setTotal(result.total);
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [filters, page, pageSize]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    setFilters(formValues);
    setPage(1);
  };

  const handleResetFilters = () => {
    const emptyForm: FormFields = {
      keyword: '',
      startDate: '',
      endDate: '',
      itemType: 'ALL',
      movementType: 'ALL',
      rawMaterialId: '',
      finalProductId: '',
      userId: '',
    };
    setFormValues(emptyForm);
    setFilters(emptyForm);
    setPage(1);
  };

  const handleClearContext = () => {
    InventoryMovementLog.navigateTo(router);
    handleResetFilters();
  };

  const handlePageSizeChange = (size: string) => {
    setPageSize(Number(size));
    setPage(1);
  };

  const formatChange = (before: number, after: number) => {
    const diff = after - before;
    if (diff > 0) return `+${diff}`;
    return `${diff}`;
  };

  const navigateToRawMaterial = (id: string) => {
    RawMaterialDetail.navigateToWithId(router, { id });
  };

  const navigateToFinalProduct = (id: string) => {
    FinalProductDetail.navigateToWithId(router, { id });
  };

  const navigateToSource = (type: InventoryMovementType, sourceId: string) => {
    if (type === 'PURCHASE') {
      MaterialPurchaseDetail.navigateToWithPurchaseId(router, { purchaseId: sourceId });
    } else if (type === 'PRODUCTION_CONSUMPTION' || type === 'PRODUCTION_OUTPUT') {
      ProductionOrderDetail.navigateToWithProductionorderId(router, { productionorderId: sourceId });
    } else if (type === 'CUSTOMER_RETURN' || type === 'SUPPLIER_RETURN') {
      ReturnDetail.navigateToWithId(router, { id: sourceId });
    }
  };

  const hasActiveContext = !!(filters.rawMaterialId || filters.finalProductId || filters.userId);
  const totalPages = Math.ceil(total / pageSize);

  const state: InventoryMovementLogState = {
    formValues,
    filters,
    data,
    summary,
    total,
    loading,
    page,
    pageSize,
    rawMaterialOptions,
    finalProductOptions,
    userOptions,
    totalPages,
    hasActiveContext,
  };

  const handlers: InventoryMovementLogHandlers = {
    handleFormFieldChange,
    handleApplyFilters,
    handleResetFilters,
    handleClearContext,
    setPage,
    handlePageSizeChange,
    formatChange,
    navigateToRawMaterial,
    navigateToFinalProduct,
    navigateToSource,
  };

  return { state, handlers };
};
