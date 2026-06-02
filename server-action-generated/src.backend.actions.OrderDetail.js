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

// src/backend/actions/OrderDetail.ts
var OrderDetail_exports = {};
__export(OrderDetail_exports, {
  createCustomerReturnDraft: () => createCustomerReturnDraft,
  generateInvoiceSnapshot: () => generateInvoiceSnapshot,
  getOrderDetail: () => getOrderDetail,
  updateOrderStatus: () => updateOrderStatus
});
module.exports = __toCommonJS(OrderDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getOrderDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const order = await import_prisma.default.salesorder.findUnique({
      where: { id: input.orderId },
      include: {
        customer: true,
        items: {
          include: {
            product: true
          }
        },
        payments: {
          include: {
            customerPayment: true
          },
          orderBy: { createdAt: "desc" }
        },
        returns: {
          orderBy: { createdAt: "desc" }
        },
        createdBy: true
      }
    });
    if (!order) {
      throw new Error("Order not found");
    }
    return {
      id: order.id,
      orderCode: order.orderCode,
      orderDate: order.orderDate.toISOString(),
      deliveryDate: order.deliveryDate ? order.deliveryDate.toISOString() : null,
      status: order.status,
      paymentStatus: order.paymentStatus,
      subtotalAmount: order.subtotalAmount.toNumber(),
      discountAmount: order.discountAmount.toNumber(),
      taxAmount: order.taxAmount.toNumber(),
      totalAmount: order.totalAmount.toNumber(),
      paidAmount: order.paidAmount.toNumber(),
      remainingAmount: order.remainingAmount.toNumber(),
      invoiceNumber: order.invoiceNumber,
      invoiceSnapshot: order.invoiceSnapshot,
      notes: order.notes,
      customer: {
        id: order.customer.id,
        customerCode: order.customer.customerCode,
        name: order.customer.name,
        status: order.customer.status
      },
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productCode: item.product.productCode,
        productName: item.product.name,
        quantity: item.quantity.toNumber(),
        unitPrice: item.unitPrice.toNumber(),
        discountAmount: item.discountAmount.toNumber(),
        taxAmount: item.taxAmount.toNumber(),
        lineTotal: item.lineTotal.toNumber()
      })),
      payments: order.payments.map((alloc) => ({
        id: alloc.id,
        paymentCode: alloc.customerPayment.paymentCode,
        paymentDate: alloc.customerPayment.paymentDate.toISOString(),
        paymentMethod: alloc.customerPayment.paymentMethod,
        allocatedAmount: alloc.allocatedAmount.toNumber(),
        reference: alloc.customerPayment.reference
      })),
      returns: order.returns.map((ret) => ({
        id: ret.id,
        returnCode: ret.returnCode,
        returnDate: ret.returnDate.toISOString(),
        type: ret.type,
        financialImpact: ret.financialImpact.toNumber(),
        status: ret.status
      })),
      audit: {
        createdByName: order.createdBy?.fullName || null,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString()
      }
    };
  })
);
var updateOrderStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const { orderId, newStatus } = input;
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: orderId },
        include: { items: true }
      });
      if (!order) throw new Error("Order not found");
      const currentStatus = order.status;
      const validTransitions = {
        "DRAFT": ["PENDING", "CANCELLED"],
        "PENDING": ["CONFIRMED", "CANCELLED"],
        "CONFIRMED": ["IN_PRODUCTION", "CANCELLED"],
        "IN_PRODUCTION": ["READY", "CANCELLED"],
        "READY": ["DELIVERED", "CANCELLED"],
        "DELIVERED": ["COMPLETED", "RETURNED"],
        "COMPLETED": ["RETURNED"],
        "CANCELLED": [],
        "RETURNED": []
      };
      if (!validTransitions[currentStatus]?.includes(newStatus)) {
        throw new Error(`Invalid status transition from ${currentStatus} to ${newStatus}`);
      }
      if (newStatus === "COMPLETED") {
        if (order.remainingAmount.toNumber() !== 0 || order.paymentStatus !== "FULLY_PAID") {
          throw new Error("Cannot complete order: Remaining amount must be 0 and payment status must be fully paid.");
        }
      }
      if (newStatus === "DELIVERED") {
        for (const item of order.items) {
          const product = await tx.finalproduct.findUnique({
            where: { id: item.productId }
          });
          if (!product) throw new Error(`Product missing for item ${item.id}`);
          const currentQty = product.quantity.toNumber();
          const reduceQty = item.quantity.toNumber();
          if (currentQty < reduceQty) {
            throw new Error(`Insufficient inventory for product: ${product.name}`);
          }
          const newQty = currentQty - reduceQty;
          await tx.finalproduct.update({
            where: { id: product.id },
            data: { quantity: newQty }
          });
          await tx.inventorymovement.create({
            data: {
              itemType: "FINAL_PRODUCT",
              movementType: "SALE",
              finalProductId: product.id,
              quantity: reduceQty,
              quantityBefore: currentQty,
              quantityAfter: newQty,
              sourceType: "salesorder",
              sourceId: order.id,
              notes: `Order Delivery: ${order.orderCode}`,
              createdById: userId
            }
          });
        }
      }
      await tx.salesorder.update({
        where: { id: orderId },
        data: {
          status: newStatus
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "salesorder",
          entityId: orderId,
          oldValue: { status: currentStatus },
          newValue: { status: newStatus },
          userId
        }
      });
      return { success: true };
    });
  })
);
var generateInvoiceSnapshot = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: input.orderId },
        include: {
          customer: true,
          items: { include: { product: true } }
        }
      });
      if (!order) throw new Error("Order not found");
      const invoiceSnapshot = {
        customer: {
          name: order.customer.name,
          phone: order.customer.phone || void 0,
          address: order.customer.address || void 0
        },
        items: order.items.map((item) => ({
          productName: item.product.name,
          quantity: item.quantity.toNumber(),
          unitPrice: item.unitPrice.toNumber(),
          discount: item.discountAmount.toNumber(),
          tax: item.taxAmount.toNumber(),
          lineTotal: item.lineTotal.toNumber()
        })),
        totals: {
          subtotal: order.subtotalAmount.toNumber(),
          discount: order.discountAmount.toNumber(),
          tax: order.taxAmount.toNumber(),
          total: order.totalAmount.toNumber()
        },
        notes: order.notes || void 0
      };
      await tx.salesorder.update({
        where: { id: order.id },
        data: {
          invoiceSnapshot,
          invoiceNumber: order.invoiceNumber || `INV-${order.orderCode}`
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "salesorder",
          entityId: order.id,
          newValue: { invoiceGenerated: true },
          userId
        }
      });
      return { invoiceSnapshot };
    });
  })
);
var createCustomerReturnDraft = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.salesorder.findUnique({
        where: { id: input.orderId },
        include: { items: true }
      });
      if (!order) throw new Error("Order not found");
      if (!["DELIVERED", "COMPLETED", "RETURNED"].includes(order.status)) {
        throw new Error("Order must be DELIVERED or COMPLETED to initiate a return");
      }
      const returnCode = `RTN-${Date.now()}`;
      const returnDoc = await tx.returndoc.create({
        data: {
          returnCode,
          type: "CUSTOMER_RETURN",
          status: "DRAFT",
          orderId: order.id,
          customerId: order.customerId,
          returnDate: /* @__PURE__ */ new Date(),
          financialImpact: 0,
          // Impact is 0 while DRAFT
          reason: "Initiated from Order Detail",
          createdById: userId,
          items: {
            create: order.items.map((item) => ({
              itemType: "FINAL_PRODUCT",
              orderItemId: item.id,
              finalProductId: item.productId,
              quantity: 0,
              // Frontend handles filling return quantities
              unitPrice: item.unitPrice,
              lineImpact: 0
            }))
          }
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "returndoc",
          entityId: returnDoc.id,
          newValue: { orderId: order.id, returnCode },
          userId
        }
      });
      return { returnDocId: returnDoc.id };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createCustomerReturnDraft,
  generateInvoiceSnapshot,
  getOrderDetail,
  updateOrderStatus
});
