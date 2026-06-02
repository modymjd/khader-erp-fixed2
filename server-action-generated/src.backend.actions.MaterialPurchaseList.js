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

// src/backend/actions/MaterialPurchaseList.ts
var MaterialPurchaseList_exports = {};
__export(MaterialPurchaseList_exports, {
  getMaterialPurchaseList: () => getMaterialPurchaseList,
  getSupplierOptions: () => getSupplierOptions,
  recordPurchasePayment: () => recordPurchasePayment
});
module.exports = __toCommonJS(MaterialPurchaseList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSupplierOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const suppliers = await import_prisma.default.supplier.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        name: true,
        supplierCode: true
      },
      orderBy: { name: "asc" }
    });
    return suppliers.map((s) => ({
      id: s.id,
      name: s.name,
      code: s.supplierCode
    }));
  })
);
var getMaterialPurchaseList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const where = {};
    if (input.keyword) {
      where.OR = [
        { purchaseCode: { contains: input.keyword } },
        { id: { contains: input.keyword } }
      ];
    }
    if (input.supplierId) {
      where.supplierId = input.supplierId;
    }
    if (input.viewTab === "RECENT") {
      const thirtyDaysAgo = /* @__PURE__ */ new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      where.purchaseDate = { gte: thirtyDaysAgo };
    }
    if (input.startDate || input.endDate) {
      where.purchaseDate = where.purchaseDate || {};
      if (input.startDate) {
        where.purchaseDate.gte = new Date(input.startDate);
      }
      if (input.endDate) {
        where.purchaseDate.lte = new Date(input.endDate);
      }
    }
    const statuses = input.paymentStatus || [];
    let finalStatuses = statuses;
    if (input.viewTab === "PENDING") {
      const pendingStatuses = ["UNPAID", "PARTIALLY_PAID"];
      if (statuses.length > 0) {
        finalStatuses = statuses.filter((s) => pendingStatuses.includes(s));
      } else {
        finalStatuses = pendingStatuses;
      }
    }
    if (finalStatuses.length > 0) {
      where.paymentStatus = {
        in: finalStatuses
      };
    }
    const kpiAggr = await import_prisma.default.materialpurchase.aggregate({
      where,
      _count: { id: true },
      _sum: {
        totalAmount: true,
        remainingAmount: true
      }
    });
    const total = kpiAggr._count.id;
    const kpis = {
      totalPurchaseVolume: total,
      totalSpendAmount: kpiAggr._sum.totalAmount ? kpiAggr._sum.totalAmount.toNumber() : 0,
      outstandingBalance: kpiAggr._sum.remainingAmount ? kpiAggr._sum.remainingAmount.toNumber() : 0
    };
    const page = input.page ?? 1;
    const pageSize = input.pageSize ?? 20;
    const skip = (page - 1) * pageSize;
    const list = await import_prisma.default.materialpurchase.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { purchaseDate: "desc" },
      select: {
        id: true,
        purchaseCode: true,
        purchaseDate: true,
        totalAmount: true,
        paidAmount: true,
        remainingAmount: true,
        paymentStatus: true,
        supplier: {
          select: {
            id: true,
            name: true,
            supplierCode: true
          }
        },
        _count: {
          select: { items: true }
        }
      }
    });
    const formattedList = list.map((item) => ({
      purchaseId: item.id,
      purchaseCode: item.purchaseCode,
      supplierId: item.supplier.id,
      supplierName: item.supplier.name,
      supplierCode: item.supplier.supplierCode,
      purchaseDate: item.purchaseDate.toISOString(),
      itemsCount: item._count.items,
      totalAmount: item.totalAmount.toNumber(),
      paidAmount: item.paidAmount.toNumber(),
      remainingAmount: item.remainingAmount.toNumber(),
      paymentStatus: item.paymentStatus
    }));
    return {
      list: formattedList,
      total,
      kpis
    };
  })
);
var recordPurchasePayment = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.amount <= 0) {
      throw new Error("Payment amount must be greater than zero.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const purchase = await tx.materialpurchase.findUnique({
        where: { id: input.purchaseId }
      });
      if (!purchase) {
        throw new Error("Purchase record not found.");
      }
      const amountNumber = Number(input.amount);
      const currentPaid = purchase.paidAmount.toNumber();
      const currentRemaining = purchase.remainingAmount.toNumber();
      if (amountNumber > currentRemaining) {
        throw new Error("Payment amount cannot exceed remaining amount.");
      }
      const newPaid = currentPaid + amountNumber;
      const newRemaining = currentRemaining - amountNumber;
      let newStatus = "UNPAID";
      if (newRemaining <= 0) {
        newStatus = "FULLY_PAID";
      } else if (newPaid > 0) {
        newStatus = "PARTIALLY_PAID";
      }
      const paymentCode = `SPY-${Date.now()}`;
      await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: purchase.supplierId,
          purchaseId: purchase.id,
          amount: amountNumber,
          paymentMethod: input.paymentMethod,
          paymentDate: new Date(input.paymentDate),
          reference: input.reference,
          notes: input.notes,
          createdById: userId
        }
      });
      await tx.materialpurchase.update({
        where: { id: purchase.id },
        data: {
          paidAmount: newPaid,
          remainingAmount: newRemaining,
          paymentStatus: newStatus
        }
      });
      await tx.supplier.update({
        where: { id: purchase.supplierId },
        data: {
          outstandingBalance: { decrement: amountNumber }
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "materialpurchase",
          entityId: purchase.id,
          userId,
          newValue: {
            event: "RECORD_PAYMENT",
            amount: amountNumber,
            paymentMethod: input.paymentMethod,
            newStatus
          }
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getMaterialPurchaseList,
  getSupplierOptions,
  recordPurchasePayment
});
