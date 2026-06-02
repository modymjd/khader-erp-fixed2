'use server'

// ===== Enums =====
/** 生产状态：已计划(PLANNED) | 进行中(IN_PROGRESS) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

// ===== Data Structures =====
export interface FinalProductOption {
  finalproduct_id: string          // data-from: finalproduct-id
  finalproduct_code: string        // data-from: finalproduct-productCode
  finalproduct_name: string        // data-from: finalproduct-name
  finalproduct_quantity: number    // data-from: finalproduct-quantity
}

export interface RawMaterialOption {
  rawmaterial_id: string         // data-from: rawmaterial-id
  rawmaterial_code: string       // data-from: rawmaterial-materialCode
  rawmaterial_name: string       // data-from: rawmaterial-name
  rawmaterial_unit: string       // data-from: rawmaterial-measurementUnit
  rawmaterial_quantity: number   // data-from: rawmaterial-quantity
}

export interface EmployeeOption {
  employee_id: string         // data-from: employee-id
  employee_code: string       // data-from: employee-employeeCode
  employee_name: string       // data-from: employee-fullName
  employee_position: string   // data-from: employee-position
  employee_department: string // data-from: employee-department
}

export interface ProductionMaterialInput {
  rawmaterial_id: string
  material_plannedQuantity: number
}

// ===== Input / Output =====
export interface CreateProductionOrderInput {
  finalproduct_id: string
  production_plannedQuantity: number
  production_date: string // ISO date string
  production_notes?: string
  production_materials: ProductionMaterialInput[]
  production_employeeIds: string[]
}

export interface CreateProductionOrderOutput {
  productionorder_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取可选成品列表（用于目标产品下拉框）
 */
export const getFinalProductOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<FinalProductOption[]> => {
    const products = await prisma.finalproduct.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        productCode: true,
        name: true,
        quantity: true
      },
      orderBy: { name: 'asc' }
    })

    return products.map(p => ({
      finalproduct_id: p.id,
      finalproduct_code: p.productCode,
      finalproduct_name: p.name,
      finalproduct_quantity: p.quantity.toNumber()
    }))
  })
)

/**
 * 获取可选原材料列表（用于材料需求表格选择）
 */
export const getRawMaterialOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<RawMaterialOption[]> => {
    const materials = await prisma.rawmaterial.findMany({
      select: {
        id: true,
        materialCode: true,
        name: true,
        measurementUnit: true,
        quantity: true
      },
      orderBy: { name: 'asc' }
    })

    return materials.map(m => ({
      rawmaterial_id: m.id,
      rawmaterial_code: m.materialCode,
      rawmaterial_name: m.name,
      rawmaterial_unit: m.measurementUnit,
      rawmaterial_quantity: m.quantity.toNumber()
    }))
  })
)

/**
 * 获取在职员工列表（用于分配生产人员穿梭框）
 */
export const getEmployeeOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<EmployeeOption[]> => {
    const employees = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        employeeCode: true,
        fullName: true,
        position: true,
        department: true
      },
      orderBy: { fullName: 'asc' }
    })

    return employees.map(e => ({
      employee_id: e.id,
      employee_code: e.employeeCode,
      employee_name: e.fullName,
      employee_position: e.position,
      employee_department: e.department
    }))
  })
)

/**
 * 创建生产订单
 */
export const createProductionOrder = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateProductionOrderInput): Promise<CreateProductionOrderOutput> => {
    const { userId } = getAuthContext()

    // 基础校验
    if (input.production_plannedQuantity <= 0) {
      throw new Error('Planned quantity must be greater than 0.')
    }

    if (input.production_materials.length === 0) {
      throw new Error('At least one raw material requirement must be specified.')
    }

    if (input.production_materials.some(m => m.material_plannedQuantity <= 0)) {
      throw new Error('Material planned quantity must be greater than 0.')
    }

    // 事务处理保证数据一致性和审计日志
    const result = await prisma.$transaction(async (tx) => {
      // 验证目标成品必须为ACTIVE
      const product = await tx.finalproduct.findUnique({
        where: { id: input.finalproduct_id }
      })
      if (!product || product.status !== 'ACTIVE') {
        throw new Error('Selected final product is invalid or not active.')
      }

      // 验证指派的员工必须为ACTIVE
      if (input.production_employeeIds.length > 0) {
        const emps = await tx.employee.findMany({
          where: {
            id: { in: input.production_employeeIds },
            status: 'ACTIVE'
          }
        })
        if (emps.length !== input.production_employeeIds.length) {
          throw new Error('One or more selected employees are invalid or not active.')
        }
      }

      // 生成业务单号
      const productionCode = `PO-${Date.now()}`

      // 创建生产订单主表及关联明细 (PLANNED 状态不扣减库存)
      const order = await tx.productionorder.create({
        data: {
          productionCode,
          productionDate: new Date(input.production_date),
          plannedQuantity: input.production_plannedQuantity,
          status: 'PLANNED',
          notes: input.production_notes,
          product: { connect: { id: input.finalproduct_id } },
          createdBy: { connect: { id: userId } },
          materials: {
            create: input.production_materials.map(m => ({
              rawMaterialId: m.rawmaterial_id,
              plannedQuantity: m.material_plannedQuantity
            }))
          },
          employees: {
            create: input.production_employeeIds.map(empId => ({
              employeeId: empId
            }))
          }
        }
      })

      // 写入必须的审计日志
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'productionorder',
          entityId: order.id,
          newValue: {
            productionCode,
            status: 'PLANNED',
            plannedQuantity: input.production_plannedQuantity
          }
        }
      })

      return order
    })

    return { productionorder_id: result.id }
  })
)
