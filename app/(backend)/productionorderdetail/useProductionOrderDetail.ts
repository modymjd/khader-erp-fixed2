'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import {
  ProductionOrderDetail as ProductionOrderDetailRoute,
  ProductionOrderEdit,
  FinalProductDetail,
  RawMaterialDetail,
  DamagedInventoryList,
  InventoryMovementLog
} from '@/backend/route-params';
import type {
  ProductionStatus,
  InventoryItemType,
  ProductionOrderDetail,
  GetProductionWasteOptionsOutput
} from '@/backend/actions/ProductionOrderDetail';
import {
  getProductionOrderDetail,
  startProduction,
  completeProduction,
  cancelProduction,
  getProductionWasteOptions,
  logProductionWaste
} from '@/backend/actions/ProductionOrderDetail';

// ===== Types for UI Forms =====
interface CompleteFormState {
  produced_quantity: string;
  waste_quantity: string;
  waste_reason: string;
  responsible_employee_id: string;
}

interface WasteFormState {
  item_type: InventoryItemType | '';
  item_id: string;
  quantity_lost: string;
  reason: string;
  responsible_employee_id: string;
}

export interface ProductionOrderDetailState {
  /** 加载状态 */
  loading: boolean;
  /** 生产单详情数据 */
  data: ProductionOrderDetail | null;
  /** 完成生产弹窗是否开启 */
  isCompleteDialogOpen: boolean;
  /** 完成生产提交状态 */
  isSubmittingComplete: boolean;
  /** 完成生产表单数据 */
  completeForm: CompleteFormState;
  /** 报废弹窗是否开启 */
  isWasteDialogOpen: boolean;
  /** 报废提交状态 */
  isSubmittingWaste: boolean;
  /** 报废选项加载状态 */
  loadingWasteOptions: boolean;
  /** 报废选项数据（物料、成品、员工） */
  wasteOptions: GetProductionWasteOptionsOutput | null;
  /** 报废表单数据 */
  wasteForm: WasteFormState;
  /** 取消订单确认弹窗 */
  isCancelDialogOpen: boolean;
  /** 取消执行状态 */
  isCancelling: boolean;
  /** 开始生产执行状态 */
  isStarting: boolean;
  /** 库存变更过滤类型 */
  movementFilter: 'ALL' | 'PRODUCTION_CONSUMPTION' | 'PRODUCTION_OUTPUT';
  /** 过滤后的库存变更列表 */
  filteredMovements: ProductionOrderDetail['movements'];
  /** 生产进度百分比 */
  progressPercentage: number;
  /** 状态标签样式 */
  badgeVariant: "default" | "secondary" | "destructive" | "outline";
  /** 状态枚举标签映射 */
  STATUS_LABELS: Record<ProductionStatus, string>;
  /** 类型枚举标签映射 */
  ITEM_TYPE_LABELS: Record<InventoryItemType, string>;
}

export interface ProductionOrderDetailHandlers {
  /** 跳转编辑页 */
  goToEdit: () => void;
  /** 跳转产品详情页 */
  goToFinalProduct: () => void;
  /** 跳转原材料详情页 */
  goToRawMaterial: (id: string) => void;
  /** 跳转报废库存列表 */
  goToDamagedList: (responsibleEmployeeId: string | null) => void;
  /** 跳转完整库存日志 */
  goToMovementLogFull: (movementType?: string) => void;
  /** 开始生产 */
  handleStartProduction: () => Promise<void>;
  /** 取消生产订单 */
  handleCancelProduction: () => Promise<void>;
  /** 修改完成生产表单字段 */
  handleCompleteFormChange: <K extends keyof CompleteFormState>(field: K, value: CompleteFormState[K]) => void;
  /** 打开完成生产弹窗 */
  openCompleteDialog: () => void;
  /** 提交完成生产 */
  submitCompleteProduction: () => Promise<void>;
  /** 修改报废表单字段 */
  handleWasteFormChange: <K extends keyof WasteFormState>(field: K, value: WasteFormState[K]) => void;
  /** 打开报废记录弹窗 */
  openWasteDialog: () => Promise<void>;
  /** 提交报废记录 */
  submitWaste: () => Promise<void>;
  /** 设置取消弹窗开关 */
  setIsCancelDialogOpen: (open: boolean) => void;
  /** 设置完成弹窗开关 */
  setIsCompleteDialogOpen: (open: boolean) => void;
  /** 设置报废弹窗开关 */
  setIsWasteDialogOpen: (open: boolean) => void;
  /** 切换库存变更过滤器 */
  setMovementFilter: (filter: 'ALL' | 'PRODUCTION_CONSUMPTION' | 'PRODUCTION_OUTPUT') => void;
  /** 页面重试加载 */
  reload: () => void;
}

// ===== Enum Mappings (Static) =====
const STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};

export function useProductionOrderDetail(): {
  state: ProductionOrderDetailState;
  handlers: ProductionOrderDetailHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { productionorderId } = ProductionOrderDetailRoute.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<ProductionOrderDetail | null>(null);

  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false);
  const [isSubmittingComplete, setIsSubmittingComplete] = useState(false);
  const [completeForm, setCompleteForm] = useState<CompleteFormState>({
    produced_quantity: '',
    waste_quantity: '0',
    waste_reason: '',
    responsible_employee_id: 'none'
  });

  const [isWasteDialogOpen, setIsWasteDialogOpen] = useState(false);
  const [isSubmittingWaste, setIsSubmittingWaste] = useState(false);
  const [loadingWasteOptions, setLoadingWasteOptions] = useState(false);
  const [wasteOptions, setWasteOptions] = useState<GetProductionWasteOptionsOutput | null>(null);
  const [wasteForm, setWasteForm] = useState<WasteFormState>({
    item_type: '',
    item_id: '',
    quantity_lost: '',
    reason: '',
    responsible_employee_id: 'none'
  });

  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  const [movementFilter, setMovementFilter] = useState<'ALL' | 'PRODUCTION_CONSUMPTION' | 'PRODUCTION_OUTPUT'>('ALL');

  // ===== Data Fetching =====
  const loadData = useCallback(async () => {
    if (!productionorderId) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const detail = await getProductionOrderDetail(productionorderId);
      setData(detail);
    } catch (error) {
      // Framework handles errors
    } finally {
      setLoading(false);
    }
  }, [productionorderId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Navigation Handlers =====
  const goToEdit = () => {
    if (data) ProductionOrderEdit.navigateToWithProductionOrderId(router, { productionOrderId: data.production_order_id });
  };
  const goToFinalProduct = () => {
    if (data) FinalProductDetail.navigateToWithId(router, { id: data.product_id });
  };
  const goToRawMaterial = (id: string) => {
    RawMaterialDetail.navigateToWithId(router, { id });
  };
  const goToDamagedList = (responsibleEmployeeId: string | null) => {
    if (responsibleEmployeeId) {
      DamagedInventoryList.navigateToWithResponsibleEmployeeId(router, { responsibleEmployeeId });
    } else {
      DamagedInventoryList.navigateTo(router);
    }
  };
  const goToMovementLogFull = (movementType?: string) => {
    if (movementType) {
      InventoryMovementLog.navigateToWithMovementType(router, { movementType });
    } else {
      InventoryMovementLog.navigateTo(router);
    }
  };

  // ===== Action Handlers =====
  const handleStartProduction = async () => {
    try {
      setIsStarting(true);
      await startProduction({ production_order_id: productionorderId });
      toast.success("Production started successfully");
      await loadData();
    } catch (error) {
    } finally {
      setIsStarting(false);
    }
  };

  const handleCancelProduction = async () => {
    try {
      setIsCancelling(true);
      await cancelProduction({ production_order_id: productionorderId });
      toast.success("Production order cancelled");
      setIsCancelDialogOpen(false);
      await loadData();
    } catch (error) {
    } finally {
      setIsCancelling(false);
    }
  };

  const handleCompleteFormChange = <K extends keyof CompleteFormState>(field: K, value: CompleteFormState[K]) => {
    setCompleteForm(prev => ({ ...prev, [field]: value }));
  };

  const openCompleteDialog = () => {
    if (data) {
      setCompleteForm({
        produced_quantity: data.planned_quantity.toString(),
        waste_quantity: '0',
        waste_reason: '',
        responsible_employee_id: 'none'
      });
      setIsCompleteDialogOpen(true);
    }
  };

  const submitCompleteProduction = async () => {
    const pQty = Number(completeForm.produced_quantity);
    const wQty = Number(completeForm.waste_quantity);
    if (isNaN(pQty) || pQty <= 0) {
      toast.error("Produced quantity must be greater than 0");
      return;
    }
    if (isNaN(wQty) || wQty < 0) {
      toast.error("Waste quantity cannot be negative");
      return;
    }

    try {
      setIsSubmittingComplete(true);
      await completeProduction({
        production_order_id: productionorderId,
        produced_quantity: pQty,
        waste_quantity: wQty,
        waste_reason: completeForm.waste_reason || undefined,
        responsible_employee_id: completeForm.responsible_employee_id !== 'none' ? completeForm.responsible_employee_id : undefined
      });
      toast.success("Production completed successfully");
      setIsCompleteDialogOpen(false);
      await loadData();
    } catch (error) {
    } finally {
      setIsSubmittingComplete(false);
    }
  };

  const handleWasteFormChange = <K extends keyof WasteFormState>(field: K, value: WasteFormState[K]) => {
    setWasteForm(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'item_type') {
        next.item_id = '';
      }
      return next;
    });
  };

  const openWasteDialog = async () => {
    setIsWasteDialogOpen(true);
    setWasteForm({
      item_type: '',
      item_id: '',
      quantity_lost: '',
      reason: '',
      responsible_employee_id: 'none'
    });
    
    if (!wasteOptions) {
      try {
        setLoadingWasteOptions(true);
        const options = await getProductionWasteOptions(productionorderId);
        setWasteOptions(options);
      } catch (error) {
      } finally {
        setLoadingWasteOptions(false);
      }
    }
  };

  const submitWaste = async () => {
    if (!wasteForm.item_type || !wasteForm.item_id || !wasteForm.quantity_lost || !wasteForm.reason) {
      toast.error("Please fill in all required fields");
      return;
    }
    const qty = Number(wasteForm.quantity_lost);
    if (isNaN(qty) || qty <= 0) {
      toast.error("Quantity lost must be a positive number");
      return;
    }

    try {
      setIsSubmittingWaste(true);
      await logProductionWaste({
        production_order_id: productionorderId,
        item_type: wasteForm.item_type,
        raw_material_id: wasteForm.item_type === 'RAW_MATERIAL' ? wasteForm.item_id : undefined,
        final_product_id: wasteForm.item_type === 'FINAL_PRODUCT' ? wasteForm.item_id : undefined,
        quantity_lost: qty,
        reason: wasteForm.reason,
        responsible_employee_id: wasteForm.responsible_employee_id !== 'none' ? wasteForm.responsible_employee_id : undefined
      });
      toast.success("Waste logged successfully");
      setIsWasteDialogOpen(false);
      await loadData();
    } catch (error) {
    } finally {
      setIsSubmittingWaste(false);
    }
  };

  const reload = () => window.location.reload();

  // ===== Memos =====
  const filteredMovements = useMemo(() => {
    if (!data) return [];
    if (movementFilter === 'ALL') return data.movements;
    return data.movements.filter(m => m.movement_type === movementFilter);
  }, [data, movementFilter]);

  const progressPercentage = useMemo(() => {
    if (!data) return 0;
    if (data.planned_quantity === 0) return 0;
    const pct = ((data.produced_quantity + data.waste_quantity) / data.planned_quantity) * 100;
    return Math.min(Math.max(pct, 0), 100);
  }, [data]);

  const badgeVariant = useMemo(() => {
    if (!data) return 'default';
    switch (data.status) {
      case 'PLANNED': return 'secondary';
      case 'IN_PROGRESS': return 'default';
      case 'COMPLETED': return 'default';
      case 'CANCELLED': return 'destructive';
      default: return 'outline';
    }
  }, [data]);

  return {
    state: {
      loading,
      data,
      isCompleteDialogOpen,
      isSubmittingComplete,
      completeForm,
      isWasteDialogOpen,
      isSubmittingWaste,
      loadingWasteOptions,
      wasteOptions,
      wasteForm,
      isCancelDialogOpen,
      isCancelling,
      isStarting,
      movementFilter,
      filteredMovements,
      progressPercentage,
      badgeVariant,
      STATUS_LABELS,
      ITEM_TYPE_LABELS
    },
    handlers: {
      goToEdit,
      goToFinalProduct,
      goToRawMaterial,
      goToDamagedList,
      goToMovementLogFull,
      handleStartProduction,
      handleCancelProduction,
      handleCompleteFormChange,
      openCompleteDialog,
      submitCompleteProduction,
      handleWasteFormChange,
      openWasteDialog,
      submitWaste,
      setIsCancelDialogOpen,
      setIsCompleteDialogOpen,
      setIsWasteDialogOpen,
      setMovementFilter,
      reload
    }
  };
}
