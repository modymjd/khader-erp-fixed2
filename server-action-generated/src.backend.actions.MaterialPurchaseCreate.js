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

// src/backend/actions/MaterialPurchaseCreate.ts
var MaterialPurchaseCreate_exports = {};
__export(MaterialPurchaseCreate_exports, {
  createMaterialPurchase: () => createMaterialPurchase,
  getRawMaterialOptions: () => getRawMaterialOptions,
  getSupplierOptions: () => getSupplierOptions
});
module.exports = __toCommonJS(MaterialPurchaseCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSupplierOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const suppliers = await import_prisma.default.supplier.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, name: true },
      orderBy: { name: "asc" }
    });
    return {
      list: suppliers.map((s) => ({
        supplier_id: s.id,
        supplier_name: s.name
      }))
    };
  })
);
var getRawMaterialOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const materials = await import_prisma.default.rawmaterial.findMany({
      select: { id: true, name: true, measurementUnit: true },
      orderBy: { name: "asc" }
    });
    return {
      list: materials.map((m) => ({
        raw_material_id: m.id,
        raw_material_name: m.name,
        measurement_unit: m.measurementUnit
      }))
    };
  })
);
var createMaterialPurchase = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.items || input.items.length === 0) {
      throw new Error("Purchase items cannot be empty");
    }
    return await import_prisma.default.$transaction(async (tx) => {
      const supplier = await tx.supplier.findUnique({
        where: { id: input.supplier_id }
      });
      if (!supplier || supplier.status !== "ACTIVE") {
        throw new Error("Supplier not found or is inactive");
      }
      let totalAmount = 0;
      for (const item of input.items) {
        if (item.quantity <= 0 || item.unit_price <= 0) {
          throw new Error("Quantity and Unit Price must be greater than 0");
        }
        totalAmount += item.quantity * item.unit_price;
      }
      const paidAmount = input.payment?.amount || 0;
      const remainingAmount = totalAmount - paidAmount;
      if (remainingAmount < 0) {
        throw new Error("Paid amount cannot exceed total amount");
      }
      let paymentStatus = "UNPAID";
      if (paidAmount === totalAmount && totalAmount > 0) {
        paymentStatus = "FULLY_PAID";
      } else if (paidAmount > 0) {
        paymentStatus = "PARTIALLY_PAID";
      }
      const purchaseCode = `PUR-${Date.now()}`;
      const purchaseDate = new Date(input.purchase_date);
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
            create: input.items.map((item) => ({
              rawMaterialId: item.raw_material_id,
              quantity: item.quantity,
              unitPrice: item.unit_price,
              lineTotal: item.quantity * item.unit_price
            }))
          }
        },
        include: { items: true }
      });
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
            itemType: "RAW_MATERIAL",
            movementType: "PURCHASE",
            rawMaterialId: rm.id,
            quantity: itemQtyNum,
            quantityBefore: qtyBeforeNum,
            quantityAfter: qtyAfterNum,
            sourceType: "MATERIAL_PURCHASE",
            sourceId: purchase.id,
            createdById: userId
          }
        });
        const lowStockThresholdNum = rm.lowStockThreshold.toNumber();
        if (qtyAfterNum < lowStockThresholdNum) {
          await tx.notification.create({
            data: {
              type: "LOW_STOCK",
              target: "BACKEND",
              title: "Low Stock Alert",
              message: `Raw material ${rm.name} remains below threshold after purchase.`,
              relatedType: "rawmaterial",
              relatedId: rm.id
            }
          });
        }
      }
      const balanceNum = supplier.outstandingBalance.toNumber();
      await tx.supplier.update({
        where: { id: supplier.id },
        data: {
          outstandingBalance: balanceNum + remainingAmount
        }
      });
      await tx.expense.create({
        data: {
          expenseCode: `EXP-${purchaseCode}`,
          category: "RAW_MATERIAL",
          description: `Material Purchase ${purchaseCode}`,
          amount: totalAmount,
          sourceType: "MATERIAL_PURCHASE",
          purchaseId: purchase.id,
          expenseDate: purchaseDate,
          createdById: userId
        }
      });
      if (paidAmount > 0 && input.payment) {
        const methodStr = input.payment.payment_method.toUpperCase();
        await tx.supplierpayment.create({
          data: {
            paymentCode: `SPAY-${Date.now()}`,
            supplierId: supplier.id,
            purchaseId: purchase.id,
            amount: paidAmount,
            paymentMethod: methodStr,
            reference: input.payment.reference || null,
            paymentDate: new Date(input.payment.payment_date),
            notes: input.payment.notes || null,
            createdById: userId
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "materialpurchase",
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createMaterialPurchase,
  getRawMaterialOptions,
  getSupplierOptions
});
