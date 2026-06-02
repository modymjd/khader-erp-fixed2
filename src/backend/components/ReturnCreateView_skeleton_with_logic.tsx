'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReturnCreate, ReturnList, ReturnDetail } from '@/backend/route-params';
import type { ReturnType, InventoryItemType, ReturnReasonCategory, SearchSalesOrderOutput, SearchPurchaseOutput, SearchInventoryItemOutput, OrderReturnItem, PurchaseReturnItem, SalesOrderReturnContext, MaterialPurchaseReturnContext, CreateReturnItemInput, CreateReturnDraftInput } from '@/backend/actions/ReturnCreate';
import { searchSalesOrders, searchMaterialPurchases, searchInventoryItems, getSalesOrderReturnContext, getMaterialPurchaseReturnContext, createReturnDocDraft } from '@/backend/actions/ReturnCreate';
import { toast } from "sonner";
import { Button, Input, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Badge } from '@/backend/components/ui'; // Assuming standard shadcn exports

// ===== 枚举映射 =====
const RETURN_TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return'
};
const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};
const REASON_LABELS: Record<ReturnReasonCategory, string> = {
  DEFECTIVE: 'Defective',
  INCORRECT_ITEM: 'Incorrect Item',
  OVERSTOCK: 'Overstock',
  DAMAGE: 'Damage'
};

// ===== 页面入参 =====
const getParams = ReturnCreate.getParams;

// ===== Data Structures for UI =====
interface UIMatrixItem {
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
export default function ReturnCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State: Module A (Context) =====
  const [returnType, setReturnType] = useState<ReturnType | ''>('');
  const [isTypeLocked, setIsTypeLocked] = useState(false);
  const [sourceId, setSourceId] = useState<string>('');
  const [isSourceLocked, setIsSourceLocked] = useState(false);
  const [returnDate, setReturnDate] = useState<string>(useMemo(() => new Date().toISOString().split('T')[0], []));
  const [entityName, setEntityName] = useState<string>('');
  const [entityBalance, setEntityBalance] = useState<number>(0);
  const [contextLoading, setContextLoading] = useState(false);

  // ===== State: Available Items from Source =====
  const [availableOrderItems, setAvailableOrderItems] = useState<OrderReturnItem[]>([]);
  const [availablePurchaseItems, setAvailablePurchaseItems] = useState<PurchaseReturnItem[]>([]);

  // ===== State: Module B (Matrix) =====
  const [matrixItems, setMatrixItems] = useState<UIMatrixItem[]>([]);

  // ===== State: Module C (Impact) =====
  const [globalReason, setGlobalReason] = useState<string>('');
  const [internalNotes, setInternalNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== State: Dialogs =====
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

  // ===== Handlers: Data Fetching =====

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

  // ===== Effects: Initialization =====
  useEffect(() => {
    let initialType: ReturnType | '' = '';
    if (params.type && (params.type === 'CUSTOMER_RETURN' || params.type === 'SUPPLIER_RETURN' || params.type === 'INTERNAL_RETURN')) {
      initialType = params.type as ReturnType;
      setReturnType(initialType);
      setIsTypeLocked(true);
    }
    if (params.orderId) {
      initialType = 'CUSTOMER_RETURN';
      setReturnType('CUSTOMER_RETURN');
      setIsTypeLocked(true);
      setSourceId(params.orderId);
      setIsSourceLocked(true);
      fetchOrderContext(params.orderId);
    } else if (params.purchaseId) {
      initialType = 'SUPPLIER_RETURN';
      setReturnType('SUPPLIER_RETURN');
      setIsTypeLocked(true);
      setSourceId(params.purchaseId);
      setIsSourceLocked(true);
      fetchPurchaseContext(params.purchaseId);
    }
  }, [params, fetchOrderContext, fetchPurchaseContext]);

  // ===== Handlers: Search Dialogs =====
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

  // ===== Handlers: Matrix Operations =====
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
  const handleClearMatrix = () => {
    setMatrixItems([]);
  };
  const handleAddInternalItem = (item: SearchInventoryItemOutput) => {
    if (matrixItems.some(m => m.raw_material_id === item.item_id || m.final_product_id === item.item_id)) {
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
      // For internal, original shows current stock
      max_returnable_quantity: item.current_quantity,
      return_quantity: 0,
      unit_price: item.unit_price,
      return_reason: ''
    }]);
    setIsInventoryDialogOpen(false);
  };
  const updateMatrixItem = <K extends keyof UIMatrixItem,>(ui_id: string, field: K, value: UIMatrixItem[K]) => {
    setMatrixItems(prev => prev.map((item, index) => item.ui_id === ui_id ? {
      ...item,
      [field]: value
    } : item));
  };
  const removeMatrixItem = (ui_id: string) => {
    setMatrixItems(prev => prev.filter(item => item.ui_id !== ui_id));
  };

  // ===== Computed Impact =====
  const totalFinancialImpact = useMemo(() => {
    return matrixItems.reduce((sum, item) => sum + item.return_quantity * item.unit_price, 0);
  }, [matrixItems]);
  const projectedMovements = useMemo(() => {
    return matrixItems.filter(item => item.return_quantity > 0).map((item, index) => {
      let direction = 'OUT';
      let target = 'Unknown';
      if (returnType === 'CUSTOMER_RETURN') {
        direction = 'IN';
        target = 'Final Product';
      } else if (returnType === 'SUPPLIER_RETURN') {
        direction = 'OUT';
        target = 'Raw Material';
      } else if (returnType === 'INTERNAL_RETURN') {
        direction = 'OUT';
        target = 'Damaged Inventory';
      }
      return {
        ui_id: item.ui_id,
        name: item.item_name,
        direction,
        quantity: item.return_quantity,
        target
      };
    });
  }, [matrixItems, returnType]);

  // ===== Handlers: Submit =====
  const handleSaveDraft = async () => {
    if (!returnType) {
      toast.error("Please select a return type.");
      return;
    }
    if ((returnType === 'CUSTOMER_RETURN' || returnType === 'SUPPLIER_RETURN') && !sourceId) {
      toast.error("Please select a source document.");
      return;
    }
    if (matrixItems.length === 0) {
      toast.error("Please add at least one item to return.");
      return;
    }

    // Validation
    const invalidItems = matrixItems.filter(i => i.return_quantity <= 0 || i.return_quantity > i.max_returnable_quantity || !i.return_reason);
    if (invalidItems.length > 0) {
      toast.error("Please ensure all items have a valid return quantity and selected reason.");
      return;
    }
    if (!globalReason.trim()) {
      toast.error("Global return reason is required.");
      return;
    }
    if (!returnDate) {
      toast.error("Return date is required.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: CreateReturnDraftInput = {
        type: returnType,
        order_id: returnType === 'CUSTOMER_RETURN' ? sourceId : undefined,
        purchase_id: returnType === 'SUPPLIER_RETURN' ? sourceId : undefined,
        return_date: new Date(returnDate + 'T00:00:00Z').toISOString(),
        // Use 00:00:00Z to preserve semantic date
        global_reason: globalReason,
        internal_notes: internalNotes || undefined,
        items: matrixItems.map((m, index) => ({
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
      ReturnDetail.navigateToWithId(router, {
        id: result.return_doc_id
      });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Submission failed');
      setIsSubmitting(false);
    }
  };
  const handleCancel = () => {
    ReturnList.navigateTo(router);
  };

  // ===== Render =====
  return <div data-api-unique-id='returncreateview-skeleton-with-logic-r2f0a274d1353d007-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
      {/* 1. Page Header Section (Handled implicitly by layout, but actions rendered here) */}
      <header data-api-unique-id='returncreateview-skeleton-with-logic-rf2eab625801c47cc-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
        <div data-api-unique-id='returncreateview-skeleton-with-logic-r661b84289aa22160-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <Badge variant="secondary" data-api-unique-id='returncreateview-skeleton-with-logic-re3ef6ded5e7e2abf-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>DRAFT</Badge>
        </div>
        <div data-api-unique-id='returncreateview-skeleton-with-logic-r69f4b64e8f6d386b-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='returncreateview-skeleton-with-logic-r9e358d89f7622797-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Cancel & Return to List</Button>
          <Button onClick={handleSaveDraft} disabled={isSubmitting} data-api-unique-id='returncreateview-skeleton-with-logic-r2e8a0e7e3a3bb621-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Save as Draft</Button>
        </div>
      </header>

      {/* 2. Main Content Layout */}
      
      {/* Module A: Document Configuration Parameters */}
      <section data-api-unique-id='returncreateview-skeleton-with-logic-re7706261febb89b9-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
        <header data-api-unique-id='returncreateview-skeleton-with-logic-rc8dd71caa99be291-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='returncreateview-skeleton-with-logic-r064c473b17250528-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Return Context</h2>
        </header>
        <div data-api-unique-id='returncreateview-skeleton-with-logic-raceccc979fd02b21-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <div data-api-unique-id='returncreateview-skeleton-with-logic-r9beed25c8d9a1fee-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <label data-api-unique-id='returncreateview-skeleton-with-logic-r74636779c2af3f6a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Return Type</label>
            <Select value={returnType} onValueChange={val => {
            setReturnType(val as ReturnType);
            setSourceId('');
            setEntityName('');
            setEntityBalance(0);
            setMatrixItems([]);
          }} disabled={isTypeLocked} data-api-unique-id='returncreateview-skeleton-with-logic-rc0a49e3e5875cdb9-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='returncreateview-skeleton-with-logic-rf89e64624c334d53-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                <SelectValue placeholder="Select Return Type" data-api-unique-id='returncreateview-skeleton-with-logic-ra0c4a38cce0f0289-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='returncreateview-skeleton-with-logic-r3c34224acb6f37b3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                {Object.entries(RETURN_TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='returncreateview-skeleton-with-logic-ra972d03df091c27a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {returnType === 'CUSTOMER_RETURN' && <div data-api-unique-id='returncreateview-skeleton-with-logic-r94d7d74bb2c760b4-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
              <label data-api-unique-id='returncreateview-skeleton-with-logic-r6d4e75c90cebb58a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Source Document (Sales Order)</label>
              <div style={{
            display: 'flex',
            gap: '8px'
          }} data-api-unique-id='returncreateview-skeleton-with-logic-re30482a70b76125d-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                <Input value={sourceId} readOnly placeholder="Select an order..." data-api-unique-id='returncreateview-skeleton-with-logic-r8a4e26848937de26-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
                {!isSourceLocked && <Dialog open={isOrderDialogOpen} onOpenChange={setIsOrderDialogOpen} data-api-unique-id='returncreateview-skeleton-with-logic-r64960a0683832783-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                    <DialogTrigger asChild data-api-unique-id='returncreateview-skeleton-with-logic-rf5ec5e2152938026-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      <Button variant="outline" data-api-unique-id='returncreateview-skeleton-with-logic-r28e46e64053d5950-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search</Button>
                    </DialogTrigger>
                    <DialogContent data-api-unique-id='returncreateview-skeleton-with-logic-r4bf9601e6a07df6a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      <DialogHeader data-api-unique-id='returncreateview-skeleton-with-logic-r4e84ec3b4dc5fd37-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <DialogTitle data-api-unique-id='returncreateview-skeleton-with-logic-r950e8547ac0051b7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search Sales Orders</DialogTitle>
                      </DialogHeader>
                      <div style={{
                  display: 'flex',
                  gap: '8px'
                }} data-api-unique-id='returncreateview-skeleton-with-logic-r3317621f18dcee39-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <Input placeholder="Search by order code..." value={orderSearchQuery} onChange={e => setOrderSearchQuery(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-rbf5adbd6fce6679f-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
                        <Button onClick={handleSearchOrders} disabled={isOrderSearchLoading} data-api-unique-id='returncreateview-skeleton-with-logic-rbda3ba9609f3d541-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search</Button>
                      </div>
                      <Table data-api-unique-id='returncreateview-skeleton-with-logic-r72987826df0bdcb0-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <TableHeader data-api-unique-id='returncreateview-skeleton-with-logic-r89f17ead3d0d3c14-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-re1a1eb22121cee88-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-re80e45b0014d57c3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Order Code</TableHead>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r5dba939dbe0a87f7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Customer</TableHead>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r073c747316302656-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='returncreateview-skeleton-with-logic-rc7a4d4291de53f80-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          {orderSearchResults.length === 0 && !isOrderSearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r233650b128093039-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                              <TableCell colSpan={3} data-api-unique-id='returncreateview-skeleton-with-logic-rce8a10de35ddc6da-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>No results found.</TableCell>
                            </TableRow>}
                          {isOrderSearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r1e15c8bacd26a3d1-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                              <TableCell colSpan={3} data-api-unique-id='returncreateview-skeleton-with-logic-rdba1bdbdb5f71366-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Searching...</TableCell>
                            </TableRow>}
                          {orderSearchResults.map((order, index) => <TableRow key={order.order_id} data-api-unique-id='returncreateview-skeleton-with-logic-r02a7a1b01ead7a50-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r6f7f4f1f71cbc6cd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderSearchResults-${index}-order_code`} data-api-map-var-name='order'>{order.order_code}</TableCell>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rcccd6d417248c4a3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`orderSearchResults-${index}-customer_name`} data-api-map-var-name='order'>{order.customer_name}</TableCell>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-ra2779cea0deedad2-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                                <Button size="sm" onClick={() => {
                          setSourceId(order.order_id);
                          setIsOrderDialogOpen(false);
                          fetchOrderContext(order.order_id);
                          setMatrixItems([]);
                        }} data-api-unique-id='returncreateview-skeleton-with-logic-re83e7eca62e11184-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>Select</Button>
                              </TableCell>
                            </TableRow>)}
                        </TableBody>
                      </Table>
                    </DialogContent>
                  </Dialog>}
              </div>
            </div>}

          {returnType === 'SUPPLIER_RETURN' && <div data-api-unique-id='returncreateview-skeleton-with-logic-r2f9bc55584d019bd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
              <label data-api-unique-id='returncreateview-skeleton-with-logic-r94fd78bea9945e4c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Source Document (Material Purchase)</label>
              <div style={{
            display: 'flex',
            gap: '8px'
          }} data-api-unique-id='returncreateview-skeleton-with-logic-r0db7d98e333fd077-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                <Input value={sourceId} readOnly placeholder="Select a purchase..." data-api-unique-id='returncreateview-skeleton-with-logic-r409d03987ea79030-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
                {!isSourceLocked && <Dialog open={isPurchaseDialogOpen} onOpenChange={setIsPurchaseDialogOpen} data-api-unique-id='returncreateview-skeleton-with-logic-r8792d0a402b6daeb-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                    <DialogTrigger asChild data-api-unique-id='returncreateview-skeleton-with-logic-r9450b8d22b089ee4-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      <Button variant="outline" data-api-unique-id='returncreateview-skeleton-with-logic-r8b29d426b52022c7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search</Button>
                    </DialogTrigger>
                    <DialogContent data-api-unique-id='returncreateview-skeleton-with-logic-r43f828fd8b40ce73-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      <DialogHeader data-api-unique-id='returncreateview-skeleton-with-logic-r7e46030d422b109b-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <DialogTitle data-api-unique-id='returncreateview-skeleton-with-logic-r24a9b8599648b6d3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search Material Purchases</DialogTitle>
                      </DialogHeader>
                      <div style={{
                  display: 'flex',
                  gap: '8px'
                }} data-api-unique-id='returncreateview-skeleton-with-logic-r2daa3d824889ed04-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <Input placeholder="Search by purchase code..." value={purchaseSearchQuery} onChange={e => setPurchaseSearchQuery(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-rae47e1f043a21afc-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
                        <Button onClick={handleSearchPurchases} disabled={isPurchaseSearchLoading} data-api-unique-id='returncreateview-skeleton-with-logic-re94cfe4688e80f84-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search</Button>
                      </div>
                      <Table data-api-unique-id='returncreateview-skeleton-with-logic-re3eb51cef7dad075-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <TableHeader data-api-unique-id='returncreateview-skeleton-with-logic-r83ef0ac8ef3f9374-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r55722c5091d16c8e-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-rd80788ef17880823-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Purchase Code</TableHead>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r66c56c500f5d95d8-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Supplier</TableHead>
                            <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r0580c406b16d9090-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='returncreateview-skeleton-with-logic-r32c973e94b05ee6f-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          {purchaseSearchResults.length === 0 && !isPurchaseSearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-rc4b98c83c031a389-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                              <TableCell colSpan={3} data-api-unique-id='returncreateview-skeleton-with-logic-rcdd5be7c492f94ff-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>No results found.</TableCell>
                            </TableRow>}
                          {isPurchaseSearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r662a542828959ca0-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                              <TableCell colSpan={3} data-api-unique-id='returncreateview-skeleton-with-logic-r9e85d9e10b1dfdfd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Searching...</TableCell>
                            </TableRow>}
                          {purchaseSearchResults.map((purchase, index) => <TableRow key={purchase.purchase_id} data-api-unique-id='returncreateview-skeleton-with-logic-r6af8d0429c719a77-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r13b7c78131344487-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseSearchResults-${index}-purchase_code`} data-api-map-var-name='purchase'>{purchase.purchase_code}</TableCell>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rd45bd9ad30d1d72c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseSearchResults-${index}-supplier_name`} data-api-map-var-name='purchase'>{purchase.supplier_name}</TableCell>
                              <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r88ab7fd75328cbbe-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                                <Button size="sm" onClick={() => {
                          setSourceId(purchase.purchase_id);
                          setIsPurchaseDialogOpen(false);
                          fetchPurchaseContext(purchase.purchase_id);
                          setMatrixItems([]);
                        }} data-api-unique-id='returncreateview-skeleton-with-logic-rd7df20c6b3f53c08-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>Select</Button>
                              </TableCell>
                            </TableRow>)}
                        </TableBody>
                      </Table>
                    </DialogContent>
                  </Dialog>}
              </div>
            </div>}

          <div data-api-unique-id='returncreateview-skeleton-with-logic-rb2bc7e279747a4ed-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <label data-api-unique-id='returncreateview-skeleton-with-logic-r54042ae736a02cf5-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Return Date</label>
            <Input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-r3798946ab3a4e5d7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
          </div>
        </div>

        {/* Entity Preview Block */}
        {(returnType === 'CUSTOMER_RETURN' || returnType === 'SUPPLIER_RETURN') && <div data-api-unique-id='returncreateview-skeleton-with-logic-r67a4c6e431cc2114-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <p data-api-unique-id='returncreateview-skeleton-with-logic-r666874cd3d2b6f40-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>{contextLoading ? 'Loading Context...' : `Entity: ${entityName || 'N/A'}`}</p>
            <p data-api-unique-id='returncreateview-skeleton-with-logic-r161906e4061673f9-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Current Balance: {entityBalance.toFixed(2)}</p>
          </div>}
      </section>

      {/* Module B: Return Line Items Matrix */}
      <section data-api-unique-id='returncreateview-skeleton-with-logic-r6b3cfa5aab56cf49-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
        <header data-api-unique-id='returncreateview-skeleton-with-logic-r93091f2f10e5f5b0-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='returncreateview-skeleton-with-logic-ra1f8374855429850-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Item Processing</h2>
          <div data-api-unique-id='returncreateview-skeleton-with-logic-r2d3c4cf669376365-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            {(returnType === 'CUSTOMER_RETURN' || returnType === 'SUPPLIER_RETURN') && <Button variant="outline" onClick={handleFetchRemaining} disabled={!sourceId || contextLoading} data-api-unique-id='returncreateview-skeleton-with-logic-rd4611240a246bf9f-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                Fetch Remaining Items from Source
              </Button>}
            {returnType === 'INTERNAL_RETURN' && <Dialog open={isInventoryDialogOpen} onOpenChange={setIsInventoryDialogOpen} data-api-unique-id='returncreateview-skeleton-with-logic-r2cbd9ba24e7a204a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                <DialogTrigger asChild data-api-unique-id='returncreateview-skeleton-with-logic-r5888164c1882d2f1-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                  <Button variant="outline" data-api-unique-id='returncreateview-skeleton-with-logic-r1b62b54f0ce9e5ae-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search Inventory Items</Button>
                </DialogTrigger>
                <DialogContent data-api-unique-id='returncreateview-skeleton-with-logic-r77ffc215d517c6dd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                  <DialogHeader data-api-unique-id='returncreateview-skeleton-with-logic-rc16515307cea6fa6-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                    <DialogTitle data-api-unique-id='returncreateview-skeleton-with-logic-ra49612c2062af7c6-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search Inventory</DialogTitle>
                  </DialogHeader>
                  <div style={{
                display: 'flex',
                gap: '8px'
              }} data-api-unique-id='returncreateview-skeleton-with-logic-r4aa25322da874b38-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                    <Input placeholder="Search by item name..." value={inventorySearchQuery} onChange={e => setInventorySearchQuery(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-r27bd66476dc060fa-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
                    <Button onClick={handleSearchInventory} disabled={isInventorySearchLoading} data-api-unique-id='returncreateview-skeleton-with-logic-r81422a3993ec8211-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Search</Button>
                  </div>
                  <Table data-api-unique-id='returncreateview-skeleton-with-logic-re3ec6597f362a8a5-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                    <TableHeader data-api-unique-id='returncreateview-skeleton-with-logic-r33fb93a26f0fbdb3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r2f7ecb7b8f96083c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                        <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r37a55f7bc659a82e-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Type</TableHead>
                        <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r89cec615f79ce705-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Item Name</TableHead>
                        <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r657e84fbea8c8045-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Current Qty</TableHead>
                        <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-ra8778086a061506c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='returncreateview-skeleton-with-logic-rcc984bfe74b42bd7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                      {inventorySearchResults.length === 0 && !isInventorySearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r05022e42e3891e85-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          <TableCell colSpan={4} data-api-unique-id='returncreateview-skeleton-with-logic-r48d98a1100e805cd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>No results found.</TableCell>
                        </TableRow>}
                      {isInventorySearchLoading && <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-rdb9b9bfb302508a3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                          <TableCell colSpan={4} data-api-unique-id='returncreateview-skeleton-with-logic-rc0e16041ccc7fc49-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Searching...</TableCell>
                        </TableRow>}
                      {inventorySearchResults.map((item, index) => <TableRow key={item.item_id} data-api-unique-id='returncreateview-skeleton-with-logic-r26521785df877e61-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r8039f98b12bc5edd-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[item.item_type]}</TableCell>
                          <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-ra4f944a111c13054-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`inventorySearchResults-${index}-item_name`} data-api-map-var-name='item'>{item.item_name}</TableCell>
                          <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rcf123e85737795b2-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{item.current_quantity.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r0744424b3c5148fa-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                            <Button size="sm" onClick={() => handleAddInternalItem(item)} data-api-unique-id='returncreateview-skeleton-with-logic-r36bf85996ffc5751-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>Add</Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </DialogContent>
              </Dialog>}
            <Button variant="outline" onClick={handleClearMatrix} data-api-unique-id='returncreateview-skeleton-with-logic-r9be21ab6798ad8c4-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Clear All</Button>
          </div>
        </header>

        <Table data-api-unique-id='returncreateview-skeleton-with-logic-rcaae973d86023215-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='returncreateview-skeleton-with-logic-r55cda658aed3add7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-r47a5bc8231bbbba5-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r434f7ceae072d959-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Item Name</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r0efc71949646c298-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Original/Current Qty</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-rd6a8152f8cec338c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Max Returnable</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-rb931a214c570a140-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Return Qty</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-rc49ca309700551a5-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Unit Price</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r251ffc054dec54d1-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Return Reason</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-rd94f56dc26e7df50-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Line Impact</TableHead>
              <TableHead data-api-unique-id='returncreateview-skeleton-with-logic-r3daef3e7f674007f-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='returncreateview-skeleton-with-logic-r4363e36091cdba58-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            {matrixItems.length === 0 ? <TableRow data-api-unique-id='returncreateview-skeleton-with-logic-rd13210dc4499ed20-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='returncreateview-skeleton-with-logic-r571ce50d7ff478d2-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>No items added.</TableCell>
              </TableRow> : matrixItems.map((item, index) => <TableRow key={item.ui_id} data-api-unique-id='returncreateview-skeleton-with-logic-rcc10e2e7f5b1670c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rea86114e38f32def-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`matrixItems-${index}-item_name`} data-api-map-var-name='item'>{item.item_name}</TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rbb936edb1db03fa7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{item.original_quantity.toFixed(3)}</TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r5f723e020c5dbe6c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{item.max_returnable_quantity.toFixed(3)}</TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r46bf5cdbf96267d1-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Input type="number" min="0" max={item.max_returnable_quantity} step="0.001" value={item.return_quantity || ''} onChange={e => updateMatrixItem(item.ui_id, 'return_quantity', parseFloat(e.target.value) || 0)} data-api-unique-id='returncreateview-skeleton-with-logic-ra4115f9e118f42f2-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' />
                  </TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r98828d66694ad2c0-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r7f24ba876db68999-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Select value={item.return_reason} onValueChange={val => updateMatrixItem(item.ui_id, 'return_reason', val as ReturnReasonCategory)} data-api-unique-id='returncreateview-skeleton-with-logic-rfebbb04a4782f4e0-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <SelectTrigger data-api-unique-id='returncreateview-skeleton-with-logic-r6a862bda4fef91e4-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <SelectValue placeholder="Select Reason" data-api-unique-id='returncreateview-skeleton-with-logic-r9aae7028cbce539a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='returncreateview-skeleton-with-logic-rb5d891d687b69902-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        {Object.entries(REASON_LABELS).map(([key, label], index1) => <SelectItem key={key} value={key} data-api-unique-id='returncreateview-skeleton-with-logic-r0e2319e3175ee1d2-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-rc5c4ee61315c2169-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>{(item.return_quantity * item.unit_price).toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='returncreateview-skeleton-with-logic-r52451e1081d1ffeb-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="destructive" size="sm" onClick={() => removeMatrixItem(item.ui_id)} data-api-unique-id='returncreateview-skeleton-with-logic-r41384f7c2884cc9e-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1'>Remove</Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
        <div data-api-unique-id='returncreateview-skeleton-with-logic-rc9be3480615b4ac4-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <p data-api-unique-id='returncreateview-skeleton-with-logic-r0ca94a6ee3f538dc-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Matrix Validation: {matrixItems.length} lines. {matrixItems.some(i => i.return_quantity > i.max_returnable_quantity) ? 'Warning: Some quantities exceed max returnable limit.' : 'All quantities valid.'}</p>
        </div>
      </section>

      {/* Module C: Impact Analysis & Finalization */}
      <section data-api-unique-id='returncreateview-skeleton-with-logic-r83de83d3c3a563a7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
        <div data-api-unique-id='returncreateview-skeleton-with-logic-r72007b2bc956071b-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <header data-api-unique-id='returncreateview-skeleton-with-logic-r52e830b5c28875da-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <h2 data-api-unique-id='returncreateview-skeleton-with-logic-rbb50052f89e1932c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Remarks</h2>
          </header>
          <div data-api-unique-id='returncreateview-skeleton-with-logic-r41b9f793d18ca7da-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <label data-api-unique-id='returncreateview-skeleton-with-logic-r6e9d567a17716aa3-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Global Return Reason (Required)</label>
            <Textarea placeholder="Provide detailed justification for this return..." value={globalReason} onChange={e => setGlobalReason(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-rd94cffceb8d2bf77-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='returncreateview-skeleton-with-logic-r7df4514b49253581-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <label data-api-unique-id='returncreateview-skeleton-with-logic-r1d45dfea45548599-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Internal Notes</label>
            <Textarea placeholder="Internal context or audit notes..." value={internalNotes} onChange={e => setInternalNotes(e.target.value)} data-api-unique-id='returncreateview-skeleton-with-logic-r4db06ec9acde33e7-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' />
          </div>
        </div>

        <div data-api-unique-id='returncreateview-skeleton-with-logic-r11673deb48810756-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
          <header data-api-unique-id='returncreateview-skeleton-with-logic-r6abbbfa0ad84d691-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <h2 data-api-unique-id='returncreateview-skeleton-with-logic-r99247f0335294320-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Projected Impact Preview</h2>
          </header>
          <div data-api-unique-id='returncreateview-skeleton-with-logic-r54482c2c748ec86a-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <strong data-api-unique-id='returncreateview-skeleton-with-logic-rf0c75d1a4d8f3fff-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Notice:</strong> Draft mode: No stock or financial records will be altered until document is strictly POSTED.
          </div>
          
          <div data-api-unique-id='returncreateview-skeleton-with-logic-ra2d6c4c56497ed61-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='returncreateview-skeleton-with-logic-r20927dc5e0549d5d-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Total Return Value</h3>
            <p data-api-unique-id='returncreateview-skeleton-with-logic-rf41e082e74b48a35-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>{totalFinancialImpact.toFixed(2)}</p>
            <p data-api-unique-id='returncreateview-skeleton-with-logic-r473bc10e6b1c4fb1-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
              {returnType === 'CUSTOMER_RETURN' && 'Projects a pending customer refund / balance reduction.'}
              {returnType === 'SUPPLIER_RETURN' && 'Projects a pending supplier credit / balance reduction.'}
              {returnType === 'INTERNAL_RETURN' && 'Projects a raw/final damage cost impact.'}
            </p>
          </div>

          <div data-api-unique-id='returncreateview-skeleton-with-logic-rcce7637f9c2d980c-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='returncreateview-skeleton-with-logic-r7f534dc23572f780-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>Inventory Effect</h3>
            {projectedMovements.length === 0 ? <p data-api-unique-id='returncreateview-skeleton-with-logic-r45e95e942bd5d61f-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>No inventory effect calculated yet.</p> : <ul data-api-unique-id='returncreateview-skeleton-with-logic-r03a43b89e6467976-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic'>
                {projectedMovements.map((move, index) => <li key={move.ui_id} data-api-unique-id='returncreateview-skeleton-with-logic-r9f14017f5e971115-s2266328654' data-api-unique-page-name='src/backend/components/ReturnCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`projectedMovements-${index}-name`} data-api-map-var-name='move'>
                    {move.name} -&gt; {move.direction} -&gt; {move.quantity.toFixed(3)} -&gt; {move.target}
                  </li>)}
              </ul>}
          </div>
        </div>
      </section>

    </div>;
}