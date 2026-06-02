'use server'

// ===== Enums =====

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

// ===== Data Structures =====

export interface ItemOption {
  item_id: string             // data-from: rawmaterial-id | finalproduct-id
  item_code: string           // data-from: rawmaterial-materialCode | finalproduct-productCode
  item_name: string           // data-from: rawmaterial-name | finalproduct-name
  current_quantity: number    // data-from: rawmaterial-quantity | finalproduct-quantity
  unit_price: number          // data-from: rawmaterial-unitPrice | finalproduct-unitPrice
  measurement_unit: string    // data-from: rawmaterial-measurementUnit | finalproduct-category (fallback)
  low_stock_threshold: number // data-from: rawmaterial-lowStockThreshold | finalproduct-lowStockThreshold
}

export interface EmployeeOption {
  employee_id: string         // data-from: employee-id
  employee_code: string       // data-from: employee-employeeCode
  full_name: string           // data-from: employee-fullName
}

// ===== Input / Output =====

export interface GetItemsInput {
  item_type: InventoryItemType
}

export interface GetItemsOutput {
  items: ItemOption[]
}

export interface GetEmployeesOutput {
  employees: EmployeeOption[]
}

export interface CreateDamageRecordInput {
  item_type: InventoryItemType
  item_id: string
  quantity_lost: number
  damage_date: string         // ISO date string
  reason: string              
  responsible_employee_id?: string
  notes?: string
}

export interface CreateDamageRecordOutput {
  damage_id: string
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
 * 获取原材料或成品下拉列表（包含实时库存、单价等，用于前端实时预估计算）
 */
export const getItemsForDamageForm = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetItemsInput): Promise<GetItemsOutput> => {
    if (input.item_type === 'RAW_MATERIAL') {
      const materials = await prisma.rawmaterial.findMany({
        select: {
          id: true,
          materialCode: true,
          name: true,
          quantity: true,
          unitPrice: true,
          measurementUnit: true,
          lowStockThreshold: true,
        },
        orderBy: { name: 'asc' }
      })
      return {
        items: materials.map(m => ({
          item_id: m.id,
          item_code: m.materialCode,
          item_name: m.name,
          current_quantity: m.quantity.toNumber(),
          unit_price: m.unitPrice.toNumber(),
          measurement_unit: m.measurementUnit,
          low_stock_threshold: m.lowStockThreshold.toNumber()
        }))
      }
    } else {
      const products = await prisma.finalproduct.findMany({
        where: {
          status: {
            not: 'DISCONTINUED'
          }
        },
        select: {
          id: true,
          productCode: true,
          name: true,
          quantity: true,
          unitPrice: true,
          lowStockThreshold: true,
        },
        orderBy: { name: 'asc' }
      })
      return {
        items: products.map(p => ({
          item_id: p.id,
          item_code: p.productCode,
          item_name: p.name,
          current_quantity: p.quantity.toNumber(),
          unit_price: p.unitPrice.toNumber(),
          measurement_unit: 'pcs', // Default for final products as per schema implicit logic
          low_stock_threshold: p.lowStockThreshold.toNumber()
        }))
      }
    }
  })
)

/**
 * 获取可选员工下拉列表
 */
export const getActiveEmployees = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetEmployeesOutput> => {
    const employees = await prisma.employee.findMany({
      where: {
        status: {
          notIn: ['TERMINATED', 'INACTIVE']
        }
      },
      select: {
        id: true,
        employeeCode: true,
        fullName: true,
      },
      orderBy: { fullName: 'asc' }
    })
    
    return {
      employees: employees.map(e => ({
        employee_id: e.id,
        employee_code: e.employeeCode,
        full_name: e.fullName
      }))
    }
  })
)

/**
 * 提交损耗记录
 */
export const createDamageRecord = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateDamageRecordInput): Promise<CreateDamageRecordOutput> => {
    const { userId } = getAuthContext()
    
    if (input.quantity_lost <= 0) {
      throw new Error('Quantity lost must be greater than zero')
    }

    // 处理纯业务日期，归一化到 00:00:00
    const damageDate = new Date(input.damage_date)
    if (isNaN(damageDate.getTime())) {
      throw new Error('Invalid damage date')
    }
    damageDate.setUTCHours(0, 0, 0, 0)

    // 在事务中完成所有跨实体级联操作
    const result = await prisma.$transaction(async (tx) => {
      let currentStock = 0
      let unitPrice = 0
      let threshold = 0
      let itemName = ''

      // 1. 锁定并校验库存
      if (input.item_type === 'RAW_MATERIAL') {
        const material = await tx.rawmaterial.findUnique({ where: { id: input.item_id } })
        if (!material) throw new Error('Raw material not found')
        
        currentStock = material.quantity.toNumber()
        unitPrice = material.unitPrice.toNumber()
        threshold = material.lowStockThreshold.toNumber()
        itemName = material.name

        if (currentStock < input.quantity_lost) {
          throw new Error(`Insufficient stock for ${material.name}. Current stock: ${currentStock}`)
        }

        const quantityAfter = Number((currentStock - input.quantity_lost).toFixed(3))
        const newTotalValue = Number((quantityAfter * unitPrice).toFixed(2))

        // 扣减原材料库存
        await tx.rawmaterial.update({
          where: { id: input.item_id },
          data: {
            quantity: quantityAfter,
            totalValue: newTotalValue,
            updatedAt: new Date()
          }
        })

      } else {
        const product = await tx.finalproduct.findUnique({ where: { id: input.item_id } })
        if (!product) throw new Error('Final product not found')
        if (product.status === 'DISCONTINUED') throw new Error('Cannot post damage for discontinued product')
        
        currentStock = product.quantity.toNumber()
        unitPrice = product.unitPrice.toNumber()
        threshold = product.lowStockThreshold.toNumber()
        itemName = product.name

        if (currentStock < input.quantity_lost) {
          throw new Error(`Insufficient stock for ${product.name}. Current stock: ${currentStock}`)
        }

        const quantityAfter = Number((currentStock - input.quantity_lost).toFixed(3))
        const newTotalValue = Number((quantityAfter * unitPrice).toFixed(2))

        // 扣减成品库存
        await tx.finalproduct.update({
          where: { id: input.item_id },
          data: {
            quantity: quantityAfter,
            totalValue: newTotalValue,
            updatedAt: new Date()
          }
        })
      }

      // 如果有责任人，校验状态
      if (input.responsible_employee_id) {
        const emp = await tx.employee.findUnique({ where: { id: input.responsible_employee_id } })
        if (!emp || emp.status === 'TERMINATED') {
          throw new Error('Selected responsible employee is invalid or terminated')
        }
      }

      const costImpact = Number((input.quantity_lost * unitPrice).toFixed(2))
      const quantityBeforeDec = Number(currentStock.toFixed(3))
      const quantityAfterDec = Number((currentStock - input.quantity_lost).toFixed(3))
      const damageCode = `DMG-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`

      // 2. 创建损耗记录
      const damageRecord = await tx.damagedinventory.create({
        data: {
          damageCode,
          itemType: input.item_type,
          rawMaterialId: input.item_type === 'RAW_MATERIAL' ? input.item_id : null,
          finalProductId: input.item_type === 'FINAL_PRODUCT' ? input.item_id : null,
          quantityLost: input.quantity_lost,
          costImpact: costImpact,
          reason: input.reason,
          damageDate: damageDate,
          notes: input.notes,
          responsibleEmployeeId: input.responsible_employee_id,
          createdById: userId,
        }
      })

      // 3. 创建权威库存流水
      await tx.inventorymovement.create({
        data: {
          itemType: input.item_type,
          movementType: 'DAMAGE',
          rawMaterialId: input.item_type === 'RAW_MATERIAL' ? input.item_id : null,
          finalProductId: input.item_type === 'FINAL_PRODUCT' ? input.item_id : null,
          quantity: input.quantity_lost,
          quantityBefore: quantityBeforeDec,
          quantityAfter: quantityAfterDec,
          sourceType: 'DAMAGE',
          sourceId: damageRecord.id,
          notes: `Damage Code: ${damageCode} - ${input.reason}`,
          createdById: userId,
        }
      })

      // 4. 重新评估低库存告警
      if (quantityAfterDec < threshold) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `Item ${itemName} has fallen below the minimum threshold due to a damage record. Current stock: ${quantityAfterDec}.`,
            relatedType: input.item_type,
            relatedId: input.item_id,
          }
        })
      }

      // 5. 写入审计日志
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'CREATE',
          entityType: 'damagedinventory',
          entityId: damageRecord.id,
          newValue: {
            itemType: input.item_type,
            itemId: input.item_id,
            quantityLost: input.quantity_lost,
            costImpact,
            damageDate: input.damage_date
          }
        }
      })

      return damageRecord
    })

    return {
      damage_id: result.id
    }
  })
)
