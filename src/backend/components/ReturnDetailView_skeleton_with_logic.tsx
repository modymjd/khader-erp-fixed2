'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReturnDetail, ReturnList, OrderDetail, MaterialPurchaseDetail, InventoryMovementLog } from '@/backend/route-params';
import { toast } from 'sonner';
import type { ReturnDetailSummary, ReturnType, ReturnStatus, InventoryItemType } from '@/backend/actions/ReturnDetail';
import { getReturnDetail, processReturn, cancelReturn } from '@/backend/actions/ReturnDetail';

// UI Components (shadcn semantic props only)
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

// ===== Enum Mappings =====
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
const INVENTORY_ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};
export default function ReturnDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Extract stable params
  const {
    id
  } = ReturnDetail.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<ReturnDetailSummary | null>(null);
  const [isProcessDialogOpen, setIsProcessDialogOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  // ===== Data Fetching =====
  const fetchData = useCallback(async () => {
    if (!id) {
      ReturnList.navigateTo(router);
      return;
    }
    setIsLoading(true);
    try {
      const result = await getReturnDetail({
        id
      });
      setData(result);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load return detail');
    } finally {
      setIsLoading(false);
    }
  }, [id, router]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Handlers =====
  const handleProcess = async () => {
    if (!id) return;
    setIsProcessing(true);
    try {
      await processReturn({
        id
      });
      toast.success('Return processed successfully');
      setIsProcessDialogOpen(false);
      fetchData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to process return');
    } finally {
      setIsProcessing(false);
    }
  };
  const handleCancel = async () => {
    if (!id) return;
    setIsCancelling(true);
    try {
      await cancelReturn({
        id
      });
      toast.success('Return cancelled successfully');
      setIsCancelDialogOpen(false);
      fetchData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to cancel return');
    } finally {
      setIsCancelling(false);
    }
  };
  const handleSourceNavigation = () => {
    if (!data) return;
    if (data.type === 'CUSTOMER_RETURN' && data.order_id) {
      OrderDetail.navigateToWithOrderId(router, {
        orderId: data.order_id
      });
    } else if (data.type === 'SUPPLIER_RETURN' && data.purchase_id) {
      MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
        purchaseId: data.purchase_id
      });
    }
  };
  const handleMovementLogNavigation = () => {
    if (!data) return;
    InventoryMovementLog.navigateToWithMovementType(router, {
      movementType: data.type
    });
  };

  // ===== Derived Data =====
  const totalQuantity = useMemo(() => {
    return data?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  }, [data?.items]);

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='returndetailview-skeleton-with-logic-re839bc68120d20d2-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <p data-api-unique-id='returndetailview-skeleton-with-logic-r5a7eb741a4b0719d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Loading return details...</p>
      </main>;
  }
  if (!data) {
    return <main data-api-unique-id='returndetailview-skeleton-with-logic-r9779d94704276dd4-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <p data-api-unique-id='returndetailview-skeleton-with-logic-r6f3e560b07644b97-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>No data found.</p>
        <Button onClick={() => ReturnList.navigateTo(router)} data-api-unique-id='returndetailview-skeleton-with-logic-rf388066bfc117fa4-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Go Back to List</Button>
      </main>;
  }
  const isDraft = data.status === 'DRAFT';
  return <main data-api-unique-id='returndetailview-skeleton-with-logic-r1a9b3f26937da388-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
      {/* 1. Header Section */}
      <header data-api-unique-id='returndetailview-skeleton-with-logic-rb811c84026df5969-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <div data-api-unique-id='returndetailview-skeleton-with-logic-rbf0bf78b1bd2a35b-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='returndetailview-skeleton-with-logic-r0c35804e42f217aa-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Return Document: {data.return_code}</h2>
          <Badge variant={data.status === 'PROCESSED' ? 'default' : data.status === 'CANCELLED' ? 'destructive' : 'secondary'} data-api-unique-id='returndetailview-skeleton-with-logic-r4ddbfe43a55dd898-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            {RETURN_STATUS_LABELS[data.status]}
          </Badge>
        </div>
        
        <div data-api-unique-id='returndetailview-skeleton-with-logic-r97e360791181a703-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <Button disabled={!isDraft || isProcessing} onClick={() => setIsProcessDialogOpen(true)} data-api-unique-id='returndetailview-skeleton-with-logic-r6bbacb1db00477de-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            Process Return
          </Button>
          <Button variant="destructive" disabled={!isDraft || isCancelling} onClick={() => setIsCancelDialogOpen(true)} data-api-unique-id='returndetailview-skeleton-with-logic-rb79444caf35de19b-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            Cancel Draft
          </Button>
          <Button variant="outline" onClick={() => window.print()} data-api-unique-id='returndetailview-skeleton-with-logic-ref3bcb9d6039c201-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            Print Document
          </Button>
        </div>
      </header>

      {/* 2. Core Summary Grid */}
      <section data-api-unique-id='returndetailview-skeleton-with-logic-r0237eea68a862deb-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='returndetailview-skeleton-with-logic-r38e62048b806c374-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='returndetailview-skeleton-with-logic-r5b3a490568f8d0e7-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='returndetailview-skeleton-with-logic-r01905f489fe7f0d9-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>General Information</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='returndetailview-skeleton-with-logic-r92ec6d766f7389c0-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <dl data-api-unique-id='returndetailview-skeleton-with-logic-rbceae8933615ecd2-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='returndetailview-skeleton-with-logic-rc881c8be13aecedc-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Return Type</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-r3d5ab5c474672efa-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{RETURN_TYPE_LABELS[data.type]}</dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r6b0fe2ad728be5a3-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Return Date</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-r36c02eb49eb5de4f-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{new Date(data.return_date).toLocaleDateString()}</dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r5ada8955e77c547d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Associated Party</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-rdbc62d9737e61cc9-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                {data.type === 'CUSTOMER_RETURN' && data.customer_name ? data.customer_name : ''}
                {data.type === 'SUPPLIER_RETURN' && data.supplier_name ? data.supplier_name : ''}
                {data.type === 'INTERNAL_RETURN' && 'Internal (Factory)'}
              </dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r6a221b3031ea8c5d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Source Reference</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-r5bcedbb540911fed-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                {data.order_code || data.purchase_code ? <Button variant="link" onClick={handleSourceNavigation} data-api-unique-id='returndetailview-skeleton-with-logic-r467b40982e9870dd-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                    {data.order_code || data.purchase_code}
                  </Button> : 'N/A'}
              </dd>
            </dl>
          </CardContent>
        </Card>

        <Card data-api-unique-id='returndetailview-skeleton-with-logic-ra2fd77e3a28267cb-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='returndetailview-skeleton-with-logic-r2fb4cf817b5ca21c-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='returndetailview-skeleton-with-logic-rf98ea52782d53b42-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Financial & Administrative</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='returndetailview-skeleton-with-logic-r8b449062aaa6a3a9-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <dl data-api-unique-id='returndetailview-skeleton-with-logic-r1542f89e38a2e759-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r1ce2ee618bac5181-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Total Financial Impact</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-rff163501348be3f4-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.financial_impact.toFixed(2)}</dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r595e7d5d186225b0-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Primary Reason</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-ra3f51be796179e9d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.reason}</dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r0eb9ba85d8d3ee75-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Created By</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-ra67f418335ef5919-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.created_by_name || 'System'}</dd>

              <dt data-api-unique-id='returndetailview-skeleton-with-logic-r38afa1ea05e33044-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Creation Time</dt>
              <dd data-api-unique-id='returndetailview-skeleton-with-logic-r51ce71d259395070-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{new Date(data.created_at).toLocaleString()}</dd>
            </dl>
          </CardContent>
        </Card>
      </section>

      {/* 3. Itemized Return Matrix */}
      <section data-api-unique-id='returndetailview-skeleton-with-logic-r412b58f1e29b4e17-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='returndetailview-skeleton-with-logic-ra00fbe45b46c952e-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='returndetailview-skeleton-with-logic-rf5d75e39d29a00e6-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='returndetailview-skeleton-with-logic-r79f18920b356dbb7-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Returned Items Breakdown</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='returndetailview-skeleton-with-logic-r2ef95bb8dd2cd195-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <Table data-api-unique-id='returndetailview-skeleton-with-logic-rd486782137054dae-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='returndetailview-skeleton-with-logic-r32d1152491d92a20-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                <TableRow data-api-unique-id='returndetailview-skeleton-with-logic-r19b5813988af36a4-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-r28a0ffd5e04d8e70-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Item Code</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-rf0d9a2b8fe7f0f3c-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Item Name</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-rd535f50553d12849-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Item Type</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-rb437b0d10a00f736-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Source Line Ref</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-re30ec1ff97761d20-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Return Qty</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-r3451a77d4e6272dc-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Unit Price</TableHead>
                  <TableHead data-api-unique-id='returndetailview-skeleton-with-logic-rb3d6dc4b79907e46-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Line Impact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='returndetailview-skeleton-with-logic-rcdb96d4a2d452b2d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                {data.items.length === 0 ? <TableRow data-api-unique-id='returndetailview-skeleton-with-logic-r067214faa3f3fd25-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                    <TableCell colSpan={7} data-api-unique-id='returndetailview-skeleton-with-logic-r92177f1928303bbf-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>No items found in this return document.</TableCell>
                  </TableRow> : data.items.map((item, index) => <TableRow key={item.id} data-api-unique-id='returndetailview-skeleton-with-logic-r0d077a5fab3a08af-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-re1ecc4d1f8d65cc0-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.item_code || 'N/A'}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-rab9f7c60c44c4d43-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.item_name || 'N/A'}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r2e7148845dfdcb4f-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{INVENTORY_ITEM_TYPE_LABELS[item.item_type]}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r8299e3066842c081-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.source_line_id || 'N/A'}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r1f752595c9bc6069-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.quantity.toFixed(3)}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r75d588eab52c0756-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                      <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-re78bcf6f1b4a0633-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.line_impact.toFixed(2)}</TableCell>
                    </TableRow>)}
              </TableBody>
              <TableFooter data-api-unique-id='returndetailview-skeleton-with-logic-r1a1442ff843e0c1d-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                <TableRow data-api-unique-id='returndetailview-skeleton-with-logic-rc281c7671ffda162-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                  <TableCell colSpan={4} data-api-unique-id='returndetailview-skeleton-with-logic-r8c4f3e9c211f9860-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Totals</TableCell>
                  <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r4b71eee8d2f798b4-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{totalQuantity.toFixed(3)}</TableCell>
                  <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-r5cc9cd8f6c979f86-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'></TableCell>
                  <TableCell data-api-unique-id='returndetailview-skeleton-with-logic-re71fef7d166afc74-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.financial_impact.toFixed(2)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </CardContent>
        </Card>
      </section>

      {/* 4. Impact Analysis & Documentation Section */}
      <section data-api-unique-id='returndetailview-skeleton-with-logic-rf34c1d0c7dcac88c-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <Card data-api-unique-id='returndetailview-skeleton-with-logic-r8717d91cf2a4ccd9-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='returndetailview-skeleton-with-logic-rc728b9fcdd60721a-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='returndetailview-skeleton-with-logic-r7ddf0b765425f219-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>System Impact</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='returndetailview-skeleton-with-logic-r1c637f79dc8bbb03-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <div data-api-unique-id='returndetailview-skeleton-with-logic-r0f55cdad9b25d262-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='returndetailview-skeleton-with-logic-r347d10712a692344-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Inventory Effect</h3>
              <p data-api-unique-id='returndetailview-skeleton-with-logic-red45a0ac4ae897ae-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                {data.type === 'CUSTOMER_RETURN' && 'Stock increases for Final Products.'}
                {data.type === 'SUPPLIER_RETURN' && 'Stock decreases for Raw Materials.'}
                {data.type === 'INTERNAL_RETURN' && 'Stock transfers to damaged inventory.'}
              </p>
              <Button variant="link" onClick={handleMovementLogNavigation} data-api-unique-id='returndetailview-skeleton-with-logic-r9bc69781a5f5c82f-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                View Related Inventory Movements
              </Button>
            </div>
            <div data-api-unique-id='returndetailview-skeleton-with-logic-redd28ac71061373b-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='returndetailview-skeleton-with-logic-r9368507435c00766-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Accounting Effect</h3>
              <p data-api-unique-id='returndetailview-skeleton-with-logic-r53ecda77f1a2a927-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
                {data.type === 'CUSTOMER_RETURN' && 'Revenue / Outstanding Balance reduced.'}
                {data.type === 'SUPPLIER_RETURN' && 'Expense / Payable Balance reduced.'}
                {data.type === 'INTERNAL_RETURN' && 'Loss recognized as damaged inventory cost.'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card data-api-unique-id='returndetailview-skeleton-with-logic-r4c7cdbc8b3f1ea3f-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='returndetailview-skeleton-with-logic-rffd3c8f90f3060f9-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='returndetailview-skeleton-with-logic-rf069b010cb4a4eec-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Notes & Justification</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='returndetailview-skeleton-with-logic-rcb0190c228f60243-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <div data-api-unique-id='returndetailview-skeleton-with-logic-rab13a82a16b421c0-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='returndetailview-skeleton-with-logic-rfea8d8145d653da7-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Detailed Reason</h3>
              <p data-api-unique-id='returndetailview-skeleton-with-logic-re0808e609057f901-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.reason}</p>
            </div>
            <div data-api-unique-id='returndetailview-skeleton-with-logic-r2adc87bf4dfbc812-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='returndetailview-skeleton-with-logic-r6e8c8f40077d50c5-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Internal Remarks</h3>
              <p data-api-unique-id='returndetailview-skeleton-with-logic-rddf402e9abc3178c-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>{data.notes || 'No internal notes provided.'}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 5. System Audit Footer */}
      <footer data-api-unique-id='returndetailview-skeleton-with-logic-rd6cada70bb42a07c-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <p data-api-unique-id='returndetailview-skeleton-with-logic-rd560ad0830174545-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Record UUID: {data.id}</p>
        <p data-api-unique-id='returndetailview-skeleton-with-logic-rd5c3d6473f2b63de-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Last Modified: {new Date(data.updated_at).toLocaleString()}</p>
      </footer>

      {/* ===== Dialogs ===== */}
      <Dialog open={isProcessDialogOpen} onOpenChange={setIsProcessDialogOpen} data-api-unique-id='returndetailview-skeleton-with-logic-r44b8a98641010f59-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='returndetailview-skeleton-with-logic-rce4d4e7ad95f0176-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='returndetailview-skeleton-with-logic-r7a299b77561b8416-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='returndetailview-skeleton-with-logic-r7ff55e81cb7a6d48-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Confirm Processing Return</DialogTitle>
            <DialogDescription data-api-unique-id='returndetailview-skeleton-with-logic-rad99e9252ea485bd-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              Are you sure you want to process this return? This action will permanently update inventory levels and related financial balances. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='returndetailview-skeleton-with-logic-r4cf21318a4af5f91-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setIsProcessDialogOpen(false)} disabled={isProcessing} data-api-unique-id='returndetailview-skeleton-with-logic-r4e41858bf13fb42b-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              Keep as Draft
            </Button>
            <Button onClick={handleProcess} disabled={isProcessing} data-api-unique-id='returndetailview-skeleton-with-logic-r22357f846dff3fb6-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              {isProcessing ? 'Processing...' : 'Confirm Process'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id='returndetailview-skeleton-with-logic-r3c9fe7c33cf8bda7-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='returndetailview-skeleton-with-logic-r6b74cc680d5451ed-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='returndetailview-skeleton-with-logic-r1486e45840deef4a-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='returndetailview-skeleton-with-logic-r4e4588961e959185-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>Confirm Cancellation</DialogTitle>
            <DialogDescription data-api-unique-id='returndetailview-skeleton-with-logic-r9c2ca360f1060b4e-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              Are you sure you want to cancel this return document? It will not affect any inventory or financials, but this draft will be closed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='returndetailview-skeleton-with-logic-r6f4794fe7383e3fd-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} data-api-unique-id='returndetailview-skeleton-with-logic-rb3ffff06e25a3c19-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              Go Back
            </Button>
            <Button variant="destructive" onClick={handleCancel} disabled={isCancelling} data-api-unique-id='returndetailview-skeleton-with-logic-r492e1a7b56087af6-s1517268404' data-api-unique-page-name='src/backend/components/ReturnDetailView_skeleton_with_logic'>
              {isCancelling ? 'Cancelling...' : 'Confirm Cancel'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>;
}