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

// src/backend/actions/CustomerList.ts
var CustomerList_exports = {};
__export(CustomerList_exports, {
  getCustomerCategories: () => getCustomerCategories,
  getCustomerList: () => getCustomerList
});
module.exports = __toCommonJS(CustomerList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const where = {};
    if (input.keyword && input.keyword.trim() !== "") {
      where.OR = [
        { customerCode: { contains: input.keyword.trim() } },
        { name: { contains: input.keyword.trim() } },
        { phone: { contains: input.keyword.trim() } }
      ];
    }
    if (input.category && input.category.trim() !== "") {
      where.category = input.category.trim();
    }
    if (input.payment_status && input.payment_status.trim() !== "") {
      where.paymentStatus = input.payment_status.trim().toUpperCase();
    }
    if (input.min_debt !== void 0 || input.max_debt !== void 0) {
      where.remainingBalance = {};
      if (input.min_debt !== void 0) {
        where.remainingBalance.gte = input.min_debt;
      }
      if (input.max_debt !== void 0) {
        where.remainingBalance.lte = input.max_debt;
      }
    }
    const [total, customers, activeCount, debtAgg, unpaidCount] = await Promise.all([
      import_prisma.default.customer.count({ where }),
      import_prisma.default.customer.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" }
      }),
      // 全局统计：所有活跃客户数
      import_prisma.default.customer.count({ where: { status: "ACTIVE" } }),
      // 全局统计：所有总欠款
      import_prisma.default.customer.aggregate({ _sum: { remainingBalance: true } }),
      // 全局统计：所有未付款账户数
      import_prisma.default.customer.count({ where: { paymentStatus: "UNPAID" } })
    ]);
    return {
      list: customers.map((c) => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        customer_phone: c.phone,
        customer_category: c.category,
        total_purchased_quantity: c.totalPurchasedQuantity.toNumber(),
        total_debt: c.remainingBalance.toNumber(),
        payment_status: c.paymentStatus,
        customer_status: c.status
      })),
      total,
      metrics: {
        total_active_customers: activeCount,
        total_outstanding_debt: debtAgg._sum.remainingBalance ? debtAgg._sum.remainingBalance.toNumber() : 0,
        unpaid_accounts_count: unpaidCount
      }
    };
  })
);
var getCustomerCategories = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const result = await import_prisma.default.customer.findMany({
      select: { category: true },
      distinct: ["category"],
      where: {
        category: { not: null }
      }
    });
    return {
      categories: result.map((r) => r.category).filter((c) => c.trim() !== "")
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerCategories,
  getCustomerList
});
