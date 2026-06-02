'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReturnCreate, ReturnList, ReturnDetail } from '@/backend/route-params';
import type { 
  ReturnType, 
  InventoryItemType, 
  ReturnReasonCategory,
  SearchSalesOrderOutput,
  SearchPurchaseOutput,
  SearchInventoryItemOutput,
  OrderReturnItem,
  PurchaseReturnItem,
  CreateReturnDraftInput
} from '@/backend/actions/ReturnCreate';
import { 
  searchSalesOrders,
  searchMaterialPurchases,
  searchInventoryItems,
  getSalesOrderReturnContext,
  getMaterialPurchaseReturnContext,
  createReturnDocDraft
} from '@/backend/actions/ReturnCreate';
import { toast } from "sonner";

// Inner Data Structure
export interface UIMatrixItem {
  ui_id: string;
  item_type: InventoryItemType;
  order_item_id?: string;
  raw_material_id?: string;
  final_product_id?: string;
  item_name: string;
  original_quantity: number;
  max_returnable_quantity: number;
  return_quantity: number;
  unit_price: number;
  return_reason: ReturnReasonCategory | '';
}

export interface ReturnCreateState {
  // 基础表单状态
  returnType: ReturnType | '';
  isTypeLocked: boolean;
  sourceId: string;
  isSourceLocked: boolean;
  returnDate: string;
  entityName: string;
  entityBalance: number;
  contextLoading: boolean;
  
  // 明细项数据
  matrixItems: UIMatrixItem[];
  availableOrderItems: OrderReturnItem[];
  availablePurchaseItems: PurchaseReturnItem[];
  
  // 备注与提交状态
  globalReason: string;
  internalNotes: string;
  isSubmitting: boolean;
  
  // 搜索弹窗状态 - 销售订单
  orderSearchQuery: string;
  orderSearchResults: SearchSalesOrderOutput[];
  isOrderSearchLoading: boolean;
  isOrderDialogOpen: boolean;
  
  // 搜索弹窗状态 - 采购订单
  purchaseSearchQuery: string;
  purchaseSearchResults: SearchPurchaseOutput[];
  isPurchaseSearchLoading: boolean;
  isPurchaseDialogOpen: boolean;
  
  // 搜索弹窗状态 - 库存项
  inventorySearchQuery: string;
  inventorySearchResults: SearchInventoryItemOutput[];
  isInventorySearchLoading: boolean;
  isInventoryDialogOpen: boolean;

  // 计算属性
  totalFinancialImpact: number;
  projectedMovements: Array<{
    ui_id: string;
    name: string;
    direction: string;
    quantity: number;
    target: string;
  }>;

  // 枚举映射标签
  RETURN_TYPE_LABELS: Record<ReturnType, string>;
  ITEM_TYPE_LABELS: Record<InventoryItemType, string>;
  REASON_LABELS: Record<ReturnReasonCategory, string>;
}

export interface ReturnCreateHandlers {
  setReturnType: (val: ReturnType) => void;
  setReturnDate: (val: string) => void;
  setGlobalReason: (val: string) => void;
  setInternalNotes: (val: string) => void;
  
  // 销售订单搜索
  setOrderSearchQuery: (val: string) => void;
  setIsOrderDialogOpen: (val: boolean) => void;
  handleSearchOrders: () => Promise<void>;
  
  // 采购订单搜索
  setPurchaseSearchQuery: (val: string) => void;
  setIsPurchaseDialogOpen: (val: boolean) => void;
  handleSearchPurchases: () => Promise<void>;
  
  // 库存搜索
  setInventorySearchQuery: (val: string) => void;
  setIsInventoryDialogOpen: (val: boolean) => void;
  handleSearchInventory: () => Promise<void>;
  
  // 明细项操作
  handleFetchRemaining: () => void;
  handleClearMatrix: () => void;
  handleAddInternalItem: (item: SearchInventoryItemOutput) => void;
  updateMatrixItem: <K extends keyof UIMatrixItem>(ui_id: string, field: K, value: UIMatrixItem[K]) => void;
  removeMatrixItem: (ui_id: string) => void;
  
  // 流程操作
  handleSaveDraft: () => Promise<void>;
  handleCancel: () => void;
  fetchOrderContext: (id: string) => Promise<void>;
  fetchPurchaseContext: (id: string) => Promise<void>;
}

export const useReturnCreate = (): { state: ReturnCreateState, handlers: ReturnCreateHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const getParams = ReturnCreate.getParams;
  const params = useMemo(() => getParams(searchParams), [searchParams, getParams]);

  // Labels
  const RETURN_TYPE_LABELS: Record<ReturnType, string> = {
    CUSTOMER_RETURN: 'Customer Return',
    SUPPLIER_RETURN: 'Supplier Return',
    INTERNAL_RETURN: 'Internal Return',
  };

  const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
    RAW_MATERIAL: 'Raw Material',
    FINAL_PRODUCT: 'Final Product',
  };

  const REASON_LABELS: Record<ReturnReasonCategory, string> = {
    DEFECTIVE: 'Defective',
    INCORRECT_ITEM: 'Incorrect Item',
    OVERSTOCK: 'Overstock',
    DAMAGE: 'Damage',
  };

  // State
  const [returnType, setReturnTypeState] = useState<ReturnType | ''>('');
  const [isTypeLocked, setIsTypeLocked] = useState(false);
  const [sourceId, setSourceId] = useState<string>('');
  const [isSourceLocked, setIsSourceLocked] = useState(false);
  const [returnDate, setReturnDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [entityName, setEntityName] = useState<string>('');
  const [entityBalance, setEntityBalance] = useState<number>(0);
  const [contextLoading, setContextLoading] = useState(false);
  const [availableOrderItems, setAvailableOrderItems] = useState<OrderReturnItem[]>([]);
  const [availablePurchaseItems, setAvailablePurchaseItems] = useState<PurchaseReturnItem[]>([]);
  const [matrixItems, setMatrixItems] = useState<UIMatrixItem[]>([]);
  const [globalReason, setGlobalReason] = useState<string>('');
  const [internalNotes, setInternalNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dialog States
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderSearchResults, setOrderSearchResults] = useState<SearchSalesOrderOutput[]>([]);
  const [isOrderSearchLoading, setIsOrderSearchLoading] = useState(false);
  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);

  const [purchaseSearchQuery, setPurchaseSearchQuery] = useState('');
  const [purchaseSearchResults, setPurchaseSearchResults] = useState<SearchPurchaseOutput[]>([]);
  const [isPurchaseSearchLoading, setIsPurchaseSearchLoading] = useState(false);
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false);

  const [inventorySearchQuery, setInventorySearchQuery] = useState('');
  const [inventorySearchResults, setInventorySearchResults] = useState<SearchInventoryItemOutput[]>([]);
  const [isInventorySearchLoading, setIsInventorySearchLoading] = useState(false);
  const [isInventoryDialogOpen, setIsInventoryDialogOpen] = useState(false);

  // Handlers: Context Fetching
  const fetchOrderContext = useCallback(async (id: string) => {
    setContextLoading(true);
    try {
      const ctx = await getSalesOrderReturnContext(id);
      setEntityName(ctx.customer_name);
      setEntityBalance(ctx.customer_balance);
      setAvailableOrderItems(ctx.items);
      setAvailablePurchaseItems([]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch order context');
    } finally {
      setContextLoading(false);
    }
  }, []);

  const fetchPurchaseContext = useCallback(async (id: string) => {
    setContextLoading(true);
    try {
      const ctx = await getMaterialPurchaseReturnContext(id);
      setEntityName(ctx.supplier_name);
      setEntityBalance(ctx.supplier_balance);
      setAvailablePurchaseItems(ctx.items);
      setAvailableOrderItems([]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch purchase context');
    } finally {
      setContextLoading(false);
    }
  }, []);

  // Initialization
  useEffect(() => {
    if (params.type && (params.type === 'CUSTOMER_RETURN' || params.type === 'SUPPLIER_RETURN' || params.type === 'INTERNAL_RETURN')) {
      setReturnTypeState(params.type as ReturnType);
      setIsTypeLocked(true);
    }

    if (params.orderId) {
      setReturnTypeState('CUSTOMER_RETURN');
      setIsTypeLocked(true);
      setSourceId(params.orderId);
      setIsSourceLocked(true);
      fetchOrderContext(params.orderId);
    } else if (params.purchaseId) {
      setReturnTypeState('SUPPLIER_RETURN');
      setIsTypeLocked(true);
      setSourceId(params.purchaseId);
      setIsSourceLocked(true);
      fetchPurchaseContext(params.purchaseId);
    }
  }, [params, fetchOrderContext, fetchPurchaseContext]);

  // Search Handlers
  const handleSearchOrders = async () => {
    setIsOrderSearchLoading(true);
    try {
      const results = await searchSalesOrders(orderSearchQuery);
      setOrderSearchResults(results);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Search failed');
    } finally {
      setIsOrderSearchLoading(false);
    }
  };

  const handleSearchPurchases = async () => {
    setIsPurchaseSearchLoading(true);
    try {
      const results = await searchMaterialPurchases(purchaseSearchQuery);
      setPurchaseSearchResults(results);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Search failed');
    } finally {
      setIsPurchaseSearchLoading(false);
    }
  };

  const handleSearchInventory = async () => {
    setIsInventorySearchLoading(true);
    try {
      const results = await searchInventoryItems(inventorySearchQuery);
      setInventorySearchResults(results);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Search failed');
    } finally {
      setIsInventorySearchLoading(false);
    }
  };

  // Matrix Handlers
  const handleFetchRemaining = () => {
    const newItems: UIMatrixItem[] = [];
    if (returnType === 'CUSTOMER_RETURN') {
      availableOrderItems.forEach(item => {
        if (item.max_returnable_quantity > 0 && !matrixItems.some(m => m.order_item_id === item.order_item_id)) {
          newItems.push({
            ui_id: `oi_${item.order_item_id}`,
            item_type: item.item_type,
            order_item_id: item.order_item_id,
            final_product_id: item.final_product_id,
            item_name: item.item_name,
            original_quantity: item.original_quantity,
            max_returnable_quantity: item.max_returnable_quantity,
            return_quantity: 0,
            unit_price: item.unit_price,
            return_reason: ''
          });
        }
      });
    } else if (returnType === 'SUPPLIER_RETURN') {
      availablePurchaseItems.forEach(item => {
        if (item.max_returnable_quantity > 0 && !matrixItems.some(m => m.raw_material_id === item.raw_material_id)) {
          newItems.push({
            ui_id: `rm_${item.raw_material_id}`,
            item_type: item.item_type,
            raw_material_id: item.raw_material_id,
            item_name: item.item_name,
            original_quantity: item.original_quantity,
            max_returnable_quantity: item.max_returnable_quantity,
            return_quantity: 0,
            unit_price: item.unit_price,
            return_reason: ''
          });
        }
      });
    }

    if (newItems.length > 0) {
      setMatrixItems(prev => [...prev, ...newItems]);
    } else {
      toast.info("No more returnable items available from the source document.");
    }
  };

  const handleClearMatrix = () => setMatrixItems([]);

  const handleAddInternalItem = (item: SearchInventoryItemOutput) => {
    if (matrixItems.some(m => (m.raw_material_id === item.item_id || m.final_product_id === item.item_id))) {
      toast.warning("Item is already in the list");
      return;
    }
    setMatrixItems(prev => [...prev, {
      ui_id: `inv_${item.item_id}`,
      item_type: item.item_type,
      raw_material_id: item.item_type === 'RAW_MATERIAL' ? item.item_id : undefined,
      final_product_id: item.item_type === 'FINAL_PRODUCT' ? item.item_id : undefined,
      item_name: item.item_name,
      original_quantity: item.current_quantity,
      max_returnable_quantity: item.current_quantity,
      return_quantity: 0,
      unit_price: item.unit_price,
      return_reason: ''
    }]);
    setIsInventoryDialogOpen(false);
  };

  const updateMatrixItem = <K extends keyof UIMatrixItem>(ui_id: string, field: K, value: UIMatrixItem[K]) => {
    setMatrixItems(prev => prev.map(item => 
      item.ui_id === ui_id ? { ...item, [field]: value } : item
    ));
  };

  const removeMatrixItem = (ui_id: string) => {
    setMatrixItems(prev => prev.filter(item => item.ui_id !== ui_id));
  };

  // Computed
  const totalFinancialImpact = useMemo(() => {
    return matrixItems.reduce((sum, item) => sum + (item.return_quantity * item.unit_price), 0);
  }, [matrixItems]);

  const projectedMovements = useMemo(() => {
    return matrixItems.filter(item => item.return_quantity > 0).map(item => {
      let direction = 'OUT';
      let target = 'Unknown';
      if (returnType === 'CUSTOMER_RETURN') {
        direction = 'IN'; target = 'Final Product';
      } else if (returnType === 'SUPPLIER_RETURN') {
        direction = 'OUT'; target = 'Raw Material';
      } else if (returnType === 'INTERNAL_RETURN') {
        direction = 'OUT'; target = 'Damaged Inventory';
      }
      return { ui_id: item.ui_id, name: item.item_name, direction, quantity: item.return_quantity, target };
    });
  }, [matrixItems, returnType]);

  // Final Action Handlers
  const handleSaveDraft = async () => {
    if (!returnType) { toast.error("Please select a return type."); return; }
    if ((returnType === 'CUSTOMER_RETURN' || returnType === 'SUPPLIER_RETURN') && !sourceId) {
      toast.error("Please select a source document."); return;
    }
    if (matrixItems.length === 0) { toast.error("Please add at least one item to return."); return; }
    
    const invalidItems = matrixItems.filter(i => 
      i.return_quantity <= 0 || i.return_quantity > i.max_returnable_quantity || !i.return_reason
    );
    if (invalidItems.length > 0) {
      toast.error("Please ensure all items have a valid return quantity and selected reason."); return;
    }
    if (!globalReason.trim()) { toast.error("Global return reason is required."); return; }
    if (!returnDate) { toast.error("Return date is required."); return; }

    setIsSubmitting(true);
    try {
      const payload: CreateReturnDraftInput = {
        type: returnType,
        order_id: returnType === 'CUSTOMER_RETURN' ? sourceId : undefined,
        purchase_id: returnType === 'SUPPLIER_RETURN' ? sourceId : undefined,
        return_date: new Date(returnDate + 'T00:00:00Z').toISOString(),
        global_reason: globalReason,
        internal_notes: internalNotes || undefined,
        items: matrixItems.map(m => ({
          item_type: m.item_type,
          order_item_id: m.order_item_id,
          raw_material_id: m.raw_material_id,
          final_product_id: m.final_product_id,
          return_quantity: m.return_quantity,
          unit_price: m.unit_price,
          return_reason: m.return_reason as ReturnReasonCategory
        }))
      };
      const result = await createReturnDocDraft(payload);
      toast.success("Return document draft created successfully.");
      ReturnDetail.navigateToWithId(router, { id: result.return_doc_id });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Submission failed');
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => ReturnList.navigateTo(router);

  return {
    state: {
      returnType, isTypeLocked, sourceId, isSourceLocked, returnDate, entityName, entityBalance, contextLoading,
      matrixItems, availableOrderItems, availablePurchaseItems, globalReason, internalNotes, isSubmitting,
      orderSearchQuery, orderSearchResults, isOrderSearchLoading, isOrderDialogOpen,
      purchaseSearchQuery, purchaseSearchResults, isPurchaseSearchLoading, isPurchaseDialogOpen,
      inventorySearchQuery, inventorySearchResults, isInventorySearchLoading, isInventoryDialogOpen,
      totalFinancialImpact, projectedMovements,
      RETURN_TYPE_LABELS, ITEM_TYPE_LABELS, REASON_LABELS
    },
    handlers: {
      setReturnType: (val) => {
        setReturnTypeState(val);
        setSourceId('');
        setEntityName('');
        setEntityBalance(0);
        setMatrixItems([]);
      },
      setReturnDate, setGlobalReason, setInternalNotes,
      setOrderSearchQuery, setIsOrderDialogOpen, handleSearchOrders,
      setPurchaseSearchQuery, setIsPurchaseDialogOpen, handleSearchPurchases,
      setInventorySearchQuery, setIsInventoryDialogOpen, handleSearchInventory,
      handleFetchRemaining, handleClearMatrix, handleAddInternalItem, updateMatrixItem, removeMatrixItem,
      handleSaveDraft, handleCancel, fetchOrderContext, fetchPurchaseContext
    }
  };
};
