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

// src/backend/actions/SalesReports.ts
var SalesReports_exports = {};
__export(SalesReports_exports, {
  getCustomerRevenueList: () => getCustomerRevenueList,
  getDashboardSummary: () => getDashboardSummary,
  getProductRevenueList: () => getProductRevenueList,
  getRevenueTimeline: () => getRevenueTimeline
});
module.exports = __toCommonJS(SalesReports_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var calculateGrowth = (current, comparison) => {
  if (comparison === 0) return current > 0 ? 100 : 0;
  return Number(((current - comparison) / comparison * 100).toFixed(2));
};
var formatDate = (date) => {
  return date.toISOString().split("T")[0];
};
var getDashboardSummary = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const startDate = new Date(input.start_date);
    const endDate = new Date(input.end_date);
    const revenueAggr = await import_prisma.default.revenue.groupBy({
      by: ["sourceType"],
      _sum: { amount: true },
      where: {
        revenueDate: { gte: startDate, lte: endDate }
      }
    });
    let orderPayments = 0;
    let manualRevenue = 0;
    revenueAggr.forEach((item) => {
      const amount = item._sum.amount?.toNumber() ?? 0;
      if (item.sourceType === "ORDER_PAYMENT") orderPayments += amount;
      if (item.sourceType === "MANUAL_REVENUE") manualRevenue += amount;
    });
    const totalRevenue = orderPayments + manualRevenue;
    let totalRevenueGrowth = null;
    if (input.comparison_start_date && input.comparison_end_date) {
      const compStartDate = new Date(input.comparison_start_date);
      const compEndDate = new Date(input.comparison_end_date);
      const compRevenueAggr = await import_prisma.default.revenue.aggregate({
        _sum: { amount: true },
        where: {
          revenueDate: { gte: compStartDate, lte: compEndDate }
        }
      });
      const compTotalRevenue = compRevenueAggr._sum.amount?.toNumber() ?? 0;
      totalRevenueGrowth = calculateGrowth(totalRevenue, compTotalRevenue);
    }
    const orderStatusAggr = await import_prisma.default.salesorder.groupBy({
      by: ["status"],
      _count: { id: true },
      where: {
        orderDate: { gte: startDate, lte: endDate }
      }
    });
    let totalOrders = 0;
    let convertedOrders = 0;
    let lostOrders = 0;
    const convertedStatuses = ["CONFIRMED", "IN_PRODUCTION", "READY", "DELIVERED", "COMPLETED"];
    const lostStatuses = ["CANCELLED", "RETURNED"];
    orderStatusAggr.forEach((item) => {
      const count = item._count.id;
      totalOrders += count;
      if (convertedStatuses.includes(item.status)) convertedOrders += count;
      if (lostStatuses.includes(item.status)) lostOrders += count;
    });
    const paymentStatusAggr = await import_prisma.default.salesorder.groupBy({
      by: ["paymentStatus"],
      _sum: { totalAmount: true },
      where: {
        orderDate: { gte: startDate, lte: endDate },
        status: { notIn: ["CANCELLED", "RETURNED"] }
      }
    });
    let fullyPaid = 0;
    let partiallyPaid = 0;
    let unpaid = 0;
    paymentStatusAggr.forEach((item) => {
      const amount = item._sum.totalAmount?.toNumber() ?? 0;
      if (item.paymentStatus === "FULLY_PAID") fullyPaid += amount;
      if (item.paymentStatus === "PARTIALLY_PAID") partiallyPaid += amount;
      if (item.paymentStatus === "UNPAID") unpaid += amount;
    });
    return {
      total_revenue: totalRevenue,
      total_revenue_growth: totalRevenueGrowth,
      revenue_composition: {
        order_payments: orderPayments,
        manual_revenue: manualRevenue
      },
      order_conversion: {
        total_orders: totalOrders,
        converted_orders: convertedOrders,
        lost_orders: lostOrders
      },
      payment_distribution: {
        fully_paid_amount: fullyPaid,
        partially_paid_amount: partiallyPaid,
        unpaid_amount: unpaid
      }
    };
  })
);
var getRevenueTimeline = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const startDate = new Date(input.start_date);
    const endDate = new Date(input.end_date);
    const currentRevenues = await import_prisma.default.revenue.findMany({
      where: { revenueDate: { gte: startDate, lte: endDate } },
      select: { revenueDate: true, amount: true }
    });
    const aggregateByDate = (records) => {
      const map = /* @__PURE__ */ new Map();
      for (const record of records) {
        const dateStr = formatDate(record.revenueDate);
        const amount = record.amount.toNumber();
        map.set(dateStr, (map.get(dateStr) || 0) + amount);
      }
      return Array.from(map.entries()).map(([date, revenue]) => ({ date, revenue })).sort((a, b) => a.date.localeCompare(b.date));
    };
    const currentPeriod = aggregateByDate(currentRevenues);
    let comparisonPeriod = [];
    if (input.comparison_start_date && input.comparison_end_date) {
      const compStartDate = new Date(input.comparison_start_date);
      const compEndDate = new Date(input.comparison_end_date);
      const compRevenues = await import_prisma.default.revenue.findMany({
        where: { revenueDate: { gte: compStartDate, lte: compEndDate } },
        select: { revenueDate: true, amount: true }
      });
      comparisonPeriod = aggregateByDate(compRevenues);
    }
    return {
      current_period: currentPeriod,
      comparison_period: comparisonPeriod
    };
  })
);
var getProductRevenueList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page ?? 1;
    const pageSize = input.page_size ?? 20;
    const startDate = new Date(input.start_date);
    const endDate = new Date(input.end_date);
    const products = await import_prisma.default.finalproduct.findMany({
      where: {
        orderItems: {
          some: {
            order: {
              orderDate: { gte: startDate, lte: endDate },
              status: { notIn: ["CANCELLED", "RETURNED", "DRAFT"] }
            }
          }
        }
      },
      select: {
        id: true,
        productCode: true,
        name: true,
        orderItems: {
          where: {
            order: {
              orderDate: { gte: startDate, lte: endDate },
              status: { notIn: ["CANCELLED", "RETURNED", "DRAFT"] }
            }
          },
          select: {
            quantity: true,
            lineTotal: true
          }
        }
      }
    });
    const aggregatedList = products.map((product) => {
      let totalQty = 0;
      let totalRevenue = 0;
      for (const item of product.orderItems) {
        totalQty += item.quantity.toNumber();
        totalRevenue += item.lineTotal.toNumber();
      }
      return {
        product_id: product.id,
        product_code: product.productCode,
        product_name: product.name,
        total_qty_sold: totalQty,
        total_net_revenue: totalRevenue,
        average_unit_price: totalQty > 0 ? Number((totalRevenue / totalQty).toFixed(2)) : 0
      };
    });
    aggregatedList.sort((a, b) => {
      if (b.total_net_revenue !== a.total_net_revenue) {
        return b.total_net_revenue - a.total_net_revenue;
      }
      return a.product_name.localeCompare(b.product_name);
    });
    const total = aggregatedList.length;
    const skip = (page - 1) * pageSize;
    const paginatedList = aggregatedList.slice(skip, skip + pageSize);
    return {
      list: paginatedList,
      total
    };
  })
);
var getCustomerRevenueList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page ?? 1;
    const pageSize = input.page_size ?? 20;
    const startDate = new Date(input.start_date);
    const endDate = new Date(input.end_date);
    const customers = await import_prisma.default.customer.findMany({
      where: {
        orders: {
          some: {
            orderDate: { gte: startDate, lte: endDate },
            status: { notIn: ["CANCELLED", "RETURNED", "DRAFT"] }
          }
        }
      },
      select: {
        id: true,
        customerCode: true,
        name: true,
        remainingBalance: true,
        orders: {
          where: {
            orderDate: { gte: startDate, lte: endDate },
            status: { notIn: ["CANCELLED", "RETURNED", "DRAFT"] }
          },
          select: {
            paidAmount: true
          }
        }
      }
    });
    const aggregatedList = customers.map((customer) => {
      let paidRevenue = 0;
      for (const order of customer.orders) {
        paidRevenue += order.paidAmount.toNumber();
      }
      return {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        total_orders: customer.orders.length,
        paid_revenue: paidRevenue,
        outstanding_balance: customer.remainingBalance.toNumber()
      };
    });
    aggregatedList.sort((a, b) => {
      if (b.paid_revenue !== a.paid_revenue) {
        return b.paid_revenue - a.paid_revenue;
      }
      return a.customer_name.localeCompare(b.customer_name);
    });
    const total = aggregatedList.length;
    const skip = (page - 1) * pageSize;
    const paginatedList = aggregatedList.slice(skip, skip + pageSize);
    return {
      list: paginatedList,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerRevenueList,
  getDashboardSummary,
  getProductRevenueList,
  getRevenueTimeline
});
