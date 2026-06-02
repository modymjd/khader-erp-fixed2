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

// src/backend/actions/RawMaterialDetail.ts
var RawMaterialDetail_exports = {};
__export(RawMaterialDetail_exports, {
  getRawMaterialConsumptionSummary: () => getRawMaterialConsumptionSummary,
  getRawMaterialDetail: () => getRawMaterialDetail,
  getRawMaterialMovements: () => getRawMaterialMovements,
  getRawMaterialPurchases: () => getRawMaterialPurchases,
  logManualMovement: () => logManualMovement
});
module.exports = __toCommonJS(RawMaterialDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function parseDateFilter(dateStr, isEnd) {
  if (!dateStr) return void 0;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return void 0;
  if (isEnd) {
    d.setDate(d.getDate() + 1);
    d.setHours(0, 0, 0, 0);
  } else {
    d.setHours(0, 0, 0, 0);
  }
  return d;
}
var getRawMaterialDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const material = await import_prisma.default.rawmaterial.findUnique({
      where: { id: input.material_id },
      include: { supplier: true }
    });
    if (!material) {
      throw new Error("Raw material not found");
    }
    const currentQty = material.quantity.toNumber();
    const threshold = material.lowStockThreshold.toNumber();
    return {
      detail: {
        material_id: material.id,
        material_code: material.materialCode,
        material_name: material.name,
        material_type: material.materialType,
        measurement_unit: material.measurementUnit,
        current_quantity: currentQty,
        unit_price: material.unitPrice.toNumber(),
        total_value: material.totalValue.toNumber(),
        low_stock_threshold: threshold,
        is_low_stock: currentQty < threshold,
        created_at: material.createdAt.toISOString(),
        supplier_id: material.supplierId,
        supplier_name: material.supplier?.name || null,
        last_purchase_date: material.lastPurchaseDate?.toISOString() || null
      }
    };
  })
);
var getRawMaterialConsumptionSummary = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const now = /* @__PURE__ */ new Date();
    let startDate = /* @__PURE__ */ new Date();
    startDate.setHours(0, 0, 0, 0);
    if (input.timeframe === "7D") {
      startDate.setDate(now.getDate() - 7);
    } else if (input.timeframe === "30D") {
      startDate.setDate(now.getDate() - 30);
    } else if (input.timeframe === "YTD") {
      startDate = new Date(now.getFullYear(), 0, 1);
    }
    const consumptions = await import_prisma.default.productionmaterial.findMany({
      where: {
        rawMaterialId: input.material_id,
        consumedQuantity: { gt: 0 },
        productionOrder: {
          productionDate: { gte: startDate }
        }
      },
      include: {
        productionOrder: {
          include: { product: true }
        }
      },
      orderBy: {
        productionOrder: { productionDate: "asc" }
      }
    });
    const chartMap = /* @__PURE__ */ new Map();
    const recentUsage = [];
    for (const item of consumptions) {
      const dateLabel = item.productionOrder.productionDate.toISOString().split("T")[0];
      const consumedQty = item.consumedQuantity.toNumber();
      chartMap.set(dateLabel, (chartMap.get(dateLabel) || 0) + consumedQty);
      recentUsage.push({
        order_id: item.productionOrder.id,
        order_code: item.productionOrder.productionCode,
        product_name: item.productionOrder.product.name,
        consumed_quantity: consumedQty,
        completion_date: item.productionOrder.completionDate?.toISOString() || null
      });
    }
    const chart_data = Array.from(chartMap.entries()).map(([date_label, consumed_quantity]) => ({
      date_label,
      consumed_quantity
    }));
    recentUsage.sort((a, b) => {
      const dateA = a.completion_date || "";
      const dateB = b.completion_date || "";
      return dateB.localeCompare(dateA);
    });
    return {
      chart_data,
      recent_usage: recentUsage.slice(0, 20)
      // Limit to top 20 recent records
    };
  })
);
var getRawMaterialMovements = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page > 0 ? input.page : 1;
    const pageSize = input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const whereClause = {
      rawMaterialId: input.material_id,
      itemType: "RAW_MATERIAL"
    };
    if (input.movement_type) {
      whereClause.movementType = input.movement_type;
    }
    const dateFrom = parseDateFilter(input.date_from, false);
    const dateTo = parseDateFilter(input.date_to, true);
    if (dateFrom || dateTo) {
      whereClause.createdAt = {};
      if (dateFrom) whereClause.createdAt.gte = dateFrom;
      if (dateTo) whereClause.createdAt.lt = dateTo;
    }
    const [total, records] = await Promise.all([
      import_prisma.default.inventorymovement.count({ where: whereClause }),
      import_prisma.default.inventorymovement.findMany({
        where: whereClause,
        include: { createdBy: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize
      })
    ]);
    const list = records.map((record) => {
      const qBefore = record.quantityBefore.toNumber();
      const qAfter = record.quantityAfter.toNumber();
      return {
        movement_id: record.id,
        timestamp: record.createdAt.toISOString(),
        movement_type: record.movementType,
        quantity_before: qBefore,
        quantity_after: qAfter,
        net_change: qAfter - qBefore,
        source_reference: record.sourceId || null,
        operator_name: record.createdBy?.fullName || null,
        notes: record.notes || null
      };
    });
    return { list, total };
  })
);
var getRawMaterialPurchases = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page > 0 ? input.page : 1;
    const pageSize = input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const whereClause = {
      rawMaterialId: input.material_id
    };
    const dateFrom = parseDateFilter(input.date_from, false);
    const dateTo = parseDateFilter(input.date_to, true);
    if (dateFrom || dateTo) {
      whereClause.purchase = { purchaseDate: {} };
      if (dateFrom) whereClause.purchase.purchaseDate.gte = dateFrom;
      if (dateTo) whereClause.purchase.purchaseDate.lt = dateTo;
    }
    const [total, records] = await Promise.all([
      import_prisma.default.materialpurchaseitem.count({ where: whereClause }),
      import_prisma.default.materialpurchaseitem.findMany({
        where: whereClause,
        include: {
          purchase: {
            include: { supplier: true }
          }
        },
        orderBy: { purchase: { purchaseDate: "desc" } },
        skip,
        take: pageSize
      })
    ]);
    const list = records.map((record) => ({
      item_id: record.id,
      purchase_id: record.purchase.id,
      purchase_code: record.purchase.purchaseCode,
      purchase_date: record.purchase.purchaseDate.toISOString(),
      supplier_name: record.purchase.supplier.name,
      purchased_quantity: record.quantity.toNumber(),
      line_total: record.lineTotal.toNumber(),
      payment_status: record.purchase.paymentStatus
    }));
    return { list, total };
  })
);
var logManualMovement = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    if (input.net_change === 0) {
      throw new Error("Net change must not be zero");
    }
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const material = await tx.rawmaterial.findUnique({
        where: { id: input.material_id }
      });
      if (!material) {
        throw new Error("Raw material not found");
      }
      const qBefore = material.quantity.toNumber();
      const qAfter = qBefore + input.net_change;
      if (qAfter < 0) {
        throw new Error("Adjustment cannot result in negative inventory");
      }
      const newTotalValue = qAfter * material.unitPrice.toNumber();
      const updatedMaterial = await tx.rawmaterial.update({
        where: { id: material.id },
        data: {
          quantity: qAfter,
          totalValue: newTotalValue
        }
      });
      const movement = await tx.inventorymovement.create({
        data: {
          itemType: "RAW_MATERIAL",
          movementType: "ADJUSTMENT",
          rawMaterialId: material.id,
          quantity: Math.abs(input.net_change),
          quantityBefore: qBefore,
          quantityAfter: qAfter,
          sourceType: "MANUAL",
          sourceId: null,
          notes: input.notes,
          createdById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "rawmaterial",
          entityId: material.id,
          oldValue: { quantity: qBefore, totalValue: material.totalValue.toNumber() },
          newValue: { quantity: qAfter, totalValue: newTotalValue }
        }
      });
      if (qAfter < updatedMaterial.lowStockThreshold.toNumber()) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `Raw material ${updatedMaterial.name} is below the threshold. Current quantity: ${qAfter} ${updatedMaterial.measurementUnit}.`,
            relatedType: "rawmaterial",
            relatedId: material.id
          }
        });
      }
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getRawMaterialConsumptionSummary,
  getRawMaterialDetail,
  getRawMaterialMovements,
  getRawMaterialPurchases,
  logManualMovement
});
