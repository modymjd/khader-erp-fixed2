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

// src/frontend/actions/MyAttendance.ts
var MyAttendance_exports = {};
__export(MyAttendance_exports, {
  checkIn: () => checkIn,
  checkOut: () => checkOut,
  getMyAttendanceDashboard: () => getMyAttendanceDashboard,
  getMyAttendanceHistory: () => getMyAttendanceHistory
});
module.exports = __toCommonJS(MyAttendance_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getEmployeeId = () => {
  const ctx = (0, import_action_utils.getAuthContext)();
  if (!ctx.employeeId) {
    throw new Error("Your user account is not linked to an employee profile.");
  }
  return ctx.employeeId;
};
var getTodayMidnight = () => {
  const now = /* @__PURE__ */ new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};
var formatDateToString = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
var parseDateString = (ds) => {
  const [y, m, d] = ds.split("-").map(Number);
  return new Date(y, m - 1, d || 1);
};
var getMyAttendanceDashboard = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const employeeId = getEmployeeId();
    const employee = await import_prisma.default.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    });
    if (!employee || employee.status !== "ACTIVE") {
      throw new Error("Employee profile is inactive or not found.");
    }
    const shift = employee.shift || await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    if (!shift) {
      throw new Error("No working shift assigned to your profile.");
    }
    const todayMidnight = getTodayMidnight();
    const todayRecord = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: todayMidnight
        }
      }
    });
    return {
      identity: {
        employee_id: employee.id,
        employee_fullName: employee.fullName,
        employee_code: employee.employeeCode,
        employee_qrCode: employee.qrCode
      },
      shift: {
        shift_id: shift.id,
        shift_name: shift.name,
        shift_code: shift.code,
        shift_startTime: shift.startTime,
        shift_endTime: shift.endTime,
        shift_workingHours: shift.workingHours.toNumber(),
        shift_lateGraceMinutes: shift.lateGraceMinutes,
        shift_earlyLeaveMinutes: shift.earlyLeaveMinutes
      },
      todayStatus: {
        attendance_id: todayRecord?.id ?? null,
        attendance_status: todayRecord?.status ?? null,
        attendance_checkInAt: todayRecord?.checkInAt?.toISOString() ?? null,
        attendance_checkOutAt: todayRecord?.checkOutAt?.toISOString() ?? null
      }
    };
  })
);
var getMyAttendanceHistory = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const employeeId = getEmployeeId();
    let dateFilter = {};
    if (input.month) {
      const date = parseDateString(`${input.month}-01`);
      const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
      dateFilter = { gte: date, lt: nextMonth };
    } else if (input.startDate && input.endDate) {
      const start = parseDateString(input.startDate);
      const end = parseDateString(input.endDate);
      const nextDay = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
      dateFilter = { gte: start, lt: nextDay };
    } else {
      const now = /* @__PURE__ */ new Date();
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      dateFilter = { gte: start, lt: nextMonth };
    }
    const records = await import_prisma.default.attendance.findMany({
      where: {
        employeeId,
        attendanceDate: dateFilter
      },
      orderBy: {
        attendanceDate: "asc"
      }
    });
    const formattedRecords = records.map((r) => ({
      attendance_id: r.id,
      attendance_date: formatDateToString(r.attendanceDate),
      attendance_checkInAt: r.checkInAt?.toISOString() ?? null,
      attendance_checkOutAt: r.checkOutAt?.toISOString() ?? null,
      attendance_status: r.status,
      attendance_lateHours: r.lateHours.toNumber(),
      attendance_earlyLeaveHours: r.earlyLeaveHours.toNumber()
    }));
    const stats = {
      stat_totalPresent: records.filter((r) => r.status === "PRESENT").length,
      stat_totalLate: records.filter((r) => r.status === "LATE").length,
      stat_totalAbsent: records.filter((r) => r.status === "ABSENT").length,
      stat_totalEarlyLeave: records.filter((r) => r.status === "EARLY_LEAVE").length
    };
    return {
      records: formattedRecords,
      stats
    };
  })
);
var checkIn = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const employeeId = getEmployeeId();
    const now = /* @__PURE__ */ new Date();
    const todayMidnight = getTodayMidnight();
    const employee = await import_prisma.default.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true }
    });
    if (!employee || employee.status !== "ACTIVE") {
      throw new Error("Employee profile is inactive or not found.");
    }
    const existing = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: todayMidnight
        }
      }
    });
    if (existing) {
      throw new Error("You have already checked in today.");
    }
    const shift = employee.shift || await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    if (!shift) {
      throw new Error("No working shift assigned.");
    }
    const [h, m] = shift.startTime.split(":").map(Number);
    const shiftStart = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate(), h, m);
    const lateThreshold = new Date(shiftStart.getTime() + shift.lateGraceMinutes * 6e4);
    let status = "PRESENT";
    let lateHours = 0;
    if (now > lateThreshold) {
      status = "LATE";
      const hoursDiff = (now.getTime() - shiftStart.getTime()) / (1e3 * 60 * 60);
      lateHours = Math.max(0, Math.round(hoursDiff * 100) / 100);
    }
    const shiftSnapshot = {
      shiftName: shift.name,
      startTime: shift.startTime,
      endTime: shift.endTime,
      workingHours: shift.workingHours.toNumber(),
      lateGraceMinutes: shift.lateGraceMinutes,
      earlyLeaveMinutes: shift.earlyLeaveMinutes
    };
    const result = await import_prisma.default.$transaction(async (tx) => {
      const record = await tx.attendance.create({
        data: {
          employee: { connect: { id: employee.id } },
          attendanceDate: todayMidnight,
          checkInAt: now,
          status,
          method: "SELF_SERVICE",
          lateHours,
          earlyLeaveHours: 0,
          shiftSnapshot
        }
      });
      if (status === "LATE") {
        await tx.notification.create({
          data: {
            type: "ATTENDANCE_EXCEPTION",
            target: "BACKEND",
            title: "Late Attendance Recorded",
            message: `Employee ${employee.fullName} (${employee.employeeCode}) clocked in late by ${lateHours} hours.`,
            relatedType: "attendance",
            relatedId: record.id
          }
        });
      }
      return record;
    });
    return {
      success: true,
      attendance_id: result.id,
      status: result.status
    };
  })
);
var checkOut = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const employeeId = getEmployeeId();
    const now = /* @__PURE__ */ new Date();
    const todayMidnight = getTodayMidnight();
    const record = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId,
          attendanceDate: todayMidnight
        }
      },
      include: { employee: true }
    });
    if (!record) {
      throw new Error("No check-in record found for today.");
    }
    if (record.checkOutAt) {
      throw new Error("You have already checked out today.");
    }
    const snapshot = record.shiftSnapshot;
    if (!snapshot) {
      throw new Error("Shift rules missing from today's attendance record.");
    }
    const [h, m] = snapshot.endTime.split(":").map(Number);
    const shiftEnd = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate(), h, m);
    const earlyThreshold = new Date(shiftEnd.getTime() - snapshot.earlyLeaveMinutes * 6e4);
    let currentStatus = record.status;
    let earlyLeaveHours = 0;
    if (now < earlyThreshold) {
      currentStatus = "EARLY_LEAVE";
      const hoursDiff = (shiftEnd.getTime() - now.getTime()) / (1e3 * 60 * 60);
      earlyLeaveHours = Math.max(0, Math.round(hoursDiff * 100) / 100);
    }
    const updated = await import_prisma.default.$transaction(async (tx) => {
      const updatedRecord = await tx.attendance.update({
        where: { id: record.id },
        data: {
          checkOutAt: now,
          status: currentStatus,
          earlyLeaveHours
        }
      });
      if (currentStatus === "EARLY_LEAVE") {
        await tx.notification.create({
          data: {
            type: "ATTENDANCE_EXCEPTION",
            target: "BACKEND",
            title: "Early Leave Recorded",
            message: `Employee ${record.employee.fullName} (${record.employee.employeeCode}) checked out early by ${earlyLeaveHours} hours.`,
            relatedType: "attendance",
            relatedId: record.id
          }
        });
      }
      return updatedRecord;
    });
    return {
      success: true,
      attendance_id: updated.id,
      status: updated.status
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  checkIn,
  checkOut,
  getMyAttendanceDashboard,
  getMyAttendanceHistory
});
