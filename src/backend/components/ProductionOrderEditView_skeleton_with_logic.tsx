'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductionOrderEdit, ProductionOrderList, ProductionOrderDetail } from '@/backend/route-params';
import { getProductionOrder, getFinalProductOptions, getRawMaterialOptions, getEmployeeOptions, updateProductionOrder } from '@/backend/actions/ProductionOrderEdit';
import type { ProductionStatus, ProductionOrderOutput, FinalProductOption, RawMaterialOption, EmployeeOption, ProductionMaterialOutput, ProductionEmployeeOutput } from '@/backend/actions/ProductionOrderEdit';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
interface FormFields {
  product_id: string;
  planned_quantity: number;
  production_date: string;
  completion_date: string;
  notes: string;
  order_materials: ProductionMaterialOutput[];
  order_employees: ProductionEmployeeOutput[];
}
export default function ProductionOrderEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    productionOrderId
  } = ProductionOrderEdit.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [orderData, setOrderData] = useState<ProductionOrderOutput | null>(null);
  const [products, setProducts] = useState<FinalProductOption[]>([]);
  const [materials, setMaterials] = useState<RawMaterialOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [formData, setFormData] = useState<FormFields>({
    product_id: '',
    planned_quantity: 0,
    production_date: '',
    completion_date: '',
    notes: '',
    order_materials: [],
    order_employees: []
  });
  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false);
  const [selectedMaterialIdToAdd, setSelectedMaterialIdToAdd] = useState('');
  const [addMaterialQty, setAddMaterialQty] = useState(0);
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [selectedEmployeeIdToAdd, setSelectedEmployeeIdToAdd] = useState('');

  // ===== Effects =====
  useEffect(() => {
    if (!productionOrderId) {
      ProductionOrderList.navigateTo(router);
      return;
    }
    async function loadData() {
      try {
        const [order, prodOpts, matOptions, empOpts] = await Promise.all([getProductionOrder({
          production_order_id: productionOrderId
        }), getFinalProductOptions(), getRawMaterialOptions(), getEmployeeOptions()]);
        setOrderData(order);
        setProducts(prodOpts);
        setMaterials(matOptions);
        setEmployees(empOpts);
        setFormData({
          product_id: order.product_id,
          planned_quantity: order.planned_quantity,
          production_date: order.production_date.split('T')[0],
          completion_date: order.completion_date ? order.completion_date.split('T')[0] : '',
          notes: order.notes || '',
          order_materials: order.materials,
          order_employees: order.employees
        });
      } catch (error: any) {
        toast.error(error.message || 'Failed to load order data');
        ProductionOrderList.navigateTo(router);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [productionOrderId, router]);

  // ===== Computeds =====
  const isLocked = orderData?.status === 'COMPLETED' || orderData?.status === 'CANCELLED';
  const isStarted = orderData?.status !== 'PLANNED';
  const availableMaterials = useMemo(() => {
    const existingIds = new Set(formData.order_materials.map((m, index) => m.raw_material_id));
    return materials.filter(m => !existingIds.has(m.raw_material_id));
  }, [materials, formData.order_materials]);
  const availableEmployees = useMemo(() => {
    const existingIds = new Set(formData.order_employees.map((e, index) => e.employee_id));
    return employees.filter(e => !existingIds.has(e.employee_id));
  }, [employees, formData.order_employees]);

  // ===== Handlers =====
  const handleFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleUpdateMaterialQty = (id: string, qty: number) => {
    setFormData(prev => ({
      ...prev,
      order_materials: prev.order_materials.map((m, index) => m.raw_material_id === id ? {
        ...m,
        planned_quantity: qty
      } : m)
    }));
  };
  const handleRemoveMaterial = (id: string) => {
    setFormData(prev => ({
      ...prev,
      order_materials: prev.order_materials.filter(m => m.raw_material_id !== id)
    }));
  };
  const confirmAddMaterial = () => {
    if (!selectedMaterialIdToAdd || addMaterialQty <= 0) {
      toast.error('Please select a material and enter a valid quantity.');
      return;
    }
    const mat = materials.find(m => m.raw_material_id === selectedMaterialIdToAdd);
    if (!mat) return;
    setFormData(prev => ({
      ...prev,
      order_materials: [...prev.order_materials, {
        production_material_id: `temp-${Date.now()}`,
        raw_material_id: mat.raw_material_id,
        material_code: mat.material_code,
        material_name: mat.material_name,
        measurement_unit: mat.measurement_unit,
        planned_quantity: addMaterialQty,
        consumed_quantity: 0
      }]
    }));
    setIsAddMaterialOpen(false);
    setSelectedMaterialIdToAdd('');
    setAddMaterialQty(0);
  };
  const handleRemoveEmployee = (id: string) => {
    setFormData(prev => ({
      ...prev,
      order_employees: prev.order_employees.filter(e => e.employee_id !== id)
    }));
  };
  const confirmAddEmployee = () => {
    if (!selectedEmployeeIdToAdd) {
      toast.error('Please select an employee.');
      return;
    }
    const emp = employees.find(e => e.employee_id === selectedEmployeeIdToAdd);
    if (!emp) return;
    setFormData(prev => ({
      ...prev,
      order_employees: [...prev.order_employees, {
        production_employee_id: `temp-${Date.now()}`,
        employee_id: emp.employee_id,
        employee_code: emp.employee_code,
        employee_name: emp.employee_name,
        department: emp.department,
        position: emp.position,
        profile_image_url: emp.profile_image_url
      }]
    }));
    setIsAddEmployeeOpen(false);
    setSelectedEmployeeIdToAdd('');
  };
  const handleSave = async () => {
    if (isLocked) return;
    if (!formData.product_id) {
      toast.error('Please select a final product.');
      return;
    }
    if (formData.planned_quantity <= 0) {
      toast.error('Planned quantity must be greater than zero.');
      return;
    }
    if (!formData.production_date) {
      toast.error('Production start date is required.');
      return;
    }
    setIsSaving(true);
    try {
      await updateProductionOrder({
        production_order_id: productionOrderId,
        product_id: formData.product_id,
        planned_quantity: formData.planned_quantity,
        production_date: new Date(formData.production_date).toISOString(),
        completion_date: formData.completion_date ? new Date(formData.completion_date).toISOString() : null,
        notes: formData.notes,
        materials: formData.order_materials.map((m, index) => ({
          raw_material_id: m.raw_material_id,
          planned_quantity: m.planned_quantity
        })),
        employees: formData.order_employees.map((e, index) => e.employee_id)
      });
      toast.success('Production order saved successfully.');
      ProductionOrderDetail.navigateToWithProductionorderId(router, {
        productionorderId: productionOrderId
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to save production order.');
    } finally {
      setIsSaving(false);
    }
  };

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='productionordereditview-skeleton-with-logic-r13ed5a8bdea43926-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Loading production order...</div>;
  }
  if (!orderData) {
    return <div data-api-unique-id='productionordereditview-skeleton-with-logic-r9761a7ad96bdcf2a-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Production order data could not be loaded.</div>;
  }
  return <main data-api-unique-id='productionordereditview-skeleton-with-logic-r444196284c0a24df-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
      <header data-api-unique-id='productionordereditview-skeleton-with-logic-r193ffb6c2072510e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
        <div data-api-unique-id='productionordereditview-skeleton-with-logic-r69c8be3a845b0628-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
          <h2 data-api-unique-id='productionordereditview-skeleton-with-logic-rcc7da77c5ca4f12d-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>{orderData.production_code}</h2>
          <span data-api-unique-id='productionordereditview-skeleton-with-logic-r088ab56b204b71fd-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>{STATUS_LABELS[orderData.status]}</span>
        </div>
        <div data-api-unique-id='productionordereditview-skeleton-with-logic-re8c6f31d319a4af5-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
          <Button variant="outline" onClick={() => ProductionOrderList.navigateTo(router)} disabled={isSaving} data-api-unique-id='productionordereditview-skeleton-with-logic-r6e2d496dd7098970-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            Discard Changes
          </Button>
          <Button onClick={handleSave} disabled={isLocked || isSaving} data-api-unique-id='productionordereditview-skeleton-with-logic-rb2577e9ea37dfc3a-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            Save Order Updates
          </Button>
        </div>
      </header>

      {isLocked && <section data-api-unique-id='productionordereditview-skeleton-with-logic-re4685c9239144b35-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
          <p data-api-unique-id='productionordereditview-skeleton-with-logic-r9fb7c960d0e4c1aa-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Status Lock Notice: This order is finalized. Editing is disabled.</p>
        </section>}

      <div data-api-unique-id='productionordereditview-skeleton-with-logic-r2b208c9f917de605-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
        {/* Left Column */}
        <section data-api-unique-id='productionordereditview-skeleton-with-logic-r31b0faa77160bbaf-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
          <article data-api-unique-id='productionordereditview-skeleton-with-logic-rf3d608896597e089-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            <header data-api-unique-id='productionordereditview-skeleton-with-logic-rb136e49f25e3ec1e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordereditview-skeleton-with-logic-rd3e15e123b23e7d8-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Order Details</h3>
            </header>
            <div data-api-unique-id='productionordereditview-skeleton-with-logic-rde2592cdaca15684-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='productionordereditview-skeleton-with-logic-r643a9dfe18b89b2c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Final Product</label>
              <Select value={formData.product_id} onValueChange={val => handleFieldChange('product_id', val)} disabled={isLocked || isStarted} data-api-unique-id='productionordereditview-skeleton-with-logic-r458653c888bf2f0c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='productionordereditview-skeleton-with-logic-r87676c5daa9e2156-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  <SelectValue placeholder="Select final product" data-api-unique-id='productionordereditview-skeleton-with-logic-rbfcfea2aafb5745b-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='productionordereditview-skeleton-with-logic-r074774b3bf42d461-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  {products.map((p, index) => <SelectItem key={p.product_id} value={p.product_id} data-api-unique-id='productionordereditview-skeleton-with-logic-rd559831685f9304e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`products-${index}-product_code`} data-api-map-var-name='p'>
                      {p.product_code} - {p.product_name}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            
            <div data-api-unique-id='productionordereditview-skeleton-with-logic-ra9e1ff74ae8bdb25-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='productionordereditview-skeleton-with-logic-r2b5afff844fc0e5e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Planned Quantity</label>
              <Input type="number" value={formData.planned_quantity} onChange={e => handleFieldChange('planned_quantity', Number(e.target.value))} disabled={isLocked} min={0} data-api-unique-id='productionordereditview-skeleton-with-logic-rba9661f39337bc27-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='productionordereditview-skeleton-with-logic-r67e5675d0bd5d833-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='productionordereditview-skeleton-with-logic-r3e0fe6965364d93a-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Production Start Date</label>
              <Input type="date" value={formData.production_date} onChange={e => handleFieldChange('production_date', e.target.value)} disabled={isLocked} data-api-unique-id='productionordereditview-skeleton-with-logic-r1882e7045cb80df3-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='productionordereditview-skeleton-with-logic-r9b6b0ecdd499cb49-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='productionordereditview-skeleton-with-logic-rb344d20ece8dde93-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Expected Completion Date</label>
              <Input type="date" value={formData.completion_date} onChange={e => handleFieldChange('completion_date', e.target.value)} disabled={isLocked} data-api-unique-id='productionordereditview-skeleton-with-logic-rae91966ad691d93c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='productionordereditview-skeleton-with-logic-re2b4f8802479fe9d-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <label data-api-unique-id='productionordereditview-skeleton-with-logic-rbd714cc100efed6b-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Notes / Specifications</label>
              <Textarea value={formData.notes} onChange={e => handleFieldChange('notes', e.target.value)} disabled={isLocked} data-api-unique-id='productionordereditview-skeleton-with-logic-rb670e2104c2b2f68-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
            </div>
          </article>

          <article data-api-unique-id='productionordereditview-skeleton-with-logic-rcd8c27f973bf7151-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            <header data-api-unique-id='productionordereditview-skeleton-with-logic-r8699811ad17f9c81-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordereditview-skeleton-with-logic-r9f18ac669e9103de-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Production Progress</h3>
            </header>
            <div data-api-unique-id='productionordereditview-skeleton-with-logic-r02ee67f76a890975-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <p data-api-unique-id='productionordereditview-skeleton-with-logic-r95d38e0dc7dcd4a5-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Total Produced Quantity</p>
              <strong data-api-unique-id='productionordereditview-skeleton-with-logic-r498a47b6a1120dfd-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>{orderData.produced_quantity}</strong>
            </div>
            <div data-api-unique-id='productionordereditview-skeleton-with-logic-r9343a24c94068493-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <p data-api-unique-id='productionordereditview-skeleton-with-logic-raee825576b66b418-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Total Waste Quantity</p>
              <strong data-api-unique-id='productionordereditview-skeleton-with-logic-rf14163fc56acc09f-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>{orderData.waste_quantity}</strong>
            </div>
          </article>
        </section>

        {/* Right Column */}
        <section data-api-unique-id='productionordereditview-skeleton-with-logic-r80327311b370de87-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
          <article data-api-unique-id='productionordereditview-skeleton-with-logic-ra942cead143caac3-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            <header data-api-unique-id='productionordereditview-skeleton-with-logic-r740bf9241ed4ff63-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordereditview-skeleton-with-logic-r271a2b656e57b9d4-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Material Requirements</h3>
              {!isLocked && <Dialog open={isAddMaterialOpen} onOpenChange={setIsAddMaterialOpen} data-api-unique-id='productionordereditview-skeleton-with-logic-r6234f27c90723d23-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  <DialogTrigger asChild data-api-unique-id='productionordereditview-skeleton-with-logic-r2bf748d46bd5f249-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <Button data-api-unique-id='productionordereditview-skeleton-with-logic-rce31eb7ede21aea1-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Add Raw Material</Button>
                  </DialogTrigger>
                  <DialogContent data-api-unique-id='productionordereditview-skeleton-with-logic-r031389160a90e8d2-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <DialogHeader data-api-unique-id='productionordereditview-skeleton-with-logic-rf45afd97082e0d35-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <DialogTitle data-api-unique-id='productionordereditview-skeleton-with-logic-r3945bb191a5d6f0c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Add Raw Material</DialogTitle>
                    </DialogHeader>
                    <div data-api-unique-id='productionordereditview-skeleton-with-logic-r4fefabab268a266b-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <Select value={selectedMaterialIdToAdd} onValueChange={setSelectedMaterialIdToAdd} data-api-unique-id='productionordereditview-skeleton-with-logic-r07a55d4dfe9ed89d-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                        <SelectTrigger data-api-unique-id='productionordereditview-skeleton-with-logic-rbd667079242b4a97-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                          <SelectValue placeholder="Select raw material" data-api-unique-id='productionordereditview-skeleton-with-logic-re66477ca9234559f-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='productionordereditview-skeleton-with-logic-r02d52c0f65d217b5-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                          {availableMaterials.map((m, index) => <SelectItem key={m.raw_material_id} value={m.raw_material_id} data-api-unique-id='productionordereditview-skeleton-with-logic-r2c32f745421b380a-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availableMaterials-${index}-material_code`} data-api-map-var-name='m'>
                              {m.material_code} - {m.material_name}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Input type="number" placeholder="Quantity" value={addMaterialQty || ''} onChange={e => setAddMaterialQty(Number(e.target.value))} min={0} data-api-unique-id='productionordereditview-skeleton-with-logic-r52806df0bb658d74-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
                    </div>
                    <DialogFooter data-api-unique-id='productionordereditview-skeleton-with-logic-rba01864be246a935-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <Button variant="outline" onClick={() => setIsAddMaterialOpen(false)} data-api-unique-id='productionordereditview-skeleton-with-logic-r88bb6d2226e9c3ef-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Cancel</Button>
                      <Button onClick={confirmAddMaterial} data-api-unique-id='productionordereditview-skeleton-with-logic-rb1c1efe6137acc37-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Add</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>}
            </header>
            <p data-api-unique-id='productionordereditview-skeleton-with-logic-rc730841ebcb4b089-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Changing planned materials does not affect already posted consumption movements.</p>
            <table data-api-unique-id='productionordereditview-skeleton-with-logic-r05afca574a0aee40-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <thead data-api-unique-id='productionordereditview-skeleton-with-logic-r0971a8a0d0d14e54-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                <tr data-api-unique-id='productionordereditview-skeleton-with-logic-rfe47ed7ba0efe303-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r17ea3433a13b9a4f-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Raw Material</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-rdc9422c246925a01-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Unit</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r3fdcf9fd3695d237-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Planned Qty</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r027f70c0f015cdfe-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Consumed Qty</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-rf9e15b277d666342-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Actions</th>
                </tr>
              </thead>
              <tbody data-api-unique-id='productionordereditview-skeleton-with-logic-redb5f53df316346c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                {formData.order_materials.length === 0 ? <tr data-api-unique-id='productionordereditview-skeleton-with-logic-r1943df8073c820d4-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <td colSpan={5} data-api-unique-id='productionordereditview-skeleton-with-logic-rc6c180b5961f1961-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>No materials planned.</td>
                  </tr> : formData.order_materials.map((m, index) => <tr key={m.raw_material_id} data-api-unique-id='productionordereditview-skeleton-with-logic-r18831aa8758dbf26-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-rd61ca4f413df06ca-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_materials-${index}-material_code`} data-api-map-var-name='m'>{m.material_code} - {m.material_name}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-rb53c2a36ecc7f346-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_materials-${index}-measurement_unit`} data-api-map-var-name='m'>{m.measurement_unit}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-re6109c4c305dd282-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                        <Input type="number" value={m.planned_quantity} onChange={e => handleUpdateMaterialQty(m.raw_material_id, Number(e.target.value))} disabled={isLocked} min={0} data-api-unique-id='productionordereditview-skeleton-with-logic-r69cff2ca086fe9e5-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' />
                      </td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r1d9ff876db9ace18-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_materials-${index}-consumed_quantity`} data-api-map-var-name='m'>{m.consumed_quantity}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r06de3b290e83b6d9-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="destructive" onClick={() => handleRemoveMaterial(m.raw_material_id)} disabled={isLocked || m.consumed_quantity > 0} data-api-unique-id='productionordereditview-skeleton-with-logic-r39d1e69fff8cb0da-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                          Remove
                        </Button>
                      </td>
                    </tr>)}
              </tbody>
            </table>
          </article>

          <article data-api-unique-id='productionordereditview-skeleton-with-logic-rf2f685785e003c01-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
            <header data-api-unique-id='productionordereditview-skeleton-with-logic-rce202b63c611201f-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordereditview-skeleton-with-logic-r479672448dae7b43-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Assigned Employees</h3>
              {!isLocked && <Dialog open={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen} data-api-unique-id='productionordereditview-skeleton-with-logic-r58cda207eba3a1d2-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  <DialogTrigger asChild data-api-unique-id='productionordereditview-skeleton-with-logic-r784b0b122b093535-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <Button data-api-unique-id='productionordereditview-skeleton-with-logic-r375034bcd967c106-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Assign Employee</Button>
                  </DialogTrigger>
                  <DialogContent data-api-unique-id='productionordereditview-skeleton-with-logic-r9ce7f3a07f41c26c-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <DialogHeader data-api-unique-id='productionordereditview-skeleton-with-logic-r6ba4120f87254180-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <DialogTitle data-api-unique-id='productionordereditview-skeleton-with-logic-r76adf7368c398eba-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Assign Employee</DialogTitle>
                    </DialogHeader>
                    <div data-api-unique-id='productionordereditview-skeleton-with-logic-r1430dc9453048ceb-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <Select value={selectedEmployeeIdToAdd} onValueChange={setSelectedEmployeeIdToAdd} data-api-unique-id='productionordereditview-skeleton-with-logic-rbbb3401efc655f7f-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                        <SelectTrigger data-api-unique-id='productionordereditview-skeleton-with-logic-r34453dc0f572076e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                          <SelectValue placeholder="Select employee" data-api-unique-id='productionordereditview-skeleton-with-logic-r6d939bf329600f56-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' />
                        </SelectTrigger>
                        <SelectContent data-api-unique-id='productionordereditview-skeleton-with-logic-rbb28790c62d96c15-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                          {availableEmployees.map((e, index) => <SelectItem key={e.employee_id} value={e.employee_id} data-api-unique-id='productionordereditview-skeleton-with-logic-r650c24c7d06d5103-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availableEmployees-${index}-employee_code`} data-api-map-var-name='e'>
                              {e.employee_code} - {e.employee_name}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter data-api-unique-id='productionordereditview-skeleton-with-logic-reff2359d7e4c5342-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                      <Button variant="outline" onClick={() => setIsAddEmployeeOpen(false)} data-api-unique-id='productionordereditview-skeleton-with-logic-rab3fc0d76efb1aec-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Cancel</Button>
                      <Button onClick={confirmAddEmployee} data-api-unique-id='productionordereditview-skeleton-with-logic-rd1dab32f31f94c5a-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Assign</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>}
            </header>
            <table data-api-unique-id='productionordereditview-skeleton-with-logic-re9140e82fe068890-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
              <thead data-api-unique-id='productionordereditview-skeleton-with-logic-r8e50193b4ae923db-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                <tr data-api-unique-id='productionordereditview-skeleton-with-logic-ra5dd0be33f2414bb-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r30490571613a53a9-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Employee ID</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-rb201fc580b9d4e10-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Employee Profile</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r127aafbf38de2370-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Department / Position</th>
                  <th data-api-unique-id='productionordereditview-skeleton-with-logic-r0614b15d5368a096-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>Actions</th>
                </tr>
              </thead>
              <tbody data-api-unique-id='productionordereditview-skeleton-with-logic-r5d158907540bd613-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                {formData.order_employees.length === 0 ? <tr data-api-unique-id='productionordereditview-skeleton-with-logic-r50fb3184039d0105-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>
                    <td colSpan={4} data-api-unique-id='productionordereditview-skeleton-with-logic-re9697577dfb09e95-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic'>No employees assigned.</td>
                  </tr> : formData.order_employees.map((e, index) => <tr key={e.employee_id} data-api-unique-id='productionordereditview-skeleton-with-logic-rd410e0f76fdfaaab-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r7e3071821dbc461e-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_employees-${index}-employee_code`} data-api-map-var-name='e'>{e.employee_code}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r10b3ce7976cfe3c1-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_employees-${index}-employee_name`} data-api-map-var-name='e'>{e.employee_name}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r8dc68962216e3603-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formData.order_employees-${index}-department`} data-api-map-var-name='e'>{e.department} / {e.position}</td>
                      <td data-api-unique-id='productionordereditview-skeleton-with-logic-r4dcfca6793999327-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="destructive" onClick={() => handleRemoveEmployee(e.employee_id)} disabled={isLocked} data-api-unique-id='productionordereditview-skeleton-with-logic-r9b0eb8f4baa403bc-s30440302' data-api-unique-page-name='src/backend/components/ProductionOrderEditView_skeleton_with_logic' data-api-in-loop='1'>
                          Remove
                        </Button>
                      </td>
                    </tr>)}
              </tbody>
            </table>
          </article>
        </section>
      </div>
    </main>;
}