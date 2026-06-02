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

// src/frontend/actions/EmployeePersonalDashboard.ts
var EmployeePersonalDashboard_exports = {};
__export(EmployeePersonalDashboard_exports, {
  getEmployeeDashboardData: () => getEmployeeDashboardData,
  markNotificationAsRead: () => markNotificationAsRead
});
module.exports = __toCommonJS(EmployeePersonalDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getEmployeeDashboardData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (_input) => {
    const ctx = (0, import_action_utils.getAuthContext)();
    if (!ctx.employeeId) {
      throw new Error("Your user account is not linked to an employee profile.");
    }
    const employeeId = ctx.employeeId;
    const now = /* @__PURE__ */ new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth() + 1;
    const todayStart = new Date(Date.UTC(currentYear, currentMonth - 1, now.getUTCDate()));
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1e3);
    const monthStart = new Date(Date.UTC(currentYear, currentMonth - 1, 1));
    const monthEnd = new Date(Date.UTC(currentYear, currentMonth, 1));
    const currentMonthString = `${currentYear}-${String(currentMonth).padStart(2, "0")}`;
    const employee = await import_prisma.default.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    });
    if (!employee) {
      throw new Error("Employee profile not found.");
    }
    const todayAttendance = await import_prisma.default.attendance.findFirst({
      where: {
        employeeId,
        attendanceDate: {
          gte: todayStart,
          lt: todayEnd
        }
      },
      orderBy: { createdAt: "desc" }
    });
    const payroll = await import_prisma.default.payroll.findUnique({
      where: {
        employeeId_periodYear_periodMonth: {
          employeeId,
          periodYear: currentYear,
          periodMonth: currentMonth
        }
      }
    });
    const employeeBaseSalary = employee.baseSalary.toNumber();
    const attendanceStats = await import_prisma.default.attendance.groupBy({
      by: ["status"],
      where: {
        employeeId,
        attendanceDate: {
          gte: monthStart,
          lt: monthEnd
        }
      },
      _count: {
        status: true
      }
    });
    const summary = {
      summary_presentDays: 0,
      summary_lateDays: 0,
      summary_absenceDays: 0,
      summary_earlyLeaveDays: 0
    };
    attendanceStats.forEach((stat) => {
      if (stat.status === "PRESENT") summary.summary_presentDays = stat._count.status;
      if (stat.status === "LATE") summary.summary_lateDays = stat._count.status;
      if (stat.status === "ABSENT") summary.summary_absenceDays = stat._count.status;
      if (stat.status === "EARLY_LEAVE") summary.summary_earlyLeaveDays = stat._count.status;
    });
    const notifications = await import_prisma.default.notification.findMany({
      where: {
        recipientUserId: ctx.userId
      },
      orderBy: { createdAt: "desc" },
      take: 10
    });
    return {
      identity: {
        employee_fullName: employee.fullName,
        employee_position: employee.position,
        employee_department: employee.department,
        shift_name: employee.shift?.name || "Unassigned"
      },
      today_attendance: {
        attendance_checkInAt: todayAttendance?.checkInAt?.toISOString() || null,
        attendance_checkOutAt: todayAttendance?.checkOutAt?.toISOString() || null,
        attendance_status: todayAttendance?.status || null
      },
      month_salary: {
        payroll_periodYear: currentYear,
        payroll_periodMonth: currentMonth,
        employee_baseSalary: employeeBaseSalary,
        payroll_totalDeductions: payroll ? payroll.totalDeductions.toNumber() : 0,
        payroll_finalSalary: payroll ? payroll.finalSalary.toNumber() : employeeBaseSalary
      },
      month_attendance_summary: summary,
      recent_notifications: notifications.map((notif) => ({
        notification_id: notif.id,
        notification_type: notif.type,
        notification_title: notif.title,
        notification_message: notif.message,
        notification_createdAt: notif.createdAt.toISOString(),
        notification_readStatus: notif.readStatus
      })),
      navigation_currentMonth: currentMonthString,
      navigation_periodYear: currentYear,
      navigation_periodMonth: currentMonth
    };
  })
);
var markNotificationAsRead = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const ctx = (0, import_action_utils.getAuthContext)();
    const notification = await import_prisma.default.notification.findUnique({
      where: { id: input.notification_id }
    });
    if (!notification) {
      throw new Error("Notification not found.");
    }
    if (notification.recipientUserId !== ctx.userId) {
      throw new Error("You do not have permission to modify this notification.");
    }
    if (notification.readStatus !== "READ") {
      await import_prisma.default.notification.update({
        where: { id: input.notification_id },
        data: {
          readStatus: "READ",
          readAt: /* @__PURE__ */ new Date()
        }
      });
    }
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getEmployeeDashboardData,
  markNotificationAsRead
});
