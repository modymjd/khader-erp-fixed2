"use server";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// common-redirect:@/tools/prisma
var require_prisma = __commonJS({
  "common-redirect:@/tools/prisma"(exports2, module2) {
    module2.exports = require("./_common").prisma;
  }
});

// common-redirect:@/backend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/backend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").backendAuth;
  }
});

// src/backend/actions/SupplierDetail.ts
var SupplierDetail_exports = {};
__export(SupplierDetail_exports, {
  getSupplierDetail: () => getSupplierDetail,
  getSupplierPayments: () => getSupplierPayments,
  getSupplierPurchases: () => getSupplierPurchases,
  getSupplierReturns: () => getSupplierReturns,
  getSupplierStatement: () => getSupplierStatement,
  getUnpaidPurchases: () => getUnpaidPurchases,
  recordSupplierPayment: () => recordSupplierPayment
});
module.exports = __toCommonJS(SupplierDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSupplierDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const supplier = await import_prisma.default.supplier.findUnique({
      where: { id: input.supplier_id },
      include: {
        rawMaterials: true
      }
    });
    if (!supplier) throw new Error("Supplier not found");
    const purchases = await import_prisma.default.materialpurchase.findMany({
      where: { supplierId: input.supplier_id },
      select: { totalAmount: true }
    });
    const totalVolume = purchases.reduce((acc, p) => acc + p.totalAmount.toNumber(), 0);
    const metrics = supplier.performanceMetrics || {};
    const materialCategories = supplier.materialTypes || [];
    return {
      supplier: {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        system_status: supplier.status,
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
        raw_materials: supplier.rawMaterials.map((rm) => ({
          material_id: rm.id,
          material_code: rm.materialCode,
          material_name: rm.name,
          material_type: rm.materialType,
          current_quantity: rm.quantity.toNumber(),
          measurement_unit: rm.measurementUnit,
          low_stock_threshold: rm.lowStockThreshold.toNumber()
        }))
      }
    };
  })
);
var getSupplierPurchases = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;
    const [total, list] = await Promise.all([
      import_prisma.default.materialpurchase.count({ where: { supplierId: input.supplier_id } }),
      import_prisma.default.materialpurchase.findMany({
        where: { supplierId: input.supplier_id },
        skip,
        take: pageSize,
        orderBy: { purchaseDate: "desc" }
      })
    ]);
    return {
      total,
      list: list.map((p) => ({
        purchase_id: p.id,
        purchase_date: p.purchaseDate.toISOString(),
        purchase_code: p.purchaseCode,
        total_amount: p.totalAmount.toNumber(),
        paid_amount: p.paidAmount.toNumber(),
        remaining_amount: p.remainingAmount.toNumber(),
        payment_status: p.paymentStatus
      }))
    };
  })
);
var getSupplierPayments = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;
    const [total, list] = await Promise.all([
      import_prisma.default.supplierpayment.count({ where: { supplierId: input.supplier_id } }),
      import_prisma.default.supplierpayment.findMany({
        where: { supplierId: input.supplier_id },
        include: { purchase: { select: { purchaseCode: true } } },
        skip,
        take: pageSize,
        orderBy: { paymentDate: "desc" }
      })
    ]);
    return {
      total,
      list: list.map((p) => ({
        payment_id: p.id,
        payment_date: p.paymentDate.toISOString(),
        payment_code: p.paymentCode,
        payment_method: p.paymentMethod,
        reference: p.reference,
        payment_amount: p.amount.toNumber(),
        linked_purchase_code: p.purchase?.purchaseCode || null
      }))
    };
  })
);
var getSupplierReturns = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page || 1;
    const pageSize = input.page_size || 20;
    const skip = (page - 1) * pageSize;
    const [total, list] = await Promise.all([
      import_prisma.default.returndoc.count({
        where: {
          supplierId: input.supplier_id,
          type: "SUPPLIER_RETURN"
        }
      }),
      import_prisma.default.returndoc.findMany({
        where: {
          supplierId: input.supplier_id,
          type: "SUPPLIER_RETURN"
        },
        skip,
        take: pageSize,
        orderBy: { returnDate: "desc" }
      })
    ]);
    return {
      total,
      list: list.map((r) => ({
        return_id: r.id,
        return_date: r.returnDate.toISOString(),
        return_code: r.returnCode,
        return_status: r.status,
        reason_category: r.reason,
        financial_impact: r.financialImpact.toNumber()
      }))
    };
  })
);
var getSupplierStatement = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const purchases = await import_prisma.default.materialpurchase.findMany({
      where: { supplierId: input.supplier_id },
      select: { purchaseDate: true, purchaseCode: true, totalAmount: true }
    });
    const payments = await import_prisma.default.supplierpayment.findMany({
      where: { supplierId: input.supplier_id },
      select: { paymentDate: true, paymentCode: true, amount: true, paymentMethod: true }
    });
    const returns = await import_prisma.default.returndoc.findMany({
      where: { supplierId: input.supplier_id, type: "SUPPLIER_RETURN", status: "PROCESSED" },
      select: { returnDate: true, returnCode: true, financialImpact: true }
    });
    const records = [];
    purchases.forEach((p) => {
      records.push({
        date: p.purchaseDate.toISOString(),
        type: "PURCHASE",
        code: p.purchaseCode,
        amount: p.totalAmount.toNumber(),
        description: "Material Purchase"
      });
    });
    payments.forEach((p) => {
      records.push({
        date: p.paymentDate.toISOString(),
        type: "PAYMENT",
        code: p.paymentCode,
        amount: p.amount.toNumber(),
        description: `Payment (${p.paymentMethod})`
      });
    });
    returns.forEach((r) => {
      records.push({
        date: r.returnDate.toISOString(),
        type: "RETURN",
        code: r.returnCode,
        amount: r.financialImpact.toNumber(),
        description: "Supplier Return"
      });
    });
    records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return { records };
  })
);
var getUnpaidPurchases = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const list = await import_prisma.default.materialpurchase.findMany({
      where: {
        supplierId: input.supplier_id,
        paymentStatus: { in: ["UNPAID", "PARTIALLY_PAID"] }
      },
      select: {
        id: true,
        purchaseCode: true,
        remainingAmount: true
      },
      orderBy: { purchaseDate: "asc" }
    });
    return {
      list: list.map((p) => ({
        purchase_id: p.id,
        purchase_code: p.purchaseCode,
        remaining_amount: p.remainingAmount.toNumber()
      }))
    };
  })
);
var recordSupplierPayment = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const supplier = await tx.supplier.findUnique({
        where: { id: input.supplier_id }
      });
      if (!supplier) throw new Error("Supplier not found");
      let purchase = null;
      if (input.purchase_id) {
        purchase = await tx.materialpurchase.findUnique({
          where: { id: input.purchase_id }
        });
        if (!purchase) throw new Error("Purchase order not found");
        if (purchase.supplierId !== input.supplier_id) throw new Error("Purchase order does not belong to this supplier");
        if (purchase.remainingAmount.toNumber() < input.amount) {
          throw new Error("Payment amount exceeds remaining amount of the purchase");
        }
      }
      const paymentCode = `SP-${Date.now()}`;
      const paymentDate = new Date(input.payment_date);
      const payment = await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: input.supplier_id,
          purchaseId: input.purchase_id || null,
          amount: input.amount,
          paymentMethod: input.payment_method.toUpperCase(),
          reference: input.reference || null,
          paymentDate,
          notes: input.notes || null,
          createdById: userId
        }
      });
      if (purchase) {
        const newPaidAmount = Number((purchase.paidAmount.toNumber() + input.amount).toFixed(2));
        const newRemaining = Number((purchase.totalAmount.toNumber() - newPaidAmount).toFixed(2));
        let newStatus = "PARTIALLY_PAID";
        if (newRemaining <= 0) newStatus = "FULLY_PAID";
        await tx.materialpurchase.update({
          where: { id: purchase.id },
          data: {
            paidAmount: newPaidAmount,
            remainingAmount: newRemaining,
            paymentStatus: newStatus
          }
        });
      }
      const newOutstanding = Number((supplier.outstandingBalance.toNumber() - input.amount).toFixed(2));
      await tx.supplier.update({
        where: { id: input.supplier_id },
        data: { outstandingBalance: newOutstanding }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "supplierpayment",
          entityId: payment.id,
          newValue: {
            amount: input.amount,
            supplierId: input.supplier_id,
            purchaseId: input.purchase_id || null
          }
        }
      });
      return { success: true, payment_id: payment.id };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getSupplierDetail,
  getSupplierPayments,
  getSupplierPurchases,
  getSupplierReturns,
  getSupplierStatement,
  getUnpaidPurchases,
  recordSupplierPayment
});
