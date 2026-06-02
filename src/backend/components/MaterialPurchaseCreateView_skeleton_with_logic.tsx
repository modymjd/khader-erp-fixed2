'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { MaterialPurchaseCreate, MaterialPurchaseList } from '@/backend/route-params';

// Imports from Server Actions
import type { SupplierOption, RawMaterialOption, PaymentMethodType, CreateMaterialPurchaseInput } from '@/backend/actions/MaterialPurchaseCreate';
import { getSupplierOptions, getRawMaterialOptions, createMaterialPurchase } from '@/backend/actions/MaterialPurchaseCreate';

// shadcn UI component imports (assuming standard path conventions)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ===== Enums Mapping =====
const PAYMENT_METHOD_LABELS: Record<PaymentMethodType, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
type PaymentStatusType = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID';
const PAYMENT_STATUS_LABELS: Record<PaymentStatusType, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

// ===== Local Interfaces =====
interface LocalPurchaseItem {
  id: string;
  rawMaterialId: string;
  quantityStr: string;
  unitPriceStr: string;
}
export default function MaterialPurchaseCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== Data Options State =====
  const [supplierOptions, setSupplierOptions] = useState<SupplierOption[]>([]);
  const [rawMaterialOptions, setRawMaterialOptions] = useState<RawMaterialOption[]>([]);
  const [loadingOptions, setLoadingOptions] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== Form State =====
  const [supplierId, setSupplierId] = useState<string>('');
  const [purchaseDate, setPurchaseDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [notes, setNotes] = useState<string>('');

  // ===== Grid State =====
  const [items, setItems] = useState<LocalPurchaseItem[]>([]);

  // ===== Financial State =====
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('CASH');
  const [paymentDate, setPaymentDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [paymentReference, setPaymentReference] = useState<string>('');
  const [paymentNotes, setPaymentNotes] = useState<string>('');
  const [paidAmountStr, setPaidAmountStr] = useState<string>('');

  // ===== Initialization Effect =====
  useEffect(() => {
    let isMounted = true;
    const fetchInitialData = async () => {
      setLoadingOptions(true);
      try {
        const [suppliersResult, materialsResult] = await Promise.all([getSupplierOptions(), getRawMaterialOptions()]);
        if (!isMounted) return;
        setSupplierOptions(suppliersResult.list);
        setRawMaterialOptions(materialsResult.list);
        const params = MaterialPurchaseCreate.getParams(searchParams);
        if (params.supplierId) {
          setSupplierId(params.supplierId);
        }
        if (params.rawMaterialId) {
          setItems([{
            id: Date.now().toString(),
            rawMaterialId: params.rawMaterialId,
            quantityStr: '',
            unitPriceStr: ''
          }]);
        }
      } catch (error) {
        if (isMounted) {
          toast.error(error instanceof Error ? error.message : 'Failed to load options');
        }
      } finally {
        if (isMounted) {
          setLoadingOptions(false);
        }
      }
    };
    fetchInitialData();
    return () => {
      isMounted = false;
    };
  }, [searchParams]);

  // ===== Derived State (Calculations) =====
  const derivedCalculations = useMemo(() => {
    let totalQty = 0;
    let subtotal = 0;
    items.forEach(item => {
      const q = Number(item.quantityStr) || 0;
      const p = Number(item.unitPriceStr) || 0;
      totalQty += q;
      subtotal += q * p;
    });
    const paidAmt = Number(paidAmountStr) || 0;
    const remainingAmt = Math.max(0, subtotal - paidAmt);
    let status: PaymentStatusType = 'UNPAID';
    if (subtotal > 0 && paidAmt >= subtotal) {
      status = 'FULLY_PAID';
    } else if (paidAmt > 0) {
      status = 'PARTIALLY_PAID';
    }
    return {
      totalItems: items.length,
      totalQuantity: totalQty,
      subtotal: subtotal,
      paidAmountNum: paidAmt,
      remainingAmount: remainingAmt,
      paymentStatus: status
    };
  }, [items, paidAmountStr]);

  // ===== Grid Handlers =====
  const handleAddItem = () => {
    setItems(prev => [...prev, {
      id: Date.now().toString() + Math.random(),
      rawMaterialId: '',
      quantityStr: '',
      unitPriceStr: ''
    }]);
  };
  const handleRemoveItem = (idToRemove: string) => {
    setItems(prev => prev.filter(item => item.id !== idToRemove));
  };
  const handleItemChange = <K extends keyof LocalPurchaseItem,>(id: string, field: K, value: LocalPurchaseItem[K]) => {
    setItems(prev => prev.map((item, index) => item.id === id ? {
      ...item,
      [field]: value
    } : item));
  };

  // ===== Submit Handler =====
  const handlePostPurchase = async () => {
    if (!supplierId) {
      toast.error('Please select a supplier');
      return;
    }
    if (items.length === 0) {
      toast.error('Please add at least one material to purchase');
      return;
    }
    const hasInvalidItem = items.some(i => !i.rawMaterialId || Number(i.quantityStr) <= 0 || Number(i.unitPriceStr) <= 0);
    if (hasInvalidItem) {
      toast.error('Please fill all raw materials correctly with positive quantity and price');
      return;
    }
    if (derivedCalculations.remainingAmount < 0) {
      toast.error('Paid amount cannot exceed total amount');
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: CreateMaterialPurchaseInput = {
        supplier_id: supplierId,
        purchase_date: new Date(purchaseDate).toISOString(),
        // precise parsing mapping front to back
        notes: notes || undefined,
        items: items.map((i, index) => ({
          raw_material_id: i.rawMaterialId,
          quantity: Number(i.quantityStr),
          unit_price: Number(i.unitPriceStr)
        }))
      };
      if (derivedCalculations.paidAmountNum > 0) {
        payload.payment = {
          amount: derivedCalculations.paidAmountNum,
          payment_method: paymentMethod,
          payment_date: new Date(paymentDate).toISOString(),
          reference: paymentReference || undefined,
          notes: paymentNotes || undefined
        };
      }
      await createMaterialPurchase(payload);
      toast.success('Material purchase created successfully');
      MaterialPurchaseList.navigateTo(router);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  if (loadingOptions) {
    return <main data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r845f84ddbdc71fa7-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
        <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rc2460a825a62dc40-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Loading...</div>
      </main>;
  }
  return <main data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r7f14f9c4cede6ddb-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
      <header data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r03f04facf2245c25-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
        <nav data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r5a947c2f72b147a5-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          <span data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r26ac58db4835cd1d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Purchases</span>
          <span data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rfcfe0fb6895e8540-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'> / </span>
          <span data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r8477d991f4cc7776-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>New Material Purchase</span>
        </nav>
        <h2 data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r0dbcf518893d6160-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Create Material Purchase</h2>
        <aside data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r62ef68245095638d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          <Button variant="outline" onClick={() => MaterialPurchaseList.navigateTo(router)} disabled={isSubmitting} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r530a3674cb729ccb-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button onClick={handlePostPurchase} disabled={isSubmitting} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r3e76459496253951-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            Post Purchase
          </Button>
        </aside>
      </header>

      <section data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r0783173f50619289-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
        {/* Module A: General Information */}
        <article data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rc896953f18faaf1b-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          <header data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r45d34ae550431c3a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-ra9da29dd1cc2c97f-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Purchase Details</h3>
          </header>
          <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r56e112c6b3ff77af-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rf79ae00c994491f3-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Purchase Code</label>
            <Input disabled placeholder="Auto-generated upon save" value="" data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rced0ba99a9b3ca6c-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r717fdaf04b24a93d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rddced85ed4f65bf1-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Supplier</label>
            <Select value={supplierId} onValueChange={setSupplierId} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r7d4b8556e6aaf658-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rf8e0b8360d29598a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <SelectValue placeholder="Select a supplier" data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rcc372ece3dece5d5-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rca85a1201cdd4358-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                {supplierOptions.map((opt, index) => <SelectItem key={opt.supplier_id} value={opt.supplier_id} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r4e4dd139b7ab4cb5-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`supplierOptions-${index}-supplier_name`} data-api-map-var-name='opt'>
                    {opt.supplier_name}
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r415f6a8a93830104-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re104a22c4fed80eb-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Purchase Date</label>
            <Input type="date" value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r54a10434cd36f3ac-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r4b363dc81911ab9b-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r6395474251e0864e-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Notes</label>
            <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Enter purchase notes..." data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-ra8e033cb474a0f17-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
          </div>
        </article>

        {/* Module B: Purchase Items Grid */}
        <article data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r22ec9bebcdc5f944-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          <header data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r9b9b9f73435d3167-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re9d80cac3da57600-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Raw Materials</h3>
            <Button variant="secondary" onClick={handleAddItem} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rc5f45dc5b0836ec0-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
              + Add Item
            </Button>
          </header>
          
          {items.length === 0 ? <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r40ee424c6c06f438-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>No items added yet. Click "+ Add Item" to begin.</div> : <table data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r2a884dfc8899555a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
              <thead data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r8bbcbaba11b81ec9-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <tr data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rd8bc3f679e0390ac-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r95007b79834a3137-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>#</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re9ebfb9dd72960bc-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Raw Material</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r5afba77f4ae9c317-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Unit</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r111d7c91cc8f6f75-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Quantity</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r6a2599e5855cba2c-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Unit Price</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r314d40087df2fb59-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Line Total</th>
                  <th data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rb341c0b39e5f9e1c-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Actions</th>
                </tr>
              </thead>
              <tbody data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re552d5739ecc390e-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                {items.map((item, index) => {
              const selectedMaterial = rawMaterialOptions.find(m => m.raw_material_id === item.rawMaterialId);
              const unitText = selectedMaterial ? selectedMaterial.measurement_unit : '-';
              const lineTotal = (Number(item.quantityStr || 0) * Number(item.unitPriceStr || 0)).toFixed(2);
              return <tr key={item.id} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r4fd68a99eee31f18-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r18b4fe36631b478a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>{index + 1}</td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r09753bee07e2c7b3-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <Select value={item.rawMaterialId} onValueChange={val => handleItemChange(item.id, 'rawMaterialId', val)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r80e1a50bf17edfc0-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                          <SelectTrigger data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rece7ee87bb8e35f8-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                            <SelectValue placeholder="Select Material" data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-ra74e39f36f98f3c8-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1' />
                          </SelectTrigger>
                          <SelectContent data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r860eed903b39cf85-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                            {rawMaterialOptions.map((opt, index1) => <SelectItem key={opt.raw_material_id} value={opt.raw_material_id} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r2b1f110286bd463b-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`items-${index}-rawMaterialOptions-${index1}-raw_material_name`} data-api-map-var-name='opt'>
                                {opt.raw_material_name}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r97b9b7cffe32c8fa-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>{unitText}</td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r7d2b358a45ab629f-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <Input type="number" min="0" step="0.001" value={item.quantityStr} onChange={e => handleItemChange(item.id, 'quantityStr', e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r252f7c9b40c45d92-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1' />
                      </td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r02b292a93904a087-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <Input type="number" min="0" step="0.01" value={item.unitPriceStr} onChange={e => handleItemChange(item.id, 'unitPriceStr', e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1151db350338154a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1' />
                      </td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r5b7dc97fd23071f9-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>{lineTotal}</td>
                      <td data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rd702f50c3ec64750-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="destructive" size="sm" onClick={() => handleRemoveItem(item.id)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rcc194e50339e0bf1-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                          Remove
                        </Button>
                      </td>
                    </tr>;
            })}
              </tbody>
              <tfoot data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r2351931d143f892f-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <tr data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r6346e0e6df6c43c7-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                  <td colSpan={2} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rb7f58f4cdf905684-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Total Items: {derivedCalculations.totalItems}</td>
                  <td colSpan={2} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r928e2a406fe02656-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Total Quantity: {derivedCalculations.totalQuantity.toFixed(3)}</td>
                  <td colSpan={3} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r3e96778559ce7999-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Subtotal: {derivedCalculations.subtotal.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>}
        </article>

        {/* Module C: Financial Settlement */}
        <article data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r2db0384c77bc9023-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          <header data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r7705a7089d850d0c-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            <h3 data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1de62cda05bc3e08-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Payment & Settlement</h3>
          </header>
          
          <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r11edc8560d939a5a-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
            {/* Left Panel: Payment Entry */}
            <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r315506ddd542ae28-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r8976291a41f1d330-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r4f5d550c11b02972-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Payment Method</label>
                <Select value={paymentMethod} onValueChange={(val: PaymentMethodType) => setPaymentMethod(val)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r03a109bd7303271f-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1b8856bf633e7f13-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                    <SelectValue placeholder="Select Method" data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r44f85c9600393dc5-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-ra832fdfc62bf0025-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                    {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethodType[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r0e3cac01a96deb76-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        {PAYMENT_METHOD_LABELS[key]}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              
              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r68a1c7b60aefdf1d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r741e45164ec5854e-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Payment Date</label>
                <Input type="date" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1c38d39f51b0dfc3-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rb6a7075852e77be5-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rc8829d83a32ed3ec-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Reference</label>
                <Input value={paymentReference} onChange={e => setPaymentReference(e.target.value)} placeholder="Transaction ID / Cheque No" data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r23f33bae8030d7a9-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rcc2f9acc187e3d8e-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1874cfe4e7c913ad-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Payment Notes</label>
                <Textarea value={paymentNotes} onChange={e => setPaymentNotes(e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r1ecc05e3d973c687-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
              </div>
            </div>

            {/* Right Panel: Financial Summary */}
            <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re84eb4b1922d0720-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rb62722e4ed3fef9b-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rccbbba4f9d480444-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Total Amount</label>
                <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-rd72189b1ec97de3d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>{derivedCalculations.subtotal.toFixed(2)}</div>
              </div>

              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r303a4bec45f41982-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r47ad512d167f2b90-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Paid Amount</label>
                <Input type="number" min="0" step="0.01" value={paidAmountStr} onChange={e => setPaidAmountStr(e.target.value)} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r5da684478baa6a1d-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r94ab3e69c33dad60-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-re363d5080b4547b7-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Remaining Amount</label>
                <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r6373a817f317e1b6-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>{derivedCalculations.remainingAmount.toFixed(2)}</div>
              </div>

              <div data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r9537a8d0e26d31fa-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
                <label data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r11e4eb7397972662-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>Payment Status</label>
                <span data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r6a0f69af5d4e3869-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS[derivedCalculations.paymentStatus]}</span>
              </div>
            </div>
          </div>
        </article>
      </section>
      
      <footer data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r916ced2bd0fa4b31-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
        <Button variant="outline" onClick={() => MaterialPurchaseList.navigateTo(router)} disabled={isSubmitting} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r7670a0180f8e0586-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          Cancel
        </Button>
        <Button onClick={handlePostPurchase} disabled={isSubmitting} data-api-unique-id='materialpurchasecreateview-skeleton-with-logic-r24a2471bb4b80bf2-s3851605498' data-api-unique-page-name='src/backend/components/MaterialPurchaseCreateView_skeleton_with_logic'>
          Post Purchase
        </Button>
      </footer>
    </main>;
}