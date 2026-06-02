'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FinalProductDetail, FinalProductEdit, InventoryMovementLog, ProductionOrderDetail } from '@/backend/route-params';
import type { ProductStatus, MovementType, ProductionStatus, OrderStatus, ReturnType, ReturnStatus, FinalProductProfile, MovementItem, ProductionOrderItem, SalesHistoryItem, ReturnsHistoryItem } from '@/backend/actions/FinalProductDetail';
import { getFinalProductProfile, getFinalProductMovements, getFinalProductProductionOrders, getFinalProductSalesHistory, getFinalProductReturnsHistory } from '@/backend/actions/FinalProductDetail';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

// ===== Enum Maps =====
const STATUS_LABELS: Record<ProductStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued'
};
const MOVEMENT_TYPE_LABELS: Record<MovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment'
};
const PRODUCTION_STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};
const RETURN_TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return'
};
const RETURN_STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled'
};

// ===== Types & Constants =====
type TabValue = 'movements' | 'production' | 'sales' | 'returns';
const PAGE_SIZE = 10;

// ===== Utility =====
const safeFormatDate = (isoString?: string) => {
  if (!isoString) return '-';
  return isoString.replace('T', ' ').split('.')[0].replace('Z', '');
};
export default function FinalProductDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    id: productId
  } = FinalProductDetail.getParams(searchParams);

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

  // ===== Derived State =====
  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalCount / PAGE_SIZE)), [totalCount]);
  const stockHealth = useMemo(() => {
    if (!profile) return {
      status: 'Unknown',
      percentage: 0,
      variant: 'default' as const
    };
    const {
      product_quantity,
      product_low_stock_threshold
    } = profile;
    if (product_quantity <= product_low_stock_threshold) {
      return {
        status: 'Critical',
        percentage: product_quantity / (product_low_stock_threshold || 1) * 100,
        variant: 'destructive' as const
      };
    }
    if (product_quantity <= product_low_stock_threshold * 1.5) {
      return {
        status: 'Warning',
        percentage: 100,
        variant: 'secondary' as const
      };
    }
    return {
      status: 'Healthy',
      percentage: 100,
      variant: 'default' as const
    };
  }, [profile]);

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
        const data = await getFinalProductProfile({
          product_id: productId
        });
        if (isMounted) {
          setProfile(data.profile);
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load product profile');
      } finally {
        if (isMounted) setProfileLoading(false);
      }
    };
    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, [productId]);
  useEffect(() => {
    if (!productId) return;
    let isMounted = true;
    const fetchTabContent = async () => {
      try {
        setListLoading(true);
        const payload = {
          product_id: productId,
          page,
          page_size: PAGE_SIZE
        };
        if (activeTab === 'movements') {
          const data = await getFinalProductMovements(payload);
          if (isMounted) {
            setMovements(data.list);
            setTotalCount(data.total);
          }
        } else if (activeTab === 'production') {
          const data = await getFinalProductProductionOrders(payload);
          if (isMounted) {
            setProductionOrders(data.list);
            setTotalCount(data.total);
          }
        } else if (activeTab === 'sales') {
          const data = await getFinalProductSalesHistory(payload);
          if (isMounted) {
            setSalesHistory(data.list);
            setTotalCount(data.total);
          }
        } else if (activeTab === 'returns') {
          const data = await getFinalProductReturnsHistory(payload);
          if (isMounted) {
            setReturnsHistory(data.list);
            setTotalCount(data.total);
          }
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to load list data');
      } finally {
        if (isMounted) setListLoading(false);
      }
    };
    fetchTabContent();
    return () => {
      isMounted = false;
    };
  }, [productId, activeTab, page]);

  // ===== Handlers =====
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabValue);
    setPage(1); // Reset page on tab change
  };

  // ===== Render =====
  if (!productId) {
    return <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-ref45c390df6a4c4c-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4bd83c91faad7f6d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3baafeb27b9358c3-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <p data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1f35890bc66263a6-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Invalid product ID provided.</p>
          </CardContent>
        </Card>
      </div>;
  }
  if (profileLoading) {
    return <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1b32c8c08c345a0d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2c9f2558d7d89a25-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb4f6d2c0d630604b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-rbad5bf16e0d73a4b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' />
      </div>;
  }
  if (!profile) {
    return <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-r5befdeeae7a622f2-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-rc5acf5ef08ac6892-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0ca6bb63ad72dd94-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <p data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2a2cd38c44609d0f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Product not found or access denied.</p>
          </CardContent>
        </Card>
      </div>;
  }
  return <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-r7b2d5b7ec57f9a8a-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
      {/* Header Section */}
      <section data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf127b7b12f4d3867-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <nav data-api-unique-id='finalproductdetailview-skeleton-with-logic-r010cdd16ddb2e8e8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <span data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9ab1a453cf0b84a7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Final Product List</span> &gt; <span data-api-unique-id='finalproductdetailview-skeleton-with-logic-rdf49cc22c4c8929f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_name}</span>
        </nav>
        <header data-api-unique-id='finalproductdetailview-skeleton-with-logic-r6d25a92800d7c502-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9a9ef63559240cec-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <h1 data-api-unique-id='finalproductdetailview-skeleton-with-logic-r91369041ac5a28aa-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_name}</h1>
            <p data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0871135f07dab76e-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_code}</p>
            <Badge variant={profile.product_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3740ebb39ee670a3-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              {STATUS_LABELS[profile.product_status]}
            </Badge>
          </div>
          <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-redcf0e71a17b0bea-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Button onClick={() => FinalProductEdit.navigateToWithProductId(router, {
            productId: profile.product_id
          })} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r479bbc5e1dcdc9a9-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              Edit Profile
            </Button>
            <Button variant="outline" onClick={() => InventoryMovementLog.navigateToWithFinalProductId(router, {
            finalProductId: profile.product_id
          })} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0a1fa1fb30b34cc8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              View Audit Log
            </Button>
          </div>
        </header>
      </section>

      {/* Overview & Health Dashboard Section */}
      <section data-api-unique-id='finalproductdetailview-skeleton-with-logic-rfb7b5bd9b3bc6fb9-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb6967603d66ed8c6-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-r23048309ce551a0e-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductdetailview-skeleton-with-logic-r61fab91fc3bd48b1-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Master Data</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3b33e5f398f6ab00-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <dl data-api-unique-id='finalproductdetailview-skeleton-with-logic-rc249003240dc916d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-r560541c3122515d0-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Category</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-rddc7dc2826e02743-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_category || '-'}</dd>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1b5e97fd86333c5c-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Unit Price</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-r477eab3b7a43439d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_unit_price.toFixed(2)}</dd>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-r43e0ef4d774c2ced-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Total Value</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-r86e1b5045b4e8766-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_total_value.toFixed(2)}</dd>
            </dl>
          </CardContent>
        </Card>

        <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-rfcc232f283d201f8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2b6015a444b67e0f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductdetailview-skeleton-with-logic-rc46aae4becaf1239-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Stock Health</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r56f5a17ebd1f5d4f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <dl data-api-unique-id='finalproductdetailview-skeleton-with-logic-r831851437c1cb46c-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-reee316cc9ae94671-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Current Quantity</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-rff8baa15173f6a44-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_quantity.toFixed(3)}</dd>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra70c34dfdbc94f6b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Low Stock Threshold</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-r544df6be0ae18f66-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{profile.product_low_stock_threshold.toFixed(3)}</dd>
              <dt data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1ecb8f05db6354cc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Health Indicator</dt>
              <dd data-api-unique-id='finalproductdetailview-skeleton-with-logic-r8e5e52c98247ea89-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                <Badge variant={stockHealth.variant} data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb3c41be3c5689411-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>{stockHealth.status}</Badge>
                <Progress value={Math.min(stockHealth.percentage, 100)} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r13087da40fbd27d0-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' />
              </dd>
            </dl>
          </CardContent>
        </Card>
      </section>

      {/* Traceability & Operations Section */}
      <section data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra1d615d8aa28c4ea-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
        <Tabs value={activeTab} onValueChange={handleTabChange} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r613d22fee6221ba7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
          <TabsList data-api-unique-id='finalproductdetailview-skeleton-with-logic-re0c70d3a77dafe9f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <TabsTrigger value="movements" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3a2c2a001f6ed7c8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Inventory Movements</TabsTrigger>
            <TabsTrigger value="production" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9f3c928474efdd4d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Production Orders</TabsTrigger>
            <TabsTrigger value="sales" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r12138b31b21211dd-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Sales History</TabsTrigger>
            <TabsTrigger value="returns" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r778a47255aeb1c36-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Returns History</TabsTrigger>
          </TabsList>

          <TabsContent value="movements" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0e9ce3f0efce57cc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb472b2829577f7eb-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb3ec7f89d40f43af-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                <Table data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra05b779f1579065b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-re4fc07a60c992a17-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r96dfdfc3476f6e28-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf9e4dee3705d477c-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Date</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf87f7abf3afd08ea-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Movement Type</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra1a0a729479b50b2-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Qty Change</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r401e8aa36ccb26a1-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Qty After</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r29ad1da7c9ec24b5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Source Ref</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra5a2cd80be1af4ff-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='finalproductdetailview-skeleton-with-logic-r8de99c92b00cb5e2-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    {listLoading ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2919bef2ab5de568-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={6} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r389b5fe68d8bb27b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-r7bfeca4eaf01aef8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' /></TableCell></TableRow> : movements.length === 0 ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r16784ffee80f1586-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={6} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r36e244d9c1d46809-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>No data found</TableCell></TableRow> : movements.map((item, index) => <TableRow key={item.movement_id} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9b0de37c65596cd7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4cecbb60803e7943-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{safeFormatDate(item.movement_date)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4c865ad4b44be828-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{MOVEMENT_TYPE_LABELS[item.movement_type]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r6d8d649ffefb4c63-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.movement_quantity_change.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r460af0d4aaf1b553-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.movement_quantity_after.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rfa8b9381be4bfd07-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.source_id || '-'}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-re0060c1bf5832aed-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.movement_notes || '-'}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="production" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3c6bfb9a8f1ba48a-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1de93c91340b85e3-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2df73960672acfbc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                <Table data-api-unique-id='finalproductdetailview-skeleton-with-logic-rad47f644af9a1f60-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-r59c4713781d3893c-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r31ed4bca4b41be44-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rcca9f34995cc067b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Production Code</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra472dc189b9e4e6d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Production Date</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-re526b2c21dc0dd07-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Planned Qty</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r26e59dadf21d74b5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Produced Qty</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-re861c55c040bba71-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Waste Qty</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r8a7282d6956950fc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb616760a82a1684b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    {listLoading ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3cfd3b55fd2aaa07-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={6} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9fde235099d6656d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0c2ba12298e7fe00-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' /></TableCell></TableRow> : productionOrders.length === 0 ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r04673ca5cc62f6a5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={6} data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf04d1b1db1622fff-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>No data found</TableCell></TableRow> : productionOrders.map((item, index) => <TableRow key={item.production_order_id} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r413dcfc3b301b0c7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r5152f1cd4af68262-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>
                            <Button variant="link" onClick={() => ProductionOrderDetail.navigateToWithProductionorderId(router, {
                        productionorderId: item.production_order_id
                      })} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1a08e47895aa5c12-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`productionOrders-${index}-production_code`} data-api-map-var-name='item'>
                              {item.production_code}
                            </Button>
                          </TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1f4eb1d4bfd372dc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{safeFormatDate(item.production_date).split(' ')[0]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0fdf8f6a80983a7f-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.planned_quantity.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2f4db5ac37163e52-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.produced_quantity.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4a78f4f88a5f4b57-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.waste_quantity.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rcb007f5929622454-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{PRODUCTION_STATUS_LABELS[item.production_status]}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sales" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4fa89ba13c6b3f9e-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-r821d073efc46a317-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-r439c48069b5f0416-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                <Table data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9c9c5eb6f1bd3e22-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-r14554914376d49f0-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r6b7ace56420def3b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rec9a3f3d92bb5b03-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Order Code</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r06b574499022870a-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Customer Name</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rbe81cc8036e931ce-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Order Date</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3fec81ce450b3a08-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Qty Sold</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rcf88c597bdb45848-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Unit Price</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r50c46287ef4afaf7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Line Total</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf6ac85b489155173-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Order Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='finalproductdetailview-skeleton-with-logic-r8430162c9f9dc5d7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    {listLoading ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r642c415e3812583b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={7} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r807c9c6437690706-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9944cb9951b2f1f0-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' /></TableCell></TableRow> : salesHistory.length === 0 ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r859b70ec2680f9f8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={7} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r5332b7d98e0a5336-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>No data found</TableCell></TableRow> : salesHistory.map((item, index) => <TableRow key={item.order_item_id} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r001f2673634e5330-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra04d0e0a92ad2adf-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`salesHistory-${index}-order_code`} data-api-map-var-name='item'>{item.order_code}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rbc44b6aa81b1aae1-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`salesHistory-${index}-customer_name`} data-api-map-var-name='item'>{item.customer_name}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r94101f3257548c1b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{safeFormatDate(item.order_date).split(' ')[0]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rfff9806013f4e163-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.quantity_sold.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb57040d3ab71b2a6-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf41e8cb4a2fedcf8-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.line_total.toFixed(2)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r6f1b671bc4f27052-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[item.order_status]}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="returns" data-api-unique-id='finalproductdetailview-skeleton-with-logic-r640684544c074475-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Card data-api-unique-id='finalproductdetailview-skeleton-with-logic-rac48aeb25d09f4a5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              <CardContent data-api-unique-id='finalproductdetailview-skeleton-with-logic-re3da08c726cc4798-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                <Table data-api-unique-id='finalproductdetailview-skeleton-with-logic-r7119d8c0901341ca-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='finalproductdetailview-skeleton-with-logic-r4b016910fa10756b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r64ae35453d36e28b-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2b7687fb1e9f1977-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Return Code</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9f5df539ae348a8d-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Return Date</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9d00e11ef92ed2dc-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Return Type</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-ra253a8f7656513de-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Qty Returned</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r2525f8f53398dafe-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Financial Impact</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-rb690919476370bc5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Status</TableHead>
                      <TableHead data-api-unique-id='finalproductdetailview-skeleton-with-logic-r025b539328c9efe9-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Reason</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf100203f1f2116f7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
                    {listLoading ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-r28bce953453e0ba6-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={7} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r33521ca93041da5a-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><Skeleton data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3762dd6c3b8e6fa0-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' /></TableCell></TableRow> : returnsHistory.length === 0 ? <TableRow data-api-unique-id='finalproductdetailview-skeleton-with-logic-rfbab8e1c240893b4-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'><TableCell colSpan={7} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1f1f94ce026bf222-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>No data found</TableCell></TableRow> : returnsHistory.map((item, index) => <TableRow key={item.return_item_id} data-api-unique-id='finalproductdetailview-skeleton-with-logic-red0f719a47377938-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-ree1e3cc1bb32e94a-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returnsHistory-${index}-return_code`} data-api-map-var-name='item'>{item.return_code}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r09d9c13dbae06f59-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{safeFormatDate(item.return_date).split(' ')[0]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf38672707050ee05-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_TYPE_LABELS[item.return_type]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r1c7cb588bfdb21e5-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.quantity_returned.toFixed(3)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r0970f4772fa5eba7-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.line_impact.toFixed(2)}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-rf62e00b533180030-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1'>{RETURN_STATUS_LABELS[item.return_status]}</TableCell>
                          <TableCell data-api-unique-id='finalproductdetailview-skeleton-with-logic-r3acfd63c26552010-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`returnsHistory-${index}-return_reason`} data-api-map-var-name='item'>{item.return_reason}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shared Pagination Controls */}
          <div data-api-unique-id='finalproductdetailview-skeleton-with-logic-r742ef09c6dd797d4-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
            <Button variant="outline" disabled={page <= 1 || listLoading} onClick={() => setPage(p => Math.max(1, p - 1))} data-api-unique-id='finalproductdetailview-skeleton-with-logic-r9349fa66434da596-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='finalproductdetailview-skeleton-with-logic-r95b124c139f05069-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>Page {page} of {totalPages}</span>
            <Button variant="outline" disabled={page >= totalPages || listLoading} onClick={() => setPage(p => Math.min(totalPages, p + 1))} data-api-unique-id='finalproductdetailview-skeleton-with-logic-rec0ee5a57707dc02-s808955623' data-api-unique-page-name='src/backend/components/FinalProductDetailView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </Tabs>
      </section>
    </div>;
}