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

// src/backend/actions/AttendanceDashboard.ts
var AttendanceDashboard_exports = {};
__export(AttendanceDashboard_exports, {
  addAttendanceNote: () => addAttendanceNote,
  escalateAllExceptions: () => escalateAllExceptions,
  escalateException: () => escalateException,
  getDashboardStats: () => getDashboardStats,
  getExceptionsList: () => getExceptionsList,
  getShiftOptions: () => getShiftOptions,
  getTodayAttendanceList: () => getTodayAttendanceList,
  processCheckIn: () => processCheckIn,
  processCheckOut: () => processCheckOut
});
module.exports = __toCommonJS(AttendanceDashboard_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function getStartOfTodayUTC() {
  const d = /* @__PURE__ */ new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}
function combineTimeUTC(baseDate, timeString) {
  const [h, m] = timeString.split(":").map(Number);
  const d = new Date(baseDate.getTime());
  d.setUTCHours(h, m, 0, 0);
  return d;
}
var getDashboardStats = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const today = getStartOfTodayUTC();
    const records = await import_prisma.default.attendance.findMany({
      where: { attendanceDate: today },
      select: { status: true }
    });
    const stats = {
      present_count: 0,
      late_count: 0,
      absent_count: 0,
      early_leave_count: 0
    };
    records.forEach((r) => {
      if (r.status === "PRESENT") stats.present_count++;
      if (r.status === "LATE") stats.late_count++;
      if (r.status === "ABSENT") stats.absent_count++;
      if (r.status === "EARLY_LEAVE") stats.early_leave_count++;
    });
    return { stats };
  })
);
var getShiftOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const shifts = await import_prisma.default.shift.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true }
    });
    return {
      shifts: shifts.map((s) => ({
        shift_id: s.id,
        shift_name: s.name
      }))
    };
  })
);
var getTodayAttendanceList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const today = getStartOfTodayUTC();
    const { keyword, status, shift_id, page = 1, page_size = 20 } = input;
    const skip = (page - 1) * page_size;
    const whereClause = {
      attendanceDate: today
    };
    if (status) {
      whereClause.status = status;
    }
    if (keyword || shift_id) {
      whereClause.employee = {
        ...keyword ? {
          OR: [
            { fullName: { contains: keyword } },
            { employeeCode: { contains: keyword } }
          ]
        } : {},
        ...shift_id ? { shiftId: shift_id } : {}
      };
    }
    const [total, records] = await Promise.all([
      import_prisma.default.attendance.count({ where: whereClause }),
      import_prisma.default.attendance.findMany({
        where: whereClause,
        include: {
          employee: { select: { employeeCode: true, fullName: true } }
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: page_size
      })
    ]);
    const list = records.map((record) => {
      const shiftSnapshot = record.shiftSnapshot;
      const shiftName = shiftSnapshot?.shiftName || "Unknown Shift";
      const timeRange = shiftSnapshot ? `${shiftSnapshot.startTime} - ${shiftSnapshot.endTime}` : "-";
      return {
        attendance_id: record.id,
        employee_id: record.employeeId,
        employee_code: record.employee.employeeCode,
        employee_name: record.employee.fullName,
        shift_name: shiftName,
        shift_time_range: timeRange,
        check_in_at: record.checkInAt ? record.checkInAt.toISOString() : null,
        check_out_at: record.checkOutAt ? record.checkOutAt.toISOString() : null,
        status: record.status,
        method: record.method,
        penalty_hours: record.lateHours.toNumber() + record.earlyLeaveHours.toNumber(),
        notes: record.notes
      };
    });
    return { list, total };
  })
);
var getExceptionsList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const today = getStartOfTodayUTC();
    const now = /* @__PURE__ */ new Date();
    const activeEmployees = await import_prisma.default.employee.findMany({
      where: { status: "ACTIVE" },
      include: { shift: true }
    });
    const todayRecords = await import_prisma.default.attendance.findMany({
      where: { attendanceDate: today },
      select: { employeeId: true }
    });
    const attendedEmployeeIds = new Set(todayRecords.map((r) => r.employeeId));
    const defaultShift = await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    const exceptions = [];
    for (const emp of activeEmployees) {
      if (!attendedEmployeeIds.has(emp.id)) {
        const empShift = emp.shift || defaultShift;
        if (empShift) {
          const shiftStart = combineTimeUTC(today, empShift.startTime);
          const graceMs = empShift.lateGraceMinutes * 6e4;
          if (now.getTime() > shiftStart.getTime() + graceMs) {
            exceptions.push({
              employee_id: emp.id,
              employee_code: emp.employeeCode,
              employee_name: emp.fullName,
              shift_name: empShift.name,
              reason: "Missing Check-in"
            });
          }
        }
      }
    }
    return { exceptions };
  })
);
var processCheckIn = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const { identifier, method } = input;
    const today = getStartOfTodayUTC();
    const checkInTime = /* @__PURE__ */ new Date();
    const employee = await import_prisma.default.employee.findFirst({
      where: {
        OR: [
          { employeeCode: identifier },
          { qrCode: identifier }
        ]
      },
      include: { shift: true }
    });
    if (!employee) {
      throw new Error("Employee not found with provided identifier");
    }
    if (employee.status !== "ACTIVE") {
      throw new Error("Employee is not in ACTIVE status");
    }
    const existingRecord = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    });
    if (existingRecord && existingRecord.checkInAt) {
      throw new Error("Employee has already checked in today");
    }
    let assignedShift = employee.shift;
    if (!assignedShift) {
      const defaultShift = await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
      if (!defaultShift) throw new Error("No assigned shift and no default shift found");
      assignedShift = defaultShift;
    }
    const shiftStart = combineTimeUTC(today, assignedShift.startTime);
    const graceMs = assignedShift.lateGraceMinutes * 6e4;
    let status = "PRESENT";
    let lateHours = 0;
    if (checkInTime.getTime() > shiftStart.getTime() + graceMs) {
      status = "LATE";
      lateHours = Math.round((checkInTime.getTime() - shiftStart.getTime()) / 36e5 * 100) / 100;
    }
    const shiftSnapshot = {
      shiftName: assignedShift.name,
      startTime: assignedShift.startTime,
      endTime: assignedShift.endTime,
      workingHours: assignedShift.workingHours.toNumber(),
      lateGraceMinutes: assignedShift.lateGraceMinutes,
      earlyLeaveMinutes: assignedShift.earlyLeaveMinutes
    };
    await import_prisma.default.$transaction(async (tx) => {
      const attendance = await tx.attendance.create({
        data: {
          employeeId: employee.id,
          attendanceDate: today,
          checkInAt: checkInTime,
          status,
          method,
          lateHours,
          shiftSnapshot,
          createdById: userId
        }
      });
      if (status === "LATE") {
        await tx.notification.create({
          data: {
            type: "ATTENDANCE_EXCEPTION",
            target: "BACKEND",
            title: "Late Check-in Alert",
            message: `Employee ${employee.fullName} (${employee.employeeCode}) checked in late by ${lateHours} hours.`,
            relatedType: "attendance",
            relatedId: attendance.id
          }
        });
      }
    });
    return { success: true };
  })
);
var processCheckOut = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const { identifier } = input;
    const today = getStartOfTodayUTC();
    const checkOutTime = /* @__PURE__ */ new Date();
    const employee = await import_prisma.default.employee.findFirst({
      where: {
        OR: [
          { employeeCode: identifier },
          { qrCode: identifier }
        ]
      }
    });
    if (!employee) {
      throw new Error("Employee not found with provided identifier");
    }
    const record = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    });
    if (!record || !record.checkInAt) {
      throw new Error("Employee must check in before checking out");
    }
    if (record.checkOutAt) {
      throw new Error("Employee has already checked out today");
    }
    const shiftSnapshot = record.shiftSnapshot;
    if (!shiftSnapshot) {
      throw new Error("Corrupted record: Missing shift snapshot");
    }
    const shiftEnd = combineTimeUTC(today, shiftSnapshot.endTime);
    const earlyLeaveMs = shiftSnapshot.earlyLeaveMinutes * 6e4;
    let newStatus = record.status;
    let earlyLeaveHours = 0;
    if (checkOutTime.getTime() < shiftEnd.getTime() - earlyLeaveMs) {
      newStatus = "EARLY_LEAVE";
      earlyLeaveHours = Math.round((shiftEnd.getTime() - checkOutTime.getTime()) / 36e5 * 100) / 100;
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.attendance.update({
        where: { id: record.id },
        data: {
          checkOutAt: checkOutTime,
          status: newStatus,
          earlyLeaveHours,
          updatedById: userId
        }
      });
      if (newStatus === "EARLY_LEAVE" && earlyLeaveHours > 0) {
        await tx.notification.create({
          data: {
            type: "ATTENDANCE_EXCEPTION",
            target: "BACKEND",
            title: "Early Leave Alert",
            message: `Employee ${employee.fullName} (${employee.employeeCode}) left early by ${earlyLeaveHours} hours.`,
            relatedType: "attendance",
            relatedId: record.id
          }
        });
      }
    });
    return { success: true };
  })
);
var addAttendanceNote = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.attendance.update({
      where: { id: input.attendance_id },
      data: {
        notes: input.notes,
        updatedById: userId
      }
    });
    return { success: true };
  })
);
var escalateException = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const today = getStartOfTodayUTC();
    const employee = await import_prisma.default.employee.findUnique({
      where: { id: input.employee_id },
      include: { shift: true }
    });
    if (!employee) throw new Error("Employee not found");
    const existingRecord = await import_prisma.default.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate: today
        }
      }
    });
    if (existingRecord) throw new Error("Attendance record already exists for today");
    let assignedShift = employee.shift;
    if (!assignedShift) {
      assignedShift = await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    }
    const shiftSnapshot = assignedShift ? {
      shiftName: assignedShift.name,
      startTime: assignedShift.startTime,
      endTime: assignedShift.endTime,
      workingHours: assignedShift.workingHours.toNumber(),
      lateGraceMinutes: assignedShift.lateGraceMinutes,
      earlyLeaveMinutes: assignedShift.earlyLeaveMinutes
    } : null;
    await import_prisma.default.$transaction(async (tx) => {
      const attendance = await tx.attendance.create({
        data: {
          employeeId: employee.id,
          attendanceDate: today,
          status: "ABSENT",
          method: "MANUAL",
          shiftSnapshot,
          notes: "Escalated by HR - Missing Check-in",
          createdById: userId
        }
      });
      await tx.notification.create({
        data: {
          type: "ATTENDANCE_EXCEPTION",
          target: "BACKEND",
          title: "Absence Escalation",
          message: `Employee ${employee.fullName} has been marked ABSENT due to missing check-in.`,
          relatedType: "attendance",
          relatedId: attendance.id
        }
      });
    });
    return { success: true };
  })
);
var escalateAllExceptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const exceptionsResult = await getExceptionsList();
    const pendingIds = exceptionsResult.exceptions.map((e) => e.employee_id);
    let successCount = 0;
    for (const empId of pendingIds) {
      try {
        await escalateException({ employee_id: empId });
        successCount++;
      } catch (err) {
        console.warn(`Failed to escalate exception for employee ${empId}`, err);
      }
    }
    return { success: true, escalated_count: successCount };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  addAttendanceNote,
  escalateAllExceptions,
  escalateException,
  getDashboardStats,
  getExceptionsList,
  getShiftOptions,
  getTodayAttendanceList,
  processCheckIn,
  processCheckOut
});
