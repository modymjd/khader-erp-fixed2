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

// src/backend/actions/FinalProductList.ts
var FinalProductList_exports = {};
__export(FinalProductList_exports, {
  getFinalProductCategoryOptions: () => getFinalProductCategoryOptions,
  getFinalProductKPIs: () => getFinalProductKPIs,
  getFinalProductList: () => getFinalProductList
});
module.exports = __toCommonJS(FinalProductList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      keyword,
      category,
      status,
      stockLevel = "ALL",
      page = 1,
      pageSize = 20
    } = input;
    const products = await import_prisma.default.finalproduct.findMany({
      where: {
        ...keyword ? {
          OR: [
            { productCode: { contains: keyword } },
            { name: { contains: keyword } }
          ]
        } : {},
        ...category ? { category } : {},
        ...status ? { status } : {}
      },
      orderBy: {
        createdAt: "desc"
      }
    });
    let processedList = [];
    for (const p of products) {
      const qty = p.quantity.toNumber();
      const threshold = p.lowStockThreshold.toNumber();
      let health = "NORMAL";
      if (qty <= 0) {
        health = "OUT_OF_STOCK";
      } else if (qty < threshold) {
        health = "LOW_STOCK";
      }
      if (stockLevel !== "ALL" && stockLevel !== health) {
        continue;
      }
      processedList.push({
        finalproduct_id: p.id,
        finalproduct_productCode: p.productCode,
        finalproduct_name: p.name,
        finalproduct_category: p.category,
        finalproduct_unitPrice: p.unitPrice.toNumber(),
        finalproduct_totalValue: p.totalValue.toNumber(),
        finalproduct_quantity: qty,
        finalproduct_lowStockThreshold: threshold,
        finalproduct_status: p.status,
        finalproduct_stockHealth: health
      });
    }
    const total = processedList.length;
    const paginatedList = processedList.slice((page - 1) * pageSize, page * pageSize);
    return {
      list: paginatedList,
      total
    };
  })
);
var getFinalProductKPIs = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const allProducts = await import_prisma.default.finalproduct.findMany({
      select: {
        status: true,
        quantity: true,
        lowStockThreshold: true,
        totalValue: true
      }
    });
    let totalActive = 0;
    let totalDiscontinued = 0;
    let lowStockCount = 0;
    let totalFinancialValue = 0;
    for (const p of allProducts) {
      if (p.status === "ACTIVE") {
        totalActive++;
      } else if (p.status === "DISCONTINUED") {
        totalDiscontinued++;
      }
      const qty = p.quantity.toNumber();
      const threshold = p.lowStockThreshold.toNumber();
      if (qty > 0 && qty < threshold) {
        lowStockCount++;
      }
      totalFinancialValue += p.totalValue.toNumber();
    }
    return {
      kpi_totalActive: totalActive,
      kpi_totalDiscontinued: totalDiscontinued,
      kpi_lowStockCount: lowStockCount,
      kpi_totalFinancialValue: totalFinancialValue
    };
  })
);
var getFinalProductCategoryOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const records = await import_prisma.default.finalproduct.findMany({
      where: {
        category: {
          not: null
        }
      },
      select: {
        category: true
      },
      distinct: ["category"]
    });
    const categories = records.map((r) => r.category).filter((c) => c !== null && c.trim() !== "");
    return {
      categories
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFinalProductCategoryOptions,
  getFinalProductKPIs,
  getFinalProductList
});
