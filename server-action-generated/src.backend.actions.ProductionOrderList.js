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

// src/backend/actions/ProductionOrderList.ts
var ProductionOrderList_exports = {};
__export(ProductionOrderList_exports, {
  getFinalProductOptions: () => getFinalProductOptions,
  getProductionOrderList: () => getProductionOrderList,
  getProductionOrderSummary: () => getProductionOrderSummary
});
module.exports = __toCommonJS(ProductionOrderList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const products = await import_prisma.default.finalproduct.findMany({
      select: {
        id: true,
        name: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
    return {
      products: products.map((p) => ({
        product_id: p.id,
        product_name: p.name
      }))
    };
  })
);
var getProductionOrderSummary = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const where = {};
    if (input.status) {
      where.status = input.status.toUpperCase();
    }
    if (input.productId) {
      where.productId = input.productId;
    }
    if (input.startDate || input.endDate) {
      where.productionDate = {};
      if (input.startDate) {
        where.productionDate.gte = new Date(input.startDate);
      }
      if (input.endDate) {
        where.productionDate.lte = new Date(input.endDate);
      }
    }
    const [plannedAggr, inProgressAggr, completedAggr, cancelledAggr] = await Promise.all([
      import_prisma.default.productionorder.aggregate({
        where: { ...where, status: "PLANNED" },
        _count: { id: true },
        _sum: { plannedQuantity: true }
      }),
      import_prisma.default.productionorder.aggregate({
        where: { ...where, status: "IN_PROGRESS" },
        _count: { id: true },
        _sum: { plannedQuantity: true }
        // "active volume" is represented by planned volume during progress
      }),
      import_prisma.default.productionorder.aggregate({
        where: { ...where, status: "COMPLETED" },
        _count: { id: true },
        _sum: { producedQuantity: true }
      }),
      import_prisma.default.productionorder.aggregate({
        where: { ...where, status: "CANCELLED" },
        _count: { id: true },
        _sum: { wasteQuantity: true }
      })
    ]);
    return {
      summary: {
        planned_count: plannedAggr._count.id,
        planned_volume: plannedAggr._sum.plannedQuantity?.toNumber() || 0,
        inProgress_count: inProgressAggr._count.id,
        inProgress_volume: inProgressAggr._sum.plannedQuantity?.toNumber() || 0,
        completed_count: completedAggr._count.id,
        completed_volume: completedAggr._sum.producedQuantity?.toNumber() || 0,
        cancelled_count: cancelledAggr._count.id,
        cancelled_volume: cancelledAggr._sum.wasteQuantity?.toNumber() || 0
      }
    };
  })
);
var getProductionOrderList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * pageSize;
    const where = {};
    if (input.searchKeyword?.trim()) {
      where.productionCode = {
        contains: input.searchKeyword.trim()
      };
    }
    if (input.status) {
      where.status = input.status.toUpperCase();
    }
    if (input.productId) {
      where.productId = input.productId;
    }
    if (input.startDate || input.endDate) {
      where.productionDate = {};
      if (input.startDate) {
        where.productionDate.gte = new Date(input.startDate);
      }
      if (input.endDate) {
        where.productionDate.lte = new Date(input.endDate);
      }
    }
    const [total, records] = await Promise.all([
      import_prisma.default.productionorder.count({ where }),
      import_prisma.default.productionorder.findMany({
        where,
        include: {
          product: {
            select: { name: true }
          }
        },
        orderBy: {
          createdAt: "desc"
        },
        skip,
        take: pageSize
      })
    ]);
    const list = records.map((record) => ({
      productionOrder_id: record.id,
      productionOrder_code: record.productionCode,
      product_id: record.productId,
      product_name: record.product.name,
      productionOrder_status: record.status,
      productionOrder_plannedQuantity: record.plannedQuantity.toNumber(),
      productionOrder_producedQuantity: record.producedQuantity.toNumber(),
      productionOrder_wasteQuantity: record.wasteQuantity.toNumber(),
      productionOrder_date: record.productionDate.toISOString(),
      productionOrder_completionDate: record.completionDate ? record.completionDate.toISOString() : null
    }));
    return {
      list,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFinalProductOptions,
  getProductionOrderList,
  getProductionOrderSummary
});
