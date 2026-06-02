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

// src/backend/actions/AttendanceRecords.ts
var AttendanceRecords_exports = {};
__export(AttendanceRecords_exports, {
  correctAttendance: () => correctAttendance,
  getAttendanceList: () => getAttendanceList,
  getFilterOptions: () => getFilterOptions
});
module.exports = __toCommonJS(AttendanceRecords_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAttendanceList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      employee_id,
      department,
      shift_id,
      status,
      start_date,
      end_date,
      page = 1,
      page_size = 20
    } = input;
    const where = {};
    if (employee_id) {
      where.employeeId = employee_id;
    }
    if (department || shift_id) {
      where.employee = {
        ...department ? { department } : {},
        ...shift_id ? { shiftId: shift_id } : {}
      };
    }
    if (status && status.length > 0) {
      where.status = { in: status };
    }
    if (start_date || end_date) {
      where.attendanceDate = {};
      if (start_date) {
        where.attendanceDate.gte = /* @__PURE__ */ new Date(`${start_date}T00:00:00.000Z`);
      }
      if (end_date) {
        where.attendanceDate.lte = /* @__PURE__ */ new Date(`${end_date}T23:59:59.999Z`);
      }
    }
    const skip = (page - 1) * page_size;
    const take = page_size;
    const [
      records,
      totalCount,
      presentCount,
      absentCount,
      hoursAgg
    ] = await Promise.all([
      import_prisma.default.attendance.findMany({
        where,
        skip,
        take,
        orderBy: { attendanceDate: "desc" },
        include: {
          employee: {
            select: {
              id: true,
              employeeCode: true,
              fullName: true,
              profileImageUrl: true,
              department: true
            }
          }
        }
      }),
      import_prisma.default.attendance.count({ where }),
      import_prisma.default.attendance.count({ where: { ...where, status: "PRESENT" } }),
      import_prisma.default.attendance.count({ where: { ...where, status: "ABSENT" } }),
      import_prisma.default.attendance.aggregate({
        _sum: {
          lateHours: true,
          earlyLeaveHours: true
        },
        where
      })
    ]);
    const list = records.map((record) => {
      const shiftSnapshot = record.shiftSnapshot;
      return {
        attendance_id: record.id,
        employee_id: record.employee.id,
        employee_code: record.employee.employeeCode,
        employee_name: record.employee.fullName,
        employee_avatar: record.employee.profileImageUrl,
        department: record.employee.department,
        attendance_date: record.attendanceDate.toISOString(),
        shift_name: shiftSnapshot?.shiftName || "Unknown Shift",
        check_in_at: record.checkInAt ? record.checkInAt.toISOString() : null,
        check_out_at: record.checkOutAt ? record.checkOutAt.toISOString() : null,
        status: record.status,
        late_hours: record.lateHours.toNumber(),
        early_leave_hours: record.earlyLeaveHours.toNumber(),
        notes: record.notes,
        is_modified: record.updatedById !== null
      };
    });
    const summary = {
      total_records: totalCount,
      total_present: presentCount,
      total_absent: absentCount,
      total_late_hours: hoursAgg._sum.lateHours?.toNumber() || 0,
      total_early_leave_hours: hoursAgg._sum.earlyLeaveHours?.toNumber() || 0
    };
    return {
      list,
      summary,
      total: totalCount
    };
  })
);
var correctAttendance = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const { attendance_id, check_in_at, check_out_at, status, notes, reason_for_correction } = input;
    if (!reason_for_correction) {
      throw new Error("A reason for correction is strictly required for audit purposes.");
    }
    const originalRecord = await import_prisma.default.attendance.findUnique({
      where: { id: attendance_id },
      include: { employee: true }
    });
    if (!originalRecord) {
      throw new Error("Attendance record not found.");
    }
    const attendanceDate = originalRecord.attendanceDate;
    const periodYear = attendanceDate.getUTCFullYear();
    const periodMonth = attendanceDate.getUTCMonth() + 1;
    const existingPayroll = await import_prisma.default.payroll.findUnique({
      where: {
        employeeId_periodYear_periodMonth: {
          employeeId: originalRecord.employeeId,
          periodYear,
          periodMonth
        }
      }
    });
    if (existingPayroll && existingPayroll.paymentStatus === "PAID") {
      throw new Error("Cannot modify attendance because the payroll for this period has already been paid. Please use financial adjustment mechanisms instead.");
    }
    const checkInDate = check_in_at ? new Date(check_in_at) : null;
    const checkOutDate = check_out_at ? new Date(check_out_at) : null;
    await import_prisma.default.$transaction(async (tx) => {
      const updatedRecord = await tx.attendance.update({
        where: { id: attendance_id },
        data: {
          checkInAt: checkInDate,
          checkOutAt: checkOutDate,
          status,
          notes: notes !== void 0 ? notes : originalRecord.notes,
          updatedById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "attendance",
          entityId: attendance_id,
          oldValue: {
            checkInAt: originalRecord.checkInAt?.toISOString() || null,
            checkOutAt: originalRecord.checkOutAt?.toISOString() || null,
            status: originalRecord.status,
            notes: originalRecord.notes
          },
          newValue: {
            checkInAt: updatedRecord.checkInAt?.toISOString() || null,
            checkOutAt: updatedRecord.checkOutAt?.toISOString() || null,
            status: updatedRecord.status,
            notes: updatedRecord.notes,
            reasonForCorrection: reason_for_correction
          }
        }
      });
    });
    return { success: true };
  })
);
var getFilterOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const [employees, shifts] = await Promise.all([
      import_prisma.default.employee.findMany({
        select: {
          id: true,
          fullName: true,
          employeeCode: true,
          department: true
        },
        where: { status: { in: ["ACTIVE", "ON_LEAVE"] } },
        orderBy: { fullName: "asc" }
      }),
      import_prisma.default.shift.findMany({
        select: {
          id: true,
          name: true
        },
        orderBy: { name: "asc" }
      })
    ]);
    const deptSet = /* @__PURE__ */ new Set();
    employees.forEach((emp) => {
      if (emp.department) {
        deptSet.add(emp.department);
      }
    });
    return {
      departments: Array.from(deptSet).map((d) => ({ value: d, label: d })),
      shifts: shifts.map((s) => ({ value: s.id, label: s.name })),
      employees: employees.map((e) => ({ value: e.id, label: `${e.fullName} (${e.employeeCode})` }))
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  correctAttendance,
  getAttendanceList,
  getFilterOptions
});
