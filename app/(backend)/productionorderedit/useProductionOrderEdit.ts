'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ProductionOrderEdit, ProductionOrderList, ProductionOrderDetail } from '@/backend/route-params'
import {
  getProductionOrder,
  getFinalProductOptions,
  getRawMaterialOptions,
  getEmployeeOptions,
  updateProductionOrder,
} from '@/backend/actions/ProductionOrderEdit'
import type {
  ProductionStatus,
  ProductionOrderOutput,
  FinalProductOption,
  RawMaterialOption,
  EmployeeOption,
  ProductionMaterialOutput,
  ProductionEmployeeOutput
} from '@/backend/actions/ProductionOrderEdit'
import { toast } from 'sonner'

// Internal Type
interface FormFields {
  product_id: string
  planned_quantity: number
  production_date: string
  completion_date: string
  notes: string
  order_materials: ProductionMaterialOutput[]
  order_employees: ProductionEmployeeOutput[]
}

// Export States
export interface ProductionOrderEditState {
  /** 加载状态 */
  isLoading: boolean
  /** 保存状态 */
  isSaving: boolean
  /** 订单原始数据 */
  orderData: ProductionOrderOutput | null
  /** 产品选项列表 */
  products: FinalProductOption[]
  /** 物料选项列表 */
  materials: RawMaterialOption[]
  /** 员工选项列表 */
  employees: EmployeeOption[]
  /** 表单数据 */
  formData: FormFields
  /** 添加物料弹窗开关 */
  isAddMaterialOpen: boolean
  /** 选中的待添加物料ID */
  selectedMaterialIdToAdd: string
  /** 待添加物料的数量 */
  addMaterialQty: number
  /** 分配员工弹窗开关 */
  isAddEmployeeOpen: boolean
  /** 选中的待分配员工ID */
  selectedEmployeeIdToAdd: string
  /** 订单是否已锁定（完成或取消） */
  isLocked: boolean
  /** 订单是否已开始（非计划中） */
  isStarted: boolean
  /** 可选的物料（排除已选） */
  availableMaterials: RawMaterialOption[]
  /** 可选的员工（排除已选） */
  availableEmployees: EmployeeOption[]
  /** 状态标签映射 */
  STATUS_LABELS: Record<ProductionStatus, string>
}

// Export Handlers
export interface ProductionOrderEditHandlers {
  /** 修改表单基础字段 */
  handleFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void
  /** 修改物料计划数量 */
  handleUpdateMaterialQty: (id: string, qty: number) => void
  /** 移除物料 */
  handleRemoveMaterial: (id: string) => void
  /** 确认添加物料 */
  confirmAddMaterial: () => void
  /** 移除员工 */
  handleRemoveEmployee: (id: string) => void
  /** 确认分配员工 */
  confirmAddEmployee: () => void
  /** 保存订单更新 */
  handleSave: () => Promise<void>
  /** 放弃修改并返回列表 */
  onDiscard: () => void
  /** 设置添加物料弹窗状态 */
  setIsAddMaterialOpen: (open: boolean) => void
  /** 设置选中的物料ID */
  setSelectedMaterialIdToAdd: (id: string) => void
  /** 设置添加物料的数量 */
  setAddMaterialQty: (qty: number) => void
  /** 设置分配员工弹窗状态 */
  setIsAddEmployeeOpen: (open: boolean) => void
  /** 设置选中的员工ID */
  setSelectedEmployeeIdToAdd: (id: string) => void
}

export function useProductionOrderEdit(): {
  state: ProductionOrderEditState
  handlers: ProductionOrderEditHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { productionOrderId } = ProductionOrderEdit.getParams(searchParams)

  const STATUS_LABELS: Record<ProductionStatus, string> = {
    PLANNED: 'Planned',
    IN_PROGRESS: 'In Progress',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled'
  }

  // ===== State =====
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [orderData, setOrderData] = useState<ProductionOrderOutput | null>(null)
  
  const [products, setProducts] = useState<FinalProductOption[]>([])
  const [materials, setMaterials] = useState<RawMaterialOption[]>([])
  const [employees, setEmployees] = useState<EmployeeOption[]>([])

  const [formData, setFormData] = useState<FormFields>({
    product_id: '',
    planned_quantity: 0,
    production_date: '',
    completion_date: '',
    notes: '',
    order_materials: [],
    order_employees: []
  })

  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false)
  const [selectedMaterialIdToAdd, setSelectedMaterialIdToAdd] = useState('')
  const [addMaterialQty, setAddMaterialQty] = useState(0)

  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false)
  const [selectedEmployeeIdToAdd, setSelectedEmployeeIdToAdd] = useState('')

  // ===== Effects =====
  useEffect(() => {
    if (!productionOrderId) {
      ProductionOrderList.navigateTo(router)
      return
    }

    async function loadData() {
      try {
        const [order, prodOpts, matOptions, empOpts] = await Promise.all([
          getProductionOrder({ production_order_id: productionOrderId }),
          getFinalProductOptions(),
          getRawMaterialOptions(),
          getEmployeeOptions()
        ])

        setOrderData(order)
        setProducts(prodOpts)
        setMaterials(matOptions)
        setEmployees(empOpts)

        setFormData({
          product_id: order.product_id,
          planned_quantity: order.planned_quantity,
          production_date: order.production_date.split('T')[0],
          completion_date: order.completion_date ? order.completion_date.split('T')[0] : '',
          notes: order.notes || '',
          order_materials: order.materials,
          order_employees: order.employees
        })
      } catch (error: any) {
        toast.error(error.message || 'Failed to load order data')
        ProductionOrderList.navigateTo(router)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [productionOrderId, router])

  // ===== Computeds =====
  const isLocked = orderData?.status === 'COMPLETED' || orderData?.status === 'CANCELLED'
  const isStarted = orderData?.status !== 'PLANNED'
  
  const availableMaterials = useMemo(() => {
    const existingIds = new Set(formData.order_materials.map(m => m.raw_material_id))
    return materials.filter(m => !existingIds.has(m.raw_material_id))
  }, [materials, formData.order_materials])

  const availableEmployees = useMemo(() => {
    const existingIds = new Set(formData.order_employees.map(e => e.employee_id))
    return employees.filter(e => !existingIds.has(e.employee_id))
  }, [employees, formData.order_employees])

  // ===== Handlers =====
  const handleFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleUpdateMaterialQty = (id: string, qty: number) => {
    setFormData(prev => ({
      ...prev,
      order_materials: prev.order_materials.map(m =>
        m.raw_material_id === id ? { ...m, planned_quantity: qty } : m
      )
    }))
  }

  const handleRemoveMaterial = (id: string) => {
    setFormData(prev => ({
      ...prev,
      order_materials: prev.order_materials.filter(m => m.raw_material_id !== id)
    }))
  }

  const confirmAddMaterial = () => {
    if (!selectedMaterialIdToAdd || addMaterialQty <= 0) {
      toast.error('Please select a material and enter a valid quantity.')
      return
    }
    const mat = materials.find(m => m.raw_material_id === selectedMaterialIdToAdd)
    if (!mat) return

    setFormData(prev => ({
      ...prev,
      order_materials: [
        ...prev.order_materials,
        {
          production_material_id: `temp-${Date.now()}`,
          raw_material_id: mat.raw_material_id,
          material_code: mat.material_code,
          material_name: mat.material_name,
          measurement_unit: mat.measurement_unit,
          planned_quantity: addMaterialQty,
          consumed_quantity: 0
        }
      ]
    }))
    setIsAddMaterialOpen(false)
    setSelectedMaterialIdToAdd('')
    setAddMaterialQty(0)
  }

  const handleRemoveEmployee = (id: string) => {
    setFormData(prev => ({
      ...prev,
      order_employees: prev.order_employees.filter(e => e.employee_id !== id)
    }))
  }

  const confirmAddEmployee = () => {
    if (!selectedEmployeeIdToAdd) {
      toast.error('Please select an employee.')
      return
    }
    const emp = employees.find(e => e.employee_id === selectedEmployeeIdToAdd)
    if (!emp) return

    setFormData(prev => ({
      ...prev,
      order_employees: [
        ...prev.order_employees,
        {
          production_employee_id: `temp-${Date.now()}`,
          employee_id: emp.employee_id,
          employee_code: emp.employee_code,
          employee_name: emp.employee_name,
          department: emp.department,
          position: emp.position,
          profile_image_url: emp.profile_image_url
        }
      ]
    }))
    setIsAddEmployeeOpen(false)
    setSelectedEmployeeIdToAdd('')
  }

  const handleSave = async () => {
    if (isLocked) return
    
    if (!formData.product_id) {
      toast.error('Please select a final product.')
      return
    }
    if (formData.planned_quantity <= 0) {
      toast.error('Planned quantity must be greater than zero.')
      return
    }
    if (!formData.production_date) {
      toast.error('Production start date is required.')
      return
    }

    setIsSaving(true)
    try {
      await updateProductionOrder({
        production_order_id: productionOrderId,
        product_id: formData.product_id,
        planned_quantity: formData.planned_quantity,
        production_date: new Date(formData.production_date).toISOString(),
        completion_date: formData.completion_date ? new Date(formData.completion_date).toISOString() : null,
        notes: formData.notes,
        materials: formData.order_materials.map(m => ({
          raw_material_id: m.raw_material_id,
          planned_quantity: m.planned_quantity
        })),
        employees: formData.order_employees.map(e => e.employee_id)
      })
      toast.success('Production order saved successfully.')
      ProductionOrderDetail.navigateToWithProductionorderId(router, { productionorderId: productionOrderId })
    } catch (error: any) {
      toast.error(error.message || 'Failed to save production order.')
    } finally {
      setIsSaving(false)
    }
  }

  const onDiscard = () => {
    ProductionOrderList.navigateTo(router)
  }

  const state: ProductionOrderEditState = {
    isLoading,
    isSaving,
    orderData,
    products,
    materials,
    employees,
    formData,
    isAddMaterialOpen,
    selectedMaterialIdToAdd,
    addMaterialQty,
    isAddEmployeeOpen,
    selectedEmployeeIdToAdd,
    isLocked,
    isStarted,
    availableMaterials,
    availableEmployees,
    STATUS_LABELS
  }

  const handlers: ProductionOrderEditHandlers = {
    handleFieldChange,
    handleUpdateMaterialQty,
    handleRemoveMaterial,
    confirmAddMaterial,
    handleRemoveEmployee,
    confirmAddEmployee,
    handleSave,
    onDiscard,
    setIsAddMaterialOpen,
    setSelectedMaterialIdToAdd,
    setAddMaterialQty,
    setIsAddEmployeeOpen,
    setSelectedEmployeeIdToAdd
  }

  return { state, handlers }
}
