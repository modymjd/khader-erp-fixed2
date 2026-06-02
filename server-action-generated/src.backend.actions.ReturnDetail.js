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

// src/backend/actions/ReturnDetail.ts
var ReturnDetail_exports = {};
__export(ReturnDetail_exports, {
  cancelReturn: () => cancelReturn,
  getReturnDetail: () => getReturnDetail,
  processReturn: () => processReturn
});
module.exports = __toCommonJS(ReturnDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getReturnDetail = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.SALES_MANAGER,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async (input) => {
    const doc = await import_prisma.default.returndoc.findUnique({
      where: { id: input.id },
      include: {
        order: { select: { orderCode: true } },
        purchase: { select: { purchaseCode: true } },
        customer: { select: { name: true } },
        supplier: { select: { name: true } },
        createdBy: { select: { fullName: true } },
        items: {
          include: {
            rawMaterial: { select: { materialCode: true, name: true } },
            finalProduct: { select: { productCode: true, name: true } }
          }
        }
      }
    });
    if (!doc) {
      throw new Error("Return document not found");
    }
    return {
      id: doc.id,
      return_code: doc.returnCode,
      type: doc.type,
      status: doc.status,
      return_date: doc.returnDate.toISOString(),
      financial_impact: doc.financialImpact.toNumber(),
      reason: doc.reason,
      notes: doc.notes,
      order_id: doc.orderId,
      order_code: doc.order?.orderCode ?? null,
      purchase_id: doc.purchaseId,
      purchase_code: doc.purchase?.purchaseCode ?? null,
      customer_id: doc.customerId,
      customer_name: doc.customer?.name ?? null,
      supplier_id: doc.supplierId,
      supplier_name: doc.supplier?.name ?? null,
      created_by_id: doc.createdById,
      created_by_name: doc.createdBy?.fullName ?? null,
      created_at: doc.createdAt.toISOString(),
      updated_at: doc.updatedAt.toISOString(),
      items: doc.items.map((item) => ({
        id: item.id,
        item_type: item.itemType,
        raw_material_id: item.rawMaterialId,
        final_product_id: item.finalProductId,
        item_code: item.rawMaterial?.materialCode ?? item.finalProduct?.productCode ?? null,
        item_name: item.rawMaterial?.name ?? item.finalProduct?.name ?? null,
        source_line_id: item.orderItemId,
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        line_impact: item.lineImpact.toNumber()
      }))
    };
  })
);
var processReturn = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.SALES_MANAGER,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const doc = await tx.returndoc.findUnique({
        where: { id: input.id },
        include: { items: true }
      });
      if (!doc) {
        throw new Error("Return document not found");
      }
      if (doc.status !== "DRAFT") {
        throw new Error("Only DRAFT returns can be processed");
      }
      const financialImpact = doc.financialImpact.toNumber();
      if (doc.type === "CUSTOMER_RETURN") {
        if (!doc.orderId || !doc.customerId) {
          throw new Error("Customer return must be linked to an order and customer");
        }
        for (const item of doc.items) {
          if (!item.finalProductId) continue;
          const product = await tx.finalproduct.findUnique({ where: { id: item.finalProductId } });
          if (!product) continue;
          const qtyBefore = product.quantity.toNumber();
          const qtyAdded = item.quantity.toNumber();
          const qtyAfter = qtyBefore + qtyAdded;
          await tx.finalproduct.update({
            where: { id: product.id },
            data: { quantity: qtyAfter, totalValue: qtyAfter * product.unitPrice.toNumber() }
          });
          await tx.inventorymovement.create({
            data: {
              itemType: "FINAL_PRODUCT",
              movementType: "CUSTOMER_RETURN",
              finalProductId: product.id,
              quantity: qtyAdded,
              quantityBefore: qtyBefore,
              quantityAfter: qtyAfter,
              sourceType: "CUSTOMER_RETURN",
              sourceId: doc.id,
              createdById: userId
            }
          });
        }
        const order = await tx.salesorder.findUnique({ where: { id: doc.orderId } });
        if (order) {
          const newOrderTotal = Math.max(0, order.totalAmount.toNumber() - financialImpact);
          const newOrderRemaining = Math.max(0, newOrderTotal - order.paidAmount.toNumber());
          let paymentStatus = "UNPAID";
          if (newOrderRemaining === 0 && newOrderTotal > 0) paymentStatus = "FULLY_PAID";
          else if (order.paidAmount.toNumber() > 0 && newOrderRemaining > 0) paymentStatus = "PARTIALLY_PAID";
          await tx.salesorder.update({
            where: { id: order.id },
            data: {
              totalAmount: newOrderTotal,
              remainingAmount: newOrderRemaining,
              paymentStatus
            }
          });
        }
        const customer = await tx.customer.findUnique({ where: { id: doc.customerId } });
        if (customer) {
          const newSalesValue = Math.max(0, customer.totalSalesValue.toNumber() - financialImpact);
          const newRemaining = Math.max(0, customer.remainingBalance.toNumber() - financialImpact);
          let paymentStatus = "UNPAID";
          if (newRemaining <= 0 && newSalesValue > 0) paymentStatus = "FULLY_PAID";
          else if (customer.totalPaid.toNumber() > 0 && newRemaining > 0) paymentStatus = "PARTIALLY_PAID";
          await tx.customer.update({
            where: { id: customer.id },
            data: {
              totalSalesValue: newSalesValue,
              remainingBalance: newRemaining,
              paymentStatus
            }
          });
        }
      } else if (doc.type === "SUPPLIER_RETURN") {
        if (!doc.purchaseId || !doc.supplierId) {
          throw new Error("Supplier return must be linked to a purchase and supplier");
        }
        for (const item of doc.items) {
          if (!item.rawMaterialId) continue;
          const material = await tx.rawmaterial.findUnique({ where: { id: item.rawMaterialId } });
          if (!material) continue;
          const qtyBefore = material.quantity.toNumber();
          const qtyReduced = item.quantity.toNumber();
          const qtyAfter = qtyBefore - qtyReduced;
          if (qtyAfter < 0) {
            throw new Error(`Insufficient stock for material ${material.materialCode} to process supplier return`);
          }
          await tx.rawmaterial.update({
            where: { id: material.id },
            data: { quantity: qtyAfter, totalValue: qtyAfter * material.unitPrice.toNumber() }
          });
          await tx.inventorymovement.create({
            data: {
              itemType: "RAW_MATERIAL",
              movementType: "SUPPLIER_RETURN",
              rawMaterialId: material.id,
              quantity: qtyReduced,
              quantityBefore: qtyBefore,
              quantityAfter: qtyAfter,
              sourceType: "SUPPLIER_RETURN",
              sourceId: doc.id,
              createdById: userId
            }
          });
        }
        const purchase = await tx.materialpurchase.findUnique({ where: { id: doc.purchaseId } });
        if (purchase) {
          const newPurchaseTotal = Math.max(0, purchase.totalAmount.toNumber() - financialImpact);
          const newPurchaseRemaining = Math.max(0, newPurchaseTotal - purchase.paidAmount.toNumber());
          let paymentStatus = "UNPAID";
          if (newPurchaseRemaining === 0 && newPurchaseTotal > 0) paymentStatus = "FULLY_PAID";
          else if (purchase.paidAmount.toNumber() > 0 && newPurchaseRemaining > 0) paymentStatus = "PARTIALLY_PAID";
          await tx.materialpurchase.update({
            where: { id: purchase.id },
            data: {
              totalAmount: newPurchaseTotal,
              remainingAmount: newPurchaseRemaining,
              paymentStatus
            }
          });
        }
        const supplier = await tx.supplier.findUnique({ where: { id: doc.supplierId } });
        if (supplier) {
          const newOutstanding = Math.max(0, supplier.outstandingBalance.toNumber() - financialImpact);
          await tx.supplier.update({
            where: { id: supplier.id },
            data: { outstandingBalance: newOutstanding }
          });
        }
      } else if (doc.type === "INTERNAL_RETURN") {
        for (const item of doc.items) {
          const qtyLost = item.quantity.toNumber();
          const costImpact = item.lineImpact.toNumber();
          if (item.itemType === "RAW_MATERIAL" && item.rawMaterialId) {
            const material = await tx.rawmaterial.findUnique({ where: { id: item.rawMaterialId } });
            if (!material) continue;
            const qtyBefore = material.quantity.toNumber();
            const qtyAfter = qtyBefore - qtyLost;
            if (qtyAfter < 0) throw new Error(`Insufficient stock for material to process internal return`);
            await tx.rawmaterial.update({
              where: { id: material.id },
              data: { quantity: qtyAfter, totalValue: qtyAfter * material.unitPrice.toNumber() }
            });
            const damagedRecord = await tx.damagedinventory.create({
              data: {
                damageCode: `DMG-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
                itemType: "RAW_MATERIAL",
                rawMaterialId: material.id,
                quantityLost: qtyLost,
                costImpact,
                reason: doc.reason,
                damageDate: doc.returnDate,
                createdById: userId
              }
            });
            await tx.inventorymovement.create({
              data: {
                itemType: "RAW_MATERIAL",
                movementType: "DAMAGE",
                rawMaterialId: material.id,
                quantity: qtyLost,
                quantityBefore: qtyBefore,
                quantityAfter: qtyAfter,
                sourceType: "DAMAGE",
                sourceId: damagedRecord.id,
                createdById: userId
              }
            });
          } else if (item.itemType === "FINAL_PRODUCT" && item.finalProductId) {
            const product = await tx.finalproduct.findUnique({ where: { id: item.finalProductId } });
            if (!product) continue;
            const qtyBefore = product.quantity.toNumber();
            const qtyAfter = qtyBefore - qtyLost;
            if (qtyAfter < 0) throw new Error(`Insufficient stock for product to process internal return`);
            await tx.finalproduct.update({
              where: { id: product.id },
              data: { quantity: qtyAfter, totalValue: qtyAfter * product.unitPrice.toNumber() }
            });
            const damagedRecord = await tx.damagedinventory.create({
              data: {
                damageCode: `DMG-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
                itemType: "FINAL_PRODUCT",
                finalProductId: product.id,
                quantityLost: qtyLost,
                costImpact,
                reason: doc.reason,
                damageDate: doc.returnDate,
                createdById: userId
              }
            });
            await tx.inventorymovement.create({
              data: {
                itemType: "FINAL_PRODUCT",
                movementType: "DAMAGE",
                finalProductId: product.id,
                quantity: qtyLost,
                quantityBefore: qtyBefore,
                quantityAfter: qtyAfter,
                sourceType: "DAMAGE",
                sourceId: damagedRecord.id,
                createdById: userId
              }
            });
          }
        }
      }
      await tx.returndoc.update({
        where: { id: input.id },
        data: { status: "PROCESSED" }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "returndoc",
          entityId: input.id,
          oldValue: { status: "DRAFT" },
          newValue: { status: "PROCESSED" }
        }
      });
    });
    return { success: true };
  })
);
var cancelReturn = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.SALES_MANAGER,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const doc = await tx.returndoc.findUnique({
        where: { id: input.id }
      });
      if (!doc) {
        throw new Error("Return document not found");
      }
      if (doc.status !== "DRAFT") {
        throw new Error("Only DRAFT returns can be cancelled");
      }
      await tx.returndoc.update({
        where: { id: input.id },
        data: { status: "CANCELLED" }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "returndoc",
          entityId: input.id,
          oldValue: { status: "DRAFT" },
          newValue: { status: "CANCELLED" }
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  cancelReturn,
  getReturnDetail,
  processReturn
});
