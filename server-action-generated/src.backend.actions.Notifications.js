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

// src/backend/actions/Notifications.ts
var Notifications_exports = {};
__export(Notifications_exports, {
  getNotificationList: () => getNotificationList,
  markAllNotificationsAsRead: () => markAllNotificationsAsRead,
  toggleNotificationReadStatus: () => toggleNotificationReadStatus
});
module.exports = __toCommonJS(Notifications_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var allowedRoles = [
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.SALES_MANAGER,
  import_action_utils.UserRole.INVENTORY_MANAGER,
  import_action_utils.UserRole.HR_MANAGER
];
var getNotificationList = (0, import_action_utils.requireRole)(allowedRoles)(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const page = input.page ?? 1;
    const pageSize = input.page_size ?? 20;
    const skip = (page - 1) * pageSize;
    const andConditions = [
      { target: "BACKEND" },
      {
        OR: [
          { recipientUserId: null },
          { recipientUserId: userId }
        ]
      }
    ];
    if (input.notification_type) {
      andConditions.push({ type: input.notification_type });
    }
    if (input.read_status) {
      andConditions.push({ readStatus: input.read_status });
    }
    if (input.start_date || input.end_date) {
      const dateFilter = {};
      if (input.start_date) dateFilter.gte = new Date(input.start_date);
      if (input.end_date) dateFilter.lte = new Date(input.end_date);
      andConditions.push({ createdAt: dateFilter });
    }
    if (input.keyword) {
      andConditions.push({
        OR: [
          { title: { contains: input.keyword } },
          { message: { contains: input.keyword } }
        ]
      });
    }
    const where = { AND: andConditions };
    const [rawList, total, totalUnreadCount] = await Promise.all([
      import_prisma.default.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize
      }),
      import_prisma.default.notification.count({ where }),
      import_prisma.default.notification.count({
        where: {
          target: "BACKEND",
          readStatus: "UNREAD",
          OR: [
            { recipientUserId: null },
            { recipientUserId: userId }
          ]
        }
      })
    ]);
    const list = rawList.map((item) => ({
      notification_id: item.id,
      notification_type: item.type,
      notification_title: item.title,
      notification_message: item.message,
      related_type: item.relatedType,
      related_id: item.relatedId,
      read_status: item.readStatus,
      created_at: item.createdAt.toISOString()
    }));
    return {
      list,
      total,
      total_unread_count: totalUnreadCount
    };
  })
);
var toggleNotificationReadStatus = (0, import_action_utils.requireRole)(allowedRoles)(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const notification = await import_prisma.default.notification.findUnique({
      where: { id: input.notification_id }
    });
    if (!notification) {
      throw new Error("Notification not found.");
    }
    if (notification.target !== "BACKEND") {
      throw new Error("Permission denied.");
    }
    if (notification.recipientUserId && notification.recipientUserId !== userId) {
      throw new Error("Permission denied.");
    }
    await import_prisma.default.notification.update({
      where: { id: input.notification_id },
      data: {
        readStatus: input.read_status,
        readAt: input.read_status === "READ" ? /* @__PURE__ */ new Date() : null
      }
    });
  })
);
var markAllNotificationsAsRead = (0, import_action_utils.requireRole)(allowedRoles)(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.notification.updateMany({
      where: {
        target: "BACKEND",
        readStatus: "UNREAD",
        OR: [
          { recipientUserId: null },
          { recipientUserId: userId }
        ]
      },
      data: {
        readStatus: "READ",
        readAt: /* @__PURE__ */ new Date()
      }
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getNotificationList,
  markAllNotificationsAsRead,
  toggleNotificationReadStatus
});
