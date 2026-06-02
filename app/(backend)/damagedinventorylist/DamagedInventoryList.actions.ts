'use server'

import prisma from '@/tools/prisma'
import { requireRole, withResult, UserRole } from '@/backend/action_utils'

// ===== Enums =====
/** Item Type: Raw Material(RAW_MATERIAL) | Final Product(FINAL_PRODUCT) */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT'

// ===== Data Structures =====
export interface DamagedInventoryItem {
  id: string                             // data-from: damagedinventory-id
  damageCode: string                     // data-from: damagedinventory-damageCode
  damageDate: string                     // data-from: damagedinventory-damageDate
  itemType: InventoryItemType            // data-from: damagedinventory-itemType
  itemName: string                       // aggregated: rawMaterial.name or finalProduct.name
  itemCode: string                       // aggregated: rawMaterial.materialCode or finalProduct.productCode
  rawMaterialId: string | null           // data-from: damagedinventory-rawMaterialId
  finalProductId: string | null          // data-from: damagedinventory-finalProductId
  quantityLost: number                   // data-from: damagedinventory-quantityLost
  costImpact: number                     // data-from: damagedinventory-costImpact
  responsibleEmployeeId: string | null   // data-from: damagedinventory-responsibleEmployeeId
  responsibleEmployeeName: string | null // aggregated: responsibleEmployee.fullName
  reason: string                         // data-from: damagedinventory-reason
}

export interface DamagedInventoryKPIs {
  totalCostImpact: number                // aggregated
  totalQuantityLost: number              // aggregated
  incidentCount: number                  // aggregated
}

export interface EmployeeOption {
  id: string                             // data-from: employee-id
  fullName: string                       // data-from: employee-fullName
  employeeCode: string                   // data-from: employee-employeeCode
}

// ===== Input / Output =====
export interface GetDamagedInventoryListInput {
  keyword?: string
  itemType?: string
  responsibleEmployeeId?: string
  startDate?: string
  endDate?: string
  page?: number
  pageSize?: number
}

export interface GetDamagedInventoryListOutput {
  list: DamagedInventoryItem[]
  total: number
  kpis: DamagedInventoryKPIs
}

export interface GetEmployeeOptionsOutput {
  list: EmployeeOption[]
}

// ===== Actions =====

/**
 * Get the paginated list of damaged inventory records and related KPIs based on filters
 */
export const getDamagedInventoryList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetDamagedInventoryListInput): Promise<GetDamagedInventoryListOutput> => {
    const {
      keyword,
      itemType,
      responsibleEmployeeId,
      startDate,
      endDate,
      page = 1,
      pageSize = 20
    } = input

    const where: any = {}

    if (keyword) {
      where.OR = [
        { damageCode: { contains: keyword } },
        { rawMaterial: { name: { contains: keyword } } },
        { finalProduct: { name: { contains: keyword } } }
      ]
    }

    if (itemType) {
      where.itemType = itemType.toUpperCase()
    }

    if (responsibleEmployeeId) {
      where.responsibleEmployeeId = responsibleEmployeeId
    }

    if (startDate || endDate) {
      where.damageDate = {}
      if (startDate) {
        where.damageDate.gte = new Date(startDate)
      }
      if (endDate) {
        where.damageDate.lte = new Date(endDate)
      }
    }

    const skip = (page - 1) * pageSize

    const [records, total, aggregations] = await prisma.$transaction([
      prisma.damagedinventory.findMany({
        where,
        include: {
          rawMaterial: {
            select: { name: true, materialCode: true }
          },
          finalProduct: {
            select: { name: true, productCode: true }
          },
          responsibleEmployee: {
            select: { fullName: true }
          }
        },
        orderBy: {
          damageDate: 'desc'
        },
        skip,
        take: pageSize
      }),
      prisma.damagedinventory.count({
        where
      }),
      prisma.damagedinventory.aggregate({
        where,
        _sum: {
          costImpact: true,
          quantityLost: true
        },
        _count: {
          id: true
        }
      })
    ])

    const list: DamagedInventoryItem[] = records.map(record => {
      let itemName = ''
      let itemCode = ''

      if (record.itemType === 'RAW_MATERIAL' && record.rawMaterial) {
        itemName = record.rawMaterial.name
        itemCode = record.rawMaterial.materialCode
      } else if (record.itemType === 'FINAL_PRODUCT' && record.finalProduct) {
        itemName = record.finalProduct.name
        itemCode = record.finalProduct.productCode
      }

      return {
        id: record.id,
        damageCode: record.damageCode,
        damageDate: record.damageDate.toISOString(),
        itemType: record.itemType as InventoryItemType,
        itemName,
        itemCode,
        rawMaterialId: record.rawMaterialId,
        finalProductId: record.finalProductId,
        quantityLost: record.quantityLost.toNumber(),
        costImpact: record.costImpact.toNumber(),
        responsibleEmployeeId: record.responsibleEmployeeId,
        responsibleEmployeeName: record.responsibleEmployee?.fullName ?? null,
        reason: record.reason
      }
    })

    const kpis: DamagedInventoryKPIs = {
      totalCostImpact: aggregations._sum.costImpact?.toNumber() ?? 0,
      totalQuantityLost: aggregations._sum.quantityLost?.toNumber() ?? 0,
      incidentCount: aggregations._count.id
    }

    return {
      list,
      total,
      kpis
    }
  })
)

/**
 * Get employee list for the responsible employee filter dropdown
 */
export const getEmployeeOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<GetEmployeeOptionsOutput> => {
    const employees = await prisma.employee.findMany({
      select: {
        id: true,
        fullName: true,
        employeeCode: true
      },
      orderBy: {
        fullName: 'asc'
      }
    })

    return {
      list: employees
    }
  })
)
