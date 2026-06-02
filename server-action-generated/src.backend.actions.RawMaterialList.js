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

// src/backend/actions/RawMaterialList.ts
var RawMaterialList_exports = {};
__export(RawMaterialList_exports, {
  exportRawMaterialList: () => exportRawMaterialList,
  getRawMaterialFilterOptions: () => getRawMaterialFilterOptions,
  getRawMaterialList: () => getRawMaterialList
});
module.exports = __toCommonJS(RawMaterialList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getRawMaterialList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const allForKpi = await import_prisma.default.rawmaterial.findMany({
      select: {
        quantity: true,
        lowStockThreshold: true,
        totalValue: true,
        supplierId: true
      }
    });
    let total_inventory_value = 0;
    let low_stock_items_count = 0;
    const activeSuppliers = /* @__PURE__ */ new Set();
    for (const item of allForKpi) {
      total_inventory_value += item.totalValue.toNumber();
      if (item.quantity.toNumber() < item.lowStockThreshold.toNumber()) {
        low_stock_items_count++;
      }
      if (item.supplierId) {
        activeSuppliers.add(item.supplierId);
      }
    }
    const kpi_insights = {
      total_materials_count: allForKpi.length,
      total_inventory_value,
      low_stock_items_count,
      active_suppliers_count: activeSuppliers.size
    };
    const whereClause = {};
    if (input.search_keyword) {
      whereClause.OR = [
        { name: { contains: input.search_keyword } },
        { materialCode: { contains: input.search_keyword } }
      ];
    }
    if (input.filter_materialType) {
      whereClause.materialType = input.filter_materialType;
    }
    if (input.filter_supplierId) {
      whereClause.supplierId = input.filter_supplierId;
    }
    const listData = await import_prisma.default.rawmaterial.findMany({
      where: whereClause,
      include: {
        supplier: {
          select: { id: true, name: true }
        }
      },
      orderBy: { updatedAt: "desc" }
    });
    const filteredList = listData.filter((item) => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber();
      if (input.filter_stockStatus === "LOW_STOCK") return isLowStock;
      if (input.filter_stockStatus === "NORMAL") return !isLowStock;
      return true;
    });
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const total_count = filteredList.length;
    const paginatedList = filteredList.slice((page - 1) * pageSize, page * pageSize);
    const items = paginatedList.map((item) => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber();
      return {
        rawmaterial_id: item.id,
        rawmaterial_materialCode: item.materialCode,
        rawmaterial_name: item.name,
        rawmaterial_materialType: item.materialType,
        rawmaterial_measurementUnit: item.measurementUnit,
        rawmaterial_quantity: item.quantity.toNumber(),
        rawmaterial_unitPrice: item.unitPrice.toNumber(),
        rawmaterial_totalValue: item.totalValue.toNumber(),
        rawmaterial_lowStockThreshold: item.lowStockThreshold.toNumber(),
        rawmaterial_supplierId: item.supplierId,
        rawmaterial_stockStatus: isLowStock ? "LOW_STOCK" : "NORMAL",
        supplier: item.supplier ? {
          supplier_id: item.supplier.id,
          supplier_name: item.supplier.name
        } : null
      };
    });
    return {
      items,
      total_count,
      kpi_insights
    };
  })
);
var getRawMaterialFilterOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const types = await import_prisma.default.rawmaterial.findMany({
      select: { materialType: true },
      distinct: ["materialType"]
    });
    const suppliers = await import_prisma.default.supplier.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, name: true },
      orderBy: { name: "asc" }
    });
    return {
      material_types: types.map((t) => t.materialType).filter(Boolean),
      suppliers: suppliers.map((s) => ({
        supplier_id: s.id,
        supplier_name: s.name
      }))
    };
  })
);
var exportRawMaterialList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const whereClause = {};
    if (input.search_keyword) {
      whereClause.OR = [
        { name: { contains: input.search_keyword } },
        { materialCode: { contains: input.search_keyword } }
      ];
    }
    if (input.filter_materialType) {
      whereClause.materialType = input.filter_materialType;
    }
    if (input.filter_supplierId) {
      whereClause.supplierId = input.filter_supplierId;
    }
    const listData = await import_prisma.default.rawmaterial.findMany({
      where: whereClause,
      include: {
        supplier: {
          select: { id: true, name: true }
        }
      },
      orderBy: { updatedAt: "desc" }
    });
    const filteredList = listData.filter((item) => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber();
      if (input.filter_stockStatus === "LOW_STOCK") return isLowStock;
      if (input.filter_stockStatus === "NORMAL") return !isLowStock;
      return true;
    });
    const items = filteredList.map((item) => {
      const isLowStock = item.quantity.toNumber() < item.lowStockThreshold.toNumber();
      return {
        rawmaterial_id: item.id,
        rawmaterial_materialCode: item.materialCode,
        rawmaterial_name: item.name,
        rawmaterial_materialType: item.materialType,
        rawmaterial_measurementUnit: item.measurementUnit,
        rawmaterial_quantity: item.quantity.toNumber(),
        rawmaterial_unitPrice: item.unitPrice.toNumber(),
        rawmaterial_totalValue: item.totalValue.toNumber(),
        rawmaterial_lowStockThreshold: item.lowStockThreshold.toNumber(),
        rawmaterial_supplierId: item.supplierId,
        rawmaterial_stockStatus: isLowStock ? "LOW_STOCK" : "NORMAL",
        supplier: item.supplier ? {
          supplier_id: item.supplier.id,
          supplier_name: item.supplier.name
        } : null
      };
    });
    return { items };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  exportRawMaterialList,
  getRawMaterialFilterOptions,
  getRawMaterialList
});
