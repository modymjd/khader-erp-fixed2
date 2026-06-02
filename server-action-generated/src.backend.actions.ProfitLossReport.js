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

// src/backend/actions/ProfitLossReport.ts
var ProfitLossReport_exports = {};
__export(ProfitLossReport_exports, {
  getProfitLossChartData: () => getProfitLossChartData,
  getProfitLossSummary: () => getProfitLossSummary,
  getProfitLossTransactions: () => getProfitLossTransactions
});
module.exports = __toCommonJS(ProfitLossReport_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function getGroupKey(dateStr, groupBy) {
  const d = new Date(dateStr);
  if (groupBy === "MONTH") {
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  }
  if (groupBy === "WEEK") {
    const day = d.getUTCDay();
    const diff = d.getUTCDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), diff));
    return `${monday.getUTCFullYear()}-${String(monday.getUTCMonth() + 1).padStart(2, "0")}-${String(monday.getUTCDate()).padStart(2, "0")}`;
  }
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
var getProfitLossSummary = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const start = new Date(input.startDate);
    const end = new Date(input.endDate);
    const [revAgg, expAgg, payAgg] = await Promise.all([
      import_prisma.default.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: start, lte: end } }
      }),
      import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: start, lte: end }, category: { not: "PAYROLL" } }
      }),
      import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: start, lte: end }, category: "PAYROLL" }
      })
    ]);
    const totalRevenue = revAgg._sum.amount?.toNumber() || 0;
    const totalExpense = expAgg._sum.amount?.toNumber() || 0;
    const totalPayroll = payAgg._sum.amount?.toNumber() || 0;
    return {
      totalRevenue,
      totalExpense,
      totalPayroll,
      netProfit: totalRevenue - totalExpense - totalPayroll
    };
  })
);
var getProfitLossChartData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const start = new Date(input.startDate);
    const end = new Date(input.endDate);
    const [revenues, expenses] = await Promise.all([
      import_prisma.default.revenue.findMany({
        where: { revenueDate: { gte: start, lte: end } },
        select: { revenueDate: true, amount: true }
      }),
      import_prisma.default.expense.findMany({
        where: { expenseDate: { gte: start, lte: end } },
        select: { expenseDate: true, amount: true, category: true }
      })
    ]);
    const chartDataMap = {};
    for (const r of revenues) {
      const key = getGroupKey(r.revenueDate, input.groupBy);
      if (!chartDataMap[key]) {
        chartDataMap[key] = { period: key, revenue: 0, expense: 0, payroll: 0, netProfit: 0 };
      }
      chartDataMap[key].revenue += r.amount.toNumber();
    }
    for (const e of expenses) {
      const key = getGroupKey(e.expenseDate, input.groupBy);
      if (!chartDataMap[key]) {
        chartDataMap[key] = { period: key, revenue: 0, expense: 0, payroll: 0, netProfit: 0 };
      }
      const amt = e.amount.toNumber();
      if (e.category === "PAYROLL") {
        chartDataMap[key].payroll += amt;
      } else {
        chartDataMap[key].expense += amt;
      }
    }
    const chartData = Object.values(chartDataMap).sort((a, b) => a.period.localeCompare(b.period));
    for (const point of chartData) {
      point.netProfit = point.revenue - point.expense - point.payroll;
    }
    return chartData;
  })
);
var getProfitLossTransactions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const start = new Date(input.startDate);
    const end = new Date(input.endDate);
    const validRevenueSources = ["ORDER_PAYMENT", "MANUAL_REVENUE"];
    const validExpenseSources = ["MANUAL", "MATERIAL_PURCHASE", "SALARY_PAYMENT"];
    const validExpenseCategories = ["RAW_MATERIAL", "PAYROLL", "EXTERNAL"];
    const includeRevenue = !input.classification || input.classification === "REVENUE";
    let fetchRevenue = includeRevenue;
    const revenueWhere = {
      revenueDate: { gte: start, lte: end }
    };
    if (input.category) fetchRevenue = false;
    if (input.sourceType) {
      if (validRevenueSources.includes(input.sourceType)) {
        revenueWhere.sourceType = input.sourceType;
      } else {
        fetchRevenue = false;
      }
    }
    if (input.keyword) {
      revenueWhere.OR = [
        { revenueCode: { contains: input.keyword } },
        { description: { contains: input.keyword } }
      ];
    }
    const includeExpense = !input.classification || input.classification === "EXPENSE" || input.classification === "PAYROLL";
    let fetchExpense = includeExpense;
    const expenseWhere = {
      expenseDate: { gte: start, lte: end }
    };
    if (input.classification === "PAYROLL") {
      expenseWhere.category = "PAYROLL";
    } else if (input.classification === "EXPENSE") {
      expenseWhere.category = { not: "PAYROLL" };
    }
    if (input.category) {
      if (validExpenseCategories.includes(input.category)) {
        if (input.classification === "EXPENSE" && input.category === "PAYROLL") {
          fetchExpense = false;
        } else {
          expenseWhere.category = input.category;
        }
      } else {
        fetchExpense = false;
      }
    }
    if (input.sourceType) {
      if (validExpenseSources.includes(input.sourceType)) {
        expenseWhere.sourceType = input.sourceType;
      } else {
        fetchExpense = false;
      }
    }
    if (input.keyword) {
      expenseWhere.OR = [
        { expenseCode: { contains: input.keyword } },
        { description: { contains: input.keyword } }
      ];
    }
    const [revenues, expenses] = await Promise.all([
      fetchRevenue ? import_prisma.default.revenue.findMany({ where: revenueWhere }) : Promise.resolve([]),
      fetchExpense ? import_prisma.default.expense.findMany({ where: expenseWhere }) : Promise.resolve([])
    ]);
    const combined = [];
    for (const r of revenues) {
      combined.push({
        id: r.id,
        date: r.revenueDate.toISOString(),
        classification: "REVENUE",
        category: null,
        sourceType: r.sourceType,
        referenceCode: r.revenueCode,
        description: r.description,
        inflow: r.amount.toNumber(),
        outflow: 0
      });
    }
    for (const e of expenses) {
      combined.push({
        id: e.id,
        date: e.expenseDate.toISOString(),
        classification: e.category === "PAYROLL" ? "PAYROLL" : "EXPENSE",
        category: e.category,
        sourceType: e.sourceType,
        referenceCode: e.expenseCode,
        description: e.description,
        inflow: 0,
        outflow: e.amount.toNumber()
      });
    }
    combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    let totalInflow = 0;
    let totalOutflow = 0;
    for (const item of combined) {
      totalInflow += item.inflow;
      totalOutflow += item.outflow;
    }
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * pageSize;
    const list = combined.slice(skip, skip + pageSize);
    return {
      list,
      total: combined.length,
      summary: {
        totalInflow,
        totalOutflow,
        netProfit: totalInflow - totalOutflow
      }
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getProfitLossChartData,
  getProfitLossSummary,
  getProfitLossTransactions
});
