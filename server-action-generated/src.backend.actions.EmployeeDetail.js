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

// src/backend/actions/EmployeeDetail.ts
var EmployeeDetail_exports = {};
__export(EmployeeDetail_exports, {
  getEmployeeDetail: () => getEmployeeDetail,
  getEmployeeMonthlyKpi: () => getEmployeeMonthlyKpi,
  getEmployeePayrollHistory: () => getEmployeePayrollHistory,
  getEmployeeRecentAttendance: () => getEmployeeRecentAttendance,
  updateEmployeeStatus: () => updateEmployeeStatus
});
module.exports = __toCommonJS(EmployeeDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getEmployeeDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const employee = await import_prisma.default.employee.findUnique({
      where: { id: input.employeeId },
      include: { shift: true }
    });
    if (!employee) {
      throw new Error("Employee not found");
    }
    const baseSalary = employee.baseSalary.toNumber();
    const allowances = employee.allowances.toNumber();
    return {
      employee_id: employee.id,
      employee_code: employee.employeeCode,
      employee_fullName: employee.fullName,
      employee_position: employee.position,
      employee_department: employee.department,
      employee_status: employee.status,
      employee_hireDate: employee.hireDate.toISOString(),
      employee_baseSalary: baseSalary,
      employee_allowances: allowances,
      employee_totalTargetCompensation: baseSalary + allowances,
      employee_nationalId: employee.nationalId,
      employee_profileImageUrl: employee.profileImageUrl,
      employee_phoneNumber: employee.phoneNumber,
      employee_address: employee.address,
      employee_emergencyContactName: employee.emergencyContactName,
      employee_emergencyContactPhone: employee.emergencyContactPhone,
      employee_qrCode: employee.qrCode,
      shift_name: employee.shift?.name ?? null,
      shift_code: employee.shift?.code ?? null,
      shift_startTime: employee.shift?.startTime ?? null,
      shift_endTime: employee.shift?.endTime ?? null,
      shift_workingHours: employee.shift?.workingHours.toNumber() ?? null,
      shift_lateGraceMinutes: employee.shift?.lateGraceMinutes ?? null,
      shift_earlyLeaveMinutes: employee.shift?.earlyLeaveMinutes ?? null
    };
  })
);
var getEmployeeMonthlyKpi = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const now = /* @__PURE__ */ new Date();
    const currentMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const currentMonthEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
    const prevMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const records = await import_prisma.default.attendance.findMany({
      where: {
        employeeId: input.employeeId,
        attendanceDate: {
          gte: prevMonthStart,
          lt: currentMonthEnd
        }
      }
    });
    let kpi_presentDays = 0, kpi_absentDays = 0, kpi_lateHours = 0, kpi_earlyLeaveHours = 0;
    let kpi_prevPresentDays = 0, kpi_prevAbsentDays = 0, kpi_prevLateHours = 0, kpi_prevEarlyLeaveHours = 0;
    records.forEach((r) => {
      const isCurrentMonth = r.attendanceDate >= currentMonthStart;
      const late = r.lateHours.toNumber();
      const early = r.earlyLeaveHours.toNumber();
      if (isCurrentMonth) {
        if (r.status === "PRESENT") kpi_presentDays++;
        if (r.status === "ABSENT") kpi_absentDays++;
        kpi_lateHours += late;
        kpi_earlyLeaveHours += early;
      } else {
        if (r.status === "PRESENT") kpi_prevPresentDays++;
        if (r.status === "ABSENT") kpi_prevAbsentDays++;
        kpi_prevLateHours += late;
        kpi_prevEarlyLeaveHours += early;
      }
    });
    return {
      kpi_presentDays,
      kpi_absentDays,
      kpi_lateHours,
      kpi_earlyLeaveHours,
      kpi_prevPresentDays,
      kpi_prevAbsentDays,
      kpi_prevLateHours,
      kpi_prevEarlyLeaveHours
    };
  })
);
var getEmployeeRecentAttendance = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page ?? 1) - 1) * (input.pageSize ?? 20);
    const take = input.pageSize ?? 20;
    const [total, records] = await Promise.all([
      import_prisma.default.attendance.count({ where: { employeeId: input.employeeId } }),
      import_prisma.default.attendance.findMany({
        where: { employeeId: input.employeeId },
        orderBy: { attendanceDate: "desc" },
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((r) => ({
        attendance_id: r.id,
        attendance_date: r.attendanceDate.toISOString(),
        attendance_checkInAt: r.checkInAt?.toISOString() ?? null,
        attendance_checkOutAt: r.checkOutAt?.toISOString() ?? null,
        attendance_status: r.status,
        attendance_method: r.method,
        attendance_lateHours: r.lateHours.toNumber(),
        attendance_earlyLeaveHours: r.earlyLeaveHours.toNumber()
      }))
    };
  })
);
var getEmployeePayrollHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page ?? 1) - 1) * (input.pageSize ?? 20);
    const take = input.pageSize ?? 20;
    const [total, records] = await Promise.all([
      import_prisma.default.payroll.count({ where: { employeeId: input.employeeId } }),
      import_prisma.default.payroll.findMany({
        where: { employeeId: input.employeeId },
        orderBy: [
          { periodYear: "desc" },
          { periodMonth: "desc" }
        ],
        skip,
        take
      })
    ]);
    return {
      total,
      list: records.map((r) => {
        const base = r.baseSalary.toNumber();
        const allowances = r.allowances.toNumber();
        return {
          payroll_id: r.id,
          payroll_periodYear: r.periodYear,
          payroll_periodMonth: r.periodMonth,
          payroll_baseSalary: base,
          payroll_allowances: allowances,
          payroll_totalEarnings: base + allowances,
          payroll_absenceDeductions: r.absenceDeductions.toNumber(),
          payroll_lateDeductions: r.lateDeductions.toNumber(),
          payroll_totalDeductions: r.totalDeductions.toNumber(),
          payroll_finalSalary: r.finalSalary.toNumber(),
          payroll_paymentStatus: r.paymentStatus,
          payroll_paymentDate: r.paymentDate?.toISOString() ?? null
        };
      })
    };
  })
);
var updateEmployeeStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const targetStatus = input.status.toUpperCase();
    await import_prisma.default.$transaction(async (tx) => {
      const employee = await tx.employee.findUnique({
        where: { id: input.employeeId }
      });
      if (!employee) throw new Error("Employee not found");
      if (employee.status === targetStatus) {
        return;
      }
      if (employee.status === "TERMINATED") {
        throw new Error("Terminated employees cannot be reactivated or changed");
      }
      await tx.employee.update({
        where: { id: input.employeeId },
        data: { status: targetStatus }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "employee",
          entityId: input.employeeId,
          oldValue: { status: employee.status },
          newValue: { status: targetStatus },
          userId
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getEmployeeDetail,
  getEmployeeMonthlyKpi,
  getEmployeePayrollHistory,
  getEmployeeRecentAttendance,
  updateEmployeeStatus
});
