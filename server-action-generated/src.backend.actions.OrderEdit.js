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

// src/backend/actions/OrderEdit.ts
var OrderEdit_exports = {};
__export(OrderEdit_exports, {
  getCustomerOptions: () => getCustomerOptions,
  getOrderDetails: () => getOrderDetails,
  getProductOptions: () => getProductOptions,
  updateSalesOrder: () => updateSalesOrder
});
module.exports = __toCommonJS(OrderEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const customers = await import_prisma.default.customer.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        customerCode: true,
        name: true,
        remainingBalance: true,
        category: true
      },
      orderBy: { name: "asc" }
    });
    return {
      list: customers.map((c) => ({
        customer_id: c.id,
        customer_code: c.customerCode,
        customer_name: c.name,
        remaining_balance: c.remainingBalance.toNumber(),
        category: c.category
      }))
    };
  })
);
var getProductOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const products = await import_prisma.default.finalproduct.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        productCode: true,
        name: true,
        quantity: true,
        unitPrice: true
      },
      orderBy: { name: "asc" }
    });
    return {
      list: products.map((p) => ({
        product_id: p.id,
        product_code: p.productCode,
        product_name: p.name,
        stock_quantity: p.quantity.toNumber(),
        unit_price: p.unitPrice.toNumber()
      }))
    };
  })
);
var getOrderDetails = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (salesorderId) => {
    const order = await import_prisma.default.salesorder.findUnique({
      where: { id: salesorderId },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        }
      }
    });
    if (!order) {
      throw new Error("Order not found");
    }
    let parsedNotes = "";
    let parsedMemo = "";
    if (order.notes) {
      try {
        const parsed = JSON.parse(order.notes);
        parsedNotes = parsed.orderNotes || "";
        parsedMemo = parsed.internalMemo || "";
      } catch (e) {
        parsedNotes = order.notes;
      }
    }
    return {
      order_id: order.id,
      order_code: order.orderCode,
      status: order.status,
      payment_status: order.paymentStatus,
      customer_id: order.customerId,
      customer_name: order.customer.name,
      customer_balance: order.customer.remainingBalance.toNumber(),
      customer_category: order.customer.category,
      order_date: order.orderDate.toISOString(),
      delivery_date: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      invoice_number: order.invoiceNumber,
      notes: parsedNotes,
      internal_memo: parsedMemo,
      subtotal_amount: order.subtotalAmount.toNumber(),
      discount_amount: order.discountAmount.toNumber(),
      tax_amount: order.taxAmount.toNumber(),
      total_amount: order.totalAmount.toNumber(),
      paid_amount: order.paidAmount.toNumber(),
      remaining_amount: order.remainingAmount.toNumber(),
      items: order.items.map((item) => ({
        item_id: item.id,
        product_id: item.productId,
        product_code: item.product.productCode,
        product_name: item.product.name,
        stock_quantity: item.product.quantity.toNumber(),
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        discount_amount: item.discountAmount.toNumber(),
        tax_amount: item.taxAmount.toNumber(),
        line_total: item.lineTotal.toNumber()
      }))
    };
  })
);
var updateSalesOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.items || input.items.length === 0) {
      throw new Error("Order must contain at least one item");
    }
    return await import_prisma.default.$transaction(async (tx) => {
      const oldOrder = await tx.salesorder.findUnique({
        where: { id: input.order_id },
        include: { items: true }
      });
      if (!oldOrder) {
        throw new Error("Order not found");
      }
      if (oldOrder.status !== "DRAFT" && oldOrder.status !== "PENDING") {
        throw new Error("Order is locked for editing due to its current lifecycle stage");
      }
      let subtotal = 0;
      let discount = 0;
      let tax = 0;
      for (const item of input.items) {
        if (item.quantity <= 0) throw new Error("Item quantity must be greater than 0");
        subtotal += item.quantity * item.unit_price;
        discount += item.discount_amount;
        tax += item.tax_amount;
      }
      const newTotal = subtotal - discount + tax;
      const oldTotal = oldOrder.totalAmount.toNumber();
      const paidAmount = oldOrder.paidAmount.toNumber();
      const newRemaining = newTotal - paidAmount;
      let paymentStatus = "UNPAID";
      if (paidAmount > 0) {
        paymentStatus = newRemaining <= 0 ? "FULLY_PAID" : "PARTIALLY_PAID";
      }
      const oldQtySum = oldOrder.items.reduce((sum, item) => sum + item.quantity.toNumber(), 0);
      const newQtySum = input.items.reduce((sum, item) => sum + item.quantity, 0);
      const adjustCustomerStats = async (custId, qtyDiff, amountDiff) => {
        const cust = await tx.customer.findUnique({ where: { id: custId } });
        if (!cust) return;
        const nextSalesValue = cust.totalSalesValue.toNumber() + amountDiff;
        const nextRemaining = cust.remainingBalance.toNumber() + amountDiff;
        const nextQty = cust.totalPurchasedQuantity.toNumber() + qtyDiff;
        const isFullyPaid = nextRemaining <= 0 && cust.totalPaid.toNumber() > 0;
        const isUnpaid = cust.totalPaid.toNumber() === 0;
        const custPaymentStatus = isFullyPaid ? "FULLY_PAID" : isUnpaid ? "UNPAID" : "PARTIALLY_PAID";
        await tx.customer.update({
          where: { id: custId },
          data: {
            totalSalesValue: nextSalesValue,
            remainingBalance: nextRemaining,
            totalPurchasedQuantity: nextQty,
            paymentStatus: custPaymentStatus
          }
        });
      };
      if (oldOrder.customerId === input.customer_id) {
        const diffQty = newQtySum - oldQtySum;
        const diffAmount = newTotal - oldTotal;
        if (diffQty !== 0 || diffAmount !== 0) {
          await adjustCustomerStats(oldOrder.customerId, diffQty, diffAmount);
        }
      } else {
        await adjustCustomerStats(oldOrder.customerId, -oldQtySum, -oldTotal);
        await adjustCustomerStats(input.customer_id, newQtySum, newTotal);
      }
      await tx.orderitem.deleteMany({ where: { orderId: input.order_id } });
      const combinedNotes = JSON.stringify({
        orderNotes: input.notes || "",
        internalMemo: input.internal_memo || ""
      });
      await tx.salesorder.update({
        where: { id: input.order_id },
        data: {
          customerId: input.customer_id,
          orderDate: new Date(input.order_date),
          deliveryDate: input.delivery_date ? new Date(input.delivery_date) : null,
          invoiceNumber: input.invoice_number,
          notes: combinedNotes,
          subtotalAmount: subtotal,
          discountAmount: discount,
          taxAmount: tax,
          totalAmount: newTotal,
          remainingAmount: newRemaining,
          paymentStatus,
          items: {
            create: input.items.map((item) => ({
              productId: item.product_id,
              quantity: item.quantity,
              unitPrice: item.unit_price,
              discountAmount: item.discount_amount,
              taxAmount: item.tax_amount,
              lineTotal: item.quantity * item.unit_price - item.discount_amount + item.tax_amount
            }))
          }
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "salesorder",
          entityId: input.order_id,
          userId
        }
      });
      return { success: true };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerOptions,
  getOrderDetails,
  getProductOptions,
  updateSalesOrder
});
