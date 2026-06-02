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

// src/backend/actions/CustomerPaymentRegistration.ts
var CustomerPaymentRegistration_exports = {};
__export(CustomerPaymentRegistration_exports, {
  getPaymentContext: () => getPaymentContext,
  registerPayment: () => registerPayment,
  searchCustomersForPayment: () => searchCustomersForPayment
});
module.exports = __toCommonJS(CustomerPaymentRegistration_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var searchCustomersForPayment = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const customers = await import_prisma.default.customer.findMany({
      where: {
        status: "ACTIVE",
        ...input.keyword ? {
          OR: [
            { name: { contains: input.keyword } },
            { customerCode: { contains: input.keyword } }
          ]
        } : {}
      },
      take: 20,
      orderBy: { updatedAt: "desc" }
    });
    return {
      customers: customers.map((c) => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        contact_info: c.phone || c.email || null
      }))
    };
  })
);
var getPaymentContext = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    let targetCustomerId = input.customer_id;
    let prefillOrderId = input.order_id;
    if (!targetCustomerId && input.order_id) {
      const order = await import_prisma.default.salesorder.findUnique({
        where: { id: input.order_id },
        select: { customerId: true }
      });
      if (!order) {
        throw new Error("Order not found.");
      }
      targetCustomerId = order.customerId;
    }
    if (!targetCustomerId) {
      throw new Error("Customer ID is required to fetch context.");
    }
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: targetCustomerId }
    });
    if (!customer) {
      throw new Error("Customer not found.");
    }
    const openOrders = await import_prisma.default.salesorder.findMany({
      where: {
        customerId: targetCustomerId,
        paymentStatus: { in: ["UNPAID", "PARTIALLY_PAID"] },
        status: { notIn: ["DRAFT", "CANCELLED"] }
      },
      orderBy: { orderDate: "asc" }
      // Oldest first for auto-allocation
    });
    if (prefillOrderId && !openOrders.some((o) => o.id === prefillOrderId)) {
      prefillOrderId = void 0;
    }
    return {
      customer: {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        primary_contact: customer.phone,
        current_total_debt: customer.remainingBalance.toNumber()
      },
      open_orders: openOrders.map((o) => ({
        order_id: o.id,
        order_code: o.orderCode,
        order_date: o.orderDate.toISOString(),
        order_status: o.status,
        total_amount: o.totalAmount.toNumber(),
        paid_amount: o.paidAmount.toNumber(),
        remaining_amount: o.remainingAmount.toNumber()
      })),
      prefill_order_id: prefillOrderId
    };
  })
);
var registerPayment = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.payment_amount <= 0) {
      throw new Error("Payment amount must be greater than zero.");
    }
    const totalAllocated = input.allocations.reduce((sum, a) => sum + a.allocated_amount, 0);
    if (Math.abs(totalAllocated - input.payment_amount) > 0.01) {
      throw new Error("Total allocated amount must exactly match the payment amount.");
    }
    const paymentResult = await import_prisma.default.$transaction(async (tx) => {
      const customer = await tx.customer.findUnique({
        where: { id: input.customer_id }
      });
      if (!customer) throw new Error("Customer not found.");
      const paymentCode = `PAY-${Date.now()}`;
      const payment = await tx.customerpayment.create({
        data: {
          paymentCode,
          customerId: input.customer_id,
          amount: input.payment_amount,
          paymentMethod: input.payment_method,
          paymentDate: new Date(input.payment_date),
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId
        }
      });
      for (const alloc of input.allocations) {
        if (alloc.allocated_amount <= 0) continue;
        const order = await tx.salesorder.findUnique({
          where: { id: alloc.order_id }
        });
        if (!order) throw new Error(`Order ${alloc.order_id} not found.`);
        if (order.customerId !== input.customer_id) throw new Error(`Order ${order.orderCode} does not belong to this customer.`);
        const currentRemaining = order.remainingAmount.toNumber();
        if (alloc.allocated_amount > currentRemaining + 0.01) {
          throw new Error(`Allocation for order ${order.orderCode} exceeds its remaining balance.`);
        }
        const newPaidAmount = order.paidAmount.toNumber() + alloc.allocated_amount;
        const newRemainingAmount = Math.max(0, currentRemaining - alloc.allocated_amount);
        const newPaymentStatus = newRemainingAmount <= 0 ? "FULLY_PAID" : newPaidAmount > 0 ? "PARTIALLY_PAID" : "UNPAID";
        await tx.customerpaymentallocation.create({
          data: {
            customerPaymentId: payment.id,
            orderId: order.id,
            allocatedAmount: alloc.allocated_amount
          }
        });
        await tx.salesorder.update({
          where: { id: order.id },
          data: {
            paidAmount: newPaidAmount,
            remainingAmount: newRemainingAmount,
            paymentStatus: newPaymentStatus
          }
        });
      }
      const currentCustTotalPaid = customer.totalPaid.toNumber();
      const currentCustRemaining = customer.remainingBalance.toNumber();
      const newCustTotalPaid = currentCustTotalPaid + input.payment_amount;
      const newCustRemaining = Math.max(0, currentCustRemaining - input.payment_amount);
      const newCustPaymentStatus = newCustRemaining <= 0 ? "FULLY_PAID" : newCustTotalPaid > 0 ? "PARTIALLY_PAID" : "UNPAID";
      await tx.customer.update({
        where: { id: customer.id },
        data: {
          totalPaid: newCustTotalPaid,
          remainingBalance: newCustRemaining,
          paymentStatus: newCustPaymentStatus
        }
      });
      const revenueCode = `REV-${Date.now()}`;
      await tx.revenue.create({
        data: {
          revenueCode,
          sourceType: "ORDER_PAYMENT",
          customerPaymentId: payment.id,
          description: `Payment ${paymentCode} from customer ${customer.name}`,
          amount: input.payment_amount,
          paymentMethod: input.payment_method,
          revenueDate: new Date(input.payment_date),
          notes: input.notes || null,
          createdById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "customerpayment",
          entityId: payment.id,
          newValue: {
            paymentCode,
            amount: input.payment_amount,
            method: input.payment_method,
            allocatedOrders: input.allocations.map((a) => a.order_id)
          }
        }
      });
      return payment;
    });
    return { payment_id: paymentResult.id };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getPaymentContext,
  registerPayment,
  searchCustomersForPayment
});
