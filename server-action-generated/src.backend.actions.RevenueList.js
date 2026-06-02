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

// src/backend/actions/RevenueList.ts
var RevenueList_exports = {};
__export(RevenueList_exports, {
  getRevenueList: () => getRevenueList
});
module.exports = __toCommonJS(RevenueList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getRevenueList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const andConditions = [];
    if (input.keyword) {
      andConditions.push({
        OR: [
          { revenueCode: { contains: input.keyword } },
          { description: { contains: input.keyword } },
          { customerPayment: { reference: { contains: input.keyword } } },
          { customerPayment: { paymentCode: { contains: input.keyword } } }
        ]
      });
    }
    if (input.sourceType) {
      andConditions.push({ sourceType: input.sourceType });
    }
    if (input.paymentMethod) {
      andConditions.push({ paymentMethod: input.paymentMethod });
    }
    if (input.paymentStatus) {
      if (input.paymentStatus === "FULLY_PAID") {
        andConditions.push({
          OR: [
            { sourceType: "MANUAL_REVENUE" },
            {
              customerPayment: {
                allocations: {
                  some: { order: { paymentStatus: "FULLY_PAID" } }
                }
              }
            }
          ]
        });
      } else {
        andConditions.push({
          customerPayment: {
            allocations: {
              some: { order: { paymentStatus: input.paymentStatus } }
            }
          }
        });
      }
    }
    if (input.startDate || input.endDate) {
      const dateCondition = {};
      if (input.startDate) {
        dateCondition.gte = new Date(input.startDate);
      }
      if (input.endDate) {
        const end = new Date(input.endDate);
        end.setUTCHours(23, 59, 59, 999);
        dateCondition.lte = end;
      }
      andConditions.push({ revenueDate: dateCondition });
    }
    const where = andConditions.length > 0 ? { AND: andConditions } : {};
    const [total, records, summaryGroups] = await Promise.all([
      import_prisma.default.revenue.count({ where }),
      import_prisma.default.revenue.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { revenueDate: "desc" },
        include: {
          customerPayment: {
            include: {
              allocations: {
                include: {
                  order: true
                }
              }
            }
          }
        }
      }),
      import_prisma.default.revenue.groupBy({
        by: ["sourceType"],
        where,
        _sum: { amount: true }
      })
    ]);
    let totalRevenue = 0;
    let orderRevenue = 0;
    let manualRevenue = 0;
    for (const group of summaryGroups) {
      const amt = group._sum.amount?.toNumber() || 0;
      totalRevenue += amt;
      if (group.sourceType === "ORDER_PAYMENT") {
        orderRevenue += amt;
      } else if (group.sourceType === "MANUAL_REVENUE") {
        manualRevenue += amt;
      }
    }
    const list = records.map((r) => {
      let order_id = null;
      let source_reference = r.customerPayment?.reference || r.customerPayment?.paymentCode || "";
      let payment_status = "FULLY_PAID";
      if (r.sourceType === "ORDER_PAYMENT" && r.customerPayment) {
        const firstAllocation = r.customerPayment.allocations?.[0];
        if (firstAllocation?.order) {
          order_id = firstAllocation.order.id;
          if (!source_reference) {
            source_reference = firstAllocation.order.orderCode;
          }
          payment_status = firstAllocation.order.paymentStatus;
        }
      } else {
        if (!source_reference) {
          source_reference = r.revenueCode;
        }
      }
      return {
        revenue_id: r.id,
        revenue_code: r.revenueCode,
        revenue_date: r.revenueDate.toISOString(),
        source_type: r.sourceType,
        source_reference,
        order_id,
        description: r.description,
        amount: r.amount.toNumber(),
        payment_method: r.paymentMethod,
        payment_status
      };
    });
    return {
      list,
      total,
      summary: {
        total_revenue: totalRevenue,
        order_revenue: orderRevenue,
        manual_revenue: manualRevenue
      }
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getRevenueList
});
