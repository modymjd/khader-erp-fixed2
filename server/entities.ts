import { PrismaClient, Prisma } from '../prisma-generated/client';
import {
  accessrequest, 
  accessrequest_uniqueKey, 
  accessrequest_without_PKs, 
  accountuser, 
  accountuser_uniqueKey, 
  accountuser_without_PKs, 
  attendance, 
  attendance_uniqueKey, 
  attendance_without_PKs, 
  auditlog, 
  auditlog_uniqueKey, 
  auditlog_without_PKs, 
  backupsnapshot, 
  backupsnapshot_uniqueKey, 
  backupsnapshot_without_PKs, 
  customer, 
  customer_uniqueKey, 
  customer_without_PKs, 
  customerpayment, 
  customerpayment_uniqueKey, 
  customerpayment_without_PKs, 
  customerpaymentallocation, 
  customerpaymentallocation_uniqueKey, 
  customerpaymentallocation_without_PKs, 
  damagedinventory, 
  damagedinventory_uniqueKey, 
  damagedinventory_without_PKs, 
  employee, 
  employee_uniqueKey, 
  employee_without_PKs, 
  expense, 
  expense_uniqueKey, 
  expense_without_PKs, 
  filtered_accessrequest, 
  filtered_accountuser, 
  filtered_attendance, 
  filtered_auditlog, 
  filtered_backupsnapshot, 
  filtered_customer, 
  filtered_customerpayment, 
  filtered_customerpaymentallocation, 
  filtered_damagedinventory, 
  filtered_employee, 
  filtered_expense, 
  filtered_finalproduct, 
  filtered_inventorymovement, 
  filtered_materialpurchase, 
  filtered_materialpurchaseitem, 
  filtered_notification, 
  filtered_orderitem, 
  filtered_payroll, 
  filtered_productionemployee, 
  filtered_productionmaterial, 
  filtered_productionorder, 
  filtered_rawmaterial, 
  filtered_returndoc, 
  filtered_returndocitem, 
  filtered_revenue, 
  filtered_salarypayment, 
  filtered_salesorder, 
  filtered_shift, 
  filtered_supplier, 
  filtered_supplierpayment, 
  filtered_systemsetting, 
  filtered_usersession, 
  finalproduct, 
  finalproduct_uniqueKey, 
  finalproduct_without_PKs, 
  inventorymovement, 
  inventorymovement_uniqueKey, 
  inventorymovement_without_PKs, 
  materialpurchase, 
  materialpurchase_uniqueKey, 
  materialpurchase_without_PKs, 
  materialpurchaseitem, 
  materialpurchaseitem_uniqueKey, 
  materialpurchaseitem_without_PKs, 
  notification, 
  notification_uniqueKey, 
  notification_without_PKs, 
  orderitem, 
  orderitem_uniqueKey, 
  orderitem_without_PKs, 
  payroll, 
  payroll_uniqueKey, 
  payroll_without_PKs, 
  productionemployee, 
  productionemployee_uniqueKey, 
  productionemployee_without_PKs, 
  productionmaterial, 
  productionmaterial_uniqueKey, 
  productionmaterial_without_PKs, 
  productionorder, 
  productionorder_uniqueKey, 
  productionorder_without_PKs, 
  rawmaterial, 
  rawmaterial_uniqueKey, 
  rawmaterial_without_PKs, 
  returndoc, 
  returndoc_uniqueKey, 
  returndoc_without_PKs, 
  returndocitem, 
  returndocitem_uniqueKey, 
  returndocitem_without_PKs, 
  revenue, 
  revenue_uniqueKey, 
  revenue_without_PKs, 
  salarypayment, 
  salarypayment_uniqueKey, 
  salarypayment_without_PKs, 
  salesorder, 
  salesorder_uniqueKey, 
  salesorder_without_PKs, 
  shift, 
  shift_uniqueKey, 
  shift_without_PKs, 
  supplier, 
  supplier_uniqueKey, 
  supplier_without_PKs, 
  supplierpayment, 
  supplierpayment_uniqueKey, 
  supplierpayment_without_PKs, 
  systemsetting, 
  systemsetting_uniqueKey, 
  systemsetting_without_PKs, 
  usersession, 
  usersession_uniqueKey, 
  usersession_without_PKs,
  Entities
} from './entities.type';

export const prisma = new PrismaClient();

export const default_entities: Entities = {
  accountuser: {
    /**
        * 创建accountuser记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: accountuser): Promise<accountuser | null> => {
            try {
                return await prisma.accountuser.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating accountuser:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: accountuser_uniqueKey): Promise<accountuser | null> => {
            try {
                return await prisma.accountuser.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting accountuser:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_accountuser)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_accountuser): Promise<accountuser[]> => {
            try {
                return await prisma.accountuser.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all accountuser:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_accountuser)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_accountuser
        ): Promise<accountuser[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.accountuser.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged accountuser:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_accountuser)
        * @returns 记录数量
        */
        Count: async (args?: filtered_accountuser): Promise<number> => {
            try {
                return await prisma.accountuser.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting accountuser:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: accountuser_uniqueKey; data: accountuser_without_PKs }): Promise<accountuser | null> => {
            try {
                return await prisma.accountuser.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating accountuser:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: accountuser_uniqueKey): Promise<accountuser | null> => {
            try {
                return await prisma.accountuser.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting accountuser:`, error);
                return null;
            }
        },  },
  usersession: {
    /**
        * 创建usersession记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: usersession): Promise<usersession | null> => {
            try {
                return await prisma.usersession.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating usersession:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: usersession_uniqueKey): Promise<usersession | null> => {
            try {
                return await prisma.usersession.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting usersession:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_usersession)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_usersession): Promise<usersession[]> => {
            try {
                return await prisma.usersession.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all usersession:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_usersession)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_usersession
        ): Promise<usersession[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.usersession.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged usersession:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_usersession)
        * @returns 记录数量
        */
        Count: async (args?: filtered_usersession): Promise<number> => {
            try {
                return await prisma.usersession.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting usersession:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: usersession_uniqueKey; data: usersession_without_PKs }): Promise<usersession | null> => {
            try {
                return await prisma.usersession.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating usersession:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: usersession_uniqueKey): Promise<usersession | null> => {
            try {
                return await prisma.usersession.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting usersession:`, error);
                return null;
            }
        },  },
  shift: {
    /**
        * 创建shift记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: shift): Promise<shift | null> => {
            try {
                return await prisma.shift.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating shift:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: shift_uniqueKey): Promise<shift | null> => {
            try {
                return await prisma.shift.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting shift:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_shift)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_shift): Promise<shift[]> => {
            try {
                return await prisma.shift.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all shift:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_shift)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_shift
        ): Promise<shift[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.shift.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged shift:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_shift)
        * @returns 记录数量
        */
        Count: async (args?: filtered_shift): Promise<number> => {
            try {
                return await prisma.shift.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting shift:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: shift_uniqueKey; data: shift_without_PKs }): Promise<shift | null> => {
            try {
                return await prisma.shift.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating shift:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: shift_uniqueKey): Promise<shift | null> => {
            try {
                return await prisma.shift.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting shift:`, error);
                return null;
            }
        },  },
  employee: {
    /**
        * 创建employee记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: employee): Promise<employee | null> => {
            try {
                return await prisma.employee.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating employee:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: employee_uniqueKey): Promise<employee | null> => {
            try {
                return await prisma.employee.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting employee:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_employee)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_employee): Promise<employee[]> => {
            try {
                return await prisma.employee.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all employee:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_employee)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_employee
        ): Promise<employee[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.employee.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged employee:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_employee)
        * @returns 记录数量
        */
        Count: async (args?: filtered_employee): Promise<number> => {
            try {
                return await prisma.employee.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting employee:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: employee_uniqueKey; data: employee_without_PKs }): Promise<employee | null> => {
            try {
                return await prisma.employee.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating employee:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: employee_uniqueKey): Promise<employee | null> => {
            try {
                return await prisma.employee.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting employee:`, error);
                return null;
            }
        },  },
  attendance: {
    /**
        * 创建attendance记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: attendance): Promise<attendance | null> => {
            try {
                return await prisma.attendance.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating attendance:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: attendance_uniqueKey): Promise<attendance | null> => {
            try {
                return await prisma.attendance.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting attendance:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_attendance)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_attendance): Promise<attendance[]> => {
            try {
                return await prisma.attendance.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all attendance:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_attendance)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_attendance
        ): Promise<attendance[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.attendance.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged attendance:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_attendance)
        * @returns 记录数量
        */
        Count: async (args?: filtered_attendance): Promise<number> => {
            try {
                return await prisma.attendance.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting attendance:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: attendance_uniqueKey; data: attendance_without_PKs }): Promise<attendance | null> => {
            try {
                return await prisma.attendance.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating attendance:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: attendance_uniqueKey): Promise<attendance | null> => {
            try {
                return await prisma.attendance.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting attendance:`, error);
                return null;
            }
        },  },
  customer: {
    /**
        * 创建customer记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: customer): Promise<customer | null> => {
            try {
                return await prisma.customer.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating customer:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: customer_uniqueKey): Promise<customer | null> => {
            try {
                return await prisma.customer.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting customer:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_customer): Promise<customer[]> => {
            try {
                return await prisma.customer.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all customer:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_customer
        ): Promise<customer[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.customer.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged customer:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_customer)
        * @returns 记录数量
        */
        Count: async (args?: filtered_customer): Promise<number> => {
            try {
                return await prisma.customer.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting customer:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: customer_uniqueKey; data: customer_without_PKs }): Promise<customer | null> => {
            try {
                return await prisma.customer.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating customer:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: customer_uniqueKey): Promise<customer | null> => {
            try {
                return await prisma.customer.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting customer:`, error);
                return null;
            }
        },  },
  supplier: {
    /**
        * 创建supplier记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: supplier): Promise<supplier | null> => {
            try {
                return await prisma.supplier.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating supplier:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: supplier_uniqueKey): Promise<supplier | null> => {
            try {
                return await prisma.supplier.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting supplier:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_supplier)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_supplier): Promise<supplier[]> => {
            try {
                return await prisma.supplier.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all supplier:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_supplier)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_supplier
        ): Promise<supplier[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.supplier.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged supplier:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_supplier)
        * @returns 记录数量
        */
        Count: async (args?: filtered_supplier): Promise<number> => {
            try {
                return await prisma.supplier.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting supplier:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: supplier_uniqueKey; data: supplier_without_PKs }): Promise<supplier | null> => {
            try {
                return await prisma.supplier.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating supplier:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: supplier_uniqueKey): Promise<supplier | null> => {
            try {
                return await prisma.supplier.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting supplier:`, error);
                return null;
            }
        },  },
  rawmaterial: {
    /**
        * 创建rawmaterial记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: rawmaterial): Promise<rawmaterial | null> => {
            try {
                return await prisma.rawmaterial.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating rawmaterial:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: rawmaterial_uniqueKey): Promise<rawmaterial | null> => {
            try {
                return await prisma.rawmaterial.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting rawmaterial:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_rawmaterial)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_rawmaterial): Promise<rawmaterial[]> => {
            try {
                return await prisma.rawmaterial.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all rawmaterial:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_rawmaterial)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_rawmaterial
        ): Promise<rawmaterial[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.rawmaterial.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged rawmaterial:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_rawmaterial)
        * @returns 记录数量
        */
        Count: async (args?: filtered_rawmaterial): Promise<number> => {
            try {
                return await prisma.rawmaterial.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting rawmaterial:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: rawmaterial_uniqueKey; data: rawmaterial_without_PKs }): Promise<rawmaterial | null> => {
            try {
                return await prisma.rawmaterial.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating rawmaterial:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: rawmaterial_uniqueKey): Promise<rawmaterial | null> => {
            try {
                return await prisma.rawmaterial.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting rawmaterial:`, error);
                return null;
            }
        },  },
  finalproduct: {
    /**
        * 创建finalproduct记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: finalproduct): Promise<finalproduct | null> => {
            try {
                return await prisma.finalproduct.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating finalproduct:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: finalproduct_uniqueKey): Promise<finalproduct | null> => {
            try {
                return await prisma.finalproduct.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting finalproduct:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_finalproduct)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_finalproduct): Promise<finalproduct[]> => {
            try {
                return await prisma.finalproduct.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all finalproduct:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_finalproduct)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_finalproduct
        ): Promise<finalproduct[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.finalproduct.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged finalproduct:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_finalproduct)
        * @returns 记录数量
        */
        Count: async (args?: filtered_finalproduct): Promise<number> => {
            try {
                return await prisma.finalproduct.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting finalproduct:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: finalproduct_uniqueKey; data: finalproduct_without_PKs }): Promise<finalproduct | null> => {
            try {
                return await prisma.finalproduct.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating finalproduct:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: finalproduct_uniqueKey): Promise<finalproduct | null> => {
            try {
                return await prisma.finalproduct.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting finalproduct:`, error);
                return null;
            }
        },  },
  materialpurchase: {
    /**
        * 创建materialpurchase记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: materialpurchase): Promise<materialpurchase | null> => {
            try {
                return await prisma.materialpurchase.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating materialpurchase:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: materialpurchase_uniqueKey): Promise<materialpurchase | null> => {
            try {
                return await prisma.materialpurchase.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting materialpurchase:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_materialpurchase)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_materialpurchase): Promise<materialpurchase[]> => {
            try {
                return await prisma.materialpurchase.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all materialpurchase:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_materialpurchase)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_materialpurchase
        ): Promise<materialpurchase[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.materialpurchase.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged materialpurchase:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_materialpurchase)
        * @returns 记录数量
        */
        Count: async (args?: filtered_materialpurchase): Promise<number> => {
            try {
                return await prisma.materialpurchase.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting materialpurchase:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: materialpurchase_uniqueKey; data: materialpurchase_without_PKs }): Promise<materialpurchase | null> => {
            try {
                return await prisma.materialpurchase.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating materialpurchase:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: materialpurchase_uniqueKey): Promise<materialpurchase | null> => {
            try {
                return await prisma.materialpurchase.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting materialpurchase:`, error);
                return null;
            }
        },  },
  materialpurchaseitem: {
    /**
        * 创建materialpurchaseitem记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: materialpurchaseitem): Promise<materialpurchaseitem | null> => {
            try {
                return await prisma.materialpurchaseitem.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating materialpurchaseitem:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: materialpurchaseitem_uniqueKey): Promise<materialpurchaseitem | null> => {
            try {
                return await prisma.materialpurchaseitem.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting materialpurchaseitem:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_materialpurchaseitem)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_materialpurchaseitem): Promise<materialpurchaseitem[]> => {
            try {
                return await prisma.materialpurchaseitem.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all materialpurchaseitem:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_materialpurchaseitem)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_materialpurchaseitem
        ): Promise<materialpurchaseitem[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.materialpurchaseitem.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged materialpurchaseitem:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_materialpurchaseitem)
        * @returns 记录数量
        */
        Count: async (args?: filtered_materialpurchaseitem): Promise<number> => {
            try {
                return await prisma.materialpurchaseitem.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting materialpurchaseitem:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: materialpurchaseitem_uniqueKey; data: materialpurchaseitem_without_PKs }): Promise<materialpurchaseitem | null> => {
            try {
                return await prisma.materialpurchaseitem.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating materialpurchaseitem:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: materialpurchaseitem_uniqueKey): Promise<materialpurchaseitem | null> => {
            try {
                return await prisma.materialpurchaseitem.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting materialpurchaseitem:`, error);
                return null;
            }
        },  },
  salesorder: {
    /**
        * 创建salesorder记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: salesorder): Promise<salesorder | null> => {
            try {
                return await prisma.salesorder.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating salesorder:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: salesorder_uniqueKey): Promise<salesorder | null> => {
            try {
                return await prisma.salesorder.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting salesorder:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_salesorder)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_salesorder): Promise<salesorder[]> => {
            try {
                return await prisma.salesorder.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all salesorder:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_salesorder)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_salesorder
        ): Promise<salesorder[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.salesorder.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged salesorder:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_salesorder)
        * @returns 记录数量
        */
        Count: async (args?: filtered_salesorder): Promise<number> => {
            try {
                return await prisma.salesorder.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting salesorder:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: salesorder_uniqueKey; data: salesorder_without_PKs }): Promise<salesorder | null> => {
            try {
                return await prisma.salesorder.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating salesorder:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: salesorder_uniqueKey): Promise<salesorder | null> => {
            try {
                return await prisma.salesorder.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting salesorder:`, error);
                return null;
            }
        },  },
  orderitem: {
    /**
        * 创建orderitem记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: orderitem): Promise<orderitem | null> => {
            try {
                return await prisma.orderitem.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating orderitem:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: orderitem_uniqueKey): Promise<orderitem | null> => {
            try {
                return await prisma.orderitem.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting orderitem:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_orderitem)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_orderitem): Promise<orderitem[]> => {
            try {
                return await prisma.orderitem.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all orderitem:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_orderitem)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_orderitem
        ): Promise<orderitem[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.orderitem.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged orderitem:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_orderitem)
        * @returns 记录数量
        */
        Count: async (args?: filtered_orderitem): Promise<number> => {
            try {
                return await prisma.orderitem.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting orderitem:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: orderitem_uniqueKey; data: orderitem_without_PKs }): Promise<orderitem | null> => {
            try {
                return await prisma.orderitem.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating orderitem:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: orderitem_uniqueKey): Promise<orderitem | null> => {
            try {
                return await prisma.orderitem.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting orderitem:`, error);
                return null;
            }
        },  },
  customerpayment: {
    /**
        * 创建customerpayment记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: customerpayment): Promise<customerpayment | null> => {
            try {
                return await prisma.customerpayment.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating customerpayment:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: customerpayment_uniqueKey): Promise<customerpayment | null> => {
            try {
                return await prisma.customerpayment.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting customerpayment:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_customerpayment)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_customerpayment): Promise<customerpayment[]> => {
            try {
                return await prisma.customerpayment.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all customerpayment:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_customerpayment)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_customerpayment
        ): Promise<customerpayment[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.customerpayment.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged customerpayment:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_customerpayment)
        * @returns 记录数量
        */
        Count: async (args?: filtered_customerpayment): Promise<number> => {
            try {
                return await prisma.customerpayment.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting customerpayment:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: customerpayment_uniqueKey; data: customerpayment_without_PKs }): Promise<customerpayment | null> => {
            try {
                return await prisma.customerpayment.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating customerpayment:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: customerpayment_uniqueKey): Promise<customerpayment | null> => {
            try {
                return await prisma.customerpayment.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting customerpayment:`, error);
                return null;
            }
        },  },
  customerpaymentallocation: {
    /**
        * 创建customerpaymentallocation记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: customerpaymentallocation): Promise<customerpaymentallocation | null> => {
            try {
                return await prisma.customerpaymentallocation.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating customerpaymentallocation:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: customerpaymentallocation_uniqueKey): Promise<customerpaymentallocation | null> => {
            try {
                return await prisma.customerpaymentallocation.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting customerpaymentallocation:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_customerpaymentallocation)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_customerpaymentallocation): Promise<customerpaymentallocation[]> => {
            try {
                return await prisma.customerpaymentallocation.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all customerpaymentallocation:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_customerpaymentallocation)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_customerpaymentallocation
        ): Promise<customerpaymentallocation[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.customerpaymentallocation.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged customerpaymentallocation:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_customerpaymentallocation)
        * @returns 记录数量
        */
        Count: async (args?: filtered_customerpaymentallocation): Promise<number> => {
            try {
                return await prisma.customerpaymentallocation.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting customerpaymentallocation:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: customerpaymentallocation_uniqueKey; data: customerpaymentallocation_without_PKs }): Promise<customerpaymentallocation | null> => {
            try {
                return await prisma.customerpaymentallocation.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating customerpaymentallocation:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: customerpaymentallocation_uniqueKey): Promise<customerpaymentallocation | null> => {
            try {
                return await prisma.customerpaymentallocation.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting customerpaymentallocation:`, error);
                return null;
            }
        },  },
  supplierpayment: {
    /**
        * 创建supplierpayment记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: supplierpayment): Promise<supplierpayment | null> => {
            try {
                return await prisma.supplierpayment.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating supplierpayment:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: supplierpayment_uniqueKey): Promise<supplierpayment | null> => {
            try {
                return await prisma.supplierpayment.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting supplierpayment:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_supplierpayment)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_supplierpayment): Promise<supplierpayment[]> => {
            try {
                return await prisma.supplierpayment.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all supplierpayment:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_supplierpayment)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_supplierpayment
        ): Promise<supplierpayment[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.supplierpayment.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged supplierpayment:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_supplierpayment)
        * @returns 记录数量
        */
        Count: async (args?: filtered_supplierpayment): Promise<number> => {
            try {
                return await prisma.supplierpayment.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting supplierpayment:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: supplierpayment_uniqueKey; data: supplierpayment_without_PKs }): Promise<supplierpayment | null> => {
            try {
                return await prisma.supplierpayment.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating supplierpayment:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: supplierpayment_uniqueKey): Promise<supplierpayment | null> => {
            try {
                return await prisma.supplierpayment.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting supplierpayment:`, error);
                return null;
            }
        },  },
  productionorder: {
    /**
        * 创建productionorder记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: productionorder): Promise<productionorder | null> => {
            try {
                return await prisma.productionorder.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating productionorder:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: productionorder_uniqueKey): Promise<productionorder | null> => {
            try {
                return await prisma.productionorder.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting productionorder:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_productionorder)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_productionorder): Promise<productionorder[]> => {
            try {
                return await prisma.productionorder.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all productionorder:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_productionorder)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_productionorder
        ): Promise<productionorder[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.productionorder.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged productionorder:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_productionorder)
        * @returns 记录数量
        */
        Count: async (args?: filtered_productionorder): Promise<number> => {
            try {
                return await prisma.productionorder.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting productionorder:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: productionorder_uniqueKey; data: productionorder_without_PKs }): Promise<productionorder | null> => {
            try {
                return await prisma.productionorder.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating productionorder:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: productionorder_uniqueKey): Promise<productionorder | null> => {
            try {
                return await prisma.productionorder.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting productionorder:`, error);
                return null;
            }
        },  },
  productionmaterial: {
    /**
        * 创建productionmaterial记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: productionmaterial): Promise<productionmaterial | null> => {
            try {
                return await prisma.productionmaterial.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating productionmaterial:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: productionmaterial_uniqueKey): Promise<productionmaterial | null> => {
            try {
                return await prisma.productionmaterial.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting productionmaterial:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_productionmaterial)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_productionmaterial): Promise<productionmaterial[]> => {
            try {
                return await prisma.productionmaterial.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all productionmaterial:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_productionmaterial)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_productionmaterial
        ): Promise<productionmaterial[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.productionmaterial.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged productionmaterial:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_productionmaterial)
        * @returns 记录数量
        */
        Count: async (args?: filtered_productionmaterial): Promise<number> => {
            try {
                return await prisma.productionmaterial.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting productionmaterial:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: productionmaterial_uniqueKey; data: productionmaterial_without_PKs }): Promise<productionmaterial | null> => {
            try {
                return await prisma.productionmaterial.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating productionmaterial:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: productionmaterial_uniqueKey): Promise<productionmaterial | null> => {
            try {
                return await prisma.productionmaterial.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting productionmaterial:`, error);
                return null;
            }
        },  },
  productionemployee: {
    /**
        * 创建productionemployee记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: productionemployee): Promise<productionemployee | null> => {
            try {
                return await prisma.productionemployee.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating productionemployee:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: productionemployee_uniqueKey): Promise<productionemployee | null> => {
            try {
                return await prisma.productionemployee.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting productionemployee:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_productionemployee)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_productionemployee): Promise<productionemployee[]> => {
            try {
                return await prisma.productionemployee.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all productionemployee:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_productionemployee)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_productionemployee
        ): Promise<productionemployee[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.productionemployee.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged productionemployee:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_productionemployee)
        * @returns 记录数量
        */
        Count: async (args?: filtered_productionemployee): Promise<number> => {
            try {
                return await prisma.productionemployee.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting productionemployee:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: productionemployee_uniqueKey; data: productionemployee_without_PKs }): Promise<productionemployee | null> => {
            try {
                return await prisma.productionemployee.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating productionemployee:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: productionemployee_uniqueKey): Promise<productionemployee | null> => {
            try {
                return await prisma.productionemployee.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting productionemployee:`, error);
                return null;
            }
        },  },
  inventorymovement: {
    /**
        * 创建inventorymovement记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: inventorymovement): Promise<inventorymovement | null> => {
            try {
                return await prisma.inventorymovement.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating inventorymovement:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: inventorymovement_uniqueKey): Promise<inventorymovement | null> => {
            try {
                return await prisma.inventorymovement.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting inventorymovement:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_inventorymovement)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_inventorymovement): Promise<inventorymovement[]> => {
            try {
                return await prisma.inventorymovement.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all inventorymovement:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_inventorymovement)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_inventorymovement
        ): Promise<inventorymovement[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.inventorymovement.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged inventorymovement:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_inventorymovement)
        * @returns 记录数量
        */
        Count: async (args?: filtered_inventorymovement): Promise<number> => {
            try {
                return await prisma.inventorymovement.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting inventorymovement:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: inventorymovement_uniqueKey; data: inventorymovement_without_PKs }): Promise<inventorymovement | null> => {
            try {
                return await prisma.inventorymovement.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating inventorymovement:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: inventorymovement_uniqueKey): Promise<inventorymovement | null> => {
            try {
                return await prisma.inventorymovement.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting inventorymovement:`, error);
                return null;
            }
        },  },
  damagedinventory: {
    /**
        * 创建damagedinventory记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: damagedinventory): Promise<damagedinventory | null> => {
            try {
                return await prisma.damagedinventory.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating damagedinventory:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: damagedinventory_uniqueKey): Promise<damagedinventory | null> => {
            try {
                return await prisma.damagedinventory.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting damagedinventory:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_damagedinventory)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_damagedinventory): Promise<damagedinventory[]> => {
            try {
                return await prisma.damagedinventory.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all damagedinventory:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_damagedinventory)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_damagedinventory
        ): Promise<damagedinventory[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.damagedinventory.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged damagedinventory:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_damagedinventory)
        * @returns 记录数量
        */
        Count: async (args?: filtered_damagedinventory): Promise<number> => {
            try {
                return await prisma.damagedinventory.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting damagedinventory:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: damagedinventory_uniqueKey; data: damagedinventory_without_PKs }): Promise<damagedinventory | null> => {
            try {
                return await prisma.damagedinventory.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating damagedinventory:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: damagedinventory_uniqueKey): Promise<damagedinventory | null> => {
            try {
                return await prisma.damagedinventory.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting damagedinventory:`, error);
                return null;
            }
        },  },
  returndoc: {
    /**
        * 创建returndoc记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: returndoc): Promise<returndoc | null> => {
            try {
                return await prisma.returndoc.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating returndoc:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: returndoc_uniqueKey): Promise<returndoc | null> => {
            try {
                return await prisma.returndoc.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting returndoc:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_returndoc)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_returndoc): Promise<returndoc[]> => {
            try {
                return await prisma.returndoc.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all returndoc:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_returndoc)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_returndoc
        ): Promise<returndoc[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.returndoc.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged returndoc:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_returndoc)
        * @returns 记录数量
        */
        Count: async (args?: filtered_returndoc): Promise<number> => {
            try {
                return await prisma.returndoc.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting returndoc:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: returndoc_uniqueKey; data: returndoc_without_PKs }): Promise<returndoc | null> => {
            try {
                return await prisma.returndoc.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating returndoc:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: returndoc_uniqueKey): Promise<returndoc | null> => {
            try {
                return await prisma.returndoc.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting returndoc:`, error);
                return null;
            }
        },  },
  returndocitem: {
    /**
        * 创建returndocitem记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: returndocitem): Promise<returndocitem | null> => {
            try {
                return await prisma.returndocitem.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating returndocitem:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: returndocitem_uniqueKey): Promise<returndocitem | null> => {
            try {
                return await prisma.returndocitem.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting returndocitem:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_returndocitem)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_returndocitem): Promise<returndocitem[]> => {
            try {
                return await prisma.returndocitem.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all returndocitem:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_returndocitem)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_returndocitem
        ): Promise<returndocitem[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.returndocitem.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged returndocitem:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_returndocitem)
        * @returns 记录数量
        */
        Count: async (args?: filtered_returndocitem): Promise<number> => {
            try {
                return await prisma.returndocitem.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting returndocitem:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: returndocitem_uniqueKey; data: returndocitem_without_PKs }): Promise<returndocitem | null> => {
            try {
                return await prisma.returndocitem.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating returndocitem:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: returndocitem_uniqueKey): Promise<returndocitem | null> => {
            try {
                return await prisma.returndocitem.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting returndocitem:`, error);
                return null;
            }
        },  },
  expense: {
    /**
        * 创建expense记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: expense): Promise<expense | null> => {
            try {
                return await prisma.expense.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating expense:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: expense_uniqueKey): Promise<expense | null> => {
            try {
                return await prisma.expense.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting expense:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_expense)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_expense): Promise<expense[]> => {
            try {
                return await prisma.expense.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all expense:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_expense)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_expense
        ): Promise<expense[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.expense.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged expense:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_expense)
        * @returns 记录数量
        */
        Count: async (args?: filtered_expense): Promise<number> => {
            try {
                return await prisma.expense.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting expense:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: expense_uniqueKey; data: expense_without_PKs }): Promise<expense | null> => {
            try {
                return await prisma.expense.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating expense:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: expense_uniqueKey): Promise<expense | null> => {
            try {
                return await prisma.expense.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting expense:`, error);
                return null;
            }
        },  },
  payroll: {
    /**
        * 创建payroll记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: payroll): Promise<payroll | null> => {
            try {
                return await prisma.payroll.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating payroll:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: payroll_uniqueKey): Promise<payroll | null> => {
            try {
                return await prisma.payroll.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting payroll:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_payroll)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_payroll): Promise<payroll[]> => {
            try {
                return await prisma.payroll.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all payroll:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_payroll)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_payroll
        ): Promise<payroll[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.payroll.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged payroll:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_payroll)
        * @returns 记录数量
        */
        Count: async (args?: filtered_payroll): Promise<number> => {
            try {
                return await prisma.payroll.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting payroll:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: payroll_uniqueKey; data: payroll_without_PKs }): Promise<payroll | null> => {
            try {
                return await prisma.payroll.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating payroll:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: payroll_uniqueKey): Promise<payroll | null> => {
            try {
                return await prisma.payroll.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting payroll:`, error);
                return null;
            }
        },  },
  salarypayment: {
    /**
        * 创建salarypayment记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: salarypayment): Promise<salarypayment | null> => {
            try {
                return await prisma.salarypayment.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating salarypayment:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: salarypayment_uniqueKey): Promise<salarypayment | null> => {
            try {
                return await prisma.salarypayment.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting salarypayment:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_salarypayment)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_salarypayment): Promise<salarypayment[]> => {
            try {
                return await prisma.salarypayment.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all salarypayment:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_salarypayment)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_salarypayment
        ): Promise<salarypayment[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.salarypayment.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged salarypayment:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_salarypayment)
        * @returns 记录数量
        */
        Count: async (args?: filtered_salarypayment): Promise<number> => {
            try {
                return await prisma.salarypayment.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting salarypayment:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: salarypayment_uniqueKey; data: salarypayment_without_PKs }): Promise<salarypayment | null> => {
            try {
                return await prisma.salarypayment.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating salarypayment:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: salarypayment_uniqueKey): Promise<salarypayment | null> => {
            try {
                return await prisma.salarypayment.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting salarypayment:`, error);
                return null;
            }
        },  },
  revenue: {
    /**
        * 创建revenue记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: revenue): Promise<revenue | null> => {
            try {
                return await prisma.revenue.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating revenue:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: revenue_uniqueKey): Promise<revenue | null> => {
            try {
                return await prisma.revenue.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting revenue:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_revenue)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_revenue): Promise<revenue[]> => {
            try {
                return await prisma.revenue.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all revenue:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_revenue)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_revenue
        ): Promise<revenue[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.revenue.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged revenue:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_revenue)
        * @returns 记录数量
        */
        Count: async (args?: filtered_revenue): Promise<number> => {
            try {
                return await prisma.revenue.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting revenue:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: revenue_uniqueKey; data: revenue_without_PKs }): Promise<revenue | null> => {
            try {
                return await prisma.revenue.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating revenue:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: revenue_uniqueKey): Promise<revenue | null> => {
            try {
                return await prisma.revenue.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting revenue:`, error);
                return null;
            }
        },  },
  notification: {
    /**
        * 创建notification记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: notification): Promise<notification | null> => {
            try {
                return await prisma.notification.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating notification:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: notification_uniqueKey): Promise<notification | null> => {
            try {
                return await prisma.notification.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting notification:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_notification)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_notification): Promise<notification[]> => {
            try {
                return await prisma.notification.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all notification:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_notification)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_notification
        ): Promise<notification[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.notification.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged notification:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_notification)
        * @returns 记录数量
        */
        Count: async (args?: filtered_notification): Promise<number> => {
            try {
                return await prisma.notification.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting notification:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: notification_uniqueKey; data: notification_without_PKs }): Promise<notification | null> => {
            try {
                return await prisma.notification.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating notification:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: notification_uniqueKey): Promise<notification | null> => {
            try {
                return await prisma.notification.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting notification:`, error);
                return null;
            }
        },  },
  accessrequest: {
    /**
        * 创建accessrequest记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: accessrequest): Promise<accessrequest | null> => {
            try {
                return await prisma.accessrequest.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating accessrequest:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: accessrequest_uniqueKey): Promise<accessrequest | null> => {
            try {
                return await prisma.accessrequest.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting accessrequest:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_accessrequest)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_accessrequest): Promise<accessrequest[]> => {
            try {
                return await prisma.accessrequest.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all accessrequest:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_accessrequest)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_accessrequest
        ): Promise<accessrequest[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.accessrequest.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged accessrequest:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_accessrequest)
        * @returns 记录数量
        */
        Count: async (args?: filtered_accessrequest): Promise<number> => {
            try {
                return await prisma.accessrequest.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting accessrequest:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: accessrequest_uniqueKey; data: accessrequest_without_PKs }): Promise<accessrequest | null> => {
            try {
                return await prisma.accessrequest.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating accessrequest:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: accessrequest_uniqueKey): Promise<accessrequest | null> => {
            try {
                return await prisma.accessrequest.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting accessrequest:`, error);
                return null;
            }
        },  },
  systemsetting: {
    /**
        * 创建systemsetting记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: systemsetting): Promise<systemsetting | null> => {
            try {
                return await prisma.systemsetting.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating systemsetting:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: systemsetting_uniqueKey): Promise<systemsetting | null> => {
            try {
                return await prisma.systemsetting.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting systemsetting:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_systemsetting)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_systemsetting): Promise<systemsetting[]> => {
            try {
                return await prisma.systemsetting.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all systemsetting:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_systemsetting)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_systemsetting
        ): Promise<systemsetting[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.systemsetting.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged systemsetting:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_systemsetting)
        * @returns 记录数量
        */
        Count: async (args?: filtered_systemsetting): Promise<number> => {
            try {
                return await prisma.systemsetting.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting systemsetting:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: systemsetting_uniqueKey; data: systemsetting_without_PKs }): Promise<systemsetting | null> => {
            try {
                return await prisma.systemsetting.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating systemsetting:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: systemsetting_uniqueKey): Promise<systemsetting | null> => {
            try {
                return await prisma.systemsetting.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting systemsetting:`, error);
                return null;
            }
        },  },
  auditlog: {
    /**
        * 创建auditlog记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: auditlog): Promise<auditlog | null> => {
            try {
                return await prisma.auditlog.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating auditlog:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: auditlog_uniqueKey): Promise<auditlog | null> => {
            try {
                return await prisma.auditlog.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting auditlog:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_auditlog)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_auditlog): Promise<auditlog[]> => {
            try {
                return await prisma.auditlog.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all auditlog:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_auditlog)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_auditlog
        ): Promise<auditlog[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.auditlog.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged auditlog:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_auditlog)
        * @returns 记录数量
        */
        Count: async (args?: filtered_auditlog): Promise<number> => {
            try {
                return await prisma.auditlog.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting auditlog:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: auditlog_uniqueKey; data: auditlog_without_PKs }): Promise<auditlog | null> => {
            try {
                return await prisma.auditlog.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating auditlog:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: auditlog_uniqueKey): Promise<auditlog | null> => {
            try {
                return await prisma.auditlog.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting auditlog:`, error);
                return null;
            }
        },  },
  backupsnapshot: {
    /**
        * 创建backupsnapshot记录
        * @param data 包含所有字段的数据 (包括手动设置的主键)
        * @returns 创建的记录或null
        */
        Create: async (data: backupsnapshot): Promise<backupsnapshot | null> => {
            try {
                return await prisma.backupsnapshot.create({
                    data: data 
                });
            } catch (error) {
                console.error(`Error creating backupsnapshot:`, error);
                return null;
            }
        },

    /**
        * 根据主键获取记录
        * @param args 主键参数
        * @returns 记录或null
        */
        Get: async (args: backupsnapshot_uniqueKey): Promise<backupsnapshot | null> => {
            try {
                return await prisma.backupsnapshot.findUnique({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error getting backupsnapshot:`, error);
                return null;
            }
        },

    /**
        * 获取所有记录
        * @param args 可选筛选条件 (类型: filtered_backupsnapshot)
        * @returns 记录数组
        */
        GetAll: async (args?: filtered_backupsnapshot): Promise<backupsnapshot[]> => {
            try {
                return await prisma.backupsnapshot.findMany({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error getting all backupsnapshot:`, error);
                return [];
            }
        },

    /**
        * 分页获取记录
        * @param pageNumber 页码 (默认 1)
        * @param pageSize 每页大小 (默认 10)
        * @param args 可选筛选条件 (类型: filtered_backupsnapshot)
        * @returns 分页记录数组
        */
        GetPage: async (
            pageNumber: number = 1,
            pageSize: number = 10,
            args?: filtered_backupsnapshot
        ): Promise<backupsnapshot[]> => {
            try {
                const skip = (pageNumber - 1) * pageSize;
                return await prisma.backupsnapshot.findMany({
                    where: args as any, 
                    skip,
                    take: pageSize,
                });
            } catch (error) {
                console.error(`Error getting paged backupsnapshot:`, error);
                return [];
            }
        },

    /**
        * 统计记录数
        * @param args 可选筛选条件 (类型: filtered_backupsnapshot)
        * @returns 记录数量
        */
        Count: async (args?: filtered_backupsnapshot): Promise<number> => {
            try {
                return await prisma.backupsnapshot.count({
                    where: args as any, 
                });
            } catch (error) {
                console.error(`Error counting backupsnapshot:`, error);
                return 0;
            }
        },

    /**
        * 更新记录
        * @param args 包含主键 (where) 和更新数据 (data)
        * @returns 更新后的记录或null
        */
        Update: async (args: { where: backupsnapshot_uniqueKey; data: backupsnapshot_without_PKs }): Promise<backupsnapshot | null> => {
            try {
                return await prisma.backupsnapshot.update({
                    where: { id: args.where.id },
                    data: args.data 
                });
            } catch (error) {
                console.error(`Error updating backupsnapshot:`, error);
                return null;
            }
        },

    /**
        * 删除记录
        * @param args 主键参数
        * @returns 删除的记录或null
        */
        Delete: async (args: backupsnapshot_uniqueKey): Promise<backupsnapshot | null> => {
            try {
                return await prisma.backupsnapshot.delete({
                    where: { id: args.id },
                });
            } catch (error) {
                console.error(`Error deleting backupsnapshot:`, error);
                return null;
            }
        },  },
};
