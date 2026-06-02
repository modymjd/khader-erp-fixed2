'use server'

// ===== Enums =====
/** Payment Method: Cash | Bank Transfer | Card | Cheque | Mobile Wallet | Other */
export type PaymentMethodType = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

// ===== Data Structures =====
export interface SupplierOption {
  supplier_id: string       // data-from: supplier-id
  supplier_name: string     // data-from: supplier-name
}

export interface RawMaterialOption {
  raw_material_id: string   // data-from: rawmaterial-id
  raw_material_name: string // data-from: rawmaterial-name
  measurement_unit: string  // data-from: rawmaterial-measurementUnit
}

export interface PurchaseItemInput {
  raw_material_id: string
  quantity: number
  unit_price: number
}

export interface PaymentInput {
  amount: number
  payment_method: PaymentMethodType
  payment_date: string
  reference?: string
  notes?: string
}

// ===== Input / Output =====
export interface CreateMaterialPurchaseInput {
  supplier_id: string
  purchase_date: string
  notes?: string
  items: PurchaseItemInput[]
  payment?: PaymentInput
}

export interface CreateMaterialPurchaseOutput {
  purchase_id: string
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

export const getSupplierOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<{ list: SupplierOption[] }> => {
    const suppliers = await prisma.supplier.findMany({
      where: { status: 'ACTIVE' },
      select: { id: true, name: true },
      orderBy: { name: 'asc' }
    });

    return {
      list: suppliers.map(s => ({
        supplier_id: s.id,
        supplier_name: s.name
      }))
    };
  })
);

export const getRawMaterialOptions = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (): Promise<{ list: RawMaterialOption[] }> => {
    const materials = await prisma.rawmaterial.findMany({
      select: { id: true, name: true, measurementUnit: true },
      orderBy: { name: 'asc' }
    });

    return {
      list: materials.map(m => ({
        raw_material_id: m.id,
        raw_material_name: m.name,
        measurement_unit: m.measurementUnit
      }))
    };
  })
);

export const createMaterialPurchase = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateMaterialPurchaseInput): Promise<CreateMaterialPurchaseOutput> => {
    const { userId } = getAuthContext();

    if (!input.items || input.items.length === 0) {
      throw new Error('Purchase items cannot be empty');
    }

    return await prisma.$transaction(async (tx) => {
      // 1. Validate Supplier
      const supplier = await tx.supplier.findUnique({
        where: { id: input.supplier_id },
      });
      if (!supplier || supplier.status !== 'ACTIVE') {
        throw new Error('Supplier not found or is inactive');
      }

      // 2. Evaluate Totals
      let totalAmount = 0;
      for (const item of input.items) {
        if (item.quantity <= 0 || item.unit_price <= 0) {
          throw new Error('Quantity and Unit Price must be greater than 0');
        }
        totalAmount += item.quantity * item.unit_price;
      }

      const paidAmount = input.payment?.amount || 0;
      const remainingAmount = totalAmount - paidAmount;

      if (remainingAmount < 0) {
        throw new Error('Paid amount cannot exceed total amount');
      }

      let paymentStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID' = 'UNPAID';
      if (paidAmount === totalAmount && totalAmount > 0) {
        paymentStatus = 'FULLY_PAID';
      } else if (paidAmount > 0) {
        paymentStatus = 'PARTIALLY_PAID';
      }

      const purchaseCode = `PUR-${Date.now()}`;
      const purchaseDate = new Date(input.purchase_date);

      // 3. Create Purchase Record
      const purchase = await tx.materialpurchase.create({
        data: {
          purchaseCode,
          supplierId: input.supplier_id,
          purchaseDate,
          totalAmount,
          paidAmount,
          remainingAmount,
          paymentStatus,
          notes: input.notes || null,
          createdById: userId,
          items: {
            create: input.items.map(item => ({
              rawMaterialId: item.raw_material_id,
              quantity: item.quantity,
              unitPrice: item.unit_price,
              lineTotal: item.quantity * item.unit_price,
            }))
          }
        },
        include: { items: true }
      });

      // 4. Update Raw Materials and Create Inventory Movements
      for (const item of purchase.items) {
        const rm = await tx.rawmaterial.findUnique({
          where: { id: item.rawMaterialId }
        });
        if (!rm) {
          throw new Error(`Raw material not found for ID: ${item.rawMaterialId}`);
        }

        const qtyBeforeNum = rm.quantity.toNumber();
        const itemQtyNum = item.quantity.toNumber();
        const itemPriceNum = item.unitPrice.toNumber();

        const qtyAfterNum = qtyBeforeNum + itemQtyNum;
        const newTotalValue = qtyAfterNum * itemPriceNum;

        await tx.rawmaterial.update({
          where: { id: rm.id },
          data: {
            quantity: qtyAfterNum,
            unitPrice: itemPriceNum,
            totalValue: newTotalValue,
            lastPurchaseDate: purchaseDate
          }
        });

        await tx.inventorymovement.create({
          data: {
            itemType: 'RAW_MATERIAL',
            movementType: 'PURCHASE',
            rawMaterialId: rm.id,
            quantity: itemQtyNum,
            quantityBefore: qtyBeforeNum,
            quantityAfter: qtyAfterNum,
            sourceType: 'MATERIAL_PURCHASE',
            sourceId: purchase.id,
            createdById: userId,
          }
        });

        // Evaluate low stock threshold post-purchase
        const lowStockThresholdNum = rm.lowStockThreshold.toNumber();
        if (qtyAfterNum < lowStockThresholdNum) {
          await tx.notification.create({
            data: {
              type: 'LOW_STOCK',
              target: 'BACKEND',
              title: 'Low Stock Alert',
              message: `Raw material ${rm.name} remains below threshold after purchase.`,
              relatedType: 'rawmaterial',
              relatedId: rm.id,
            }
          });
        }
      }

      // 5. Update Supplier Outstanding Balance
      const balanceNum = supplier.outstandingBalance.toNumber();
      await tx.supplier.update({
        where: { id: supplier.id },
        data: {
          outstandingBalance: balanceNum + remainingAmount
        }
      });

      // 6. Create Expense Entry
      await tx.expense.create({
        data: {
          expenseCode: `EXP-${purchaseCode}`,
          category: 'RAW_MATERIAL',
          description: `Material Purchase ${purchaseCode}`,
          amount: totalAmount,
          sourceType: 'MATERIAL_PURCHASE',
          purchaseId: purchase.id,
          expenseDate: purchaseDate,
          createdById: userId,
        }
      });

      // 7. Create Supplier Payment if any initial payment exists
      if (paidAmount > 0 && input.payment) {
        const methodStr = input.payment.payment_method.toUpperCase();
        
        await tx.supplierpayment.create({
          data: {
            paymentCode: `SPAY-${Date.now()}`,
            supplierId: supplier.id,
            purchaseId: purchase.id,
            amount: paidAmount,
            paymentMethod: methodStr as any,
            reference: input.payment.reference || null,
            paymentDate: new Date(input.payment.payment_date),
            notes: input.payment.notes || null,
            createdById: userId,
          }
        });
      }

      // 8. Write Audit Log
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'materialpurchase',
          entityId: purchase.id,
          newValue: {
            purchaseCode,
            totalAmount,
            paidAmount,
            remainingAmount,
            paymentStatus
          }
        }
      });

      return {
        purchase_id: purchase.id
      };
    });
  })
);
