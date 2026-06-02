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

// src/backend/actions/FinalProductEdit.ts
var FinalProductEdit_exports = {};
__export(FinalProductEdit_exports, {
  getFinalProductForEdit: () => getFinalProductForEdit,
  updateFinalProduct: () => updateFinalProduct
});
module.exports = __toCommonJS(FinalProductEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductForEdit = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const product = await import_prisma.default.finalproduct.findUnique({
      where: { id: input.finalproduct_id }
    });
    if (!product) {
      throw new Error("Product not found");
    }
    return {
      product: {
        finalproduct_id: product.id,
        finalproduct_productCode: product.productCode,
        finalproduct_name: product.name,
        finalproduct_category: product.category,
        finalproduct_unitPrice: product.unitPrice.toNumber(),
        finalproduct_lowStockThreshold: product.lowStockThreshold.toNumber(),
        finalproduct_status: product.status,
        finalproduct_quantity: product.quantity.toNumber(),
        finalproduct_totalValue: product.totalValue.toNumber(),
        finalproduct_updatedAt: product.updatedAt.toISOString()
      }
    };
  })
);
var updateFinalProduct = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const existingProduct = await import_prisma.default.finalproduct.findUnique({
      where: { id: input.finalproduct_id }
    });
    if (!existingProduct) {
      throw new Error("Product not found");
    }
    if (existingProduct.status === "DISCONTINUED" && input.finalproduct_status !== "DISCONTINUED") {
      throw new Error("Discontinued products cannot be reactivated");
    }
    if (existingProduct.productCode !== input.finalproduct_productCode) {
      const codeExists = await import_prisma.default.finalproduct.findUnique({
        where: { productCode: input.finalproduct_productCode }
      });
      if (codeExists) {
        throw new Error("Product code already exists");
      }
    }
    const currentQuantity = existingProduct.quantity.toNumber();
    const newTotalValue = currentQuantity * input.finalproduct_unitPrice;
    const oldValueJson = {
      productCode: existingProduct.productCode,
      name: existingProduct.name,
      category: existingProduct.category,
      unitPrice: existingProduct.unitPrice.toNumber(),
      lowStockThreshold: existingProduct.lowStockThreshold.toNumber(),
      status: existingProduct.status
    };
    const newValueJson = {
      productCode: input.finalproduct_productCode,
      name: input.finalproduct_name,
      category: input.finalproduct_category,
      unitPrice: input.finalproduct_unitPrice,
      lowStockThreshold: input.finalproduct_lowStockThreshold,
      status: input.finalproduct_status
    };
    await import_prisma.default.$transaction(async (tx) => {
      await tx.finalproduct.update({
        where: { id: input.finalproduct_id },
        data: {
          productCode: input.finalproduct_productCode,
          name: input.finalproduct_name,
          category: input.finalproduct_category ?? null,
          unitPrice: input.finalproduct_unitPrice,
          totalValue: newTotalValue,
          lowStockThreshold: input.finalproduct_lowStockThreshold,
          status: input.finalproduct_status
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "finalproduct",
          entityId: input.finalproduct_id,
          oldValue: oldValueJson,
          newValue: newValueJson
        }
      });
      if (currentQuantity < input.finalproduct_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `Final product ${input.finalproduct_name} is below the low stock threshold.`,
            relatedType: "finalproduct",
            relatedId: input.finalproduct_id
          }
        });
      }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFinalProductForEdit,
  updateFinalProduct
});
