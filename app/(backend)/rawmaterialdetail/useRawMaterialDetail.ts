'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import {
  RawMaterialDetail,
  RawMaterialEdit,
  MaterialPurchaseDetail,
} from '@/backend/route-params';
import {
  getRawMaterialDetail,
  getRawMaterialConsumptionSummary,
  getRawMaterialMovements,
  getRawMaterialPurchases,
  logManualMovement
} from '@/backend/actions/RawMaterialDetail';
import type {
  TimeframeSelection,
  InventoryMovementType,
  RawMaterialDetailInfo,
  ConsumptionChartPoint,
  ProductionUsageOrder,
  InventoryMovementLogItem,
  LinkedPurchaseHistoryItem
} from '@/backend/actions/RawMaterialDetail';

// Form Types
interface ManualMovementForm {
  net_change: string;
  notes: string;
}

export interface RawMaterialDetailState {
  /** 页面是否正在加载 */
  isPageLoading: boolean;
  /** 原材料详情数据 */
  detailData: RawMaterialDetailInfo | null;
  /** 消耗量统计时间跨度 */
  consumptionTimeframe: TimeframeSelection;
  /** 消耗趋势图表数据 */
  consumptionChartData: ConsumptionChartPoint[];
  /** 最近生产使用记录 */
  consumptionRecentUsage: ProductionUsageOrder[];
  /** 消耗数据是否加载中 */
  isConsumptionLoading: boolean;
  /** 库存变动记录当前页码 */
  movementPage: number;
  /** 库存变动记录每页条数 */
  movementPageSize: number;
  /** 库存变动类型筛选器 */
  movementTypeFilter: InventoryMovementType | 'ALL';
  /** 库存变动起始日期 */
  movementDateFrom: string;
  /** 库存变动结束日期 */
  movementDateTo: string;
  /** 库存变动记录列表 */
  movementList: InventoryMovementLogItem[];
  /** 库存变动记录总条数 */
  movementTotal: number;
  /** 库存变动数据是否加载中 */
  isMovementLoading: boolean;
  /** 采购历史当前页码 */
  purchasePage: number;
  /** 采购历史每页条数 */
  purchasePageSize: number;
  /** 采购历史起始日期 */
  purchaseDateFrom: string;
  /** 采购历史结束日期 */
  purchaseDateTo: string;
  /** 采购历史列表数据 */
  purchaseList: LinkedPurchaseHistoryItem[];
  /** 采购历史总条数 */
  purchaseTotal: number;
  /** 采购历史数据是否加载中 */
  isPurchaseLoading: boolean;
  /** 手动调整库存弹窗是否打开 */
  isManualMovementOpen: boolean;
  /** 手动调整库存表单数据 */
  manualMovementForm: ManualMovementForm;
  /** 手动调整提交状态 */
  isManualMovementSubmitting: boolean;
}

export interface RawMaterialDetailHandlers {
  /** 处理手动调整表单字段变更 */
  handleFormFieldChange: <K extends keyof ManualMovementForm>(field: K, value: ManualMovementForm[K]) => void;
  /** 跳转至编辑原材料页面 */
  handleEditMaterial: () => void;
  /** 跳转至采购详情 */
  handleGoToPurchaseDetail: (purchaseId: string) => void;
  /** 提交手动调整库存记录 */
  handleManualMovementSubmit: () => Promise<void>;
  /** 下载报告 */
  handleDownloadReport: () => void;
  /** 切换消耗统计时间跨度 */
  setConsumptionTimeframe: (val: TimeframeSelection) => void;
  /** 设置库存变动页码 */
  setMovementPage: (page: number) => void;
  /** 设置库存变动过滤类型 */
  setMovementTypeFilter: (val: InventoryMovementType | 'ALL') => void;
  /** 设置库存变动起始日期 */
  setMovementDateFrom: (val: string) => void;
  /** 设置库存变动结束日期 */
  setMovementDateTo: (val: string) => void;
  /** 设置采购历史页码 */
  setPurchasePage: (page: number) => void;
  /** 设置采购历史起始日期 */
  setPurchaseDateFrom: (val: string) => void;
  /** 设置采购历史结束日期 */
  setPurchaseDateTo: (val: string) => void;
  /** 切换手动调整弹窗状态 */
  setIsManualMovementOpen: (open: boolean) => void;
}

export const useRawMaterialDetail = (): {
  state: RawMaterialDetailState;
  handlers: RawMaterialDetailHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => RawMaterialDetail.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [detailData, setDetailData] = useState<RawMaterialDetailInfo | null>(null);

  const [consumptionTimeframe, setConsumptionTimeframe] = useState<TimeframeSelection>('7D');
  const [consumptionChartData, setConsumptionChartData] = useState<ConsumptionChartPoint[]>([]);
  const [consumptionRecentUsage, setConsumptionRecentUsage] = useState<ProductionUsageOrder[]>([]);
  const [isConsumptionLoading, setIsConsumptionLoading] = useState(false);

  const [movementPage, setMovementPage] = useState(1);
  const [movementPageSize, setMovementPageSize] = useState(20);
  const [movementTypeFilter, setMovementTypeFilter] = useState<InventoryMovementType | 'ALL'>('ALL');
  const [movementDateFrom, setMovementDateFrom] = useState('');
  const [movementDateTo, setMovementDateTo] = useState('');
  const [movementList, setMovementList] = useState<InventoryMovementLogItem[]>([]);
  const [movementTotal, setMovementTotal] = useState(0);
  const [isMovementLoading, setIsMovementLoading] = useState(false);

  const [purchasePage, setPurchasePage] = useState(1);
  const [purchasePageSize, setPurchasePageSize] = useState(20);
  const [purchaseDateFrom, setPurchaseDateFrom] = useState('');
  const [purchaseDateTo, setPurchaseDateTo] = useState('');
  const [purchaseList, setPurchaseList] = useState<LinkedPurchaseHistoryItem[]>([]);
  const [purchaseTotal, setPurchaseTotal] = useState(0);
  const [isPurchaseLoading, setIsPurchaseLoading] = useState(false);

  const [isManualMovementOpen, setIsManualMovementOpen] = useState(false);
  const [manualMovementForm, setManualMovementForm] = useState<ManualMovementForm>({ net_change: '', notes: '' });
  const [isManualMovementSubmitting, setIsManualMovementSubmitting] = useState(false);

  // ===== Data Fetching =====
  const fetchDetail = useCallback(async () => {
    if (!params.id) return;
    try {
      const data = await getRawMaterialDetail({ material_id: params.id });
      setDetailData(data.detail);
    } catch (e: any) {
      toast.error(e.message || "Failed to load material details");
    } finally {
      setIsPageLoading(false);
    }
  }, [params.id]);

  const fetchConsumption = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsConsumptionLoading(true);
      const data = await getRawMaterialConsumptionSummary({
        material_id: params.id,
        timeframe: consumptionTimeframe
      });
      setConsumptionChartData(data.chart_data);
      setConsumptionRecentUsage(data.recent_usage);
    } catch (e: any) {
      toast.error(e.message || "Failed to load consumption summary");
    } finally {
      setIsConsumptionLoading(false);
    }
  }, [params.id, consumptionTimeframe]);

  const fetchMovements = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsMovementLoading(true);
      const data = await getRawMaterialMovements({
        material_id: params.id,
        page: movementPage,
        page_size: movementPageSize,
        movement_type: movementTypeFilter === 'ALL' ? undefined : movementTypeFilter,
        date_from: movementDateFrom || undefined,
        date_to: movementDateTo || undefined
      });
      setMovementList(data.list);
      setMovementTotal(data.total);
    } catch (e: any) {
      toast.error(e.message || "Failed to load movement log");
    } finally {
      setIsMovementLoading(false);
    }
  }, [params.id, movementPage, movementPageSize, movementTypeFilter, movementDateFrom, movementDateTo]);

  const fetchPurchases = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsPurchaseLoading(true);
      const data = await getRawMaterialPurchases({
        material_id: params.id,
        page: purchasePage,
        page_size: purchasePageSize,
        date_from: purchaseDateFrom || undefined,
        date_to: purchaseDateTo || undefined
      });
      setPurchaseList(data.list);
      setPurchaseTotal(data.total);
    } catch (e: any) {
      toast.error(e.message || "Failed to load purchase history");
    } finally {
      setIsPurchaseLoading(false);
    }
  }, [params.id, purchasePage, purchasePageSize, purchaseDateFrom, purchaseDateTo]);

  useEffect(() => { fetchDetail(); }, [fetchDetail]);
  useEffect(() => { fetchConsumption(); }, [fetchConsumption]);
  useEffect(() => { fetchMovements(); }, [fetchMovements]);
  useEffect(() => { fetchPurchases(); }, [fetchPurchases]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof ManualMovementForm>(field: K, value: ManualMovementForm[K]) => {
    setManualMovementForm(prev => ({ ...prev, [field]: value }));
  };

  const handleEditMaterial = () => {
    if (detailData) {
      RawMaterialEdit.navigateToWithId(router, { id: detailData.material_id });
    }
  };

  const handleGoToPurchaseDetail = (purchaseId: string) => {
    MaterialPurchaseDetail.navigateToWithPurchaseId(router, { purchaseId });
  };

  const handleManualMovementSubmit = async () => {
    if (!manualMovementForm.net_change) return;
    try {
      setIsManualMovementSubmitting(true);
      await logManualMovement({
        material_id: params.id,
        net_change: Number(manualMovementForm.net_change),
        notes: manualMovementForm.notes
      });
      toast.success("Manual movement logged successfully");
      setIsManualMovementOpen(false);
      setManualMovementForm({ net_change: '', notes: '' });
      fetchDetail();
      fetchMovements();
    } catch (e: any) {
      toast.error(e.message || "Failed to log movement");
    } finally {
      setIsManualMovementSubmitting(false);
    }
  };

  const handleDownloadReport = () => {
    toast.info("Report downloading started (mocked)");
  };

  const state: RawMaterialDetailState = {
    isPageLoading,
    detailData,
    consumptionTimeframe,
    consumptionChartData,
    consumptionRecentUsage,
    isConsumptionLoading,
    movementPage,
    movementPageSize,
    movementTypeFilter,
    movementDateFrom,
    movementDateTo,
    movementList,
    movementTotal,
    isMovementLoading,
    purchasePage,
    purchasePageSize,
    purchaseDateFrom,
    purchaseDateTo,
    purchaseList,
    purchaseTotal,
    isPurchaseLoading,
    isManualMovementOpen,
    manualMovementForm,
    isManualMovementSubmitting,
  };

  const handlers: RawMaterialDetailHandlers = {
    handleFormFieldChange,
    handleEditMaterial,
    handleGoToPurchaseDetail,
    handleManualMovementSubmit,
    handleDownloadReport,
    setConsumptionTimeframe,
    setMovementPage,
    setMovementTypeFilter,
    setMovementDateFrom,
    setMovementDateTo,
    setPurchasePage,
    setPurchaseDateFrom,
    setPurchaseDateTo,
    setIsManualMovementOpen,
  };

  return { state, handlers };
};
