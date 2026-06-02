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

// src/backend/actions/DamagedInventoryCreate.ts
var DamagedInventoryCreate_exports = {};
__export(DamagedInventoryCreate_exports, {
  createDamageRecord: () => createDamageRecord,
  getActiveEmployees: () => getActiveEmployees,
  getItemsForDamageForm: () => getItemsForDamageForm
});
module.exports = __toCommonJS(DamagedInventoryCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getItemsForDamageForm = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    if (input.item_type === "RAW_MATERIAL") {
      const materials = await import_prisma.default.rawmaterial.findMany({
        select: {
          id: true,
          materialCode: true,
          name: true,
          quantity: true,
          unitPrice: true,
          measurementUnit: true,
          lowStockThreshold: true
        },
        orderBy: { name: "asc" }
      });
      return {
        items: materials.map((m) => ({
          item_id: m.id,
          item_code: m.materialCode,
          item_name: m.name,
          current_quantity: m.quantity.toNumber(),
          unit_price: m.unitPrice.toNumber(),
          measurement_unit: m.measurementUnit,
          low_stock_threshold: m.lowStockThreshold.toNumber()
        }))
      };
    } else {
      const products = await import_prisma.default.finalproduct.findMany({
        where: {
          status: {
            not: "DISCONTINUED"
          }
        },
        select: {
          id: true,
          productCode: true,
          name: true,
          quantity: true,
          unitPrice: true,
          lowStockThreshold: true
        },
        orderBy: { name: "asc" }
      });
      return {
        items: products.map((p) => ({
          item_id: p.id,
          item_code: p.productCode,
          item_name: p.name,
          current_quantity: p.quantity.toNumber(),
          unit_price: p.unitPrice.toNumber(),
          measurement_unit: "pcs",
          // Default for final products as per schema implicit logic
          low_stock_threshold: p.lowStockThreshold.toNumber()
        }))
      };
    }
  })
);
var getActiveEmployees = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const employees = await import_prisma.default.employee.findMany({
      where: {
        status: {
          notIn: ["TERMINATED", "INACTIVE"]
        }
      },
      select: {
        id: true,
        employeeCode: true,
        fullName: true
      },
      orderBy: { fullName: "asc" }
    });
    return {
      employees: employees.map((e) => ({
        employee_id: e.id,
        employee_code: e.employeeCode,
        full_name: e.fullName
      }))
    };
  })
);
var createDamageRecord = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.quantity_lost <= 0) {
      throw new Error("Quantity lost must be greater than zero");
    }
    const damageDate = new Date(input.damage_date);
    if (isNaN(damageDate.getTime())) {
      throw new Error("Invalid damage date");
    }
    damageDate.setUTCHours(0, 0, 0, 0);
    const result = await import_prisma.default.$transaction(async (tx) => {
      let currentStock = 0;
      let unitPrice = 0;
      let threshold = 0;
      let itemName = "";
      if (input.item_type === "RAW_MATERIAL") {
        const material = await tx.rawmaterial.findUnique({ where: { id: input.item_id } });
        if (!material) throw new Error("Raw material not found");
        currentStock = material.quantity.toNumber();
        unitPrice = material.unitPrice.toNumber();
        threshold = material.lowStockThreshold.toNumber();
        itemName = material.name;
        if (currentStock < input.quantity_lost) {
          throw new Error(`Insufficient stock for ${material.name}. Current stock: ${currentStock}`);
        }
        const quantityAfter = Number((currentStock - input.quantity_lost).toFixed(3));
        const newTotalValue = Number((quantityAfter * unitPrice).toFixed(2));
        await tx.rawmaterial.update({
          where: { id: input.item_id },
          data: {
            quantity: quantityAfter,
            totalValue: newTotalValue,
            updatedAt: /* @__PURE__ */ new Date()
          }
        });
      } else {
        const product = await tx.finalproduct.findUnique({ where: { id: input.item_id } });
        if (!product) throw new Error("Final product not found");
        if (product.status === "DISCONTINUED") throw new Error("Cannot post damage for discontinued product");
        currentStock = product.quantity.toNumber();
        unitPrice = product.unitPrice.toNumber();
        threshold = product.lowStockThreshold.toNumber();
        itemName = product.name;
        if (currentStock < input.quantity_lost) {
          throw new Error(`Insufficient stock for ${product.name}. Current stock: ${currentStock}`);
        }
        const quantityAfter = Number((currentStock - input.quantity_lost).toFixed(3));
        const newTotalValue = Number((quantityAfter * unitPrice).toFixed(2));
        await tx.finalproduct.update({
          where: { id: input.item_id },
          data: {
            quantity: quantityAfter,
            totalValue: newTotalValue,
            updatedAt: /* @__PURE__ */ new Date()
          }
        });
      }
      if (input.responsible_employee_id) {
        const emp = await tx.employee.findUnique({ where: { id: input.responsible_employee_id } });
        if (!emp || emp.status === "TERMINATED") {
          throw new Error("Selected responsible employee is invalid or terminated");
        }
      }
      const costImpact = Number((input.quantity_lost * unitPrice).toFixed(2));
      const quantityBeforeDec = Number(currentStock.toFixed(3));
      const quantityAfterDec = Number((currentStock - input.quantity_lost).toFixed(3));
      const damageCode = `DMG-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1e3)}`;
      const damageRecord = await tx.damagedinventory.create({
        data: {
          damageCode,
          itemType: input.item_type,
          rawMaterialId: input.item_type === "RAW_MATERIAL" ? input.item_id : null,
          finalProductId: input.item_type === "FINAL_PRODUCT" ? input.item_id : null,
          quantityLost: input.quantity_lost,
          costImpact,
          reason: input.reason,
          damageDate,
          notes: input.notes,
          responsibleEmployeeId: input.responsible_employee_id,
          createdById: userId
        }
      });
      await tx.inventorymovement.create({
        data: {
          itemType: input.item_type,
          movementType: "DAMAGE",
          rawMaterialId: input.item_type === "RAW_MATERIAL" ? input.item_id : null,
          finalProductId: input.item_type === "FINAL_PRODUCT" ? input.item_id : null,
          quantity: input.quantity_lost,
          quantityBefore: quantityBeforeDec,
          quantityAfter: quantityAfterDec,
          sourceType: "DAMAGE",
          sourceId: damageRecord.id,
          notes: `Damage Code: ${damageCode} - ${input.reason}`,
          createdById: userId
        }
      });
      if (quantityAfterDec < threshold) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `Item ${itemName} has fallen below the minimum threshold due to a damage record. Current stock: ${quantityAfterDec}.`,
            relatedType: input.item_type,
            relatedId: input.item_id
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "damagedinventory",
          entityId: damageRecord.id,
          newValue: {
            itemType: input.item_type,
            itemId: input.item_id,
            quantityLost: input.quantity_lost,
            costImpact,
            damageDate: input.damage_date
          }
        }
      });
      return damageRecord;
    });
    return {
      damage_id: result.id
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createDamageRecord,
  getActiveEmployees,
  getItemsForDamageForm
});
