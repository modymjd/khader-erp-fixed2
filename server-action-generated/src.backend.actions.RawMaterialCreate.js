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

// src/backend/actions/RawMaterialCreate.ts
var RawMaterialCreate_exports = {};
__export(RawMaterialCreate_exports, {
  createRawMaterial: () => createRawMaterial,
  getMaterialTypesForSelect: () => getMaterialTypesForSelect,
  getMeasurementUnitsForSelect: () => getMeasurementUnitsForSelect,
  getSupplierSnapshot: () => getSupplierSnapshot,
  getSuppliersForSelect: () => getSuppliersForSelect
});
module.exports = __toCommonJS(RawMaterialCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSuppliersForSelect = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const suppliers = await import_prisma.default.supplier.findMany({
      where: {
        status: "ACTIVE",
        ...input.keyword ? {
          OR: [
            { name: { contains: input.keyword } },
            { supplierCode: { contains: input.keyword } }
          ]
        } : {}
      },
      select: {
        id: true,
        name: true,
        supplierCode: true
      },
      orderBy: { name: "asc" },
      take: 50
    });
    return {
      list: suppliers.map((s) => ({
        supplier_id: s.id,
        supplier_name: s.name,
        supplier_code: s.supplierCode
      }))
    };
  })
);
var getSupplierSnapshot = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.supplier_id) {
      return { supplier: null };
    }
    const supplier = await import_prisma.default.supplier.findUnique({
      where: { id: input.supplier_id },
      select: {
        id: true,
        supplierCode: true,
        name: true,
        status: true,
        outstandingBalance: true
      }
    });
    if (!supplier) {
      return { supplier: null };
    }
    return {
      supplier: {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        supplier_status: supplier.status,
        supplier_outstandingBalance: supplier.outstandingBalance.toNumber()
      }
    };
  })
);
var getMaterialTypesForSelect = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const types = await import_prisma.default.rawmaterial.findMany({
      select: { materialType: true },
      distinct: ["materialType"]
    });
    return {
      list: types.map((t) => t.materialType).filter((t) => t && t.trim() !== "")
    };
  })
);
var getMeasurementUnitsForSelect = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const units = await import_prisma.default.rawmaterial.findMany({
      select: { measurementUnit: true },
      distinct: ["measurementUnit"]
    });
    return {
      list: units.map((u) => u.measurementUnit).filter((u) => u && u.trim() !== "")
    };
  })
);
var createRawMaterial = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const auth = (0, import_action_utils.getAuthContext)();
    if (input.rawmaterial_quantity < 0) {
      throw new Error("Opening quantity cannot be negative.");
    }
    if (input.rawmaterial_unitPrice < 0) {
      throw new Error("Unit price cannot be negative.");
    }
    const materialCode = `RM-${Date.now()}`;
    const totalValue = input.rawmaterial_quantity * input.rawmaterial_unitPrice;
    const resultId = await import_prisma.default.$transaction(async (tx) => {
      const newMaterial = await tx.rawmaterial.create({
        data: {
          materialCode,
          name: input.rawmaterial_name,
          materialType: input.rawmaterial_materialType,
          measurementUnit: input.rawmaterial_measurementUnit,
          quantity: input.rawmaterial_quantity,
          unitPrice: input.rawmaterial_unitPrice,
          totalValue,
          lowStockThreshold: input.rawmaterial_lowStockThreshold,
          supplierId: input.rawmaterial_supplierId || null
        }
      });
      if (input.rawmaterial_quantity > 0) {
        await tx.inventorymovement.create({
          data: {
            itemType: "RAW_MATERIAL",
            movementType: "OPENING_BALANCE",
            rawMaterialId: newMaterial.id,
            quantity: input.rawmaterial_quantity,
            quantityBefore: 0,
            quantityAfter: input.rawmaterial_quantity,
            sourceType: "OPENING_BALANCE",
            sourceId: newMaterial.id,
            createdById: auth.userId,
            notes: "Initial opening balance on creation"
          }
        });
      }
      if (input.rawmaterial_quantity < input.rawmaterial_lowStockThreshold) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `Initial stock for raw material ${newMaterial.name} is below the defined threshold.`,
            relatedType: "rawmaterial",
            relatedId: newMaterial.id
          }
        });
      }
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "rawmaterial",
          entityId: newMaterial.id,
          userId: auth.userId,
          newValue: {
            name: newMaterial.name,
            materialCode: newMaterial.materialCode,
            quantity: input.rawmaterial_quantity,
            unitPrice: input.rawmaterial_unitPrice,
            totalValue,
            lowStockThreshold: input.rawmaterial_lowStockThreshold
          }
        }
      });
      return newMaterial.id;
    });
    return { rawmaterial_id: resultId };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createRawMaterial,
  getMaterialTypesForSelect,
  getMeasurementUnitsForSelect,
  getSupplierSnapshot,
  getSuppliersForSelect
});
