'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductionOrderCreate, ProductionOrderList, ProductionOrderDetail } from '@/backend/route-params';
import { getFinalProductOptions, getRawMaterialOptions, getEmployeeOptions, createProductionOrder } from '@/backend/actions/ProductionOrderCreate';
import type { FinalProductOption, RawMaterialOption, EmployeeOption, CreateProductionOrderInput, ProductionStatus } from '@/backend/actions/ProductionOrderCreate';
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// ===== 枚举映射 =====
const PRODUCTION_STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
export default function ProductionOrderCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    productId: initialProductId
  } = ProductionOrderCreate.getParams(searchParams);

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [products, setProducts] = useState<FinalProductOption[]>([]);
  const [materials, setMaterials] = useState<RawMaterialOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [formData, setFormData] = useState<CreateProductionOrderInput>({
    finalproduct_id: initialProductId || '',
    production_plannedQuantity: 0,
    production_date: new Date().toISOString().split('T')[0],
    production_notes: '',
    production_materials: [],
    production_employeeIds: []
  });

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    Promise.all([getFinalProductOptions(), getRawMaterialOptions(), getEmployeeOptions()]).then(([productsData, materialsData, employeesData]) => {
      if (!isMounted) return;
      setProducts(productsData);
      setMaterials(materialsData);
      setEmployees(employeesData);
    }).catch(error => {
      if (!isMounted) return;
      toast.error(error.message || 'Failed to load initial data');
    }).finally(() => {
      if (isMounted) setIsLoading(false);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Derived State =====
  const selectedProduct = useMemo(() => {
    return products.find(p => p.finalproduct_id === formData.finalproduct_id) || null;
  }, [products, formData.finalproduct_id]);
  const materialsValidation = useMemo(() => {
    let allSufficient = true;
    const rows = formData.production_materials.map((m, index) => {
      const rawMat = materials.find(x => x.rawmaterial_id === m.rawmaterial_id);
      const currentStock = rawMat?.rawmaterial_quantity || 0;
      const required = m.material_plannedQuantity || 0;
      const projected = currentStock - required;
      const isSufficient = projected >= 0;
      if (!isSufficient) allSufficient = false;
      return {
        ...m,
        name: rawMat?.rawmaterial_name || 'Unknown Material',
        code: rawMat?.rawmaterial_code || '-',
        unit: rawMat?.rawmaterial_unit || '-',
        currentStock,
        projected,
        isSufficient
      };
    });
    return {
      allSufficient,
      rows
    };
  }, [formData.production_materials, materials]);
  const availableEmployees = useMemo(() => {
    return employees.filter(e => !formData.production_employeeIds.includes(e.employee_id));
  }, [employees, formData.production_employeeIds]);
  const assignedEmployees = useMemo(() => {
    return employees.filter(e => formData.production_employeeIds.includes(e.employee_id));
  }, [employees, formData.production_employeeIds]);
  const isValid = useMemo(() => {
    return formData.finalproduct_id !== '' && formData.production_plannedQuantity > 0 && formData.production_date !== '' && formData.production_materials.length > 0 && formData.production_materials.every(m => m.rawmaterial_id !== '' && m.material_plannedQuantity > 0);
  }, [formData]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof CreateProductionOrderInput,>(field: K, value: CreateProductionOrderInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleAddMaterialRow = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      production_materials: [...prev.production_materials, {
        rawmaterial_id: '',
        material_plannedQuantity: 0
      }]
    }));
  }, []);
  const handleUpdateMaterialRow = useCallback((index: number, field: 'rawmaterial_id' | 'material_plannedQuantity', value: string | number) => {
    setFormData(prev => {
      const newMaterials = [...prev.production_materials];
      newMaterials[index] = {
        ...newMaterials[index],
        [field]: value
      };
      return {
        ...prev,
        production_materials: newMaterials
      };
    });
  }, []);
  const handleRemoveMaterialRow = useCallback((index: number) => {
    setFormData(prev => {
      const newMaterials = [...prev.production_materials];
      newMaterials.splice(index, 1);
      return {
        ...prev,
        production_materials: newMaterials
      };
    });
  }, []);
  const handleAssignEmployee = useCallback((employeeId: string) => {
    setFormData(prev => ({
      ...prev,
      production_employeeIds: [...prev.production_employeeIds, employeeId]
    }));
  }, []);
  const handleUnassignEmployee = useCallback((employeeId: string) => {
    setFormData(prev => ({
      ...prev,
      production_employeeIds: prev.production_employeeIds.filter(id => id !== employeeId)
    }));
  }, []);
  const handleSubmit = async () => {
    if (!isValid) return;
    setIsSubmitting(true);
    try {
      const result = await createProductionOrder(formData);
      toast.success('Production order created successfully');
      ProductionOrderDetail.navigateToWithProductionorderId(router, {
        productionorderId: result.productionorder_id
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create production order');
      setIsSubmitting(false);
    }
  };
  const handleCancel = () => {
    ProductionOrderList.navigateTo(router);
  };

  // ===== Render =====
  if (isLoading) {
    return <div data-api-unique-id='productionordercreateview-skeleton-with-logic-ra11af9daa7f15c81-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Loading production resources...</div>;
  }
  return <main data-api-unique-id='productionordercreateview-skeleton-with-logic-r839bb2e347cd3b92-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
      <header data-api-unique-id='productionordercreateview-skeleton-with-logic-rb88cefc623225bf9-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
        <h1 data-api-unique-id='productionordercreateview-skeleton-with-logic-r3f2481bbd9a0a581-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>New Production Order</h1>
        <Badge data-api-unique-id='productionordercreateview-skeleton-with-logic-r5b075236fd492c25-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>{PRODUCTION_STATUS_LABELS['PLANNED']}</Badge>
      </header>

      <section data-api-unique-id='productionordercreateview-skeleton-with-logic-rcbcd6654bb9fcdf3-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='productionordercreateview-skeleton-with-logic-r66925afa95d23dfb-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>General Information</h2>
        
        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r836529e20d1d2f92-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <label data-api-unique-id='productionordercreateview-skeleton-with-logic-r01cf9bc3fa264a2f-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Target Product</label>
          <Select value={formData.finalproduct_id} onValueChange={val => handleFormChange('finalproduct_id', val)} data-api-unique-id='productionordercreateview-skeleton-with-logic-r2199951d3c52cfad-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='productionordercreateview-skeleton-with-logic-rf6a001b8cc0f5240-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              <SelectValue placeholder="Select a final product" data-api-unique-id='productionordercreateview-skeleton-with-logic-rf475ecbe4f48c12a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='productionordercreateview-skeleton-with-logic-r46f6f7023f69125e-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              {products.map((product, index) => <SelectItem key={product.finalproduct_id} value={product.finalproduct_id} data-api-unique-id='productionordercreateview-skeleton-with-logic-rbbcf2bcd8abd9549-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`products-${index}-finalproduct_code`} data-api-map-var-name='product'>
                  {product.finalproduct_code} - {product.finalproduct_name}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r851106ca9eb1467a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <label data-api-unique-id='productionordercreateview-skeleton-with-logic-ra19f32d8d3fe3665-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Current Stock</label>
          <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r72fdba1ccd2f988b-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
            {selectedProduct ? `${selectedProduct.finalproduct_quantity} units` : '-'}
          </div>
        </div>

        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r8ffa5845c84e41b4-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <label data-api-unique-id='productionordercreateview-skeleton-with-logic-rd1912e629f34d520-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Planned Quantity</label>
          <Input type="number" min={0} value={formData.production_plannedQuantity || ''} onChange={e => handleFormChange('production_plannedQuantity', Number(e.target.value))} data-api-unique-id='productionordercreateview-skeleton-with-logic-r5b69ddf094bd6853-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r5c76b0002ebae95f-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <label data-api-unique-id='productionordercreateview-skeleton-with-logic-r7692a2f850da49be-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Production Date</label>
          <Input type="date" value={formData.production_date} onChange={e => handleFormChange('production_date', e.target.value)} data-api-unique-id='productionordercreateview-skeleton-with-logic-r4e29ea33c75055ba-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' />
        </div>
      </section>

      <section data-api-unique-id='productionordercreateview-skeleton-with-logic-r7829b2dd7a924e84-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
        <h2 data-api-unique-id='productionordercreateview-skeleton-with-logic-r93c9dbdb5d48b75a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Raw Material Requirements & Validation</h2>
        
        {formData.production_materials.length > 0 && <Alert variant={materialsValidation.allSufficient ? "default" : "destructive"} data-api-unique-id='productionordercreateview-skeleton-with-logic-r2ae162bf3785592a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
            <AlertTitle data-api-unique-id='productionordercreateview-skeleton-with-logic-r06de7afa5ae89738-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Validation Status</AlertTitle>
            <AlertDescription data-api-unique-id='productionordercreateview-skeleton-with-logic-ref004bc4fcddceb2-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              {materialsValidation.allSufficient ? "All materials sufficient for planned quantity." : "Warning: Insufficient materials for planned quantity. Order can be planned but cannot start."}
            </AlertDescription>
          </Alert>}

        <Button onClick={handleAddMaterialRow} disabled={isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-rd47dd3202f0a0f3c-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          Add Material Requirement
        </Button>

        {formData.production_materials.length > 0 ? <Table data-api-unique-id='productionordercreateview-skeleton-with-logic-r3873ce92ec66d66e-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='productionordercreateview-skeleton-with-logic-rd004dd9c1381828c-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              <TableRow data-api-unique-id='productionordercreateview-skeleton-with-logic-r4b40953e52605141-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r253ea27842aba38e-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Material</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r6fe33ffd60f77cd2-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Required Qty</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r8e10941b7248e0d7-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Unit</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r7c3886abfff35f5c-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Available Stock</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-rcbdb0cca599888df-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Projected Balance</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r52482d1bdda7a7f1-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Status</TableHead>
                <TableHead data-api-unique-id='productionordercreateview-skeleton-with-logic-r541e490d6a198e7c-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='productionordercreateview-skeleton-with-logic-r1ccbc2a1bbbd38c5-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              {materialsValidation.rows.map((row, index) => <TableRow key={index} data-api-unique-id='productionordercreateview-skeleton-with-logic-r21a8ba241380216e-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-r7b2c66c628c6b8fd-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Select value={row.rawmaterial_id} onValueChange={val => handleUpdateMaterialRow(index, 'rawmaterial_id', val)} data-api-unique-id='productionordercreateview-skeleton-with-logic-r51167e989b8732f9-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      <SelectTrigger data-api-unique-id='productionordercreateview-skeleton-with-logic-rc3c5fe9291b4a361-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        <SelectValue placeholder="Select material" data-api-unique-id='productionordercreateview-skeleton-with-logic-r8f6db37487b89219-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='productionordercreateview-skeleton-with-logic-r1e205cfd1b510aa4-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        {materials.map((mat, index1) => <SelectItem key={mat.rawmaterial_id} value={mat.rawmaterial_id} data-api-unique-id='productionordercreateview-skeleton-with-logic-reff49c33e8b9a20b-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialsValidation.rows-${index}-materials-${index1}-rawmaterial_code`} data-api-map-var-name='mat'>
                            {mat.rawmaterial_code} - {mat.rawmaterial_name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-r6a0181ed5dcc2dd8-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Input type="number" min={0} value={row.material_plannedQuantity || ''} onChange={e => handleUpdateMaterialRow(index, 'material_plannedQuantity', Number(e.target.value))} data-api-unique-id='productionordercreateview-skeleton-with-logic-rf0595880ea805bb6-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' />
                  </TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-rc6077cd71f140ad8-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialsValidation.rows-${index}-unit`} data-api-map-var-name='row'>{row.unit}</TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-rdee6633407286b11-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialsValidation.rows-${index}-currentStock`} data-api-map-var-name='row'>{row.currentStock}</TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-r8b96633422b1bf39-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialsValidation.rows-${index}-projected`} data-api-map-var-name='row'>{row.projected}</TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-re67b2a5d7d7dd9dc-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    {row.rawmaterial_id ? <Badge variant={row.isSufficient ? "default" : "destructive"} data-api-unique-id='productionordercreateview-skeleton-with-logic-rd67cc8ebe8efd4ab-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                        {row.isSufficient ? 'Sufficient' : 'Insufficient'}
                      </Badge> : '-'}
                  </TableCell>
                  <TableCell data-api-unique-id='productionordercreateview-skeleton-with-logic-r8ef1f338f3c29a69-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="destructive" onClick={() => handleRemoveMaterialRow(index)} disabled={isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-rf094e1e28367c940-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table> : <div data-api-unique-id='productionordercreateview-skeleton-with-logic-ra6ad7f9218c4a105-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>No materials added. Please add at least one material requirement.</div>}
      </section>

      <section data-api-unique-id='productionordercreateview-skeleton-with-logic-re57ced55789276fb-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r24ccf00af1ea3869-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='productionordercreateview-skeleton-with-logic-re12aa1f2a253f5af-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Employee Assignment</h2>
          <div data-api-unique-id='productionordercreateview-skeleton-with-logic-rdd4effe84ccb7b89-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
            <div data-api-unique-id='productionordercreateview-skeleton-with-logic-r18ff4b0f6317a46f-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordercreateview-skeleton-with-logic-r615348a3419ace49-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Available Employees</h3>
              <ul data-api-unique-id='productionordercreateview-skeleton-with-logic-r956b55624632758a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
                {availableEmployees.length === 0 && <li data-api-unique-id='productionordercreateview-skeleton-with-logic-rcb265f305984b921-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>No available employees</li>}
                {availableEmployees.map((emp, index) => <li key={emp.employee_id} data-api-unique-id='productionordercreateview-skeleton-with-logic-reb86623873123dee-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availableEmployees-${index}-employee_name`} data-api-map-var-name='emp'>
                    {emp.employee_name} ({emp.employee_code}) - {emp.employee_position}
                    <Button variant="outline" size="sm" onClick={() => handleAssignEmployee(emp.employee_id)} disabled={isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-r2dd3b1f9565053fe-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      Assign
                    </Button>
                  </li>)}
              </ul>
            </div>
            <div data-api-unique-id='productionordercreateview-skeleton-with-logic-raf725b18fcb6561f-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
              <h3 data-api-unique-id='productionordercreateview-skeleton-with-logic-r15cbccd0fe5a99fb-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Assigned Employees</h3>
              <ul data-api-unique-id='productionordercreateview-skeleton-with-logic-ra7e132872323f70a-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
                {assignedEmployees.length === 0 && <li data-api-unique-id='productionordercreateview-skeleton-with-logic-racfd427eccc353ea-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>No assigned employees</li>}
                {assignedEmployees.map((emp, index) => <li key={emp.employee_id} data-api-unique-id='productionordercreateview-skeleton-with-logic-re03b1e50e5572ef7-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`assignedEmployees-${index}-employee_name`} data-api-map-var-name='emp'>
                    {emp.employee_name} ({emp.employee_code})
                    <Button variant="outline" size="sm" onClick={() => handleUnassignEmployee(emp.employee_id)} disabled={isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-r8244879cf5e853df-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' data-api-in-loop='1'>
                      Unassign
                    </Button>
                  </li>)}
              </ul>
            </div>
          </div>
        </div>

        <div data-api-unique-id='productionordercreateview-skeleton-with-logic-rc9e28be08a188b27-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          <h2 data-api-unique-id='productionordercreateview-skeleton-with-logic-r1284584b38bb18fd-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Additional Details</h2>
          <label data-api-unique-id='productionordercreateview-skeleton-with-logic-ra8554c4d93e71297-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>Notes</label>
          <Textarea value={formData.production_notes || ''} onChange={e => handleFormChange('production_notes', e.target.value)} placeholder="Operational instructions or specific production parameters..." data-api-unique-id='productionordercreateview-skeleton-with-logic-rd1c44f7921dcbca1-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic' />
        </div>
      </section>

      <footer data-api-unique-id='productionordercreateview-skeleton-with-logic-ra508a16ebb29e3a6-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
        <Button variant="outline" onClick={handleCancel} disabled={isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-r529b5b9e76a06ae9-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={!isValid || isSubmitting} data-api-unique-id='productionordercreateview-skeleton-with-logic-rbeb82348e856ab84-s4084701902' data-api-unique-page-name='src/backend/components/ProductionOrderCreateView_skeleton_with_logic'>
          {isSubmitting ? 'Saving...' : 'Create Production Order'}
        </Button>
      </footer>
    </main>;
}