'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RawMaterialCreate, RawMaterialList, RawMaterialDetail } from '@/backend/route-params';
import type { SupplierOption, SupplierSnapshot, SupplierStatus } from '@/backend/actions/RawMaterialCreate';
import { getSuppliersForSelect, getSupplierSnapshot, getMaterialTypesForSelect, getMeasurementUnitsForSelect, createRawMaterial } from '@/backend/actions/RawMaterialCreate';
import { toast } from "sonner";

// ===== Enum Mappings =====
const SUPPLIER_STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== Types =====
interface FormState {
  name: string;
  materialType: string;
  measurementUnit: string;
  quantity: string;
  unitPrice: string;
  threshold: string;
  supplierId: string;
}
export default function RawMaterialCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = RawMaterialCreate.getParams(searchParams);

  // ===== State =====
  const [form, setForm] = useState<FormState>({
    name: '',
    materialType: '',
    measurementUnit: '',
    quantity: '',
    unitPrice: '',
    threshold: '',
    supplierId: params.supplierId || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Options state
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [materialTypes, setMaterialTypes] = useState<string[]>([]);
  const [measurementUnits, setMeasurementUnits] = useState<string[]>([]);

  // Snapshot state
  const [supplierSnapshot, setSupplierSnapshot] = useState<SupplierSnapshot | null>(null);
  const [isSnapshotLoading, setIsSnapshotLoading] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const suppliersData = await getSuppliersForSelect({});
        setSuppliers(suppliersData.list);
        const typesData = await getMaterialTypesForSelect();
        setMaterialTypes(typesData.list);
        const unitsData = await getMeasurementUnitsForSelect();
        setMeasurementUnits(unitsData.list);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load initial form data');
      }
    };
    fetchInitialData();
  }, []);
  useEffect(() => {
    if (!form.supplierId) {
      setSupplierSnapshot(null);
      return;
    }
    const fetchSnapshot = async () => {
      setIsSnapshotLoading(true);
      try {
        const snapshotData = await getSupplierSnapshot({
          supplier_id: form.supplierId
        });
        setSupplierSnapshot(snapshotData.supplier);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load supplier details');
        setSupplierSnapshot(null);
      } finally {
        setIsSnapshotLoading(false);
      }
    };
    fetchSnapshot();
  }, [form.supplierId]);

  // ===== Computed =====
  const totalAssetValue = useMemo(() => {
    const q = parseFloat(form.quantity) || 0;
    const p = parseFloat(form.unitPrice) || 0;
    return (q * p).toFixed(2);
  }, [form.quantity, form.unitPrice]);

  // ===== Handlers =====
  const handleFormChange = <K extends keyof FormState,>(field: K, value: FormState[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const validateForm = (): boolean => {
    if (!form.name.trim()) {
      toast.error('Material name is required');
      return false;
    }
    if (!form.materialType.trim()) {
      toast.error('Material type is required');
      return false;
    }
    if (!form.measurementUnit.trim()) {
      toast.error('Measurement unit is required');
      return false;
    }
    if (parseFloat(form.quantity) < 0) {
      toast.error('Opening quantity cannot be negative');
      return false;
    }
    if (parseFloat(form.unitPrice) < 0) {
      toast.error('Unit price cannot be negative');
      return false;
    }
    if (parseFloat(form.threshold) < 0) {
      toast.error('Low-stock threshold cannot be negative');
      return false;
    }
    return true;
  };
  const handleActionCreate = async (actionType: 'save' | 'save_and_add' | 'save_and_keep_supplier') => {
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const q = parseFloat(form.quantity) || 0;
      const p = parseFloat(form.unitPrice) || 0;
      const t = parseFloat(form.threshold) || 0;
      const result = await createRawMaterial({
        rawmaterial_name: form.name.trim(),
        rawmaterial_materialType: form.materialType.trim(),
        rawmaterial_measurementUnit: form.measurementUnit.trim(),
        rawmaterial_quantity: q,
        rawmaterial_unitPrice: p,
        rawmaterial_lowStockThreshold: t,
        rawmaterial_supplierId: form.supplierId || null
      });
      toast.success('Raw material created successfully');
      if (actionType === 'save') {
        RawMaterialDetail.navigateToWithId(router, {
          id: result.rawmaterial_id
        });
      } else if (actionType === 'save_and_keep_supplier') {
        RawMaterialCreate.navigateToWithSupplierId(router, {
          supplierId: form.supplierId
        });
      } else {
        RawMaterialCreate.navigateTo(router);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create raw material');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r77f32b05190d6406-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
      <header data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r0683319f286a1449-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
        <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r8a9f97eca3113d4a-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
          <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r3c67488657a4e055-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Inventory</span>
          <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r5a6e42e79cca9e68-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'> / </span>
          <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r876e257374846b0d-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Raw Materials</span>
          <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r30f751f0f874e92d-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'> / </span>
          <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r0ce625590cafeea5-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Create New</span>
        </div>
        <h1 data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r74394b2912dea7f2-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Create Raw Material</h1>
        <menu data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r68a095882a72b020-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
          <button type="button" disabled={isSubmitting} onClick={() => RawMaterialList.navigateTo(router)} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r30e6a3ec528710ab-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            Cancel
          </button>
          <button type="button" disabled={isSubmitting} onClick={() => handleActionCreate('save_and_add')} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r1aee8fb76313ecd3-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            Save & Add Another
          </button>
          <button type="button" disabled={isSubmitting || !form.supplierId} onClick={() => handleActionCreate('save_and_keep_supplier')} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r6766067b1f142e4e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            Save & Add Similar (Keep Supplier)
          </button>
          <button type="button" disabled={isSubmitting} onClick={() => handleActionCreate('save')} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rc5ce2e1969f58fb7-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            Create Material
          </button>
        </menu>
      </header>

      <article data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r19b544f9932bafb0-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
        {/* Left Column: Form */}
        <section data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r52c5ace26a9dad67-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
          <fieldset disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r8adc9598c7cd80a0-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r9efe978bea0045f5-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Basic Information</legend>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rcca8c391ca1c4c28-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="materialName" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rb7f5b76bb434ceac-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Material Name</label>
              <input id="materialName" type="text" value={form.name} onChange={e => handleFormChange('name', e.target.value)} placeholder="Enter material name" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r89fba113e2e177d7-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r6ad1a585b54a5646-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="materialType" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r4709dd6518816cc7-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Material Type</label>
              <input id="materialType" type="text" list="materialTypeOptions" value={form.materialType} onChange={e => handleFormChange('materialType', e.target.value)} placeholder="Select or enter new type" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r495802acaa916dcd-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
              <datalist id="materialTypeOptions" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rf80b11a53edf5e00-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
                {materialTypes.map((type, index) => <option key={type} value={type} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r2d79d1d58019c78c-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' data-api-in-loop='1' />)}
              </datalist>
            </div>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rba30aad4ae216f1a-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="measurementUnit" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r5810ca2863d6fc8b-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Measurement Unit</label>
              <input id="measurementUnit" type="text" list="measurementUnitOptions" value={form.measurementUnit} onChange={e => handleFormChange('measurementUnit', e.target.value)} placeholder="e.g. kg, liters, pcs" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r4c5eef1f78b6cbf0-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
              <datalist id="measurementUnitOptions" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r4695b97ba426f3ac-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
                {measurementUnits.map((unit, index) => <option key={unit} value={unit} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r5ad402d7a1271285-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' data-api-in-loop='1' />)}
              </datalist>
            </div>
          </fieldset>

          <fieldset disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-re2bf3f8dec96090d-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rffa48e076056893e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Inventory & Thresholds</legend>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-ra29771304411e6a4-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="quantity" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r53d81ca80eff7b41-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Opening Quantity</label>
              <input id="quantity" type="number" min="0" step="0.001" value={form.quantity} onChange={e => handleFormChange('quantity', e.target.value)} placeholder="0.000" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r81cf02b3feedfb73-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
            </div>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rd93bc67f7025592d-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="threshold" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-reff3f180b75dee8a-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Low-Stock Threshold</label>
              <input id="threshold" type="number" min="0" step="0.001" value={form.threshold} onChange={e => handleFormChange('threshold', e.target.value)} placeholder="0.000" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r532b2564c3620cc4-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset disabled={isSubmitting} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rd6f9945c48aaa17c-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r86257763c4cf06dd-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Procurement & Costing</legend>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r0b9c6bd6aecd3ac5-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="supplier" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r0b9433dfe6fa808c-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Supplier</label>
              <select id="supplier" value={form.supplierId} onChange={e => handleFormChange('supplierId', e.target.value)} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r74e58825408e679b-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
                <option value="" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rccd4fef97b6fbfe4-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Select a supplier (Optional)</option>
                {suppliers.map((supplier, index) => <option key={supplier.supplier_id} value={supplier.supplier_id} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rb5b04506b28b55e2-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`suppliers-${index}-supplier_code`} data-api-map-var-name='supplier'>
                    {supplier.supplier_code} - {supplier.supplier_name}
                  </option>)}
              </select>
            </div>
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r59b18ca901d7a1a1-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <label htmlFor="unitPrice" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-radbf35b678b232a0-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Unit Price</label>
              <input id="unitPrice" type="number" min="0" step="0.01" value={form.unitPrice} onChange={e => handleFormChange('unitPrice', e.target.value)} placeholder="0.00" data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r2e78c93c85089620-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
            </div>
          </fieldset>
        </section>

        {/* Right Column: Previews */}
        <aside data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r97438d34e9ff9dff-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
          <section data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r5031cf89a3b0f682-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
            <h2 data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r79d9d5e2079947e8-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Opening Valuation Summary</h2>
            <dl data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r82fa4ab91e901749-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <dt data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rad9eb36009e9ced7-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Computed Quantity</dt>
              <dd data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r69ecd4b050b274e8-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{parseFloat(form.quantity) || 0} {form.measurementUnit}</dd>
              <dt data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rc3fc8453a289adb4-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Computed Unit Price</dt>
              <dd data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rbfc1ceaf64dc583b-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{parseFloat(form.unitPrice) || 0}</dd>
            </dl>
            <hr data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r7dc95fe22fe05db5-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic' />
            <div data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rdeb50a57fe9570fe-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <strong data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r87d75585e92d581e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Total Asset Value</strong>
              <span data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rf0b74977127606a0-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{totalAssetValue}</span>
            </div>
            <p data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r02c3bf004e7e101e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              Note: Saving with an opening quantity greater than 0 will automatically generate an 
              <code data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rf928915701912d76-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>OPENING_BALANCE</code> inventory movement record to maintain audit consistency.
            </p>
          </section>

          {form.supplierId && <section data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rec522b1d062e9d1e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
              <h2 data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rb69c95f8e178555a-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Supplier Details</h2>
              {isSnapshotLoading ? <p data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rfc69f6ea223752c3-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Loading supplier details...</p> : supplierSnapshot ? <>
                  <dl data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r3ce4e6ca9fea2d5d-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
                    <dt data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r43a09cba72f154ad-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Supplier Code</dt>
                    <dd data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-re7310bd2e78522c8-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{supplierSnapshot.supplier_code}</dd>
                    
                    <dt data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r46c451d2b3cd82a5-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Status</dt>
                    <dd data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rfeae2d139b197a5e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{SUPPLIER_STATUS_LABELS[supplierSnapshot.supplier_status]}</dd>
                    
                    <dt data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r67315ff7c260bca9-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Outstanding Balance</dt>
                    <dd data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rbb4ace119ce5963e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>{supplierSnapshot.supplier_outstandingBalance.toFixed(2)}</dd>
                  </dl>
                  <button type="button" onClick={() => RawMaterialList.navigateToWithFilters(router, {
              materialType: '',
              supplierId: supplierSnapshot.supplier_id,
              stockStatus: ''
            })} data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-rbc7a18722e19191e-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>
                    View Supplier Materials Inventory
                  </button>
                </> : <p data-api-unique-id='rawmaterialcreateview-skeleton-with-logic-r1109ffe6674d1eb6-s4088959683' data-api-unique-page-name='src/backend/components/RawMaterialCreateView_skeleton_with_logic'>Supplier information could not be loaded.</p>}
            </section>}
        </aside>
      </article>
    </main>;
}