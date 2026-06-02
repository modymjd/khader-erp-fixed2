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

// src/backend/actions/ReturnCreate.ts
var ReturnCreate_exports = {};
__export(ReturnCreate_exports, {
  createReturnDocDraft: () => createReturnDocDraft,
  getMaterialPurchaseReturnContext: () => getMaterialPurchaseReturnContext,
  getSalesOrderReturnContext: () => getSalesOrderReturnContext,
  searchInventoryItems: () => searchInventoryItems,
  searchMaterialPurchases: () => searchMaterialPurchases,
  searchSalesOrders: () => searchSalesOrders
});
module.exports = __toCommonJS(ReturnCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var searchSalesOrders = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (keyword) => {
    const orders = await import_prisma.default.salesorder.findMany({
      where: {
        status: { in: ["DELIVERED", "COMPLETED", "RETURNED"] },
        // 领域约束：已发货后方可退货
        ...keyword ? { orderCode: { contains: keyword } } : {}
      },
      take: 20,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        orderCode: true,
        customer: {
          select: {
            name: true,
            remainingBalance: true
          }
        }
      }
    });
    return orders.map((o) => ({
      order_id: o.id,
      order_code: o.orderCode,
      customer_name: o.customer.name,
      customer_balance: o.customer.remainingBalance.toNumber()
    }));
  })
);
var searchMaterialPurchases = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (keyword) => {
    const purchases = await import_prisma.default.materialpurchase.findMany({
      where: keyword ? { purchaseCode: { contains: keyword } } : {},
      take: 20,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        purchaseCode: true,
        supplier: {
          select: {
            name: true,
            outstandingBalance: true
          }
        }
      }
    });
    return purchases.map((p) => ({
      purchase_id: p.id,
      purchase_code: p.purchaseCode,
      supplier_name: p.supplier.name,
      supplier_balance: p.supplier.outstandingBalance.toNumber()
    }));
  })
);
var searchInventoryItems = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (keyword) => {
    const [raw, fp] = await Promise.all([
      import_prisma.default.rawmaterial.findMany({
        where: keyword ? { name: { contains: keyword } } : {},
        take: 10,
        select: { id: true, name: true, quantity: true, unitPrice: true }
      }),
      import_prisma.default.finalproduct.findMany({
        where: keyword ? { name: { contains: keyword } } : {},
        take: 10,
        select: { id: true, name: true, quantity: true, unitPrice: true }
      })
    ]);
    return [
      ...raw.map((r) => ({
        item_id: r.id,
        item_type: "RAW_MATERIAL",
        item_name: r.name,
        current_quantity: r.quantity.toNumber(),
        unit_price: r.unitPrice.toNumber()
      })),
      ...fp.map((f) => ({
        item_id: f.id,
        item_type: "FINAL_PRODUCT",
        item_name: f.name,
        current_quantity: f.quantity.toNumber(),
        unit_price: f.unitPrice.toNumber()
      }))
    ];
  })
);
var getSalesOrderReturnContext = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (orderId) => {
    const order = await import_prisma.default.salesorder.findUnique({
      where: { id: orderId },
      include: {
        customer: true,
        items: {
          include: { product: true }
        },
        returns: {
          where: { status: { not: "CANCELLED" } },
          include: { items: true }
        }
      }
    });
    if (!order) {
      throw new Error("Sales order not found");
    }
    const returnedMap = {};
    order.returns.forEach((r) => {
      r.items.forEach((ri) => {
        if (ri.orderItemId) {
          returnedMap[ri.orderItemId] = (returnedMap[ri.orderItemId] || 0) + ri.quantity.toNumber();
        }
      });
    });
    return {
      customer_id: order.customerId,
      customer_name: order.customer.name,
      customer_balance: order.customer.remainingBalance.toNumber(),
      items: order.items.map((i) => {
        const returnedCount = returnedMap[i.id] || 0;
        const maxReturnable = Math.max(0, i.quantity.toNumber() - returnedCount);
        return {
          order_item_id: i.id,
          item_type: "FINAL_PRODUCT",
          final_product_id: i.productId,
          item_name: i.product.name,
          original_quantity: i.quantity.toNumber(),
          max_returnable_quantity: maxReturnable,
          unit_price: i.unitPrice.toNumber()
        };
      })
    };
  })
);
var getMaterialPurchaseReturnContext = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (purchaseId) => {
    const purchase = await import_prisma.default.materialpurchase.findUnique({
      where: { id: purchaseId },
      include: {
        supplier: true,
        items: {
          include: { rawMaterial: true }
        },
        returns: {
          where: { status: { not: "CANCELLED" } },
          include: { items: true }
        }
      }
    });
    if (!purchase) {
      throw new Error("Purchase order not found");
    }
    const returnedMap = {};
    purchase.returns.forEach((r) => {
      r.items.forEach((ri) => {
        if (ri.rawMaterialId) {
          returnedMap[ri.rawMaterialId] = (returnedMap[ri.rawMaterialId] || 0) + ri.quantity.toNumber();
        }
      });
    });
    return {
      supplier_id: purchase.supplierId,
      supplier_name: purchase.supplier.name,
      supplier_balance: purchase.supplier.outstandingBalance.toNumber(),
      items: purchase.items.map((i) => {
        const returnedCount = returnedMap[i.rawMaterialId] || 0;
        const maxReturnable = Math.max(0, i.quantity.toNumber() - returnedCount);
        return {
          item_type: "RAW_MATERIAL",
          raw_material_id: i.rawMaterialId,
          item_name: i.rawMaterial.name,
          original_quantity: i.quantity.toNumber(),
          max_returnable_quantity: maxReturnable,
          unit_price: i.unitPrice.toNumber()
        };
      })
    };
  })
);
var createReturnDocDraft = (0, import_action_utils.requireAuth)()(
  (0, import_action_utils.withResult)(async (input) => {
    const { role, userId } = (0, import_action_utils.getAuthContext)();
    if (input.type === "CUSTOMER_RETURN" && ![import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER].includes(role)) {
      throw new Error("Insufficient permissions for processing customer returns");
    }
    if (["SUPPLIER_RETURN", "INTERNAL_RETURN"].includes(input.type) && ![import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER].includes(role)) {
      throw new Error("Insufficient permissions for processing supplier or internal returns");
    }
    if (!input.items || input.items.length === 0) {
      throw new Error("At least one return item must be provided");
    }
    let customerId = void 0;
    let supplierId = void 0;
    if (input.type === "CUSTOMER_RETURN") {
      if (!input.order_id) throw new Error("A valid sales order is required for customer returns");
      const order = await import_prisma.default.salesorder.findUnique({ where: { id: input.order_id }, select: { customerId: true } });
      if (!order) throw new Error("Sales order not found");
      customerId = order.customerId;
    } else if (input.type === "SUPPLIER_RETURN") {
      if (!input.purchase_id) throw new Error("A valid purchase document is required for supplier returns");
      const purchase = await import_prisma.default.materialpurchase.findUnique({ where: { id: input.purchase_id }, select: { supplierId: true } });
      if (!purchase) throw new Error("Material purchase not found");
      supplierId = purchase.supplierId;
    }
    let totalImpact = 0;
    input.items.forEach((item) => {
      totalImpact += item.return_quantity * item.unit_price;
    });
    const returnCode = `RTN-${Date.now()}`;
    const lineReasonsContext = input.items.map((i) => {
      const idRef = i.raw_material_id || i.final_product_id || i.order_item_id || "UNKNOWN";
      return `[Item ${idRef}]: ${i.return_reason}`;
    }).join("; ");
    const aggregatedNotes = input.internal_notes ? `${input.internal_notes}

Line Reasons Audit: ${lineReasonsContext}` : `Line Reasons Audit: ${lineReasonsContext}`;
    const docId = await import_prisma.default.$transaction(async (tx) => {
      const returnDoc = await tx.returndoc.create({
        data: {
          returnCode,
          type: input.type,
          status: "DRAFT",
          // 页面需求约定
          orderId: input.type === "CUSTOMER_RETURN" ? input.order_id : null,
          purchaseId: input.type === "SUPPLIER_RETURN" ? input.purchase_id : null,
          customerId,
          supplierId,
          returnDate: new Date(input.return_date),
          financialImpact: totalImpact,
          reason: input.global_reason,
          notes: aggregatedNotes,
          createdById: userId,
          items: {
            create: input.items.map((item) => ({
              itemType: item.item_type,
              orderItemId: item.order_item_id,
              rawMaterialId: item.raw_material_id,
              finalProductId: item.final_product_id,
              quantity: item.return_quantity,
              unitPrice: item.unit_price,
              lineImpact: item.return_quantity * item.unit_price
            }))
          }
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "returndoc",
          entityId: returnDoc.id,
          userId,
          newValue: {
            returnCode,
            type: input.type,
            status: "DRAFT",
            financialImpact: totalImpact,
            itemCount: input.items.length
          }
        }
      });
      return returnDoc.id;
    });
    return { return_doc_id: docId };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createReturnDocDraft,
  getMaterialPurchaseReturnContext,
  getSalesOrderReturnContext,
  searchInventoryItems,
  searchMaterialPurchases,
  searchSalesOrders
});
