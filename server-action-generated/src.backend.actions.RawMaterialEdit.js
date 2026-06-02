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

// src/backend/actions/RawMaterialEdit.ts
var RawMaterialEdit_exports = {};
__export(RawMaterialEdit_exports, {
  getActiveSuppliers: () => getActiveSuppliers,
  getRawMaterialEditDetail: () => getRawMaterialEditDetail,
  updateRawMaterial: () => updateRawMaterial
});
module.exports = __toCommonJS(RawMaterialEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getRawMaterialEditDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const rawMaterial = await import_prisma.default.rawmaterial.findUnique({
      where: { id: input.id },
      select: {
        id: true,
        materialCode: true,
        name: true,
        materialType: true,
        measurementUnit: true,
        quantity: true,
        unitPrice: true,
        totalValue: true,
        lowStockThreshold: true,
        supplierId: true,
        lastPurchaseDate: true
      }
    });
    if (!rawMaterial) {
      throw new Error("Raw material not found.");
    }
    return {
      detail: {
        id: rawMaterial.id,
        materialCode: rawMaterial.materialCode,
        name: rawMaterial.name,
        materialType: rawMaterial.materialType,
        measurementUnit: rawMaterial.measurementUnit,
        quantity: rawMaterial.quantity.toNumber(),
        unitPrice: rawMaterial.unitPrice.toNumber(),
        totalValue: rawMaterial.totalValue.toNumber(),
        lowStockThreshold: rawMaterial.lowStockThreshold.toNumber(),
        supplierId: rawMaterial.supplierId,
        lastPurchaseDate: rawMaterial.lastPurchaseDate ? rawMaterial.lastPurchaseDate.toISOString() : null
      }
    };
  })
);
var getActiveSuppliers = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const suppliers = await import_prisma.default.supplier.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        name: true
      },
      orderBy: {
        name: "asc"
      }
    });
    return {
      list: suppliers.map((s) => ({
        id: s.id,
        name: s.name
      }))
    };
  })
);
var updateRawMaterial = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const current = await tx.rawmaterial.findUnique({
        where: { id: input.id }
      });
      if (!current) {
        throw new Error("Raw material not found.");
      }
      const currentQuantity = current.quantity.toNumber();
      const currentThreshold = current.lowStockThreshold.toNumber();
      const newTotalValue = currentQuantity * input.unitPrice;
      const updated = await tx.rawmaterial.update({
        where: { id: input.id },
        data: {
          name: input.name,
          materialType: input.materialType,
          measurementUnit: input.measurementUnit,
          unitPrice: input.unitPrice,
          totalValue: newTotalValue,
          lowStockThreshold: input.lowStockThreshold,
          supplierId: input.supplierId
        }
      });
      const wasLowStock = currentQuantity < currentThreshold;
      const isNowLowStock = currentQuantity < input.lowStockThreshold;
      if (!wasLowStock && isNowLowStock) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `Raw material ${current.materialCode} (${updated.name}) has dropped below the newly set threshold.`,
            relatedType: "rawmaterial",
            relatedId: current.id,
            readStatus: "UNREAD"
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "rawmaterial",
          entityId: current.id,
          oldValue: {
            name: current.name,
            materialType: current.materialType,
            measurementUnit: current.measurementUnit,
            unitPrice: current.unitPrice.toNumber(),
            totalValue: current.totalValue.toNumber(),
            lowStockThreshold: currentThreshold,
            supplierId: current.supplierId
          },
          newValue: {
            name: updated.name,
            materialType: updated.materialType,
            measurementUnit: updated.measurementUnit,
            unitPrice: updated.unitPrice.toNumber(),
            totalValue: updated.totalValue.toNumber(),
            lowStockThreshold: updated.lowStockThreshold.toNumber(),
            supplierId: updated.supplierId
          }
        }
      });
      return { success: true };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getActiveSuppliers,
  getRawMaterialEditDetail,
  updateRawMaterial
});
