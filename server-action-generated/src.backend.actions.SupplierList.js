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

// src/backend/actions/SupplierList.ts
var SupplierList_exports = {};
__export(SupplierList_exports, {
  getSupplierAnalytics: () => getSupplierAnalytics,
  getSupplierList: () => getSupplierList,
  getSupplierMaterialTypeOptions: () => getSupplierMaterialTypeOptions
});
module.exports = __toCommonJS(SupplierList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSupplierList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const where = {};
    if (input.supplier_keyword?.trim()) {
      const keyword = input.supplier_keyword.trim();
      where.OR = [
        { supplierCode: { contains: keyword } },
        { name: { contains: keyword } },
        { phone: { contains: keyword } }
      ];
    }
    if (input.supplier_status) {
      where.status = input.supplier_status;
    }
    if (input.supplier_balance_filter) {
      if (input.supplier_balance_filter === "HAS_BALANCE") {
        where.outstandingBalance = { gt: 0 };
      } else if (input.supplier_balance_filter === "CLEARED") {
        where.outstandingBalance = { equals: 0 };
      }
    }
    if (input.supplier_material_types && input.supplier_material_types.length > 0) {
      where.AND = input.supplier_material_types.map((type) => ({
        materialTypes: { array_contains: type }
      }));
    }
    const validSortFields = ["supplierCode", "name", "outstandingBalance", "createdAt"];
    const sortBy = validSortFields.includes(input.sort_by) ? input.sort_by : "createdAt";
    const sortOrder = input.sort_order === "asc" ? "asc" : "desc";
    const [total, suppliers] = await Promise.all([
      import_prisma.default.supplier.count({ where }),
      import_prisma.default.supplier.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: {
          [sortBy]: sortOrder
        }
      })
    ]);
    const list = suppliers.map((supplier) => {
      let materialTypes = [];
      if (supplier.materialTypes && Array.isArray(supplier.materialTypes)) {
        materialTypes = supplier.materialTypes.map(String);
      }
      let performanceMetrics = null;
      if (supplier.performanceMetrics) {
        performanceMetrics = {
          supplier_delivery_reliability: supplier.performanceMetrics?.deliveryReliability,
          supplier_average_lead_time_days: supplier.performanceMetrics?.averageLeadTimeDays,
          supplier_return_rate: supplier.performanceMetrics?.returnRate
        };
      }
      return {
        supplier_id: supplier.id,
        supplier_code: supplier.supplierCode,
        supplier_name: supplier.name,
        supplier_phone: supplier.phone,
        supplier_email: supplier.email,
        supplier_material_types: materialTypes,
        supplier_payment_terms: supplier.paymentTerms,
        supplier_outstanding_balance: supplier.outstandingBalance.toNumber(),
        supplier_status: supplier.status,
        supplier_performance_metrics: performanceMetrics
      };
    });
    return {
      list,
      total
    };
  })
);
var getSupplierAnalytics = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const [activeCount, balanceAgg, debtCount, metricsData] = await Promise.all([
      import_prisma.default.supplier.count({ where: { status: "ACTIVE" } }),
      import_prisma.default.supplier.aggregate({ _sum: { outstandingBalance: true } }),
      import_prisma.default.supplier.count({ where: { outstandingBalance: { gt: 0 } } }),
      import_prisma.default.supplier.findMany({
        select: { performanceMetrics: true }
      })
    ]);
    const totalBalance = balanceAgg._sum.outstandingBalance?.toNumber() || 0;
    let totalReliability = 0;
    let reliabilityCount = 0;
    metricsData.forEach((item) => {
      if (item.performanceMetrics) {
        const metrics = item.performanceMetrics;
        if (typeof metrics.deliveryReliability === "number") {
          totalReliability += metrics.deliveryReliability;
          reliabilityCount++;
        }
      }
    });
    const avgReliability = reliabilityCount > 0 ? totalReliability / reliabilityCount : 0;
    return {
      supplier_total_active: activeCount,
      supplier_total_balance: totalBalance,
      supplier_debt_count: debtCount,
      supplier_avg_reliability: Number(avgReliability.toFixed(2))
    };
  })
);
var getSupplierMaterialTypeOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const suppliers = await import_prisma.default.supplier.findMany({
      select: { materialTypes: true }
    });
    const typesSet = /* @__PURE__ */ new Set();
    suppliers.forEach((supplier) => {
      if (supplier.materialTypes && Array.isArray(supplier.materialTypes)) {
        supplier.materialTypes.forEach((t) => typesSet.add(String(t)));
      }
    });
    return Array.from(typesSet).sort();
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getSupplierAnalytics,
  getSupplierList,
  getSupplierMaterialTypeOptions
});
