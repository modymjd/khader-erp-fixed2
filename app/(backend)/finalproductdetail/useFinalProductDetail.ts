'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  FinalProductDetail,
  FinalProductEdit,
  InventoryMovementLog,
  ProductionOrderDetail
} from '@/backend/route-params';
import type {
  ProductStatus,
  MovementType,
  ProductionStatus,
  OrderStatus,
  ReturnType,
  ReturnStatus,
  FinalProductProfile,
  MovementItem,
  ProductionOrderItem,
  SalesHistoryItem,
  ReturnsHistoryItem
} from '@/backend/actions/FinalProductDetail';
import {
  getFinalProductProfile,
  getFinalProductMovements,
  getFinalProductProductionOrders,
  getFinalProductSalesHistory,
  getFinalProductReturnsHistory
} from '@/backend/actions/FinalProductDetail';
import { toast } from "sonner";

// Inner Type
type TabValue = 'movements' | 'production' | 'sales' | 'returns';

// Inner Function
declare function safeFormatDate(isoString?: string): string;

// Export States
export interface FinalProductDetailState {
  /** 产品 ID */
  productId: string | undefined;
  /** 基础信息加载状态 */
  profileLoading: boolean;
  /** 产品详细档案 */
  profile: FinalProductProfile | null;
  /** 当前激活的标签页 */
  activeTab: TabValue;
  /** 当前页码 */
  page: number;
  /** 列表数据加载状态 */
  listLoading: boolean;
  /** 列表总条数 */
  totalCount: number;
  /** 库存异动列表数据 */
  movements: MovementItem[];
  /** 生产工单列表数据 */
  productionOrders: ProductionOrderItem[];
  /** 销售历史列表数据 */
  salesHistory: SalesHistoryItem[];
  /** 退货历史列表数据 */
  returnsHistory: ReturnsHistoryItem[];
  /** 总页数 */
  totalPages: number;
  /** 库存健康度信息 */
  stockHealth: {
    status: string;
    percentage: number;
    variant: 'default' | 'destructive' | 'secondary';
  };
  /** 状态标签映射 */
  labels: {
    STATUS: Record<ProductStatus, string>;
    MOVEMENT_TYPE: Record<MovementType, string>;
    PRODUCTION_STATUS: Record<ProductionStatus, string>;
    ORDER_STATUS: Record<OrderStatus, string>;
    RETURN_TYPE: Record<ReturnType, string>;
    RETURN_STATUS: Record<ReturnStatus, string>;
  };
}

// Export Handlers
export interface FinalProductDetailHandlers {
  /** 切换标签页 */
  handleTabChange: (value: string) => void;
  /** 上一页 */
  handlePrevPage: () => void;
  /** 下一页 */
  handleNextPage: () => void;
  /** 跳转至编辑页面 */
  navigateToEdit: () => void;
  /** 跳转至审计日志 */
  navigateToAuditLog: () => void;
  /** 跳转至生产详情 */
  navigateToProductionDetail: (id: string) => void;
  /** 日期格式化工具 */
  formatDate: (isoString?: string) => string;
}

export const useFinalProductDetail = (): {
  state: FinalProductDetailState;
  handlers: FinalProductDetailHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { id: productId } = FinalProductDetail.getParams(searchParams);

  const PAGE_SIZE = 10;

  // ===== State =====
  const [profileLoading, setProfileLoading] = useState(true);
  const [profile, setProfile] = useState<FinalProductProfile | null>(null);
  const [activeTab, setActiveTab] = useState<TabValue>('movements');
  const [page, setPage] = useState(1);
  const [listLoading, setListLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [movements, setMovements] = useState<MovementItem[]>([]);
  const [productionOrders, setProductionOrders] = useState<ProductionOrderItem[]>([]);
  const [salesHistory, setSalesHistory] = useState<SalesHistoryItem[]>([]);
  const [returnsHistory, setReturnsHistory] = useState<ReturnsHistoryItem[]>([]);

  // ===== Constants =====
  const labels: FinalProductDetailState['labels'] = {
    STATUS: { ACTIVE: 'Active', INACTIVE: 'Inactive', DISCONTINUED: 'Discontinued' },
    MOVEMENT_TYPE: {
      OPENING_BALANCE: 'Opening Balance',
      PURCHASE: 'Purchase',
      PRODUCTION_CONSUMPTION: 'Production Consumption',
      PRODUCTION_OUTPUT: 'Production Output',
      SALE: 'Sale',
      CUSTOMER_RETURN: 'Customer Return',
      SUPPLIER_RETURN: 'Supplier Return',
      DAMAGE: 'Damage',
      ADJUSTMENT: 'Adjustment',
    },
    PRODUCTION_STATUS: { PLANNED: 'Planned', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed', CANCELLED: 'Cancelled' },
    ORDER_STATUS: {
      DRAFT: 'Draft', PENDING: 'Pending', CONFIRMED: 'Confirmed', IN_PRODUCTION: 'In Production',
      READY: 'Ready', DELIVERED: 'Delivered', COMPLETED: 'Completed', CANCELLED: 'Cancelled', RETURNED: 'Returned'
    },
    RETURN_TYPE: { CUSTOMER_RETURN: 'Customer Return', SUPPLIER_RETURN: 'Supplier Return', INTERNAL_RETURN: 'Internal Return' },
    RETURN_STATUS: { DRAFT: 'Draft', PROCESSED: 'Processed', CANCELLED: 'Cancelled' },
  };

  // ===== Derived State =====
  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalCount / PAGE_SIZE)), [totalCount]);

  const stockHealth = useMemo(() => {
    if (!profile) return { status: 'Unknown', percentage: 0, variant: 'default' as const };
    const { product_quantity, product_low_stock_threshold } = profile;
    if (product_quantity <= product_low_stock_threshold) {
      return { status: 'Critical', percentage: (product_quantity / (product_low_stock_threshold || 1)) * 100, variant: 'destructive' as const };
    }
    if (product_quantity <= product_low_stock_threshold * 1.5) {
      return { status: 'Warning', percentage: 100, variant: 'secondary' as const };
    }
    return { status: 'Healthy', percentage: 100, variant: 'default' as const };
  }, [profile]);

  // ===== Helpers =====
  const formatDate = (isoString?: string) => {
    if (!isoString) return '-';
    return isoString.replace('T', ' ').split('.')[0].replace('Z', '');
  };

  // ===== Effects =====
  useEffect(() => {
    if (!productId) {
      toast.error('Invalid Product ID');
      setProfileLoading(false);
      return;
    }
    let isMounted = true;
    const fetchProfile = async () => {
      try {
        setProfileLoading(true);
        const data = await getFinalProductProfile({ product_id: productId });
        if (isMounted) setProfile(data.profile);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load product profile');
      } finally {
        if (isMounted) setProfileLoading(false);
      }
    };
    fetchProfile();
    return () => { isMounted = false; };
  }, [productId]);

  useEffect(() => {
    if (!productId) return;
    let isMounted = true;
    const fetchTabContent = async () => {
      try {
        setListLoading(true);
        const payload = { product_id: productId, page, page_size: PAGE_SIZE };
        if (activeTab === 'movements') {
          const data = await getFinalProductMovements(payload);
          if (isMounted) { setMovements(data.list); setTotalCount(data.total); }
        } else if (activeTab === 'production') {
          const data = await getFinalProductProductionOrders(payload);
          if (isMounted) { setProductionOrders(data.list); setTotalCount(data.total); }
        } else if (activeTab === 'sales') {
          const data = await getFinalProductSalesHistory(payload);
          if (isMounted) { setSalesHistory(data.list); setTotalCount(data.total); }
        } else if (activeTab === 'returns') {
          const data = await getFinalProductReturnsHistory(payload);
          if (isMounted) { setReturnsHistory(data.list); setTotalCount(data.total); }
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load list data');
      } finally {
        if (isMounted) setListLoading(false);
      }
    };
    fetchTabContent();
    return () => { isMounted = false; };
  }, [productId, activeTab, page]);

  // ===== Handlers =====
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabValue);
    setPage(1);
  };

  const handlePrevPage = () => setPage(p => Math.max(1, p - 1));
  const handleNextPage = () => setPage(p => Math.min(totalPages, p + 1));

  const navigateToEdit = () => {
    if (profile) FinalProductEdit.navigateToWithProductId(router, { productId: profile.product_id });
  };

  const navigateToAuditLog = () => {
    if (profile) InventoryMovementLog.navigateToWithFinalProductId(router, { finalProductId: profile.product_id });
  };

  const navigateToProductionDetail = (id: string) => {
    ProductionOrderDetail.navigateToWithProductionorderId(router, { productionorderId: id });
  };

  return {
    state: {
      productId, profileLoading, profile, activeTab, page, listLoading, totalCount,
      movements, productionOrders, salesHistory, returnsHistory, totalPages, stockHealth, labels
    },
    handlers: {
      handleTabChange, handlePrevPage, handleNextPage, navigateToEdit, navigateToAuditLog, navigateToProductionDetail, formatDate
    }
  };
};
