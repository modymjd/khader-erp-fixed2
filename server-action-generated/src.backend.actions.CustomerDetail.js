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

// src/backend/actions/CustomerDetail.ts
var CustomerDetail_exports = {};
__export(CustomerDetail_exports, {
  getCustomerDetail: () => getCustomerDetail,
  getCustomerOrders: () => getCustomerOrders,
  getCustomerPayments: () => getCustomerPayments,
  getCustomerReturns: () => getCustomerReturns
});
module.exports = __toCommonJS(CustomerDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId } = input;
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: customerId }
    });
    if (!customer) {
      throw new Error("Customer not found");
    }
    const openOrders = await import_prisma.default.salesorder.findMany({
      where: {
        customerId,
        remainingAmount: { gt: 0 },
        status: { notIn: ["CANCELLED", "RETURNED"] }
      },
      select: { remainingAmount: true, deliveryDate: true, orderDate: true }
    });
    const now = /* @__PURE__ */ new Date();
    let notOverdue = 0;
    let overdue1To30 = 0;
    let overdue31To60 = 0;
    let overdue60Plus = 0;
    for (const order of openOrders) {
      const remaining = order.remainingAmount.toNumber();
      const referenceDate = order.deliveryDate || order.orderDate;
      const diffTime = now.getTime() - referenceDate.getTime();
      const diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24));
      if (diffDays <= 0) {
        notOverdue += remaining;
      } else if (diffDays <= 30) {
        overdue1To30 += remaining;
      } else if (diffDays <= 60) {
        overdue31To60 += remaining;
      } else {
        overdue60Plus += remaining;
      }
    }
    return {
      profile: {
        id: customer.id,
        customerCode: customer.customerCode,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        category: customer.category,
        status: customer.status,
        registrationDate: customer.createdAt.toISOString(),
        notes: customer.notes,
        totalPurchasedQuantity: customer.totalPurchasedQuantity.toNumber(),
        totalSalesValue: customer.totalSalesValue.toNumber(),
        totalPaid: customer.totalPaid.toNumber(),
        remainingBalance: customer.remainingBalance.toNumber(),
        paymentStatus: customer.paymentStatus
      },
      aging: {
        notOverdue,
        overdue1To30,
        overdue31To60,
        overdue60Plus
      }
    };
  })
);
var getCustomerOrders = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId, filter, page = 1, pageSize = 20 } = input;
    const skip = (page - 1) * pageSize;
    const whereClause = { customerId };
    if (filter === "OPEN") {
      whereClause.status = { notIn: ["COMPLETED", "CANCELLED", "RETURNED"] };
    }
    const [list, total] = await Promise.all([
      import_prisma.default.salesorder.findMany({
        where: whereClause,
        orderBy: { orderDate: "desc" },
        skip,
        take: pageSize
      }),
      import_prisma.default.salesorder.count({ where: whereClause })
    ]);
    return {
      list: list.map((order) => ({
        id: order.id,
        orderCode: order.orderCode,
        orderDate: order.orderDate.toISOString(),
        deliveryDate: order.deliveryDate?.toISOString() || null,
        totalAmount: order.totalAmount.toNumber(),
        paidAmount: order.paidAmount.toNumber(),
        remainingAmount: order.remainingAmount.toNumber(),
        status: order.status,
        paymentStatus: order.paymentStatus
      })),
      total
    };
  })
);
var getCustomerPayments = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId, startDate, endDate, page = 1, pageSize = 20 } = input;
    const skip = (page - 1) * pageSize;
    const whereClause = { customerId };
    if (startDate || endDate) {
      whereClause.paymentDate = {};
      if (startDate) {
        whereClause.paymentDate.gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setDate(end.getDate() + 1);
        whereClause.paymentDate.lt = end;
      }
    }
    const [list, total] = await Promise.all([
      import_prisma.default.customerpayment.findMany({
        where: whereClause,
        orderBy: { paymentDate: "desc" },
        skip,
        take: pageSize,
        include: { allocations: { select: { allocatedAmount: true } } }
      }),
      import_prisma.default.customerpayment.count({ where: whereClause })
    ]);
    return {
      list: list.map((payment) => {
        const allocatedAmount = payment.allocations.reduce((sum, a) => sum + a.allocatedAmount.toNumber(), 0);
        const unallocatedAmount = payment.amount.toNumber() - allocatedAmount;
        return {
          id: payment.id,
          paymentCode: payment.paymentCode,
          paymentDate: payment.paymentDate.toISOString(),
          amount: payment.amount.toNumber(),
          allocatedAmount,
          unallocatedAmount,
          paymentMethod: payment.paymentMethod,
          reference: payment.reference,
          notes: payment.notes
        };
      }),
      total
    };
  })
);
var getCustomerReturns = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { customerId, status, page = 1, pageSize = 20 } = input;
    const skip = (page - 1) * pageSize;
    const whereClause = { customerId, type: "CUSTOMER_RETURN" };
    if (status && status !== "ALL") {
      whereClause.status = status;
    }
    const [list, total] = await Promise.all([
      import_prisma.default.returndoc.findMany({
        where: whereClause,
        orderBy: { returnDate: "desc" },
        skip,
        take: pageSize,
        include: { order: { select: { orderCode: true } } }
      }),
      import_prisma.default.returndoc.count({ where: whereClause })
    ]);
    return {
      list: list.map((ret) => ({
        id: ret.id,
        returnCode: ret.returnCode,
        returnDate: ret.returnDate.toISOString(),
        orderId: ret.orderId,
        orderCode: ret.order?.orderCode || null,
        financialImpact: ret.financialImpact.toNumber(),
        reason: ret.reason,
        status: ret.status
      })),
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerDetail,
  getCustomerOrders,
  getCustomerPayments,
  getCustomerReturns
});
