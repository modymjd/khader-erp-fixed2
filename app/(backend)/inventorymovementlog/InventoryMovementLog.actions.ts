'use server'

// ===== Enums =====

/**
 * Inventory Item Type
 * RAW_MATERIAL: Raw Material
 * FINAL_PRODUCT: Final Product
 */
export type InventoryItemType = 'RAW_MATERIAL' | 'FINAL_PRODUCT';

/**
 * Inventory Movement Type
 * OPENING_BALANCE: Opening Balance
 * PURCHASE: Purchase
 * PRODUCTION_CONSUMPTION: Production Consumption
 * PRODUCTION_OUTPUT: Production Output
 * SALE: Sale
 * CUSTOMER_RETURN: Customer Return
 * SUPPLIER_RETURN: Supplier Return
 * DAMAGE: Damage
 * ADJUSTMENT: Adjustment
 */
export type InventoryMovementType = 
  | 'OPENING_BALANCE'
  | 'PURCHASE'
  | 'PRODUCTION_CONSUMPTION'
  | 'PRODUCTION_OUTPUT'
  | 'SALE'
  | 'CUSTOMER_RETURN'
  | 'SUPPLIER_RETURN'
  | 'DAMAGE'
  | 'ADJUSTMENT';


// ===== Data Structures =====

export interface MovementLogItem {
  inventorymovement_id: string;                               // data-from: inventorymovement-id
  inventorymovement_createdAt: string;                        // data-from: inventorymovement-createdAt
  inventorymovement_itemType: InventoryItemType;              // data-from: inventorymovement-itemType
  inventorymovement_movementType: InventoryMovementType;      // data-from: inventorymovement-movementType
  inventorymovement_quantity: number;                         // data-from: inventorymovement-quantity
  inventorymovement_quantityBefore: number;                   // data-from: inventorymovement-quantityBefore
  inventorymovement_quantityAfter: number;                    // data-from: inventorymovement-quantityAfter
  inventorymovement_sourceType: string | null;                // data-from: inventorymovement-sourceType
  inventorymovement_sourceId: string | null;                  // data-from: inventorymovement-sourceId
  inventorymovement_sourceCode: string | null;                // aggregated
  inventorymovement_notes: string | null;                     // data-from: inventorymovement-notes

  rawMaterial_id: string | null;                              // data-from: rawmaterial-id
  rawMaterial_name: string | null;                            // data-from: rawmaterial-name
  rawMaterial_materialCode: string | null;                    // data-from: rawmaterial-materialCode
  rawMaterial_measurementUnit: string | null;                 // data-from: rawmaterial-measurementUnit

  finalProduct_id: string | null;                             // data-from: finalproduct-id
  finalProduct_name: string | null;                           // data-from: finalproduct-name
  finalProduct_productCode: string | null;                    // data-from: finalproduct-productCode
  
  createdBy_id: string | null;                                // data-from: accountuser-id
  createdBy_fullName: string | null;                          // data-from: accountuser-fullName
  createdBy_avatarUrl: string | null;                         // data-from: accountuser-avatarUrl
}

export interface MovementLogSummary {
  totalTransactions: number;                                  // aggregated
  totalInboundVolume: number;                                 // aggregated
  totalOutboundVolume: number;                                // aggregated
}

export interface GenericOption {
  value: string;                                              // aggregated
  label: string;                                              // aggregated
  code: string | null;                                        // aggregated
}


// ===== Input / Output =====

export interface GetInventoryMovementLogListInput {
  keyword?: string;
  startDate?: string;
  endDate?: string;
  itemType?: InventoryItemType;
  movementTypes?: InventoryMovementType[];
  rawMaterialId?: string;
  finalProductId?: string;
  userId?: string;
  page?: number;
  pageSize?: number;
}

export interface GetInventoryMovementLogListOutput {
  list: MovementLogItem[];
  total: number;
  summary: MovementLogSummary;
}

export interface GetItemOptionsInput {
  keyword?: string;
}


// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/backend/action_utils'


// ===== Actions =====

export const getInventoryMovementLogList = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetInventoryMovementLogListInput): Promise<GetInventoryMovementLogListOutput> => {
    const {
      keyword,
      startDate,
      endDate,
      itemType,
      movementTypes,
      rawMaterialId,
      finalProductId,
      userId,
      page = 1,
      pageSize = 50,
    } = input;

    const whereClause: any = {};

    if (itemType) {
      whereClause.itemType = itemType;
    }

    if (movementTypes && movementTypes.length > 0) {
      whereClause.movementType = { in: movementTypes };
    }

    if (rawMaterialId) {
      whereClause.rawMaterialId = rawMaterialId;
    }

    if (finalProductId) {
      whereClause.finalProductId = finalProductId;
    }

    if (userId) {
      whereClause.createdById = userId;
    }

    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt.gte = new Date(`${startDate}T00:00:00.000Z`);
      }
      if (endDate) {
        const end = new Date(`${endDate}T00:00:00.000Z`);
        end.setDate(end.getDate() + 1);
        whereClause.createdAt.lt = end;
      }
    }

    if (keyword) {
      const kw = keyword.trim();
      
      // Perform lookup to support keyword search for Source Codes
      const matchPurchases = await prisma.materialpurchase.findMany({ where: { purchaseCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchOrders = await prisma.salesorder.findMany({ where: { orderCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchProds = await prisma.productionorder.findMany({ where: { productionCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchDamages = await prisma.damagedinventory.findMany({ where: { damageCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchReturns = await prisma.returndoc.findMany({ where: { returnCode: { contains: kw } }, select: { id: true }, take: 100 });

      const matchingSourceIds = [
        ...matchPurchases.map(p => p.id),
        ...matchOrders.map(o => o.id),
        ...matchProds.map(p => p.id),
        ...matchDamages.map(d => d.id),
        ...matchReturns.map(r => r.id),
      ];

      whereClause.OR = [
        { id: { contains: kw } },
        { sourceId: { contains: kw } },
        { notes: { contains: kw } },
      ];

      if (matchingSourceIds.length > 0) {
         whereClause.OR.push({ sourceId: { in: matchingSourceIds } });
      }
    }

    const total = await prisma.inventorymovement.count({ where: whereClause });

    const skip = (page - 1) * pageSize;
    
    const movements = await prisma.inventorymovement.findMany({
      where: whereClause,
      include: {
        rawMaterial: {
          select: { id: true, name: true, materialCode: true, measurementUnit: true }
        },
        finalProduct: {
          select: { id: true, name: true, productCode: true }
        },
        createdBy: {
          select: { id: true, fullName: true, avatarUrl: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize
    });

    // Cross-reference Source IDs to map human-readable Source Codes for the UI
    const purchaseIds: string[] = [];
    const orderIds: string[] = [];
    const prodIds: string[] = [];
    const damageIds: string[] = [];
    const returnIds: string[] = [];

    for (const m of movements) {
      if (!m.sourceId) continue;
      switch (m.movementType) {
        case 'PURCHASE': 
          purchaseIds.push(m.sourceId); 
          break;
        case 'SALE': 
          orderIds.push(m.sourceId); 
          break;
        case 'PRODUCTION_CONSUMPTION':
        case 'PRODUCTION_OUTPUT': 
          prodIds.push(m.sourceId); 
          break;
        case 'DAMAGE': 
          damageIds.push(m.sourceId); 
          break;
        case 'CUSTOMER_RETURN':
        case 'SUPPLIER_RETURN': 
          returnIds.push(m.sourceId); 
          break;
      }
    }

    const codeMap: Record<string, string> = {};
    if (purchaseIds.length) {
      const docs = await prisma.materialpurchase.findMany({ where: { id: { in: purchaseIds } }, select: { id: true, purchaseCode: true } });
      docs.forEach(d => codeMap[d.id] = d.purchaseCode);
    }
    if (orderIds.length) {
      const docs = await prisma.salesorder.findMany({ where: { id: { in: orderIds } }, select: { id: true, orderCode: true } });
      docs.forEach(d => codeMap[d.id] = d.orderCode);
    }
    if (prodIds.length) {
      const docs = await prisma.productionorder.findMany({ where: { id: { in: prodIds } }, select: { id: true, productionCode: true } });
      docs.forEach(d => codeMap[d.id] = d.productionCode);
    }
    if (damageIds.length) {
      const docs = await prisma.damagedinventory.findMany({ where: { id: { in: damageIds } }, select: { id: true, damageCode: true } });
      docs.forEach(d => codeMap[d.id] = d.damageCode);
    }
    if (returnIds.length) {
      const docs = await prisma.returndoc.findMany({ where: { id: { in: returnIds } }, select: { id: true, returnCode: true } });
      docs.forEach(d => codeMap[d.id] = d.returnCode);
    }

    const list = movements.map(m => ({
      inventorymovement_id: m.id,
      inventorymovement_createdAt: m.createdAt.toISOString(),
      inventorymovement_itemType: m.itemType as InventoryItemType,
      inventorymovement_movementType: m.movementType as InventoryMovementType,
      inventorymovement_quantity: m.quantity.toNumber(),
      inventorymovement_quantityBefore: m.quantityBefore.toNumber(),
      inventorymovement_quantityAfter: m.quantityAfter.toNumber(),
      inventorymovement_sourceType: m.sourceType,
      inventorymovement_sourceId: m.sourceId,
      inventorymovement_sourceCode: m.sourceId ? (codeMap[m.sourceId] || null) : null,
      inventorymovement_notes: m.notes,
      
      rawMaterial_id: m.rawMaterial?.id || null,
      rawMaterial_name: m.rawMaterial?.name || null,
      rawMaterial_materialCode: m.rawMaterial?.materialCode || null,
      rawMaterial_measurementUnit: m.rawMaterial?.measurementUnit || null,
      
      finalProduct_id: m.finalProduct?.id || null,
      finalProduct_name: m.finalProduct?.name || null,
      finalProduct_productCode: m.finalProduct?.productCode || null,
      
      createdBy_id: m.createdBy?.id || null,
      createdBy_fullName: m.createdBy?.fullName || null,
      createdBy_avatarUrl: m.createdBy?.avatarUrl || null,
    }));

    // Calculate Dynamic KPIs based on the current context/dataset
    const groups = await prisma.inventorymovement.groupBy({
      by: ['movementType'],
      _sum: { quantity: true },
      where: whereClause
    });

    let totalInboundVolume = 0;
    let totalOutboundVolume = 0;

    for (const g of groups) {
      const val = g._sum.quantity?.toNumber() || 0;
      if (['OPENING_BALANCE', 'PURCHASE', 'PRODUCTION_OUTPUT', 'CUSTOMER_RETURN'].includes(g.movementType)) {
        totalInboundVolume += val;
      } else if (['PRODUCTION_CONSUMPTION', 'SALE', 'SUPPLIER_RETURN', 'DAMAGE'].includes(g.movementType)) {
        totalOutboundVolume += val;
      }
    }

    // For adjustments, direction is derived by evaluating quantity before vs after
    const adjustments = await prisma.inventorymovement.findMany({
      where: { ...whereClause, movementType: 'ADJUSTMENT' },
      select: { quantityBefore: true, quantityAfter: true }
    });

    for (const adj of adjustments) {
      const diff = adj.quantityAfter.toNumber() - adj.quantityBefore.toNumber();
      if (diff > 0) {
        totalInboundVolume += diff;
      } else {
        totalOutboundVolume += Math.abs(diff);
      }
    }

    return {
      list,
      total,
      summary: {
        totalTransactions: total,
        totalInboundVolume,
        totalOutboundVolume
      }
    };
  })
);

export const getRawMaterialOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetItemOptionsInput): Promise<GenericOption[]> => {
    const { keyword } = input;
    const where: any = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { materialCode: { contains: kw } },
        { name: { contains: kw } }
      ];
    }
    const materials = await prisma.rawmaterial.findMany({
      where,
      select: { id: true, materialCode: true, name: true },
      take: 50,
      orderBy: { name: 'asc' }
    });
    return materials.map(m => ({
      value: m.id,
      label: m.name,
      code: m.materialCode
    }));
  })
);

export const getFinalProductOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetItemOptionsInput): Promise<GenericOption[]> => {
    const { keyword } = input;
    const where: any = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { productCode: { contains: kw } },
        { name: { contains: kw } }
      ];
    }
    const products = await prisma.finalproduct.findMany({
      where,
      select: { id: true, productCode: true, name: true },
      take: 50,
      orderBy: { name: 'asc' }
    });
    return products.map(m => ({
      value: m.id,
      label: m.name,
      code: m.productCode
    }));
  })
);

export const getUserOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetItemOptionsInput): Promise<GenericOption[]> => {
    const { keyword } = input;
    const where: any = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { fullName: { contains: kw } },
        { account: { contains: kw } }
      ];
    }
    const users = await prisma.accountuser.findMany({
      where,
      select: { id: true, fullName: true, account: true },
      take: 50,
      orderBy: { fullName: 'asc' }
    });
    return users.map(u => ({
      value: u.id,
      label: u.fullName,
      code: u.account
    }));
  })
);
