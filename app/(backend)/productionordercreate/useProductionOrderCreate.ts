'use client'

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductionOrderCreate, ProductionOrderList, ProductionOrderDetail } from '@/backend/route-params';
import {
  getFinalProductOptions,
  getRawMaterialOptions,
  getEmployeeOptions,
  createProductionOrder,
} from '@/backend/actions/ProductionOrderCreate';
import type {
  FinalProductOption,
  RawMaterialOption,
  EmployeeOption,
  CreateProductionOrderInput,
} from '@/backend/actions/ProductionOrderCreate';
import { toast } from "sonner";

export interface ProductionOrderCreateState {
  /** 是否正在加载初始化数据 */
  isLoading: boolean;
  /** 是否正在提交表单 */
  isSubmitting: boolean;
  /** 可选的成品列表 */
  products: FinalProductOption[];
  /** 可选的原材料列表 */
  materials: RawMaterialOption[];
  /** 可选的员工列表 */
  employees: EmployeeOption[];
  /** 表单数据 */
  formData: CreateProductionOrderInput;
  /** 当前选中的产品详情 */
  selectedProduct: FinalProductOption | null;
  /** 原材料校验结果及表格行数据 */
  materialsValidation: {
    allSufficient: boolean;
    rows: Array<{
      rawmaterial_id: string;
      material_plannedQuantity: number;
      name: string;
      code: string;
      unit: string;
      currentStock: number;
      projected: number;
      isSufficient: boolean;
    }>;
  };
  /** 未分配的员工 */
  availableEmployees: EmployeeOption[];
  /** 已分配的员工 */
  assignedEmployees: EmployeeOption[];
  /** 表单是否校验通过 */
  isValid: boolean;
}

export interface ProductionOrderCreateHandlers {
  /** 处理通用表单字段变更 */
  handleFormChange: <K extends keyof CreateProductionOrderInput>(field: K, value: CreateProductionOrderInput[K]) => void;
  /** 添加原材料需求行 */
  handleAddMaterialRow: () => void;
  /** 更新特定原材料需求行 */
  handleUpdateMaterialRow: (index: number, field: 'rawmaterial_id' | 'material_plannedQuantity', value: string | number) => void;
  /** 移除原材料需求行 */
  handleRemoveMaterialRow: (index: number) => void;
  /** 分配员工 */
  handleAssignEmployee: (employeeId: string) => void;
  /** 取消分配员工 */
  handleUnassignEmployee: (employeeId: string) => void;
  /** 提交生产单 */
  handleSubmit: () => Promise<void>;
  /** 取消创建并返回列表 */
  handleCancel: () => void;
}

export const useProductionOrderCreate = (): {
  state: ProductionOrderCreateState;
  handlers: ProductionOrderCreateHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { productId: initialProductId } = ProductionOrderCreate.getParams(searchParams);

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
    production_employeeIds: [],
  });

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    Promise.all([
      getFinalProductOptions(),
      getRawMaterialOptions(),
      getEmployeeOptions(),
    ])
      .then(([productsData, materialsData, employeesData]) => {
        if (!isMounted) return;
        setProducts(productsData);
        setMaterials(materialsData);
        setEmployees(employeesData);
      })
      .catch((error) => {
        if (!isMounted) return;
        toast.error(error.message || 'Failed to load initial data');
      })
      .finally(() => {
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
    const rows = formData.production_materials.map((m) => {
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
        isSufficient,
      };
    });
    return { allSufficient, rows };
  }, [formData.production_materials, materials]);

  const availableEmployees = useMemo(() => {
    return employees.filter(e => !formData.production_employeeIds.includes(e.employee_id));
  }, [employees, formData.production_employeeIds]);

  const assignedEmployees = useMemo(() => {
    return employees.filter(e => formData.production_employeeIds.includes(e.employee_id));
  }, [employees, formData.production_employeeIds]);

  const isValid = useMemo(() => {
    return (
      formData.finalproduct_id !== '' &&
      formData.production_plannedQuantity > 0 &&
      formData.production_date !== '' &&
      formData.production_materials.length > 0 &&
      formData.production_materials.every(m => m.rawmaterial_id !== '' && m.material_plannedQuantity > 0)
    );
  }, [formData]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof CreateProductionOrderInput>(
    field: K,
    value: CreateProductionOrderInput[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleAddMaterialRow = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      production_materials: [
        ...prev.production_materials,
        { rawmaterial_id: '', material_plannedQuantity: 0 }
      ]
    }));
  }, []);

  const handleUpdateMaterialRow = useCallback((index: number, field: 'rawmaterial_id' | 'material_plannedQuantity', value: string | number) => {
    setFormData(prev => {
      const newMaterials = [...prev.production_materials];
      newMaterials[index] = { ...newMaterials[index], [field]: value };
      return { ...prev, production_materials: newMaterials };
    });
  }, []);

  const handleRemoveMaterialRow = useCallback((index: number) => {
    setFormData(prev => {
      const newMaterials = [...prev.production_materials];
      newMaterials.splice(index, 1);
      return { ...prev, production_materials: newMaterials };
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
      ProductionOrderDetail.navigateToWithProductionorderId(router, { productionorderId: result.productionorder_id });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create production order');
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    ProductionOrderList.navigateTo(router);
  };

  return {
    state: {
      isLoading,
      isSubmitting,
      products,
      materials,
      employees,
      formData,
      selectedProduct,
      materialsValidation,
      availableEmployees,
      assignedEmployees,
      isValid,
    },
    handlers: {
      handleFormChange,
      handleAddMaterialRow,
      handleUpdateMaterialRow,
      handleRemoveMaterialRow,
      handleAssignEmployee,
      handleUnassignEmployee,
      handleSubmit,
      handleCancel,
    },
  };
};
