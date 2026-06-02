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

// src/backend/actions/ExpenseAnalytics.ts
var ExpenseAnalytics_exports = {};
__export(ExpenseAnalytics_exports, {
  getExpenseAnalytics: () => getExpenseAnalytics
});
module.exports = __toCommonJS(ExpenseAnalytics_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function getWeekString(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${d.getUTCFullYear()}-W${weekNo.toString().padStart(2, "0")}`;
}
function formatPeriodKey(date, granularity) {
  if (granularity === "MONTHLY") {
    return date.toISOString().substring(0, 7);
  }
  if (granularity === "WEEKLY") {
    return getWeekString(date);
  }
  return date.toISOString().split("T")[0];
}
function calculatePoPChange(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Number(((current - previous) / previous * 100).toFixed(2));
}
var getExpenseAnalytics = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const now = /* @__PURE__ */ new Date();
    const start = input.startDate ? new Date(input.startDate) : new Date(now.getFullYear(), now.getMonth(), 1);
    const end = input.endDate ? new Date(input.endDate) : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    const granularity = input.granularity || "DAILY";
    const periodDurationMs = end.getTime() - start.getTime();
    const prevStart = new Date(start.getTime() - periodDurationMs - 1);
    const prevEnd = new Date(start.getTime() - 1);
    prevStart.setHours(0, 0, 0, 0);
    prevEnd.setHours(23, 59, 59, 999);
    const [currentExpenses, prevExpenses] = await Promise.all([
      import_prisma.default.expense.findMany({
        where: { expenseDate: { gte: start, lte: end } },
        select: { category: true, sourceType: true, amount: true, expenseDate: true }
      }),
      import_prisma.default.expense.findMany({
        where: { expenseDate: { gte: prevStart, lte: prevEnd } },
        select: { category: true, sourceType: true, amount: true }
      })
    ]);
    let totalCurrent = 0;
    const currentByCategory = { RAW_MATERIAL: 0, PAYROLL: 0, EXTERNAL: 0 };
    const currentDetailMap = /* @__PURE__ */ new Map();
    const trendMap = /* @__PURE__ */ new Map();
    for (const exp of currentExpenses) {
      const amount = exp.amount.toNumber();
      totalCurrent += amount;
      const category = exp.category;
      const sourceType = exp.sourceType;
      if (category in currentByCategory) {
        currentByCategory[category] += amount;
      }
      const detailKey = `${category}_${sourceType}`;
      const existingDetail = currentDetailMap.get(detailKey) || { count: 0, sum: 0 };
      existingDetail.count += 1;
      existingDetail.sum += amount;
      currentDetailMap.set(detailKey, existingDetail);
      const periodKey = formatPeriodKey(exp.expenseDate, granularity);
      const existingTrend = trendMap.get(periodKey) || { period: periodKey, rawMaterial: 0, payroll: 0, external: 0 };
      if (category === "RAW_MATERIAL") existingTrend.rawMaterial += amount;
      if (category === "PAYROLL") existingTrend.payroll += amount;
      if (category === "EXTERNAL") existingTrend.external += amount;
      trendMap.set(periodKey, existingTrend);
    }
    let totalPrev = 0;
    const prevByCategory = { RAW_MATERIAL: 0, PAYROLL: 0, EXTERNAL: 0 };
    const prevDetailMap = /* @__PURE__ */ new Map();
    for (const exp of prevExpenses) {
      const amount = exp.amount.toNumber();
      totalPrev += amount;
      const category = exp.category;
      const sourceType = exp.sourceType;
      if (category in prevByCategory) {
        prevByCategory[category] += amount;
      }
      const detailKey = `${category}_${sourceType}`;
      prevDetailMap.set(detailKey, (prevDetailMap.get(detailKey) || 0) + amount);
    }
    const kpis = {
      total: {
        totalAmount: totalCurrent,
        percentageOfTotal: totalCurrent > 0 ? 100 : 0,
        popChangePercentage: calculatePoPChange(totalCurrent, totalPrev)
      },
      rawMaterial: {
        totalAmount: currentByCategory.RAW_MATERIAL,
        percentageOfTotal: totalCurrent > 0 ? Number((currentByCategory.RAW_MATERIAL / totalCurrent * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.RAW_MATERIAL, prevByCategory.RAW_MATERIAL)
      },
      payroll: {
        totalAmount: currentByCategory.PAYROLL,
        percentageOfTotal: totalCurrent > 0 ? Number((currentByCategory.PAYROLL / totalCurrent * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.PAYROLL, prevByCategory.PAYROLL)
      },
      external: {
        totalAmount: currentByCategory.EXTERNAL,
        percentageOfTotal: totalCurrent > 0 ? Number((currentByCategory.EXTERNAL / totalCurrent * 100).toFixed(2)) : 0,
        popChangePercentage: calculatePoPChange(currentByCategory.EXTERNAL, prevByCategory.EXTERNAL)
      }
    };
    const trendData = Array.from(trendMap.values()).sort((a, b) => a.period.localeCompare(b.period));
    const categoryDistribution = Array.from(currentDetailMap.entries()).map(([key, data]) => {
      const [categoryStr, sourceTypeStr] = key.split("_");
      const category = categoryStr;
      const sourceType = sourceTypeStr;
      const prevSum = prevDetailMap.get(key) || 0;
      const popChange = calculatePoPChange(data.sum, prevSum);
      let trendDirection = "FLAT";
      if (popChange > 0) trendDirection = "UP";
      if (popChange < 0) trendDirection = "DOWN";
      return {
        category,
        sourceType,
        transactionCount: data.count,
        totalAmount: data.sum,
        percentageOfTotal: totalCurrent > 0 ? Number((data.sum / totalCurrent * 100).toFixed(2)) : 0,
        popTrendDirection: trendDirection
      };
    }).sort((a, b) => b.totalAmount - a.totalAmount);
    return {
      kpis,
      trendData,
      categoryDistribution
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getExpenseAnalytics
});
