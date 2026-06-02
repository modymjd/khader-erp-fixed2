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

// src/backend/actions/InventoryReports.ts
var InventoryReports_exports = {};
__export(InventoryReports_exports, {
  getAgingItems: () => getAgingItems,
  getAssetAllocation: () => getAssetAllocation,
  getInventoryKpis: () => getInventoryKpis,
  getLowStockAlerts: () => getLowStockAlerts,
  getStockMovementTrend: () => getStockMovementTrend
});
module.exports = __toCommonJS(InventoryReports_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var INBOUND_MOVEMENTS = ["OPENING_BALANCE", "PURCHASE", "PRODUCTION_OUTPUT", "CUSTOMER_RETURN"];
var OUTBOUND_MOVEMENTS = ["PRODUCTION_CONSUMPTION", "SALE", "SUPPLIER_RETURN", "DAMAGE"];
var AGING_THRESHOLD_DAYS = 30;
function getThirtyDaysAgo() {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() - AGING_THRESHOLD_DAYS);
  return d;
}
var getInventoryKpis = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    let totalRawValue = 0;
    let totalFinalValue = 0;
    let lowStockCount = 0;
    let agingItemsCount = 0;
    const thirtyDaysAgo = getThirtyDaysAgo();
    if (!input.item_type || input.item_type === "RAW_MATERIAL") {
      const rawMaterials = await import_prisma.default.rawmaterial.findMany({
        select: {
          totalValue: true,
          quantity: true,
          lowStockThreshold: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: "desc" },
            select: { createdAt: true }
          }
        }
      });
      for (const rm of rawMaterials) {
        totalRawValue += rm.totalValue.toNumber();
        if (rm.quantity.toNumber() < rm.lowStockThreshold.toNumber()) {
          lowStockCount++;
        }
        const lastMovement = rm.inventoryMovements[0]?.createdAt;
        if (!lastMovement || lastMovement < thirtyDaysAgo) {
          agingItemsCount++;
        }
      }
    }
    if (!input.item_type || input.item_type === "FINAL_PRODUCT") {
      const finalProducts = await import_prisma.default.finalproduct.findMany({
        where: { status: "ACTIVE" },
        select: {
          totalValue: true,
          quantity: true,
          lowStockThreshold: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: "desc" },
            select: { createdAt: true }
          }
        }
      });
      for (const fp of finalProducts) {
        totalFinalValue += fp.totalValue.toNumber();
        if (fp.quantity.toNumber() < fp.lowStockThreshold.toNumber()) {
          lowStockCount++;
        }
        const lastMovement = fp.inventoryMovements[0]?.createdAt;
        if (!lastMovement || lastMovement < thirtyDaysAgo) {
          agingItemsCount++;
        }
      }
    }
    const movementWhere = {};
    if (input.item_type) movementWhere.itemType = input.item_type;
    if (input.start_date || input.end_date) {
      movementWhere.createdAt = {};
      if (input.start_date) movementWhere.createdAt.gte = new Date(input.start_date);
      if (input.end_date) movementWhere.createdAt.lte = new Date(input.end_date);
    }
    const totalTransactions = await import_prisma.default.inventorymovement.count({
      where: movementWhere
    });
    return {
      kpis: {
        total_inventory_value: totalRawValue + totalFinalValue,
        raw_material_value: totalRawValue,
        final_product_value: totalFinalValue,
        active_low_stock_count: lowStockCount,
        aging_items_count: agingItemsCount,
        total_transactions: totalTransactions
      }
    };
  })
);
var getStockMovementTrend = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const where = {};
    if (input.item_type) where.itemType = input.item_type;
    const end = input.end_date ? new Date(input.end_date) : /* @__PURE__ */ new Date();
    const start = input.start_date ? new Date(input.start_date) : getThirtyDaysAgo();
    where.createdAt = { gte: start, lte: end };
    const movements = await import_prisma.default.inventorymovement.findMany({
      where,
      select: {
        createdAt: true,
        movementType: true,
        quantity: true
      },
      orderBy: { createdAt: "asc" }
    });
    const trendMap = /* @__PURE__ */ new Map();
    for (const mov of movements) {
      const dateStr = mov.createdAt.toISOString().split("T")[0];
      if (!trendMap.has(dateStr)) {
        trendMap.set(dateStr, { date: dateStr, inbound_volume: 0, outbound_volume: 0 });
      }
      const point = trendMap.get(dateStr);
      const qty = mov.quantity.toNumber();
      if (INBOUND_MOVEMENTS.includes(mov.movementType)) {
        point.inbound_volume += qty;
      } else if (OUTBOUND_MOVEMENTS.includes(mov.movementType)) {
        point.outbound_volume += qty;
      }
    }
    return {
      trends: Array.from(trendMap.values()).sort((a, b) => a.date.localeCompare(b.date))
    };
  })
);
var getAssetAllocation = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const allocation = [];
    if (!input.item_type || input.item_type === "RAW_MATERIAL") {
      const rawMaterials = await import_prisma.default.rawmaterial.findMany({
        select: { materialType: true, totalValue: true }
      });
      const rmMap = /* @__PURE__ */ new Map();
      for (const rm of rawMaterials) {
        const cat = rm.materialType || "Uncategorized Raw Material";
        rmMap.set(cat, (rmMap.get(cat) || 0) + rm.totalValue.toNumber());
      }
      for (const [cat, val] of rmMap.entries()) {
        if (val > 0) {
          allocation.push({ category_name: cat, total_value: val, item_type: "RAW_MATERIAL" });
        }
      }
    }
    if (!input.item_type || input.item_type === "FINAL_PRODUCT") {
      const finalProducts = await import_prisma.default.finalproduct.findMany({
        where: { status: "ACTIVE" },
        select: { category: true, totalValue: true }
      });
      const fpMap = /* @__PURE__ */ new Map();
      for (const fp of finalProducts) {
        const cat = fp.category || "Uncategorized Final Product";
        fpMap.set(cat, (fpMap.get(cat) || 0) + fp.totalValue.toNumber());
      }
      for (const [cat, val] of fpMap.entries()) {
        if (val > 0) {
          allocation.push({ category_name: cat, total_value: val, item_type: "FINAL_PRODUCT" });
        }
      }
    }
    allocation.sort((a, b) => b.total_value - a.total_value);
    return { allocation };
  })
);
var getLowStockAlerts = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const alerts = [];
    if (!input.item_type || input.item_type === "RAW_MATERIAL") {
      const rawMaterials = await import_prisma.default.rawmaterial.findMany({
        select: {
          id: true,
          materialCode: true,
          name: true,
          materialType: true,
          quantity: true,
          lowStockThreshold: true
        }
      });
      for (const rm of rawMaterials) {
        const qty = rm.quantity.toNumber();
        const threshold = rm.lowStockThreshold.toNumber();
        if (qty < threshold) {
          alerts.push({
            item_id: rm.id,
            item_code: rm.materialCode,
            item_name: rm.name,
            item_type: "RAW_MATERIAL",
            category: rm.materialType,
            current_quantity: qty,
            threshold_limit: threshold
          });
        }
      }
    }
    if (!input.item_type || input.item_type === "FINAL_PRODUCT") {
      const finalProducts = await import_prisma.default.finalproduct.findMany({
        where: { status: "ACTIVE" },
        select: {
          id: true,
          productCode: true,
          name: true,
          category: true,
          quantity: true,
          lowStockThreshold: true
        }
      });
      for (const fp of finalProducts) {
        const qty = fp.quantity.toNumber();
        const threshold = fp.lowStockThreshold.toNumber();
        if (qty < threshold) {
          alerts.push({
            item_id: fp.id,
            item_code: fp.productCode,
            item_name: fp.name,
            item_type: "FINAL_PRODUCT",
            category: fp.category,
            current_quantity: qty,
            threshold_limit: threshold
          });
        }
      }
    }
    alerts.sort((a, b) => {
      const aDeficit = a.threshold_limit - a.current_quantity;
      const bDeficit = b.threshold_limit - b.current_quantity;
      return bDeficit - aDeficit;
    });
    return { alerts: alerts.slice(0, 50) };
  })
);
var getAgingItems = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const agingItems = [];
    const now = /* @__PURE__ */ new Date();
    const thirtyDaysAgo = getThirtyDaysAgo();
    if (!input.item_type || input.item_type === "RAW_MATERIAL") {
      const rawMaterials = await import_prisma.default.rawmaterial.findMany({
        where: {
          quantity: { gt: 0 }
          // Only consider items that actually have stock
        },
        select: {
          id: true,
          materialCode: true,
          name: true,
          materialType: true,
          quantity: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: "desc" },
            select: { createdAt: true }
          }
        }
      });
      for (const rm of rawMaterials) {
        const lastMovementDate = rm.inventoryMovements[0]?.createdAt;
        if (!lastMovementDate || lastMovementDate < thirtyDaysAgo) {
          const daysIdle = lastMovementDate ? Math.floor((now.getTime() - lastMovementDate.getTime()) / (1e3 * 3600 * 24)) : 999;
          agingItems.push({
            item_id: rm.id,
            item_code: rm.materialCode,
            item_name: rm.name,
            item_type: "RAW_MATERIAL",
            category: rm.materialType,
            current_quantity: rm.quantity.toNumber(),
            last_movement_date: lastMovementDate ? lastMovementDate.toISOString() : null,
            days_idle: daysIdle
          });
        }
      }
    }
    if (!input.item_type || input.item_type === "FINAL_PRODUCT") {
      const finalProducts = await import_prisma.default.finalproduct.findMany({
        where: {
          status: "ACTIVE",
          quantity: { gt: 0 }
        },
        select: {
          id: true,
          productCode: true,
          name: true,
          category: true,
          quantity: true,
          inventoryMovements: {
            take: 1,
            orderBy: { createdAt: "desc" },
            select: { createdAt: true }
          }
        }
      });
      for (const fp of finalProducts) {
        const lastMovementDate = fp.inventoryMovements[0]?.createdAt;
        if (!lastMovementDate || lastMovementDate < thirtyDaysAgo) {
          const daysIdle = lastMovementDate ? Math.floor((now.getTime() - lastMovementDate.getTime()) / (1e3 * 3600 * 24)) : 999;
          agingItems.push({
            item_id: fp.id,
            item_code: fp.productCode,
            item_name: fp.name,
            item_type: "FINAL_PRODUCT",
            category: fp.category,
            current_quantity: fp.quantity.toNumber(),
            last_movement_date: lastMovementDate ? lastMovementDate.toISOString() : null,
            days_idle: daysIdle
          });
        }
      }
    }
    agingItems.sort((a, b) => b.days_idle - a.days_idle);
    return { items: agingItems.slice(0, 50) };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAgingItems,
  getAssetAllocation,
  getInventoryKpis,
  getLowStockAlerts,
  getStockMovementTrend
});
