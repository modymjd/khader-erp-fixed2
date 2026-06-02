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

// src/backend/actions/OrderList.ts
var OrderList_exports = {};
__export(OrderList_exports, {
  getCustomerOptions: () => getCustomerOptions,
  getInvoiceSnapshots: () => getInvoiceSnapshots,
  getOrderList: () => getOrderList
});
module.exports = __toCommonJS(OrderList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getOrderList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = (Math.max(1, input.page) - 1) * Math.max(1, input.page_size);
    const take = Math.max(1, input.page_size);
    const where = {};
    if (input.keyword) {
      where.OR = [
        { orderCode: { contains: input.keyword } },
        { customer: { name: { contains: input.keyword } } },
        { customer: { customerCode: { contains: input.keyword } } }
      ];
    }
    if (input.customer_id) {
      where.customerId = input.customer_id;
    }
    if (input.order_statuses && input.order_statuses.length > 0) {
      where.status = { in: input.order_statuses };
    }
    if (input.payment_statuses && input.payment_statuses.length > 0) {
      where.paymentStatus = { in: input.payment_statuses };
    }
    if (input.start_date || input.end_date) {
      where.orderDate = {};
      if (input.start_date) {
        where.orderDate.gte = new Date(input.start_date);
      }
      if (input.end_date) {
        const endDate = new Date(input.end_date);
        endDate.setDate(endDate.getDate() + 1);
        where.orderDate.lt = endDate;
      }
    }
    let orderBy = { createdAt: "desc" };
    if (input.sort_by && input.sort_order) {
      if (input.sort_by === "customer_name") {
        orderBy = { customer: { name: input.sort_order } };
      } else {
        const fieldName = input.sort_by.replace("order_", "");
        orderBy = { [fieldName]: input.sort_order };
      }
    }
    const [orders, total_count, aggregates] = await Promise.all([
      import_prisma.default.salesorder.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          orderCode: true,
          customerId: true,
          orderDate: true,
          deliveryDate: true,
          totalAmount: true,
          paidAmount: true,
          remainingAmount: true,
          status: true,
          paymentStatus: true,
          customer: {
            select: { name: true }
          }
        }
      }),
      import_prisma.default.salesorder.count({ where }),
      import_prisma.default.salesorder.aggregate({
        where,
        _sum: {
          totalAmount: true,
          remainingAmount: true
        }
      })
    ]);
    const list = orders.map((order) => ({
      order_id: order.id,
      order_code: order.orderCode,
      customer_id: order.customerId,
      customer_name: order.customer.name,
      order_date: order.orderDate.toISOString(),
      order_deliveryDate: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      order_totalAmount: order.totalAmount.toNumber(),
      order_paidAmount: order.paidAmount.toNumber(),
      order_remainingAmount: order.remainingAmount.toNumber(),
      order_status: order.status,
      order_paymentStatus: order.paymentStatus
    }));
    return {
      list,
      total_count,
      metrics_totalOrders: total_count,
      metrics_totalValue: aggregates._sum.totalAmount?.toNumber() ?? 0,
      metrics_totalRemaining: aggregates._sum.remainingAmount?.toNumber() ?? 0
    };
  })
);
var getCustomerOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const customers = await import_prisma.default.customer.findMany({
      select: {
        id: true,
        name: true
      },
      orderBy: {
        name: "asc"
      }
    });
    return {
      list: customers.map((c) => ({
        customer_id: c.id,
        customer_name: c.name
      }))
    };
  })
);
var getInvoiceSnapshots = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.order_ids || input.order_ids.length === 0) {
      return { list: [] };
    }
    const orders = await import_prisma.default.salesorder.findMany({
      where: {
        id: { in: input.order_ids }
      },
      select: {
        id: true,
        orderCode: true,
        invoiceSnapshot: true
      }
    });
    return {
      list: orders.map((o) => ({
        order_id: o.id,
        order_code: o.orderCode,
        invoice_snapshot: o.invoiceSnapshot || null
      }))
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerOptions,
  getInvoiceSnapshots,
  getOrderList
});
