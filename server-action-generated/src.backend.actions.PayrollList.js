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

// src/backend/actions/PayrollList.ts
var PayrollList_exports = {};
__export(PayrollList_exports, {
  getDepartmentOptions: () => getDepartmentOptions,
  getPayrollList: () => getPayrollList
});
module.exports = __toCommonJS(PayrollList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getPayrollList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.pageSize && input.pageSize > 0 ? input.pageSize : 20;
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const where = {};
    if (input.periodYear !== void 0) {
      where.periodYear = input.periodYear;
    }
    if (input.periodMonth !== void 0) {
      where.periodMonth = input.periodMonth;
    }
    if (input.paymentStatus) {
      where.paymentStatus = input.paymentStatus;
    }
    if (input.employeeId) {
      where.employeeId = input.employeeId;
    }
    if (input.department || input.employeeKeyword) {
      where.employee = {};
      if (input.department) {
        where.employee.department = input.department;
      }
      if (input.employeeKeyword) {
        where.employee.OR = [
          { employeeCode: { contains: input.employeeKeyword } },
          { fullName: { contains: input.employeeKeyword } }
        ];
      }
    }
    const [total, records] = await Promise.all([
      import_prisma.default.payroll.count({ where }),
      import_prisma.default.payroll.findMany({
        where,
        skip,
        take,
        orderBy: [
          { periodYear: "desc" },
          { periodMonth: "desc" },
          { createdAt: "desc" }
        ],
        select: {
          id: true,
          employeeId: true,
          periodYear: true,
          periodMonth: true,
          baseSalary: true,
          allowances: true,
          absenceDays: true,
          lateHours: true,
          totalDeductions: true,
          finalSalary: true,
          paymentStatus: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true,
              department: true
            }
          }
        }
      })
    ]);
    const list = records.map((record) => ({
      payroll_id: record.id,
      employee_id: record.employeeId,
      employee_code: record.employee.employeeCode,
      employee_name: record.employee.fullName,
      department: record.employee.department,
      period_year: record.periodYear,
      period_month: record.periodMonth,
      base_salary: record.baseSalary.toNumber(),
      allowances: record.allowances.toNumber(),
      absence_days: record.absenceDays.toNumber(),
      late_hours: record.lateHours.toNumber(),
      total_deductions: record.totalDeductions.toNumber(),
      final_salary: record.finalSalary.toNumber(),
      payment_status: record.paymentStatus
    }));
    return {
      list,
      total
    };
  })
);
var getDepartmentOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const records = await import_prisma.default.employee.findMany({
      select: { department: true },
      distinct: ["department"],
      orderBy: { department: "asc" }
    });
    const departments = records.map((r) => r.department).filter(Boolean);
    return { departments };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDepartmentOptions,
  getPayrollList
});
