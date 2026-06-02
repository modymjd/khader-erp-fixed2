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

// src/backend/actions/OrderCreate.ts
var OrderCreate_exports = {};
__export(OrderCreate_exports, {
  createSalesOrder: () => createSalesOrder,
  searchCustomers: () => searchCustomers,
  searchProducts: () => searchProducts
});
module.exports = __toCommonJS(OrderCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var searchCustomers = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const limit = input.limit || 20;
    const whereClause = {
      status: "ACTIVE"
    };
    if (input.customer_id) {
      whereClause.id = input.customer_id;
    } else if (input.keyword) {
      whereClause.OR = [
        { name: { contains: input.keyword } },
        { customerCode: { contains: input.keyword } },
        { phone: { contains: input.keyword } }
      ];
    }
    const customers = await import_prisma.default.customer.findMany({
      where: whereClause,
      select: {
        id: true,
        name: true,
        customerCode: true
      },
      take: limit,
      orderBy: { name: "asc" }
    });
    return {
      customers: customers.map((c) => ({
        customer_id: c.id,
        customer_name: c.name,
        customer_code: c.customerCode
      }))
    };
  })
);
var searchProducts = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const limit = input.limit || 50;
    const products = await import_prisma.default.finalproduct.findMany({
      where: {
        status: "ACTIVE",
        ...input.keyword ? {
          OR: [
            { name: { contains: input.keyword } },
            { productCode: { contains: input.keyword } }
          ]
        } : {}
      },
      select: {
        id: true,
        name: true,
        productCode: true,
        unitPrice: true,
        quantity: true
      },
      take: limit,
      orderBy: { name: "asc" }
    });
    return {
      products: products.map((p) => ({
        product_id: p.id,
        product_name: p.name,
        product_code: p.productCode,
        unit_price: p.unitPrice.toNumber(),
        available_quantity: p.quantity.toNumber()
      }))
    };
  })
);
var createSalesOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.items || input.items.length === 0) {
      throw new Error("Order must contain at least one product line");
    }
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: input.customer_id }
    });
    if (!customer) throw new Error("Customer not found");
    if (customer.status !== "ACTIVE") throw new Error("Cannot create order for an inactive customer");
    const productIds = input.items.map((item) => item.product_id);
    const products = await import_prisma.default.finalproduct.findMany({
      where: { id: { in: productIds } }
    });
    const productMap = new Map(products.map((p) => [p.id, p]));
    let subtotalAmount = 0;
    let discountAmount = 0;
    let taxAmount = 0;
    const enrichedItems = input.items.map((item) => {
      const product = productMap.get(item.product_id);
      if (!product) throw new Error(`Product ID ${item.product_id} not found`);
      if (product.status !== "ACTIVE") throw new Error(`Product ${product.name} is not active`);
      if (item.quantity <= 0) throw new Error(`Quantity for ${product.name} must be greater than zero`);
      if (item.unit_price < 0) throw new Error(`Unit price for ${product.name} cannot be negative`);
      const lineSubtotal = item.quantity * item.unit_price;
      const lineTotal = lineSubtotal - item.discount_amount + item.tax_amount;
      subtotalAmount += lineSubtotal;
      discountAmount += item.discount_amount;
      taxAmount += item.tax_amount;
      return {
        ...item,
        productName: product.name,
        lineTotal
      };
    });
    const totalAmount = subtotalAmount - discountAmount + taxAmount;
    let paidAmount = 0;
    if (input.initial_payment && input.initial_payment.amount > 0) {
      if (input.initial_payment.amount > totalAmount) {
        throw new Error("Initial payment amount cannot exceed the order grand total");
      }
      paidAmount = input.initial_payment.amount;
    }
    const remainingAmount = totalAmount - paidAmount;
    const orderStatus = input.is_submit ? "PENDING" : "DRAFT";
    let orderPaymentStatus = "UNPAID";
    if (paidAmount > 0) {
      orderPaymentStatus = remainingAmount <= 0 ? "FULLY_PAID" : "PARTIALLY_PAID";
    }
    const invoiceSnapshot = {
      customer: {
        name: customer.name,
        phone: customer.phone || void 0,
        address: customer.address || void 0
      },
      items: enrichedItems.map((item) => ({
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unit_price,
        discount: item.discount_amount,
        tax: item.tax_amount,
        lineTotal: item.lineTotal
      })),
      totals: {
        subtotal: subtotalAmount,
        discount: discountAmount,
        tax: taxAmount,
        total: totalAmount
      },
      notes: input.notes
    };
    const orderCode = `SO-${Date.now()}`;
    const orderDate = new Date(input.order_date);
    const deliveryDate = input.delivery_date ? new Date(input.delivery_date) : null;
    const result = await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.salesorder.create({
        data: {
          orderCode,
          customerId: input.customer_id,
          orderDate,
          deliveryDate,
          status: orderStatus,
          paymentStatus: orderPaymentStatus,
          subtotalAmount,
          discountAmount,
          taxAmount,
          totalAmount,
          paidAmount,
          remainingAmount,
          invoiceSnapshot,
          notes: input.notes,
          createdById: userId,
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
      if (input.initial_payment && input.initial_payment.amount > 0) {
        const paymentCode = `CP-${Date.now()}`;
        const customerPayment = await tx.customerpayment.create({
          data: {
            paymentCode,
            customerId: input.customer_id,
            amount: paidAmount,
            paymentMethod: input.initial_payment.payment_method,
            reference: input.initial_payment.reference,
            paymentDate: orderDate,
            createdById: userId,
            allocations: {
              create: {
                orderId: order.id,
                allocatedAmount: paidAmount
              }
            }
          }
        });
        await tx.revenue.create({
          data: {
            revenueCode: `REV-${Date.now()}`,
            sourceType: "ORDER_PAYMENT",
            customerPaymentId: customerPayment.id,
            description: `Initial payment for order ${orderCode}`,
            amount: paidAmount,
            paymentMethod: input.initial_payment.payment_method,
            revenueDate: orderDate,
            createdById: userId
          }
        });
      }
      const newCustomerTotalSales = customer.totalSalesValue.toNumber() + totalAmount;
      const newCustomerTotalPaid = customer.totalPaid.toNumber() + paidAmount;
      const newCustomerRemaining = customer.remainingBalance.toNumber() + remainingAmount;
      let customerPaymentStatus = "UNPAID";
      if (newCustomerRemaining <= 0 && newCustomerTotalSales > 0) {
        customerPaymentStatus = "FULLY_PAID";
      } else if (newCustomerTotalPaid > 0) {
        customerPaymentStatus = "PARTIALLY_PAID";
      }
      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          totalSalesValue: newCustomerTotalSales,
          totalPaid: newCustomerTotalPaid,
          remainingBalance: newCustomerRemaining,
          paymentStatus: customerPaymentStatus
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "salesorder",
          entityId: order.id,
          userId,
          newValue: {
            orderCode: order.orderCode,
            status: order.status,
            totalAmount: order.totalAmount.toNumber()
          }
        }
      });
      return order;
    });
    return {
      order_id: result.id
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createSalesOrder,
  searchCustomers,
  searchProducts
});
