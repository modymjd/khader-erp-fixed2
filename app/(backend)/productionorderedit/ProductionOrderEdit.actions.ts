'use server'

// ===== Enums =====
/** 生产状态：计划中(PLANNED) | 进行中(IN_PROGRESS) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====

export interface FinalProductOption {
  product_id: string          // data-from: finalproduct-id
  product_code: string        // data-from: finalproduct-productCode
  product_name: string        // data-from: finalproduct-name
}

export interface RawMaterialOption {
  raw_material_id: string     // data-from: rawmaterial-id
  material_code: string       // data-from: rawmaterial-materialCode
  material_name: string       // data-from: rawmaterial-name
  measurement_unit: string    // data-from: rawmaterial-measurementUnit
}

export interface EmployeeOption {
  employee_id: string         // data-from: employee-id
  employee_code: string       // data-from: employee-employeeCode
  employee_name: string       // data-from: employee-fullName
  department: string          // data-from: employee-department
  position: string            // data-from: employee-position
  profile_image_url: string | null // data-from: employee-profileImageUrl
}

export interface ProductionMaterialOutput {
  production_material_id: string // data-from: productionmaterial-id
  raw_material_id: string        // data-from: productionmaterial-rawMaterialId
  material_code: string          // data-from: rawmaterial-materialCode
  material_name: string          // data-from: rawmaterial-name
  measurement_unit: string       // data-from: rawmaterial-measurementUnit
  planned_quantity: number       // data-from: productionmaterial-plannedQuantity
  consumed_quantity: number      // data-from: productionmaterial-consumedQuantity
}

export interface ProductionEmployeeOutput {
  production_employee_id: string // data-from: productionemployee-id
  employee_id: string            // data-from: productionemployee-employeeId
  employee_code: string          // data-from: employee-employeeCode
  employee_name: string          // data-from: employee-fullName
  department: string             // data-from: employee-department
  position: string               // data-from: employee-position
  profile_image_url: string | null // data-from: employee-profileImageUrl
}

export interface ProductionOrderOutput {
  production_order_id: string    // data-from: productionorder-id
  production_code: string        // data-from: productionorder-productionCode
  status: ProductionStatus       // data-from: productionorder-status
  product_id: string             // data-from: productionorder-productId
  product_code: string           // data-from: finalproduct-productCode
  product_name: string           // data-from: finalproduct-name
  planned_quantity: number       // data-from: productionorder-plannedQuantity
  produced_quantity: number      // data-from: productionorder-producedQuantity
  waste_quantity: number         // data-from: productionorder-wasteQuantity
  production_date: string        // data-from: productionorder-productionDate
  completion_date: string | null // data-from: productionorder-completionDate
  notes: string | null           // data-from: productionorder-notes
  materials: ProductionMaterialOutput[] // aggregated
  employees: ProductionEmployeeOutput[] // aggregated
}

// ===== Input / Output =====

export interface GetProductionOrderInput {
  production_order_id: string
}

export interface UpdateProductionOrderInput {
  production_order_id: string
  product_id: string
  planned_quantity: number
  production_date: string
  completion_date?: string | null
  notes?: string | null
  materials: {
    raw_material_id: string
    planned_quantity: number
  }[]
  employees: string[]
}

export interface EmptyOutput {}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext,
  withResult, UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getProductionOrder = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetProductionOrderInput): Promise<ProductionOrderOutput> => {
    const order = await prisma.productionorder.findUnique({
      where: { id: input.production_order_id },
      include: {
        product: true,
        materials: {
          include: { rawMaterial: true }
        },
        employees: {
          include: { employee: true }
        }
      }
    })

    if (!order) {
      throw new Error('Production order not found.')
    }

    return {
      production_order_id: order.id,
      production_code: order.productionCode,
      status: order.status as ProductionStatus,
      product_id: order.productId,
      product_code: order.product.productCode,
      product_name: order.product.name,
      planned_quantity: order.plannedQuantity.toNumber(),
      produced_quantity: order.producedQuantity.toNumber(),
      waste_quantity: order.wasteQuantity.toNumber(),
      production_date: order.productionDate.toISOString(),
      completion_date: order.completionDate?.toISOString() ?? null,
      notes: order.notes,
      materials: order.materials.map(m => ({
        production_material_id: m.id,
        raw_material_id: m.rawMaterialId,
        material_code: m.rawMaterial.materialCode,
        material_name: m.rawMaterial.name,
        measurement_unit: m.rawMaterial.measurementUnit,
        planned_quantity: m.plannedQuantity.toNumber(),
        consumed_quantity: m.consumedQuantity.toNumber()
      })),
      employees: order.employees.map(e => ({
        production_employee_id: e.id,
        employee_id: e.employeeId,
        employee_code: e.employee.employeeCode,
        employee_name: e.employee.fullName,
        department: e.employee.department,
        position: e.employee.position,
        profile_image_url: e.employee.profileImageUrl
      }))
    }
  })
)

export const getFinalProductOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<FinalProductOption[]> => {
    const products = await prisma.finalproduct.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        productCode: true,
        name: true
      },
      orderBy: { productCode: 'asc' }
    })

    return products.map(p => ({
      product_id: p.id,
      product_code: p.productCode,
      product_name: p.name
    }))
  })
)

export const getRawMaterialOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<RawMaterialOption[]> => {
    const materials = await prisma.rawmaterial.findMany({
      select: {
        id: true,
        materialCode: true,
        name: true,
        measurementUnit: true
      },
      orderBy: { materialCode: 'asc' }
    })

    return materials.map(m => ({
      raw_material_id: m.id,
      material_code: m.materialCode,
      material_name: m.name,
      measurement_unit: m.measurementUnit
    }))
  })
)

export const getEmployeeOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<EmployeeOption[]> => {
    const employees = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        employeeCode: true,
        fullName: true,
        department: true,
        position: true,
        profileImageUrl: true
      },
      orderBy: { employeeCode: 'asc' }
    })

    return employees.map(e => ({
      employee_id: e.id,
      employee_code: e.employeeCode,
      employee_name: e.fullName,
      department: e.department,
      position: e.position,
      profile_image_url: e.profileImageUrl
    }))
  })
)

export const updateProductionOrder = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: UpdateProductionOrderInput): Promise<EmptyOutput> => {
    const { userId } = getAuthContext()

    const order = await prisma.productionorder.findUnique({
      where: { id: input.production_order_id },
      include: {
        materials: true,
        employees: true
      }
    })

    if (!order) {
      throw new Error('Production order not found.')
    }

    if (order.status === 'COMPLETED' || order.status === 'CANCELLED') {
      throw new Error('Cannot edit a completed or cancelled production order.')
    }

    if (order.status === 'IN_PROGRESS' && order.productId !== input.product_id) {
      throw new Error('Cannot change the final product of a production order in progress.')
    }

    const txOps: any[] = []

    // 1. Update main order fields
    const updateData: any = {
      plannedQuantity: input.planned_quantity,
      productionDate: new Date(input.production_date),
      completionDate: input.completion_date ? new Date(input.completion_date) : null,
      notes: input.notes
    }
    
    if (order.status === 'PLANNED') {
      updateData.productId = input.product_id
    }

    txOps.push(prisma.productionorder.update({
      where: { id: input.production_order_id },
      data: updateData
    }))

    // 2. Handle planned materials difference
    const existingMaterials = order.materials
    const inputMaterialIds = input.materials.map(m => m.raw_material_id)

    const materialsToDelete = existingMaterials.filter(m => !inputMaterialIds.includes(m.rawMaterialId))
    for (const m of materialsToDelete) {
      if (m.consumedQuantity.toNumber() > 0) {
        throw new Error('Cannot remove a planned material that has already been consumed.')
      }
    }

    if (materialsToDelete.length > 0) {
      txOps.push(prisma.productionmaterial.deleteMany({
        where: { id: { in: materialsToDelete.map(m => m.id) } }
      }))
    }

    for (const mat of input.materials) {
      const existing = existingMaterials.find(m => m.rawMaterialId === mat.raw_material_id)
      if (existing) {
        txOps.push(prisma.productionmaterial.update({
          where: { id: existing.id },
          data: { plannedQuantity: mat.planned_quantity }
        }))
      } else {
        txOps.push(prisma.productionmaterial.create({
          data: {
            productionOrderId: input.production_order_id,
            rawMaterialId: mat.raw_material_id,
            plannedQuantity: mat.planned_quantity,
            consumedQuantity: 0
          }
        }))
      }
    }

    // 3. Handle employees assignment difference
    const existingEmployeeIds = order.employees.map(e => e.employeeId)
    const inputEmployeeIds = input.employees

    const employeesToDelete = existingEmployeeIds.filter(id => !inputEmployeeIds.includes(id))
    const employeesToCreate = inputEmployeeIds.filter(id => !existingEmployeeIds.includes(id))

    if (employeesToDelete.length > 0) {
      txOps.push(prisma.productionemployee.deleteMany({
        where: {
          productionOrderId: input.production_order_id,
          employeeId: { in: employeesToDelete }
        }
      }))
    }

    if (employeesToCreate.length > 0) {
      txOps.push(prisma.productionemployee.createMany({
        data: employeesToCreate.map(empId => ({
          productionOrderId: input.production_order_id,
          employeeId: empId
        }))
      }))
    }

    // 4. Audit Log
    txOps.push(prisma.auditlog.create({
      data: {
        actionType: 'UPDATE',
        entityType: 'productionorder',
        entityId: input.production_order_id,
        userId: userId
      }
    }))

    await prisma.$transaction(txOps)

    return {}
  })
)
