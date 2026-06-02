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

// src/backend/actions/FinalProductCreate.ts
var FinalProductCreate_exports = {};
__export(FinalProductCreate_exports, {
  createFinalProduct: () => createFinalProduct,
  getFinalProductCategories: () => getFinalProductCategories
});
module.exports = __toCommonJS(FinalProductCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductCategories = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async () => {
    const items = await import_prisma.default.finalproduct.findMany({
      select: { category: true },
      distinct: ["category"],
      where: {
        category: { not: null }
      }
    });
    return {
      categories: items.map((item) => item.category).filter((c) => c.trim().length > 0)
    };
  })
);
var createFinalProduct = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const productCode = input.finalproduct_code?.trim() || `FP-${Date.now()}`;
    const result = await import_prisma.default.$transaction(async (tx) => {
      const existingProduct = await tx.finalproduct.findUnique({
        where: { productCode }
      });
      if (existingProduct) {
        throw new Error("Product code already exists. Please choose a different code or leave it blank to auto-generate.");
      }
      const totalValue = input.finalproduct_openingQuantity * input.finalproduct_unitPrice;
      const product = await tx.finalproduct.create({
        data: {
          productCode,
          name: input.finalproduct_name,
          category: input.finalproduct_category || null,
          quantity: input.finalproduct_openingQuantity,
          unitPrice: input.finalproduct_unitPrice,
          totalValue,
          lowStockThreshold: input.finalproduct_lowStockThreshold,
          status: input.finalproduct_status
        }
      });
      if (input.finalproduct_openingQuantity > 0) {
        await tx.inventorymovement.create({
          data: {
            itemType: "FINAL_PRODUCT",
            movementType: "OPENING_BALANCE",
            finalProductId: product.id,
            quantity: input.finalproduct_openingQuantity,
            quantityBefore: 0,
            quantityAfter: input.finalproduct_openingQuantity,
            sourceType: "OPENING_BALANCE",
            sourceId: product.id,
            createdById: userId
          }
        });
      }
      if (input.finalproduct_openingQuantity < input.finalproduct_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert: Initialization",
            message: `The initial quantity for final product "${product.name}" is below the configured low-stock threshold.`,
            relatedType: "LOW_STOCK",
            relatedId: product.id
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "finalproduct",
          entityId: product.id,
          newValue: {
            productCode: product.productCode,
            name: product.name,
            category: product.category,
            quantity: input.finalproduct_openingQuantity,
            unitPrice: input.finalproduct_unitPrice,
            totalValue,
            lowStockThreshold: input.finalproduct_lowStockThreshold,
            status: product.status
          }
        }
      });
      return product;
    });
    return { finalproduct_id: result.id };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createFinalProduct,
  getFinalProductCategories
});
