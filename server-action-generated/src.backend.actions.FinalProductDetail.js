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

// src/backend/actions/FinalProductDetail.ts
var FinalProductDetail_exports = {};
__export(FinalProductDetail_exports, {
  getFinalProductMovements: () => getFinalProductMovements,
  getFinalProductProductionOrders: () => getFinalProductProductionOrders,
  getFinalProductProfile: () => getFinalProductProfile,
  getFinalProductReturnsHistory: () => getFinalProductReturnsHistory,
  getFinalProductSalesHistory: () => getFinalProductSalesHistory
});
module.exports = __toCommonJS(FinalProductDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const product = await import_prisma.default.finalproduct.findUnique({
      where: { id: input.product_id }
    });
    if (!product) {
      throw new Error("Product not found");
    }
    return {
      profile: {
        product_id: product.id,
        product_code: product.productCode,
        product_name: product.name,
        product_category: product.category,
        product_quantity: product.quantity.toNumber(),
        product_unit_price: product.unitPrice.toNumber(),
        product_total_value: product.totalValue.toNumber(),
        product_low_stock_threshold: product.lowStockThreshold.toNumber(),
        product_status: product.status
      }
    };
  })
);
var getFinalProductMovements = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.inventorymovement.count({
        where: { finalProductId: input.product_id }
      }),
      import_prisma.default.inventorymovement.findMany({
        where: { finalProductId: input.product_id },
        orderBy: { createdAt: "desc" },
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((record) => ({
        movement_id: record.id,
        movement_date: record.createdAt.toISOString(),
        movement_type: record.movementType,
        movement_quantity_change: record.quantity.toNumber(),
        movement_quantity_after: record.quantityAfter.toNumber(),
        source_id: record.sourceId,
        movement_notes: record.notes
      }))
    };
  })
);
var getFinalProductProductionOrders = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.productionorder.count({
        where: { productId: input.product_id }
      }),
      import_prisma.default.productionorder.findMany({
        where: { productId: input.product_id },
        orderBy: { createdAt: "desc" },
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((record) => ({
        production_order_id: record.id,
        production_code: record.productionCode,
        production_date: record.productionDate.toISOString(),
        planned_quantity: record.plannedQuantity.toNumber(),
        produced_quantity: record.producedQuantity.toNumber(),
        waste_quantity: record.wasteQuantity.toNumber(),
        production_status: record.status
      }))
    };
  })
);
var getFinalProductSalesHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.orderitem.count({
        where: { productId: input.product_id }
      }),
      import_prisma.default.orderitem.findMany({
        where: { productId: input.product_id },
        include: {
          order: {
            include: {
              customer: true
            }
          }
        },
        orderBy: { createdAt: "desc" },
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((record) => ({
        order_item_id: record.id,
        order_id: record.order.id,
        order_code: record.order.orderCode,
        customer_name: record.order.customer.name,
        order_date: record.order.orderDate.toISOString(),
        quantity_sold: record.quantity.toNumber(),
        unit_price: record.unitPrice.toNumber(),
        line_total: record.lineTotal.toNumber(),
        order_status: record.order.status
      }))
    };
  })
);
var getFinalProductReturnsHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const [total, records] = await import_prisma.default.$transaction([
      import_prisma.default.returndocitem.count({
        where: { finalProductId: input.product_id }
      }),
      import_prisma.default.returndocitem.findMany({
        where: { finalProductId: input.product_id },
        include: {
          returnDoc: true
        },
        orderBy: { createdAt: "desc" },
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((record) => ({
        return_item_id: record.id,
        return_id: record.returnDoc.id,
        return_code: record.returnDoc.returnCode,
        return_date: record.returnDoc.returnDate.toISOString(),
        return_type: record.returnDoc.type,
        quantity_returned: record.quantity.toNumber(),
        line_impact: record.lineImpact.toNumber(),
        return_status: record.returnDoc.status,
        return_reason: record.returnDoc.reason
      }))
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFinalProductMovements,
  getFinalProductProductionOrders,
  getFinalProductProfile,
  getFinalProductReturnsHistory,
  getFinalProductSalesHistory
});
