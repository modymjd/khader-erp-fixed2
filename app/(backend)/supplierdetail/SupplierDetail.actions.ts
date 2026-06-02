'use server'

import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext, withResult, UserRole
} from '@/backend/action_utils'

// ===== Enums =====

/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type SemanticStatus = 'ACTIVE' | 'INACTIVE'

/** 采购支付状态：未支付(UNPAID) | 部分支付(PARTIALLY_PAID) | 全额支付(FULLY_PAID) */
export type PurchasePaymentStatus = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID'

/** 支付方式：现金(CASH) | 银行转账(BANK_TRANSFER) | 银行卡(CARD) | 支票(CHEQUE) | 移动钱包(MOBILE_WALLET) | 其他(OTHER) */
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER'

/** 退货状态：草稿(DRAFT) | 已处理(PROCESSED) | 已取消(CANCELLED) */
export type ReturnStatus = 'DRAFT' | 'PROCESSED' | 'CANCELLED'


// ===== Internal Json Types =====
interface PerformanceMetrics {
  deliveryReliability?: number;
  averageLeadTimeDays?: number;
  returnRate?: number;
}
type MaterialTypes = string[];


// ===== Data Structures =====

export interface RawMaterialCoverageItem {
  material_id: string;          // data-from: rawmaterial-id
  material_code: string;        // data-from: rawmaterial-materialCode
  material_name: string;        // data-from: rawmaterial-name
  material_type: string;        // data-from: rawmaterial-materialType
  current_quantity: number;     // data-from: rawmaterial-quantity
  measurement_unit: string;     // data-from: rawmaterial-measurementUnit
  low_stock_threshold: number;  // data-from: rawmaterial-lowStockThreshold
}

export interface SupplierProfile {
  supplier_id: string;          // data-from: supplier-id
  supplier_code: string;        // data-from: supplier-supplierCode
  supplier_name: string;        // data-from: supplier-name
  system_status: SemanticStatus;// data-from: supplier-status
  phone: string | null;         // data-from: supplier-phone
  email: string | null;         // data-from: supplier-email
  address: string | null;       // data-from: supplier-address
  notes: string | null;         // data-from: supplier-notes
  payment_terms: string | null; // data-from: supplier-paymentTerms
  created_at: string;           // data-from: supplier-createdAt
  updated_at: string;           // data-from: supplier-updatedAt
  outstanding_balance: number;  // data-from: supplier-outstandingBalance
  delivery_reliability: number; // data-from: supplier-performanceMetrics
  average_lead_time_days: number; // data-from: supplier-performanceMetrics
  return_rate: number;          // data-from: supplier-performanceMetrics
  total_purchase_volume: number;// aggregated
  material_categories: string[];// data-from: supplier-materialTypes
  raw_materials: RawMaterialCoverageItem[]; // aggregated
}

export interface SupplierPurchaseItem {
  purchase_id: string;          // data-from: materialpurchase-id
  purchase_date: string;        // data-from: materialpurchase-purchaseDate
  purchase_code: string;        // data-from: materialpurchase-purchaseCode
  total_amount: number;         // data-from: materialpurchase-totalAmount
  paid_amount: number;          // data-from: materialpurchase-paidAmount
  remaining_amount: number;     // data-from: materialpurchase-remainingAmount
  payment_status: PurchasePaymentStatus; // data-from: materialpurchase-paymentStatus
}

export interface SupplierPaymentItem {
  payment_id: string;           // data-from: supplierpayment-id
  payment_date: string;         // data-from: supplierpayment-paymentDate
  payment_code: string;         // data-from: supplierpayment-paymentCode
  payment_method: PaymentMethod;// data-from: supplierpayment-paymentMethod
  reference: string | null;     // data-from: supplierpayment-reference
  payment_amount: number;       // data-from: supplierpayment-amount
  linked_purchase_code: string | null; // data-from: materialpurchase-purchaseCode
}

export interface SupplierReturnItem {
  return_id: string;            // data-from: returndoc-id
  return_date: string;          // data-from: returndoc-returnDate
  return_code: string;          // data-from: returndoc-returnCode
  return_status: ReturnStatus;  // data-from: returndoc-status
  reason_category: string;      // data-from: returndoc-reason
  financial_impact: number;     // data-from: returndoc-financialImpact
}

export interface StatementRecord {
  date: string;                 // aggregated
  type: 'PURCHASE' | 'PAYMENT' | 'RETURN'; // aggregated
  code: string;                 // aggregated
  amount: number;               // aggregated
  description: string;          // aggregated
}

export interface UnpaidPurchaseOption {
  purchase_id: string;          // data-from: materialpurchase-id
  purchase_code: string;        // data-from: materialpurchase-purchaseCode
  remaining_amount: number;     // data-from: materialpurchase-remainingAmount
}

// ===== Input / Output =====

export interface GetSupplierDetailInput {
  supplier_id: string;
}
export interface GetSupplierDetailOutput {
  supplier: SupplierProfile;
}

export interface GetSupplierPurchasesInput {
  supplier_id: string;
  page?: number;
  page_size?: number;
}
export interface GetSupplierPurchasesOutput {
  list: SupplierPurchaseItem[];
  total: number;
}

export interface GetSupplierPaymentsInput {
  supplier_id: string;
  page?: number;
  page_size?: number;
}
export interface GetSupplierPaymentsOutput {
  list: SupplierPaymentItem[];
  total: number;
}

export interface GetSupplierReturnsInput {
  supplier_id: string;
  page?: number;
  page_size?: number;
}
export interface GetSupplierReturnsOutput {
  list: SupplierReturnItem[];
  total: number;
}

export interface GetSupplierStatementInput {
  supplier_id: string;
}
export interface GetSupplierStatementOutput {
  records: StatementRecord[];
}

export interface GetUnpaidPurchasesInput {
  supplier_id: string;
}
export interface GetUnpaidPurchasesOutput {
  list: UnpaidPurchaseOption[];
}

export interface CreateSupplierPaymentInput {
  supplier_id: string;
  amount: number;
  payment_method: PaymentMethod;
  reference?: string;
  payment_date: string;
  notes?: string;
  purchase_id?: string;
}
export interface CreateSupplierPaymentOutput {
  success: boolean;
  payment_id: string;
}


// ===== Actions =====

export const getSupplierDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierDetailInput): Promise<GetSupplierDetailOutput> => {
    const supplier = await prisma.supplier.findUnique({
      where: { id: input.supplier_id },
      include: {
        rawMaterials: true
      }
    });

    if (!supplier) throw new Error('Supplier not found');

    const purchases = await prisma.materialpurchase.findMany({
      where: { supplierId: input.supplier_id },
      select: { totalAmount: true }
    });

    const totalVolume = purchases.reduce((acc, p) => acc + p.totalAmount.toNumber(), 0);

    const metrics = (supplier.performanceMetrics as PerformanceMetrics | null) || {};
    const materialCategories = (supplier.materialTypes as MaterialTypes | null) || [];

    return {
      supplier: {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        system_status: supplier.status as SemanticStatus,
        phone: supplier.phone,
        email: supplier.email,
        address: supplier.address,
        notes: supplier.notes,
        payment_terms: supplier.paymentTerms,
        created_at: supplier.createdAt.toISOString(),
        updated_at: supplier.updatedAt.toISOString(),
        outstanding_balance: supplier.outstandingBalance.toNumber(),
        delivery_reliability: metrics?.deliveryReliability || 0,
        average_lead_time_days: metrics?.averageLeadTimeDays || 0,
        return_rate: metrics?.returnRate || 0,
        total_purchase_volume: totalVolume,
        material_categories: materialCategories,
        raw_materials: supplier.rawMaterials.map(rm => ({
          material_id: rm.id,
          material_code: rm.materialCode,
          material_name: rm.name,
          material_type: rm.materialType,
          current_quantity: rm.quantity.toNumber(),
          measurement_unit: rm.measurementUnit,
          low_stock_threshold: rm.lowStockThreshold.toNumber()
        }))
      }
    }
  })
)

export const getSupplierPurchases = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierPurchasesInput): Promise<GetSupplierPurchasesOutput> => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;

    const [total, list] = await Promise.all([
      prisma.materialpurchase.count({ where: { supplierId: input.supplier_id } }),
      prisma.materialpurchase.findMany({
        where: { supplierId: input.supplier_id },
        skip,
        take: pageSize,
        orderBy: { purchaseDate: 'desc' }
      })
    ]);

    return {
      total,
      list: list.map(p => ({
        purchase_id: p.id,
        purchase_date: p.purchaseDate.toISOString(),
        purchase_code: p.purchaseCode,
        total_amount: p.totalAmount.toNumber(),
        paid_amount: p.paidAmount.toNumber(),
        remaining_amount: p.remainingAmount.toNumber(),
        payment_status: p.paymentStatus as PurchasePaymentStatus
      }))
    }
  })
)

export const getSupplierPayments = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierPaymentsInput): Promise<GetSupplierPaymentsOutput> => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;

    const [total, list] = await Promise.all([
      prisma.supplierpayment.count({ where: { supplierId: input.supplier_id } }),
      prisma.supplierpayment.findMany({
        where: { supplierId: input.supplier_id },
        include: { purchase: { select: { purchaseCode: true } } },
        skip,
        take: pageSize,
        orderBy: { paymentDate: 'desc' }
      })
    ]);

    return {
      total,
      list: list.map(p => ({
        payment_id: p.id,
        payment_date: p.paymentDate.toISOString(),
        payment_code: p.paymentCode,
        payment_method: p.paymentMethod as PaymentMethod,
        reference: p.reference,
        payment_amount: p.amount.toNumber(),
        linked_purchase_code: p.purchase?.purchaseCode || null
      }))
    }
  })
)

export const getSupplierReturns = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierReturnsInput): Promise<GetSupplierReturnsOutput> => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;

    const [total, list] = await Promise.all([
      prisma.returndoc.count({ 
        where: { 
          supplierId: input.supplier_id,
          type: 'SUPPLIER_RETURN' 
        } 
      }),
      prisma.returndoc.findMany({
        where: { 
          supplierId: input.supplier_id,
          type: 'SUPPLIER_RETURN'
        },
        skip,
        take: pageSize,
        orderBy: { returnDate: 'desc' }
      })
    ]);

    return {
      total,
      list: list.map(r => ({
        return_id: r.id,
        return_date: r.returnDate.toISOString(),
        return_code: r.returnCode,
        return_status: r.status as ReturnStatus,
        reason_category: r.reason,
        financial_impact: r.financialImpact.toNumber()
      }))
    }
  })
)

export const getSupplierStatement = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierStatementInput): Promise<GetSupplierStatementOutput> => {
    const purchases = await prisma.materialpurchase.findMany({
      where: { supplierId: input.supplier_id },
      select: { purchaseDate: true, purchaseCode: true, totalAmount: true }
    });
    
    const payments = await prisma.supplierpayment.findMany({
      where: { supplierId: input.supplier_id },
      select: { paymentDate: true, paymentCode: true, amount: true, paymentMethod: true }
    });
    
    const returns = await prisma.returndoc.findMany({
      where: { supplierId: input.supplier_id, type: 'SUPPLIER_RETURN', status: 'PROCESSED' },
      select: { returnDate: true, returnCode: true, financialImpact: true }
    });

    const records: StatementRecord[] = [];

    purchases.forEach(p => {
      records.push({
        date: p.purchaseDate.toISOString(),
        type: 'PURCHASE',
        code: p.purchaseCode,
        amount: p.totalAmount.toNumber(),
        description: 'Material Purchase'
      });
    });

    payments.forEach(p => {
      records.push({
        date: p.paymentDate.toISOString(),
        type: 'PAYMENT',
        code: p.paymentCode,
        amount: p.amount.toNumber(),
        description: `Payment (${p.paymentMethod})`
      });
    });

    returns.forEach(r => {
      records.push({
        date: r.returnDate.toISOString(),
        type: 'RETURN',
        code: r.returnCode,
        amount: r.financialImpact.toNumber(),
        description: 'Supplier Return'
      });
    });

    records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return { records };
  })
)

export const getUnpaidPurchases = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetUnpaidPurchasesInput): Promise<GetUnpaidPurchasesOutput> => {
    const list = await prisma.materialpurchase.findMany({
      where: { 
        supplierId: input.supplier_id,
        paymentStatus: { in: ['UNPAID', 'PARTIALLY_PAID'] }
      },
      select: {
        id: true,
        purchaseCode: true,
        remainingAmount: true
      },
      orderBy: { purchaseDate: 'asc' }
    });

    return {
      list: list.map(p => ({
        purchase_id: p.id,
        purchase_code: p.purchaseCode,
        remaining_amount: p.remainingAmount.toNumber()
      }))
    }
  })
)

export const recordSupplierPayment = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: CreateSupplierPaymentInput): Promise<CreateSupplierPaymentOutput> => {
    const { userId } = getAuthContext()
    
    return await prisma.$transaction(async (tx) => {
      const supplier = await tx.supplier.findUnique({
        where: { id: input.supplier_id }
      })
      if (!supplier) throw new Error('Supplier not found')
      
      let purchase: Awaited<ReturnType<typeof tx.materialpurchase.findUnique>> = null;
      if (input.purchase_id) {
         purchase = await tx.materialpurchase.findUnique({
           where: { id: input.purchase_id }
         })
         if (!purchase) throw new Error('Purchase order not found')
         if (purchase.supplierId !== input.supplier_id) throw new Error('Purchase order does not belong to this supplier')
         if (purchase.remainingAmount.toNumber() < input.amount) {
           throw new Error('Payment amount exceeds remaining amount of the purchase')
         }
      }

      const paymentCode = `SP-${Date.now()}`
      const paymentDate = new Date(input.payment_date)

      const payment = await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: input.supplier_id,
          purchaseId: input.purchase_id || null,
          amount: input.amount,
          paymentMethod: input.payment_method.toUpperCase() as PaymentMethod,
          reference: input.reference || null,
          paymentDate,
          notes: input.notes || null,
          createdById: userId,
        }
      })

      if (purchase) {
        const newPaidAmount = Number((purchase.paidAmount.toNumber() + input.amount).toFixed(2))
        const newRemaining = Number((purchase.totalAmount.toNumber() - newPaidAmount).toFixed(2))
        let newStatus: PurchasePaymentStatus = 'PARTIALLY_PAID'
        if (newRemaining <= 0) newStatus = 'FULLY_PAID'

        await tx.materialpurchase.update({
          where: { id: purchase.id },
          data: {
            paidAmount: newPaidAmount,
            remainingAmount: newRemaining,
            paymentStatus: newStatus
          }
        })
      }

      const newOutstanding = Number((supplier.outstandingBalance.toNumber() - input.amount).toFixed(2))
      await tx.supplier.update({
        where: { id: input.supplier_id },
        data: { outstandingBalance: newOutstanding }
      })

      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'supplierpayment',
          entityId: payment.id,
          newValue: {
            amount: input.amount,
            supplierId: input.supplier_id,
            purchaseId: input.purchase_id || null,
          }
        }
      })

      return { success: true, payment_id: payment.id }
    })
  })
)
