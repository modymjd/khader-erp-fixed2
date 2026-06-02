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

// common-redirect:@/frontend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/frontend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").frontendAuth;
  }
});

// src/frontend/actions/MySalary.ts
var MySalary_exports = {};
__export(MySalary_exports, {
  getAvailablePeriods: () => getAvailablePeriods,
  getSalaryBreakdown: () => getSalaryBreakdown,
  getSalaryHistory: () => getSalaryHistory
});
module.exports = __toCommonJS(MySalary_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSalaryBreakdown = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { employeeId } = (0, import_action_utils.getAuthContext)();
    if (!employeeId) {
      throw new Error("Logged-in user is not associated with any employee record.");
    }
    let record = null;
    if (input.period_year && input.period_month) {
      record = await import_prisma.default.payroll.findUnique({
        where: {
          employeeId_periodYear_periodMonth: {
            employeeId,
            periodYear: input.period_year,
            periodMonth: input.period_month
          }
        }
      });
    } else {
      record = await import_prisma.default.payroll.findFirst({
        where: { employeeId },
        orderBy: [
          { periodYear: "desc" },
          { periodMonth: "desc" }
        ]
      });
    }
    if (!record) {
      return { breakdown: null };
    }
    return {
      breakdown: {
        payroll_id: record.id,
        payroll_period_year: record.periodYear,
        payroll_period_month: record.periodMonth,
        payroll_base_salary: record.baseSalary.toNumber(),
        payroll_allowances: record.allowances.toNumber(),
        payroll_absence_deductions: record.absenceDeductions.toNumber(),
        payroll_late_deductions: record.lateDeductions.toNumber(),
        payroll_final_salary: record.finalSalary.toNumber(),
        payroll_payment_status: record.paymentStatus,
        payroll_payment_date: record.paymentDate ? record.paymentDate.toISOString() : null
      }
    };
  })
);
var getSalaryHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { employeeId } = (0, import_action_utils.getAuthContext)();
    if (!employeeId) {
      throw new Error("Logged-in user is not associated with any employee record.");
    }
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const total = await import_prisma.default.payroll.count({
      where: { employeeId }
    });
    const records = await import_prisma.default.payroll.findMany({
      where: { employeeId },
      orderBy: [
        { periodYear: "desc" },
        { periodMonth: "desc" }
      ],
      skip,
      take
    });
    const list = records.map((record) => ({
      payroll_id: record.id,
      payroll_period_year: record.periodYear,
      payroll_period_month: record.periodMonth,
      payroll_final_salary: record.finalSalary.toNumber(),
      payroll_payment_status: record.paymentStatus,
      payroll_payment_date: record.paymentDate ? record.paymentDate.toISOString() : null
    }));
    return { list, total };
  })
);
var getAvailablePeriods = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { employeeId } = (0, import_action_utils.getAuthContext)();
    if (!employeeId) {
      throw new Error("Logged-in user is not associated with any employee record.");
    }
    const records = await import_prisma.default.payroll.findMany({
      where: { employeeId },
      select: {
        periodYear: true,
        periodMonth: true
      },
      orderBy: [
        { periodYear: "desc" },
        { periodMonth: "desc" }
      ]
    });
    const yearMap = /* @__PURE__ */ new Map();
    for (const record of records) {
      if (!yearMap.has(record.periodYear)) {
        yearMap.set(record.periodYear, /* @__PURE__ */ new Set());
      }
      yearMap.get(record.periodYear).add(record.periodMonth);
    }
    const available_years = Array.from(yearMap.entries()).map(([year, monthsSet]) => ({
      year,
      months: Array.from(monthsSet).sort((a, b) => b - a)
    }));
    return { available_years };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAvailablePeriods,
  getSalaryBreakdown,
  getSalaryHistory
});
