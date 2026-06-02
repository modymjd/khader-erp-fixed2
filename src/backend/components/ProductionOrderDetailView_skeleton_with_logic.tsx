'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { ProductionOrderDetail as ProductionOrderDetailRoute, ProductionOrderEdit, FinalProductDetail, RawMaterialDetail, DamagedInventoryList, InventoryMovementLog } from '@/backend/route-params';
import type { ProductionStatus, InventoryItemType, ProductionOrderDetail, GetProductionWasteOptionsOutput } from '@/backend/actions/ProductionOrderDetail';
import { getProductionOrderDetail, startProduction, completeProduction, cancelProduction, getProductionWasteOptions, logProductionWaste } from '@/backend/actions/ProductionOrderDetail';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

// ===== Enum Mappings =====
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
export default function ProductionOrderDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    productionorderId
  } = ProductionOrderDetailRoute.getParams(searchParams);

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
    if (data) ProductionOrderEdit.navigateToWithProductionOrderId(router, {
      productionOrderId: data.production_order_id
    });
  };
  const goToFinalProduct = () => {
    if (data) FinalProductDetail.navigateToWithId(router, {
      id: data.product_id
    });
  };
  const goToRawMaterial = (id: string) => {
    RawMaterialDetail.navigateToWithId(router, {
      id
    });
  };
  const goToDamagedList = (responsibleEmployeeId: string | null) => {
    if (responsibleEmployeeId) {
      DamagedInventoryList.navigateToWithResponsibleEmployeeId(router, {
        responsibleEmployeeId
      });
    } else {
      DamagedInventoryList.navigateTo(router);
    }
  };
  const goToMovementLogFull = (movementType?: string) => {
    if (movementType) {
      InventoryMovementLog.navigateToWithMovementType(router, {
        movementType
      });
    } else {
      InventoryMovementLog.navigateTo(router);
    }
  };

  // ===== Action Handlers =====
  const handleStartProduction = async () => {
    try {
      setIsStarting(true);
      await startProduction({
        production_order_id: productionorderId
      });
      toast.success("Production started successfully");
      await loadData();
    } catch (error) {} finally {
      setIsStarting(false);
    }
  };
  const handleCancelProduction = async () => {
    try {
      setIsCancelling(true);
      await cancelProduction({
        production_order_id: productionorderId
      });
      toast.success("Production order cancelled");
      setIsCancelDialogOpen(false);
      await loadData();
    } catch (error) {} finally {
      setIsCancelling(false);
    }
  };

  // --- Complete Form ---
  const handleCompleteFormChange = <K extends keyof CompleteFormState,>(field: K, value: CompleteFormState[K]) => {
    setCompleteForm(prev => ({
      ...prev,
      [field]: value
    }));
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
    } catch (error) {} finally {
      setIsSubmittingComplete(false);
    }
  };

  // --- Waste Form ---
  const handleWasteFormChange = <K extends keyof WasteFormState,>(field: K, value: WasteFormState[K]) => {
    setWasteForm(prev => {
      const next = {
        ...prev,
        [field]: value
      };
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
      } catch (error) {} finally {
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
    } catch (error) {} finally {
      setIsSubmittingWaste(false);
    }
  };

  // ===== Memos =====
  const filteredMovements = useMemo(() => {
    if (!data) return [];
    if (movementFilter === 'ALL') return data.movements;
    return data.movements.filter(m => m.movement_type === movementFilter);
  }, [data, movementFilter]);
  const progressPercentage = useMemo(() => {
    if (!data) return 0;
    if (data.planned_quantity === 0) return 0;
    const pct = (data.produced_quantity + data.waste_quantity) / data.planned_quantity * 100;
    return Math.min(Math.max(pct, 0), 100);
  }, [data]);
  const badgeVariant = useMemo(() => {
    if (!data) return 'default';
    switch (data.status) {
      case 'PLANNED':
        return 'secondary';
      case 'IN_PROGRESS':
        return 'default';
      case 'COMPLETED':
        return 'default';
      // Use success color if provided by framework usually, fallback default
      case 'CANCELLED':
        return 'destructive';
      default:
        return 'outline';
    }
  }, [data]);

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-rfce7bf7c100c25fe-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Loading production order details...</div>;
  }
  if (!data) {
    return <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5c1c98c824c38ae1-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcae09bb97630777c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Production order not found or invalid access.</p>
        <Button onClick={() => window.location.reload()} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf897965d0d45fb1b-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Retry</Button>
      </div>;
  }
  return <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r53ed6124c4fbf187-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
      {/* 1.1 Page Header Container */}
      <header data-api-unique-id='productionorderdetailview-skeleton-with-logic-r580f64ca5dbe2216-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6618d2a17698e99a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <span data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcef4a964a7836467-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Production Orders / {data.production_code}</span>
        </div>
        <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r967b968bb78957ca-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <h1 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r8eebdfe97723a473-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{data.production_code}</h1>
          <Button variant="link" onClick={goToFinalProduct} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rbe218dd3ecb37f08-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            {data.product_name}
          </Button>
          <Badge variant={badgeVariant} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r303486d64139a6b9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{STATUS_LABELS[data.status]}</Badge>
        </div>
        <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-reda4e06accd1832e-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && <Button variant="outline" onClick={goToEdit} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r555152012a9404d7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Edit Order</Button>}
          {data.status === 'PLANNED' && <Button onClick={handleStartProduction} disabled={isStarting} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r02abb8e1b1568425-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              {isStarting ? "Starting..." : "Start Production"}
            </Button>}
          {data.status === 'IN_PROGRESS' && <Button onClick={openCompleteDialog} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6f17a1c08d1ce53b-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Complete Production</Button>}
          {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && <Button variant="destructive" onClick={() => setIsCancelDialogOpen(true)} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6dbaa4f3b486a0ce-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Cancel Order</Button>}
        </div>
      </header>

      {/* 1.2 Key Metrics Dashboard */}
      <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9528749db1e03953-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='productionorderdetailview-skeleton-with-logic-rb24f6db87b835f4a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r8d7059df0913569f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-raf3a638aa4e82789-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Planned Target</CardTitle></CardHeader>
          <CardContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r78072489f9e6203a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2b27d5cb299c3b7e-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{data.planned_quantity} Units</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='productionorderdetailview-skeleton-with-logic-re54fbb898eec445a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r45e07339cf9b3940-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0651074541b3e7c4-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Actual Output</CardTitle></CardHeader>
          <CardContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r400acc3b95e57517-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r45bf8a19383e0b69-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{data.produced_quantity} Units</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='productionorderdetailview-skeleton-with-logic-r546a5e6a86d610da-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r8923c1fa6e9d0555-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-rbf9501bbb747ac3c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Waste Yield</CardTitle></CardHeader>
          <CardContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r7c3974ad20dd2f39-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r8b83c58cadb9503d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{data.waste_quantity} Units</p>
          </CardContent>
        </Card>
        <Card data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd2e4bd59a2385190-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2711a145ddaec0e8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-rdd539ad98b5cd6a4-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Progress Indicator</CardTitle></CardHeader>
          <CardContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2fe9e25ee2fbf1d3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <Progress value={progressPercentage} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf2d2017ecdcd0b2f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
            <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd70a77ced76dc844-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{progressPercentage.toFixed(1)}%</p>
          </CardContent>
        </Card>
      </section>

      {/* 1.3 Main Content Layout */}
      <main data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra1d72c8f08dd96c7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        {/* 1.3.1 Primary Data Column */}
        <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6cf981209ac81744-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          {/* Module A: Raw Material Consumption */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-r35fcb424f5368302-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <header data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6d3cd7d180477825-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4242a27033b321ef-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Raw Materials Consumption</h2>
            </header>
            {data.materials.length === 0 ? <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc0809de9732ac3ba-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>No raw materials planned.</p> : <Table data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra3fc2691e563b873-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2de373b115bd340d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3f43160daf301e3a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra865894e741edcb7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Material Code</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-rdb6b78acae457c13-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Material Name</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r16c21944dcd612ae-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Planned</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6b59719c6493f6df-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Consumed</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r52ff995198be13b3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Variance</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf543592136753785-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Global Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='productionorderdetailview-skeleton-with-logic-rda37f57165c02b48-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  {data.materials.map((mat, index) => <TableRow key={mat.material_id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r60d9cace34fcf721-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0c424cdc6aae5d79-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-material_code`} data-api-map-var-name='mat'>{mat.material_code}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1eede7b996faea92-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="link" onClick={() => goToRawMaterial(mat.material_id)} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r48ed8419dd809ec9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-material_name`} data-api-map-var-name='mat'>
                          {mat.material_name}
                        </Button>
                      </TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r327f643df3c15ed9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-planned_quantity`} data-api-map-var-name='mat'>{mat.planned_quantity}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r784ce5a099d52cc7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-consumed_quantity`} data-api-map-var-name='mat'>{mat.consumed_quantity}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6212584f8da4a2a5-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-variance`} data-api-map-var-name='mat'>{mat.variance}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra19ae541f97c494c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-global_stock_quantity`} data-api-map-var-name='mat'>{mat.global_stock_quantity}</TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </section>

          {/* Module B: Waste Records & Damaged Inventory */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-re53761b814046a59-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <header data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3360aaa7d8a32f97-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r25c03be17fed9809-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Waste & Damaged Inventory</h2>
              <Button onClick={openWasteDialog} data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra236500f84e2fa5d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Log Waste</Button>
            </header>
            {data.waste_records.length === 0 ? <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r58ea9dc6321fd8d9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>No waste records found.</p> : <Table data-api-unique-id='productionorderdetailview-skeleton-with-logic-rfc41eec62b662eb3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r433b72a20963ba09-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf9ecd01716008969-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r27c539e079c2524f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Damage Code</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r62cdc52caca7be9f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Item Details</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd0aa6a54a194ecea-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Quantity Lost</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r049b51142062cec4-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Reason</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc78325d415246500-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Responsible Employee</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5b7d1e24ed6312a1-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc9833924d6ee41c2-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  {data.waste_records.map((waste, index) => <TableRow key={waste.damage_id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r47c4da580bf092df-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r50d733a10963c789-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-damage_code`} data-api-map-var-name='waste'>{waste.damage_code}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r31d396e177d14002-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-item_details`} data-api-map-var-name='waste'>{waste.item_details}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-ree5be918ab6f6ee3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-quantity_lost`} data-api-map-var-name='waste'>{waste.quantity_lost}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-rb38b47405c876666-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-reason`} data-api-map-var-name='waste'>{waste.reason}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-rfdf9197d7deac67d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{waste.responsible_employee_name || 'N/A'}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-raaf215bf6275276e-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" onClick={() => goToDamagedList(waste.responsible_employee_id)} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1d6149301671ec36-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          View List
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </section>

          {/* Module C: Linked Inventory Movements Log */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-r516c8980716360ed-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <header data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5df4dfe3535a21c5-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r18db970247a413f7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Linked Inventory Movements</h2>
              <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r09e085ed5592b056-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <Button variant={movementFilter === 'ALL' ? 'default' : 'outline'} onClick={() => setMovementFilter('ALL')} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rb1e4ea274dd6c9ae-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>All</Button>
                <Button variant={movementFilter === 'PRODUCTION_CONSUMPTION' ? 'default' : 'outline'} onClick={() => setMovementFilter('PRODUCTION_CONSUMPTION')} data-api-unique-id='productionorderdetailview-skeleton-with-logic-re7985cc84ba277b0-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Consumption</Button>
                <Button variant={movementFilter === 'PRODUCTION_OUTPUT' ? 'default' : 'outline'} onClick={() => setMovementFilter('PRODUCTION_OUTPUT')} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r08edbed0f523592b-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Output</Button>
                <Button variant="ghost" onClick={() => goToMovementLogFull()} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r914b85358a1f05d6-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>View Full Log</Button>
              </div>
            </header>
            {filteredMovements.length === 0 ? <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r77ee54fcf68a1fe3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>No inventory movements linked yet.</p> : <Table data-api-unique-id='productionorderdetailview-skeleton-with-logic-r26de66e6a6a27d22-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-r911a75a61e2a450a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4aa7e90ec1b58028-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3033436155725b7f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Timestamp</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r95d55482e458acf3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Movement Type</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4f2ad959e9e9f1fb-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Item Details</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r203831731247c6f4-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Quantity Change</TableHead>
                    <TableHead data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6bf41f91649ba79e-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1b1037e10aeaec44-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  {filteredMovements.map((mov, index) => <TableRow key={mov.movement_id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r09e67b5d0aa4dda8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-rccb8fc55e6421577-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(mov.timestamp).toLocaleString()}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r744dbaa478c918db-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredMovements-${index}-movement_type`} data-api-map-var-name='mov'>{mov.movement_type}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-rbdad2bbaee7842b8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredMovements-${index}-item_details`} data-api-map-var-name='mov'>{mov.item_details}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc89e69a70550a0c1-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredMovements-${index}-quantity_change`} data-api-map-var-name='mov'>{mov.quantity_change}</TableCell>
                      <TableCell data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9ea9184cef3b6ef7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" onClick={() => goToMovementLogFull(mov.movement_type)} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3ef71f31e380b2ed-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          Audit Trail
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </section>
        </div>

        {/* 1.3.2 Secondary Data Column */}
        <aside data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0bb463a1b4d2c203-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          {/* Module D: Production Schedule & Lifecycle */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2512bfb0c493605f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r822446835cca3c13-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Production Lifecycle</h2>
            <ul data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2db61bbda5a8dea5-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              <li data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra082202db60cdca8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='productionorderdetailview-skeleton-with-logic-r34317d8eada722ec-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Production Date:</strong> {new Date(data.production_date).toLocaleDateString()}</li>
              <li data-api-unique-id='productionorderdetailview-skeleton-with-logic-r06c70391fa579351-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='productionorderdetailview-skeleton-with-logic-r7ccd2c1543a3280d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Actual Completion Date:</strong> {data.actual_completion_date ? new Date(data.actual_completion_date).toLocaleDateString() : 'Pending'}</li>
              <li data-api-unique-id='productionorderdetailview-skeleton-with-logic-r864be121604d344a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='productionorderdetailview-skeleton-with-logic-r51c8f84548fefc8f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Created By:</strong> {data.created_by_name || 'System'}</li>
              <li data-api-unique-id='productionorderdetailview-skeleton-with-logic-r40644c07ebf3a380-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'><strong data-api-unique-id='productionorderdetailview-skeleton-with-logic-r36dccd5d7adc608b-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Created At:</strong> {new Date(data.created_at).toLocaleString()}</li>
            </ul>
          </section>

          {/* Module E: Assigned Crew */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3486fbfdacba5abd-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd59a21cc6544d97d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Assigned Crew</h2>
            {data.crew.length === 0 ? <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4421c4c750e8e22e-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>No employees assigned.</p> : <ul data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5d92c8adcae1c2e2-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                {data.crew.map((member, index) => <li key={member.employee_id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9b400a594c82efe6-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='productionorderdetailview-skeleton-with-logic-r199c3835ea739725-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data.crew-${index}-employee_code`} data-api-map-var-name='member'>{member.employee_code} - {member.employee_name} ({member.position})</span>
                  </li>)}
              </ul>}
          </section>

          {/* Module F: Notes & Remarks */}
          <section data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd6658da6c17320bf-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='productionorderdetailview-skeleton-with-logic-r78933f8028f2c6af-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Notes & Remarks</h2>
            <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r59dbce707335c598-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{data.notes || 'No remarks provided.'}</p>
          </section>
        </aside>
      </main>

      {/* ===== Dialogs ===== */}

      {/* Complete Production Dialog */}
      <Dialog open={isCompleteDialogOpen} onOpenChange={setIsCompleteDialogOpen} data-api-unique-id='productionorderdetailview-skeleton-with-logic-re4b471c8a5549da8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc4bdf6fe2734b4b0-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc1391080781791d7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcfdd29ba3a7a9012-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Complete Production</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r7dca8455fce9ca91-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3f87169384caa9b8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Produced Quantity</label>
            <Input type="number" value={completeForm.produced_quantity} onChange={e => handleCompleteFormChange('produced_quantity', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4f859ac9db38c45d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5499373de6675d51-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r050794b23a15c720-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Waste Quantity (Optional)</label>
            <Input type="number" value={completeForm.waste_quantity} onChange={e => handleCompleteFormChange('waste_quantity', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc19f068a5ea8283d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
          </div>
          {Number(completeForm.waste_quantity) > 0 && <>
              <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcd18e8856e0599a9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r92ad298da0750722-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Waste Reason</label>
                <Input value={completeForm.waste_reason} onChange={e => handleCompleteFormChange('waste_reason', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r86ab3655d820e381-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
              </div>
              {wasteOptions && <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6c4708f0590b8980-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r74df69e148082e55-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Responsible Employee</label>
                  <Select value={completeForm.responsible_employee_id} onValueChange={val => handleCompleteFormChange('responsible_employee_id', val)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc59c1a0f54a8adf6-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9365fb8dbe3b379c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Employee (Optional)" data-api-unique-id='productionorderdetailview-skeleton-with-logic-r39190af03e046fa0-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3f52e94746aed9ca-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      <SelectItem value="none" data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra11ea1c8cde1ed01-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>None</SelectItem>
                      {wasteOptions.employees.map((emp, index) => <SelectItem key={emp.id} value={emp.id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf177b87d9647aec7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`wasteOptions.employees-${index}-name`} data-api-map-var-name='emp'>{emp.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>}
            </>}
          <DialogFooter data-api-unique-id='productionorderdetailview-skeleton-with-logic-r416b1e0a0c9f4908-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setIsCompleteDialogOpen(false)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1fd0a0be3d098e3a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Cancel</Button>
            <Button onClick={submitCompleteProduction} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5e8769bbade82357-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              {isSubmittingComplete ? 'Saving...' : 'Submit'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Log Waste Dialog */}
      <Dialog open={isWasteDialogOpen} onOpenChange={setIsWasteDialogOpen} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd587836b77e3e864-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-rb068a03e71794cf5-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-rb5cc61745f043019-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-r83e02a2eb6e4ed8a-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Log Production Waste</DialogTitle>
          </DialogHeader>
          {loadingWasteOptions ? <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-r864f71ed52e6c9cd-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Loading options...</p> : <>
              <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1b0c2b815bb57659-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra3d7816b70353825-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Item Type</label>
                <Select value={wasteForm.item_type} onValueChange={val => handleWasteFormChange('item_type', val as InventoryItemType)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1fb8c2fdaff0f418-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcb37e7dfffd60e25-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <SelectValue placeholder="Select Item Type" data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2e777c8f41b3c7f7-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r6d0674e7ac62c7f8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <SelectItem value="RAW_MATERIAL" data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2f094ede0e107133-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                    <SelectItem value="FINAL_PRODUCT" data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc3a2f4ab544c187c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {wasteForm.item_type && wasteOptions && <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9ec9ab46e633714d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-ra6706331acd70f77-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Select Item</label>
                  <Select value={wasteForm.item_id} onValueChange={val => handleWasteFormChange('item_id', val)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r4c96e422a314e32d-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='productionorderdetailview-skeleton-with-logic-r3194134674865240-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      <SelectValue placeholder="Select specific item" data-api-unique-id='productionorderdetailview-skeleton-with-logic-r5547454109e4c690-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc73fdd8aeb2e7200-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      {wasteForm.item_type === 'RAW_MATERIAL' && wasteOptions.raw_materials.map((rm, index) => <SelectItem key={rm.id} value={rm.id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc602e74f2e72e982-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`wasteOptions.raw_materials-${index}-name`} data-api-map-var-name='rm'>{rm.name}</SelectItem>)}
                      {wasteForm.item_type === 'FINAL_PRODUCT' && <SelectItem value={wasteOptions.final_product.id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-rdaba1c2fd27162b6-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>{wasteOptions.final_product.name}</SelectItem>}
                    </SelectContent>
                  </Select>
                </div>}

              <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r9f3c9c654e418f35-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r386e0ace26e31f79-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Quantity Lost</label>
                <Input type="number" value={wasteForm.quantity_lost} onChange={e => handleWasteFormChange('quantity_lost', e.target.value)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r7a8bf521e5a4bdd5-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-r993da6fbebd364a3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2927d22b68131ae3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Reason</label>
                <Input value={wasteForm.reason} onChange={e => handleWasteFormChange('reason', e.target.value)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r1309f334ab8f5d65-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
              </div>

              {wasteOptions && <div data-api-unique-id='productionorderdetailview-skeleton-with-logic-rcdff2be1b0fa2203-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  <label data-api-unique-id='productionorderdetailview-skeleton-with-logic-re7335bb780342212-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Responsible Employee</label>
                  <Select value={wasteForm.responsible_employee_id} onValueChange={val => handleWasteFormChange('responsible_employee_id', val)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r7ce95d4124ca328f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='productionorderdetailview-skeleton-with-logic-r51b520254526d307-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Employee (Optional)" data-api-unique-id='productionorderdetailview-skeleton-with-logic-rc91c607970b8611f-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0af2973febfb121c-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                      <SelectItem value="none" data-api-unique-id='productionorderdetailview-skeleton-with-logic-r49c6b2214828bec6-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>None</SelectItem>
                      {wasteOptions.employees.map((emp, index) => <SelectItem key={emp.id} value={emp.id} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r456090e3502110c4-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`wasteOptions.employees-${index}-name`} data-api-map-var-name='emp'>{emp.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>}

              <DialogFooter data-api-unique-id='productionorderdetailview-skeleton-with-logic-rd2237f24d8f023f2-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                <Button variant="outline" onClick={() => setIsWasteDialogOpen(false)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r23cc6457c36f18a9-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Cancel</Button>
                <Button onClick={submitWaste} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r345f8517c76f1560-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
                  {isSubmittingWaste ? 'Saving...' : 'Submit'}
                </Button>
              </DialogFooter>
            </>}
        </DialogContent>
      </Dialog>

      {/* Cancel Order Dialog */}
      <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r2e99a294e4042658-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='productionorderdetailview-skeleton-with-logic-re765f000366b20a3-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='productionorderdetailview-skeleton-with-logic-re33f06a48e40468b-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='productionorderdetailview-skeleton-with-logic-r70e0e10299f67588-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Cancel Production Order</DialogTitle>
          </DialogHeader>
          <p data-api-unique-id='productionorderdetailview-skeleton-with-logic-rf75060dc76871cf8-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>Are you sure you want to cancel this production order? This action cannot be undone and will not produce any output stock.</p>
          <DialogFooter data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0ebb9026087d4acf-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r194becabbd8a1b61-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>No, Keep It</Button>
            <Button variant="destructive" onClick={handleCancelProduction} disabled={isCancelling} data-api-unique-id='productionorderdetailview-skeleton-with-logic-r0104562b699fc836-s3806903728' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView_skeleton_with_logic'>
              {isCancelling ? 'Cancelling...' : 'Yes, Cancel Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}