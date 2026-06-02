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

// src/backend/actions/MainDashboard.ts
var MainDashboard_exports = {};
__export(MainDashboard_exports, {
  getDashboardKPIs: () => getDashboardKPIs,
  getFloorOperationsSnapshot: () => getFloorOperationsSnapshot,
  getInventoryAlerts: () => getInventoryAlerts,
  getOrderWorkflowSummary: () => getOrderWorkflowSummary,
  getRecentPaymentActivity: () => getRecentPaymentActivity,
  getSalesVsExpensesChart: () => getSalesVsExpensesChart
});
module.exports = __toCommonJS(MainDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var ALLOWED_DASHBOARD_ROLES = [import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER, import_action_utils.UserRole.INVENTORY_MANAGER, import_action_utils.UserRole.HR_MANAGER];
function parseDateRange(startDate, endDate) {
  const currentStart = /* @__PURE__ */ new Date(`${startDate}T00:00:00.000Z`);
  const currentEnd = /* @__PURE__ */ new Date(`${endDate}T23:59:59.999Z`);
  const durationMs = currentEnd.getTime() - currentStart.getTime();
  const previousEnd = new Date(currentStart.getTime() - 1);
  const previousStart = new Date(previousEnd.getTime() - durationMs);
  return { currentStart, currentEnd, previousStart, previousEnd };
}
function calculateGrowth(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Number(((current - previous) / previous * 100).toFixed(2));
}
var getDashboardKPIs = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async (input) => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const { currentStart, currentEnd, previousStart, previousEnd } = parseDateRange(input.startDate, input.endDate);
    const canViewSales = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.SALES_MANAGER;
    const canViewExpenses = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.INVENTORY_MANAGER || role === import_action_utils.UserRole.HR_MANAGER;
    const canViewSalaries = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.HR_MANAGER;
    let currentSales = 0;
    let currentExpenses = 0;
    let currentSalaries = 0;
    if (canViewSales) {
      const revCurrent = await import_prisma.default.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: currentStart, lte: currentEnd } }
      });
      currentSales = revCurrent._sum.amount?.toNumber() || 0;
    }
    if (canViewExpenses) {
      const expCurrent = await import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: currentStart, lte: currentEnd } }
      });
      currentExpenses = expCurrent._sum.amount?.toNumber() || 0;
    }
    if (canViewSalaries) {
      const salCurrent = await import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { category: "PAYROLL", expenseDate: { gte: currentStart, lte: currentEnd } }
      });
      currentSalaries = salCurrent._sum.amount?.toNumber() || 0;
    }
    let prevSales = 0;
    let prevExpenses = 0;
    let prevSalaries = 0;
    if (canViewSales) {
      const revPrev = await import_prisma.default.revenue.aggregate({
        _sum: { amount: true },
        where: { revenueDate: { gte: previousStart, lte: previousEnd } }
      });
      prevSales = revPrev._sum.amount?.toNumber() || 0;
    }
    if (canViewExpenses) {
      const expPrev = await import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { expenseDate: { gte: previousStart, lte: previousEnd } }
      });
      prevExpenses = expPrev._sum.amount?.toNumber() || 0;
    }
    if (canViewSalaries) {
      const salPrev = await import_prisma.default.expense.aggregate({
        _sum: { amount: true },
        where: { category: "PAYROLL", expenseDate: { gte: previousStart, lte: previousEnd } }
      });
      prevSalaries = salPrev._sum.amount?.toNumber() || 0;
    }
    const currentNetProfit = currentSales - currentExpenses;
    const prevNetProfit = prevSales - prevExpenses;
    return {
      kpis: {
        totalSales: currentSales,
        totalSalesGrowth: calculateGrowth(currentSales, prevSales),
        totalExpenses: currentExpenses,
        totalExpensesGrowth: calculateGrowth(currentExpenses, prevExpenses),
        totalSalaries: currentSalaries,
        totalSalariesGrowth: calculateGrowth(currentSalaries, prevSalaries),
        netProfit: currentNetProfit,
        netProfitGrowth: calculateGrowth(currentNetProfit, prevNetProfit)
      }
    };
  })
);
var getSalesVsExpensesChart = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async (input) => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const { currentStart, currentEnd } = parseDateRange(input.startDate, input.endDate);
    const canViewSales = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.SALES_MANAGER;
    const canViewExpenses = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.INVENTORY_MANAGER || role === import_action_utils.UserRole.HR_MANAGER;
    const dailyMap = /* @__PURE__ */ new Map();
    let curr = new Date(currentStart);
    while (curr <= currentEnd) {
      const dateStr = curr.toISOString().split("T")[0];
      dailyMap.set(dateStr, { date: dateStr, sales: 0, expenses: 0 });
      curr.setDate(curr.getDate() + 1);
    }
    if (canViewSales) {
      const revenues = await import_prisma.default.revenue.findMany({
        where: { revenueDate: { gte: currentStart, lte: currentEnd } },
        select: { revenueDate: true, amount: true }
      });
      revenues.forEach((r) => {
        const dStr = r.revenueDate.toISOString().split("T")[0];
        if (dailyMap.has(dStr)) {
          dailyMap.get(dStr).sales += r.amount.toNumber();
        }
      });
    }
    if (canViewExpenses) {
      const expenses = await import_prisma.default.expense.findMany({
        where: { expenseDate: { gte: currentStart, lte: currentEnd } },
        select: { expenseDate: true, amount: true }
      });
      expenses.forEach((e) => {
        const dStr = e.expenseDate.toISOString().split("T")[0];
        if (dailyMap.has(dStr)) {
          dailyMap.get(dStr).expenses += e.amount.toNumber();
        }
      });
    }
    return {
      chartData: Array.from(dailyMap.values()).sort((a, b) => a.date.localeCompare(b.date))
    };
  })
);
var getRecentPaymentActivity = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async () => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const canViewInbound = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.SALES_MANAGER;
    const canViewOutbound = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.INVENTORY_MANAGER || role === import_action_utils.UserRole.HR_MANAGER;
    const feed = [];
    if (canViewInbound) {
      const inbound = await import_prisma.default.customerpayment.findMany({
        take: 20,
        orderBy: { paymentDate: "desc" },
        include: { customer: { select: { name: true } } }
      });
      inbound.forEach((p) => {
        feed.push({
          activity_id: p.id,
          direction: "INBOUND",
          entity_name: p.customer.name,
          timestamp: p.paymentDate.toISOString(),
          amount: p.amount.toNumber(),
          method: p.paymentMethod
        });
      });
    }
    if (canViewOutbound) {
      const outbound = await import_prisma.default.supplierpayment.findMany({
        take: 20,
        orderBy: { paymentDate: "desc" },
        include: { supplier: { select: { name: true } } }
      });
      outbound.forEach((p) => {
        feed.push({
          activity_id: p.id,
          direction: "OUTBOUND",
          entity_name: p.supplier.name,
          timestamp: p.paymentDate.toISOString(),
          amount: p.amount.toNumber(),
          method: p.paymentMethod
        });
      });
    }
    feed.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return {
      feed: feed.slice(0, 20)
    };
  })
);
var getInventoryAlerts = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async () => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const canViewInventory = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.INVENTORY_MANAGER;
    if (!canViewInventory) {
      return { alerts: [] };
    }
    const alerts = [];
    const rawMaterials = await import_prisma.default.rawmaterial.findMany({
      where: {
        quantity: { lte: import_prisma.default.rawmaterial.fields.lowStockThreshold }
      },
      select: { id: true, name: true, materialCode: true, quantity: true, lowStockThreshold: true }
    });
    rawMaterials.forEach((rm) => {
      const qty = rm.quantity.toNumber();
      const threshold = rm.lowStockThreshold.toNumber();
      if (qty <= threshold) {
        alerts.push({
          item_id: rm.id,
          item_type: "RAW_MATERIAL",
          item_name: rm.name,
          item_code: rm.materialCode,
          current_quantity: qty,
          threshold,
          severity: qty === 0 ? "OUT_OF_STOCK" : "LOW_STOCK"
        });
      }
    });
    const finalProducts = await import_prisma.default.finalproduct.findMany({
      where: {
        quantity: { lte: import_prisma.default.finalproduct.fields.lowStockThreshold }
      },
      select: { id: true, name: true, productCode: true, quantity: true, lowStockThreshold: true }
    });
    finalProducts.forEach((fp) => {
      const qty = fp.quantity.toNumber();
      const threshold = fp.lowStockThreshold.toNumber();
      if (qty <= threshold) {
        alerts.push({
          item_id: fp.id,
          item_type: "FINAL_PRODUCT",
          item_name: fp.name,
          item_code: fp.productCode,
          current_quantity: qty,
          threshold,
          severity: qty === 0 ? "OUT_OF_STOCK" : "LOW_STOCK"
        });
      }
    });
    alerts.sort((a, b) => {
      if (a.severity === "OUT_OF_STOCK" && b.severity !== "OUT_OF_STOCK") return -1;
      if (b.severity === "OUT_OF_STOCK" && a.severity !== "OUT_OF_STOCK") return 1;
      return a.current_quantity - b.current_quantity;
    });
    return { alerts };
  })
);
var getOrderWorkflowSummary = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async () => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const canViewSales = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.SALES_MANAGER;
    if (!canViewSales) {
      return { summary: [] };
    }
    const groups = await import_prisma.default.salesorder.groupBy({
      by: ["status"],
      _count: { id: true }
    });
    const summary = groups.map((g) => ({
      status: g.status,
      count: g._count.id
    }));
    return { summary };
  })
);
var getFloorOperationsSnapshot = (0, import_action_utils.requireRole)(ALLOWED_DASHBOARD_ROLES)(
  (0, import_action_utils.withResult)(async () => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const canViewHR = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.HR_MANAGER;
    const canViewProduction = role === import_action_utils.UserRole.ADMIN || role === import_action_utils.UserRole.INVENTORY_MANAGER;
    const attendanceSnapshot = { present: 0, absent: 0, late: 0, onLeave: 0 };
    const productionSnapshot = [];
    if (canViewHR) {
      const today = /* @__PURE__ */ new Date();
      const startOfDay = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 0, 0, 0));
      const endOfDay = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 23, 59, 59, 999));
      const attendanceRecords = await import_prisma.default.attendance.groupBy({
        by: ["status"],
        where: { attendanceDate: { gte: startOfDay, lte: endOfDay } },
        _count: { id: true }
      });
      attendanceRecords.forEach((record) => {
        if (record.status === "PRESENT") attendanceSnapshot.present = record._count.id;
        if (record.status === "ABSENT") attendanceSnapshot.absent = record._count.id;
        if (record.status === "LATE") attendanceSnapshot.late = record._count.id;
      });
      const employeesOnLeave = await import_prisma.default.employee.count({
        where: { status: "ON_LEAVE" }
      });
      attendanceSnapshot.onLeave = employeesOnLeave;
    }
    if (canViewProduction) {
      const activeProductions = await import_prisma.default.productionorder.findMany({
        where: { status: { in: ["PLANNED", "IN_PROGRESS"] } },
        include: { product: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 10
      });
      activeProductions.forEach((prod) => {
        productionSnapshot.push({
          production_id: prod.id,
          product_name: prod.product.name,
          planned_qty: prod.plannedQuantity.toNumber(),
          produced_qty: prod.producedQuantity.toNumber(),
          status: prod.status
        });
      });
    }
    return {
      attendance: attendanceSnapshot,
      production: productionSnapshot
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDashboardKPIs,
  getFloorOperationsSnapshot,
  getInventoryAlerts,
  getOrderWorkflowSummary,
  getRecentPaymentActivity,
  getSalesVsExpensesChart
});
