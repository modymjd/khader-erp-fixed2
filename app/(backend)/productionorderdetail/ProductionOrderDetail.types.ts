'use server'

// ===== Enums =====
/** 状态：计划中(PLANNED) | 进行中(IN_PROGRESS) | 已完成(COMPLETED) | 已取消(CANCELLED) */
export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

/** 物品类型：原材料(RAW_MATERIAL) | 成品(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

// ===== Data Structures =====
export interface RawMaterialConsumption {
  material_id: string           // data-from: rawmaterial-id
  material_code: string         // data-from: rawmaterial-materialCode
  material_name: string         // data-from: rawmaterial-name
  planned_quantity: number      // data-from: productionmaterial-plannedQuantity
  consumed_quantity: number     // data-from: productionmaterial-consumedQuantity
  global_stock_quantity: number // data-from: rawmaterial-quantity
  variance: number              // aggregated
}

export interface WasteRecord {
  damage_id: string             // data-from: damagedinventory-id
  damage_code: string           // data-from: damagedinventory-damageCode
  item_details: string          // aggregated
  quantity_lost: number         // data-from: damagedinventory-quantityLost
  reason: string                // data-from: damagedinventory-reason
  responsible_employee_name: string | null // data-from: employee-fullName
  responsible_employee_id: string | null   // data-from: damagedinventory-responsibleEmployeeId
  item_type: InventoryItemType  // data-from: damagedinventory-itemType
}

export interface LinkedMovement {
  movement_id: string           // data-from: inventorymovement-id
  timestamp: string             // data-from: inventorymovement-createdAt
  movement_type: string         // data-from: inventorymovement-movementType
  item_details: string          // aggregated
  quantity_change: number       // data-from: inventorymovement-quantity
  raw_material_id: string | null   // data-from: inventorymovement-rawMaterialId
  final_product_id: string | null  // data-from: inventorymovement-finalProductId
}

export interface AssignedEmployee {
  employee_id: string           // data-from: employee-id
  employee_code: string         // data-from: employee-employeeCode
  employee_name: string         // data-from: employee-fullName
  position: string              // data-from: employee-position
  profile_image_url: string | null // data-from: employee-profileImageUrl
}

export interface ProductionOrderDetail {
  production_order_id: string   // data-from: productionorder-id
  production_code: string       // data-from: productionorder-productionCode
  product_id: string            // data-from: productionorder-productId
  product_name: string          // data-from: finalproduct-name
  status: ProductionStatus      // data-from: productionorder-status
  planned_quantity: number      // data-from: productionorder-plannedQuantity
  produced_quantity: number     // data-from: productionorder-producedQuantity
  waste_quantity: number        // data-from: productionorder-wasteQuantity
  production_date: string       // data-from: productionorder-productionDate
  target_completion_date: string | null // aggregated
  actual_completion_date: string | null // data-from: productionorder-completionDate
  created_by_name: string | null // data-from: accountuser-fullName
  created_at: string            // data-from: productionorder-createdAt
  notes: string | null          // data-from: productionorder-notes

  materials: RawMaterialConsumption[]
  waste_records: WasteRecord[]
  movements: LinkedMovement[]
  crew: AssignedEmployee[]
}

export interface WasteOption {
  id: string                    // data-from: rawmaterial-id | finalproduct-id | employee-id
  name: string                  // aggregated
}

// ===== Input / Output =====
export interface CompleteProductionInput {
  production_order_id: string
  produced_quantity: number
  waste_quantity: number
  waste_reason?: string
  responsible_employee_id?: string
}

export interface LogProductionWasteInput {
  production_order_id: string
  item_type: InventoryItemType
  raw_material_id?: string
  final_product_id?: string
  quantity_lost: number
  reason: string
  responsible_employee_id?: string
}

export interface GetProductionWasteOptionsOutput {
  raw_materials: WasteOption[]
  final_product: WasteOption
  employees: WasteOption[]
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getProductionOrderDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (productionOrderId: string): Promise<ProductionOrderDetail> => {
    const order = await prisma.productionorder.findUnique({
      where: { id: productionOrderId },
      include: {
        product: true,
        materials: { include: { rawMaterial: true } },
        employees: { include: { employee: true } },
        createdBy: true
      }
    })

    if (!order) {
      throw new Error("Production order not found")
    }

    // Fetch damaged inventory linked via notes (as per domain rules when explicit FK is absent)
    const damages = await prisma.damagedinventory.findMany({
      where: { notes: { contains: order.productionCode } },
      include: { rawMaterial: true, finalProduct: true, responsibleEmployee: true },
      orderBy: { damageDate: 'desc' }
    })

    const damageIds = damages.map(d => d.id)

    // Fetch inventory movements linked to the production order or its waste records
    const movements = await prisma.inventorymovement.findMany({
      where: {
        OR: [
          { sourceType: 'productionorder', sourceId: order.id },
          { sourceType: 'damagedinventory', sourceId: { in: damageIds.length > 0 ? damageIds : ['__empty__'] } }
        ]
      },
      orderBy: { createdAt: 'desc' },
      include: { rawMaterial: true, finalProduct: true }
    })

    return {
      production_order_id: order.id,
      production_code: order.productionCode,
      product_id: order.productId,
      product_name: order.product.name,
      status: order.status as ProductionStatus,
      planned_quantity: order.plannedQuantity.toNumber(),
      produced_quantity: order.producedQuantity.toNumber(),
      waste_quantity: order.wasteQuantity.toNumber(),
      production_date: order.productionDate.toISOString(),
      target_completion_date: null,
      actual_completion_date: order.completionDate ? order.completionDate.toISOString() : null,
      created_by_name: order.createdBy?.fullName || null,
      created_at: order.createdAt.toISOString(),
      notes: order.notes,
      materials: order.materials.map(m => ({
        material_id: m.rawMaterial.id,
        material_code: m.rawMaterial.materialCode,
        material_name: m.rawMaterial.name,
        planned_quantity: m.plannedQuantity.toNumber(),
        consumed_quantity: m.consumedQuantity.toNumber(),
        global_stock_quantity: m.rawMaterial.quantity.toNumber(),
        variance: m.consumedQuantity.toNumber() - m.plannedQuantity.toNumber()
      })),
      waste_records: damages.map(d => ({
        damage_id: d.id,
        damage_code: d.damageCode,
        item_details: d.itemType === 'RAW_MATERIAL' ? `RM - ${d.rawMaterial?.name}` : `FP - ${d.finalProduct?.name}`,
        quantity_lost: d.quantityLost.toNumber(),
        reason: d.reason,
        responsible_employee_name: d.responsibleEmployee?.fullName || null,
        responsible_employee_id: d.responsibleEmployeeId,
        item_type: d.itemType as InventoryItemType
      })),
      movements: movements.map(m => ({
        movement_id: m.id,
        timestamp: m.createdAt.toISOString(),
        movement_type: m.movementType,
        item_details: m.itemType === 'RAW_MATERIAL' ? (m.rawMaterial?.name || '') : (m.finalProduct?.name || ''),
        quantity_change: m.quantity.toNumber(),
        raw_material_id: m.rawMaterialId,
        final_product_id: m.finalProductId
      })),
      crew: order.employees.map(e => ({
        employee_id: e.employee.id,
        employee_code: e.employee.employeeCode,
        employee_name: e.employee.fullName,
        position: e.employee.position,
        profile_image_url: e.employee.profileImageUrl
      }))
    }
  })
)

export const startProduction = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: { production_order_id: string }) => {
    const { userId } = getAuthContext()
    
    return await prisma.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id },
        include: { materials: { include: { rawMaterial: true } } }
      })
      if (!order) throw new Error("Production order not found")
      if (order.status !== 'PLANNED') throw new Error("Order must be PLANNED to start")

      for (const m of order.materials) {
        if (m.rawMaterial.quantity.toNumber() < m.plannedQuantity.toNumber()) {
          throw new Error(`Insufficient stock for material: ${m.rawMaterial.name}`)
        }
      }

      for (const m of order.materials) {
        const plannedQty = m.plannedQuantity.toNumber()
        const currentQty = m.rawMaterial.quantity.toNumber()
        const unitPrice = m.rawMaterial.unitPrice.toNumber()
        
        await tx.productionmaterial.update({
          where: { id: m.id },
          data: { consumedQuantity: plannedQty }
        })

        const updatedRm = await tx.rawmaterial.update({
          where: { id: m.rawMaterialId },
          data: { 
            quantity: { decrement: plannedQty },
            totalValue: { decrement: plannedQty * unitPrice }
          }
        })

        await tx.inventorymovement.create({
          data: {
            itemType: 'RAW_MATERIAL',
            movementType: 'PRODUCTION_CONSUMPTION',
            rawMaterialId: m.rawMaterialId,
            quantity: plannedQty,
            quantityBefore: currentQty,
            quantityAfter: updatedRm.quantity.toNumber(),
            sourceType: 'productionorder',
            sourceId: order.id,
            createdById: userId
          }
        })

        if (updatedRm.quantity.toNumber() < updatedRm.lowStockThreshold.toNumber()) {
          await tx.notification.create({
            data: {
              type: 'LOW_STOCK',
              target: 'BACKEND',
              title: 'Low Stock Alert',
              message: `Raw material ${updatedRm.name} is below the minimum threshold.`,
              relatedType: 'rawmaterial',
              relatedId: updatedRm.id
            }
          })
        }
      }

      await tx.productionorder.update({
        where: { id: order.id },
        data: { status: 'IN_PROGRESS' }
      })

      await tx.auditlog.create({
        data: {
          actionType: 'UPDATE',
          entityType: 'productionorder',
          entityId: order.id,
          userId
        }
      })

      return { success: true }
    })
  })
)

export const completeProduction = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CompleteProductionInput) => {
    const { userId } = getAuthContext()

    return await prisma.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      })
      if (!order) throw new Error("Production order not found")
      if (order.status !== 'IN_PROGRESS') throw new Error("Order must be IN_PROGRESS to complete")
      if (input.produced_quantity <= 0) throw new Error("Produced quantity must be greater than 0")

      const product = await tx.finalproduct.findUnique({ where: { id: order.productId }})
      if (!product) throw new Error("Final product not found")

      const totalOutput = input.produced_quantity + input.waste_quantity
      const currentStock = product.quantity.toNumber()
      const unitPrice = product.unitPrice.toNumber()

      const productAfterOutput = await tx.finalproduct.update({
        where: { id: product.id },
        data: { 
          quantity: { increment: totalOutput },
          totalValue: { increment: totalOutput * unitPrice }
        }
      })

      await tx.inventorymovement.create({
        data: {
          itemType: 'FINAL_PRODUCT',
          movementType: 'PRODUCTION_OUTPUT',
          finalProductId: product.id,
          quantity: totalOutput,
          quantityBefore: currentStock,
          quantityAfter: productAfterOutput.quantity.toNumber(),
          sourceType: 'productionorder',
          sourceId: order.id,
          createdById: userId
        }
      })

      if (input.waste_quantity > 0) {
        const today = new Date()
        today.setUTCHours(0, 0, 0, 0)

        const damage = await tx.damagedinventory.create({
          data: {
            damageCode: `DMG-${Date.now()}`,
            itemType: 'FINAL_PRODUCT',
            finalProductId: product.id,
            quantityLost: input.waste_quantity,
            costImpact: input.waste_quantity * unitPrice,
            reason: input.waste_reason || 'Production waste',
            damageDate: today,
            notes: `Production Order: ${order.productionCode}`,
            responsibleEmployeeId: input.responsible_employee_id,
            createdById: userId
          }
        })

        const stockBeforeDamage = productAfterOutput.quantity.toNumber()
        const productAfterDamage = await tx.finalproduct.update({
          where: { id: product.id },
          data: { 
            quantity: { decrement: input.waste_quantity },
            totalValue: { decrement: input.waste_quantity * unitPrice }
          }
        })

        await tx.inventorymovement.create({
          data: {
            itemType: 'FINAL_PRODUCT',
            movementType: 'DAMAGE',
            finalProductId: product.id,
            quantity: input.waste_quantity,
            quantityBefore: stockBeforeDamage,
            quantityAfter: productAfterDamage.quantity.toNumber(),
            sourceType: 'damagedinventory',
            sourceId: damage.id,
            createdById: userId
          }
        })

        if (productAfterDamage.quantity.toNumber() < productAfterDamage.lowStockThreshold.toNumber()) {
          await tx.notification.create({
            data: {
              type: 'LOW_STOCK',
              target: 'BACKEND',
              title: 'Low Stock Alert',
              message: `Final product ${productAfterDamage.name} is below the minimum threshold.`,
              relatedType: 'finalproduct',
              relatedId: productAfterDamage.id
            }
          })
        }
      }

      const today = new Date()
      today.setUTCHours(0, 0, 0, 0)

      await tx.productionorder.update({
        where: { id: order.id },
        data: {
          status: 'COMPLETED',
          completionDate: today,
          producedQuantity: input.produced_quantity,
          wasteQuantity: input.waste_quantity
        }
      })

      await tx.auditlog.create({
        data: { actionType: 'UPDATE', entityType: 'productionorder', entityId: order.id, userId }
      })

      return { success: true }
    })
  })
)

export const cancelProduction = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: { production_order_id: string }) => {
    const { userId } = getAuthContext()

    return await prisma.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      })
      if (!order) throw new Error("Order not found")
      if (order.status === 'COMPLETED' || order.status === 'CANCELLED') {
        throw new Error("Cannot cancel an order in this status")
      }

      await tx.productionorder.update({
        where: { id: order.id },
        data: { status: 'CANCELLED' }
      })

      await tx.auditlog.create({
        data: { actionType: 'UPDATE', entityType: 'productionorder', entityId: order.id, userId }
      })

      return { success: true }
    })
  })
)

export const getProductionWasteOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (productionOrderId: string): Promise<GetProductionWasteOptionsOutput> => {
    const order = await prisma.productionorder.findUnique({
      where: { id: productionOrderId },
      include: {
        product: true,
        materials: { include: { rawMaterial: true } }
      }
    })
    if (!order) throw new Error("Order not found")

    const employees = await prisma.employee.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, fullName: true, employeeCode: true }
    })

    return {
      raw_materials: order.materials.map(m => ({
        id: m.rawMaterial.id,
        name: `${m.rawMaterial.materialCode} - ${m.rawMaterial.name}`
      })),
      final_product: {
        id: order.product.id,
        name: `${order.product.productCode} - ${order.product.name}`
      },
      employees: employees.map(e => ({
        id: e.id,
        name: `${e.employeeCode} - ${e.fullName}`
      }))
    }
  })
)

export const logProductionWaste = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: LogProductionWasteInput) => {
    const { userId } = getAuthContext()

    return await prisma.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      })
      if (!order) throw new Error("Production order not found")

      let unitPrice = 0
      let currentStock = 0
      let threshold = 0
      let itemName = ''

      if (input.item_type === 'RAW_MATERIAL') {
        if (!input.raw_material_id) throw new Error("Raw material ID is required")
        const rm = await tx.rawmaterial.findUnique({ where: { id: input.raw_material_id }})
        if (!rm) throw new Error("Raw material not found")
        unitPrice = rm.unitPrice.toNumber()
        currentStock = rm.quantity.toNumber()
        threshold = rm.lowStockThreshold.toNumber()
        itemName = rm.name
      } else {
        if (!input.final_product_id) throw new Error("Final product ID is required")
        const fp = await tx.finalproduct.findUnique({ where: { id: input.final_product_id }})
        if (!fp) throw new Error("Final product not found")
        unitPrice = fp.unitPrice.toNumber()
        currentStock = fp.quantity.toNumber()
        threshold = fp.lowStockThreshold.toNumber()
        itemName = fp.name
      }

      if (currentStock < input.quantity_lost) {
        throw new Error("Insufficient stock for waste deduction")
      }

      const today = new Date()
      today.setUTCHours(0, 0, 0, 0)

      const damage = await tx.damagedinventory.create({
        data: {
          damageCode: `DMG-${Date.now()}`,
          itemType: input.item_type,
          rawMaterialId: input.item_type === 'RAW_MATERIAL' ? input.raw_material_id : null,
          finalProductId: input.item_type === 'FINAL_PRODUCT' ? input.final_product_id : null,
          quantityLost: input.quantity_lost,
          costImpact: input.quantity_lost * unitPrice,
          reason: input.reason,
          damageDate: today,
          notes: `Production Order: ${order.productionCode}`,
          responsibleEmployeeId: input.responsible_employee_id,
          createdById: userId
        }
      })

      if (input.item_type === 'RAW_MATERIAL') {
        const rm = await tx.rawmaterial.update({
          where: { id: input.raw_material_id },
          data: { 
            quantity: { decrement: input.quantity_lost },
            totalValue: { decrement: input.quantity_lost * unitPrice }
          }
        })
        await tx.inventorymovement.create({
          data: {
            itemType: 'RAW_MATERIAL',
            movementType: 'DAMAGE',
            rawMaterialId: input.raw_material_id,
            quantity: input.quantity_lost,
            quantityBefore: currentStock,
            quantityAfter: rm.quantity.toNumber(),
            sourceType: 'damagedinventory',
            sourceId: damage.id,
            createdById: userId
          }
        })
      } else {
        const fp = await tx.finalproduct.update({
          where: { id: input.final_product_id },
          data: { 
            quantity: { decrement: input.quantity_lost },
            totalValue: { decrement: input.quantity_lost * unitPrice }
          }
        })
        await tx.inventorymovement.create({
          data: {
            itemType: 'FINAL_PRODUCT',
            movementType: 'DAMAGE',
            finalProductId: input.final_product_id,
            quantity: input.quantity_lost,
            quantityBefore: currentStock,
            quantityAfter: fp.quantity.toNumber(),
            sourceType: 'damagedinventory',
            sourceId: damage.id,
            createdById: userId
          }
        })
      }

      if ((currentStock - input.quantity_lost) < threshold) {
        await tx.notification.create({
          data: {
            type: 'LOW_STOCK',
            target: 'BACKEND',
            title: 'Low Stock Alert',
            message: `${input.item_type === 'RAW_MATERIAL' ? 'Raw material' : 'Final product'} ${itemName} is below the minimum threshold.`,
            relatedType: input.item_type === 'RAW_MATERIAL' ? 'rawmaterial' : 'finalproduct',
            relatedId: input.item_type === 'RAW_MATERIAL' ? input.raw_material_id : input.final_product_id
          }
        })
      }
      
      await tx.auditlog.create({
        data: { actionType: 'CREATE', entityType: 'damagedinventory', entityId: damage.id, userId }
      })
      
      return { success: true }
    })
  })
)
