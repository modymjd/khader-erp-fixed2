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

// src/backend/actions/MaterialPurchaseDetail.ts
var MaterialPurchaseDetail_exports = {};
__export(MaterialPurchaseDetail_exports, {
  getMaterialPurchaseDetail: () => getMaterialPurchaseDetail,
  registerSupplierPayment: () => registerSupplierPayment
});
module.exports = __toCommonJS(MaterialPurchaseDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getMaterialPurchaseDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    if (!input.purchaseId) {
      throw new Error("Purchase ID is required.");
    }
    const purchase = await import_prisma.default.materialpurchase.findUnique({
      where: { id: input.purchaseId },
      include: {
        supplier: true,
        createdBy: {
          select: { fullName: true }
        },
        items: {
          include: {
            rawMaterial: {
              select: {
                materialCode: true,
                name: true,
                measurementUnit: true
              }
            }
          },
          orderBy: { createdAt: "asc" }
        },
        payments: {
          include: {
            createdBy: {
              select: { fullName: true }
            }
          },
          orderBy: { paymentDate: "desc" }
        }
      }
    });
    if (!purchase) {
      throw new Error("Material purchase record not found.");
    }
    return {
      purchase_id: purchase.id,
      purchase_code: purchase.purchaseCode,
      purchase_date: purchase.purchaseDate.toISOString(),
      total_amount: purchase.totalAmount.toNumber(),
      paid_amount: purchase.paidAmount.toNumber(),
      remaining_amount: purchase.remainingAmount.toNumber(),
      payment_status: purchase.paymentStatus,
      notes: purchase.notes,
      created_at: purchase.createdAt.toISOString(),
      updated_at: purchase.updatedAt.toISOString(),
      created_by_id: purchase.createdById,
      created_by_name: purchase.createdBy?.fullName ?? null,
      supplier: {
        supplier_id: purchase.supplier.id,
        supplier_code: purchase.supplier.supplierCode,
        supplier_name: purchase.supplier.name,
        supplier_phone: purchase.supplier.phone,
        supplier_email: purchase.supplier.email,
        supplier_status: purchase.supplier.status,
        outstanding_balance: purchase.supplier.outstandingBalance.toNumber()
      },
      items: purchase.items.map((item) => ({
        item_id: item.id,
        raw_material_id: item.rawMaterialId,
        material_code: item.rawMaterial.materialCode,
        material_name: item.rawMaterial.name,
        measurement_unit: item.rawMaterial.measurementUnit,
        quantity: item.quantity.toNumber(),
        unit_price: item.unitPrice.toNumber(),
        line_total: item.lineTotal.toNumber()
      })),
      payments: purchase.payments.map((payment) => ({
        payment_id: payment.id,
        payment_code: payment.paymentCode,
        payment_date: payment.paymentDate.toISOString(),
        payment_method: payment.paymentMethod,
        reference: payment.reference,
        amount: payment.amount.toNumber(),
        created_by_name: payment.createdBy?.fullName ?? null
      }))
    };
  })
);
var registerSupplierPayment = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.purchaseId || input.amount <= 0) {
      throw new Error("Valid Purchase ID and positive amount are required.");
    }
    const parsedPaymentDate = new Date(input.paymentDate);
    if (isNaN(parsedPaymentDate.getTime())) {
      throw new Error("Invalid payment date format.");
    }
    return await import_prisma.default.$transaction(async (tx) => {
      const purchase = await tx.materialpurchase.findUnique({
        where: { id: input.purchaseId },
        select: {
          id: true,
          supplierId: true,
          totalAmount: true,
          paidAmount: true,
          remainingAmount: true,
          paymentStatus: true
        }
      });
      if (!purchase) {
        throw new Error("Material purchase record not found.");
      }
      const currentRemaining = purchase.remainingAmount.toNumber();
      if (input.amount > currentRemaining) {
        throw new Error(`Payment amount (${input.amount}) exceeds the remaining balance (${currentRemaining}).`);
      }
      const supplier = await tx.supplier.findUnique({
        where: { id: purchase.supplierId },
        select: { id: true, outstandingBalance: true }
      });
      if (!supplier) {
        throw new Error("Supplier not found for this purchase.");
      }
      const newPaidAmount = purchase.paidAmount.toNumber() + input.amount;
      const newRemainingAmount = currentRemaining - input.amount;
      const newPaymentStatus = newRemainingAmount <= 0 ? "FULLY_PAID" : "PARTIALLY_PAID";
      const newSupplierOutstandingBalance = supplier.outstandingBalance.toNumber() - input.amount;
      const paymentCode = `SPAY-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1e3)}`;
      const newPayment = await tx.supplierpayment.create({
        data: {
          paymentCode,
          supplierId: supplier.id,
          purchaseId: purchase.id,
          amount: input.amount,
          paymentMethod: input.paymentMethod,
          paymentDate: parsedPaymentDate,
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId
        }
      });
      await tx.materialpurchase.update({
        where: { id: purchase.id },
        data: {
          paidAmount: newPaidAmount,
          remainingAmount: newRemainingAmount,
          paymentStatus: newPaymentStatus
        }
      });
      await tx.supplier.update({
        where: { id: supplier.id },
        data: {
          outstandingBalance: newSupplierOutstandingBalance
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "supplierpayment",
          entityId: newPayment.id,
          newValue: {
            amount: input.amount,
            purchaseId: purchase.id,
            paymentMethod: input.paymentMethod
          }
        }
      });
      return {
        success: true,
        payment_id: newPayment.id
      };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getMaterialPurchaseDetail,
  registerSupplierPayment
});
