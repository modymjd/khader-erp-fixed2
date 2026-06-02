export type user_role = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER' | 'EMPLOYEE';

export type user_status = 'PENDING_APPROVAL' | 'ACTIVE' | 'INACTIVE' | 'LOCKED';

export type access_request_type = 'FRONTEND_REGISTER' | 'BACKEND_REGISTER' | 'PASSWORD_RESET';

export type access_request_status = 'PENDING' | 'APPROVED' | 'REJECTED';

export type employee_status = 'ACTIVE' | 'INACTIVE' | 'TERMINATED' | 'ON_LEAVE';

export type attendance_status = 'PRESENT' | 'LATE' | 'ABSENT' | 'EARLY_LEAVE';

export type attendance_method = 'MANUAL' | 'QR' | 'SELF_SERVICE';

export type payroll_payment_status = 'UNPAID' | 'PAID';

export type customer_status = 'ACTIVE' | 'INACTIVE';

export type customer_payment_status = 'FULLY_PAID' | 'PARTIALLY_PAID' | 'UNPAID';

export type supplier_status = 'ACTIVE' | 'INACTIVE';

export type purchase_payment_status = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID';

export type order_status = 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_PRODUCTION' | 'READY' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'RETURNED';

export type order_payment_status = 'UNPAID' | 'PARTIALLY_PAID' | 'FULLY_PAID';

export type product_status = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED';

export type production_status = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export type inventory_item_type = 'RAW_MATERIAL' | 'FINAL_PRODUCT';

export type inventory_movement_type = 'OPENING_BALANCE' | 'PURCHASE' | 'PRODUCTION_CONSUMPTION' | 'PRODUCTION_OUTPUT' | 'SALE' | 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'DAMAGE' | 'ADJUSTMENT';

export type return_type = 'CUSTOMER_RETURN' | 'SUPPLIER_RETURN' | 'INTERNAL_RETURN';

export type return_status = 'DRAFT' | 'PROCESSED' | 'CANCELLED';

export type expense_category = 'RAW_MATERIAL' | 'PAYROLL' | 'EXTERNAL';

export type expense_source_type = 'MANUAL' | 'MATERIAL_PURCHASE' | 'SALARY_PAYMENT';

export type revenue_source_type = 'ORDER_PAYMENT' | 'MANUAL_REVENUE';

export type payment_method = 'CASH' | 'BANK_TRANSFER' | 'CARD' | 'CHEQUE' | 'MOBILE_WALLET' | 'OTHER';

export type notification_type = 'LOW_STOCK' | 'PAYMENT_DUE' | 'ATTENDANCE_EXCEPTION' | 'SECURITY_ALERT' | 'GENERAL';

export type notification_target = 'FRONTEND' | 'BACKEND';

export type notification_read_status = 'UNREAD' | 'READ';

export type audit_action_type = 'CREATE' | 'UPDATE' | 'DELETE' | 'APPROVE' | 'REJECT' | 'LOGIN' | 'LOGOUT' | 'PASSWORD_RESET' | 'SECURITY_EVENT' | 'RESTORE' | 'BACKUP';

export type backup_status = 'PENDING' | 'SUCCESS' | 'FAILED';

export type accountuser_uniqueKey = {
  id: string; // Unique Key
};

export type accountuser_without_PKs = {
  account: string;
  password: string;
  email: string;
  role: user_role;
  status: user_status;
  fullName: string;
  phone?: string | null;
  avatarUrl?: string | null;
  preferredLanguage: string;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string | null;
  twoFactorRecoveryCodes?: any | null; // string[]，2FA恢复码列表
  forcePasswordChange: boolean;
  loginAttemptCount: number;
  lockedUntil?: Date | null;
  lastLoginAt?: Date | null;
  lastLoginIp?: string | null;
  employeeId?: string | null; // Foreign Key to employee.id
  createdAt: Date;
  updatedAt: Date;
};

export type accountuser = accountuser_uniqueKey & accountuser_without_PKs;



export type usersession_uniqueKey = {
  id: string; // Unique Key
};

export type usersession_without_PKs = {
  userId: string; // Foreign Key to accountuser.id
  token: string;
  refreshToken?: string | null;
  deviceInfo?: string | null;
  ipAddress?: string | null;
  lastActivityAt: Date;
  expiresAt: Date;
  createdAt: Date;
};

export type usersession = usersession_uniqueKey & usersession_without_PKs;



export type shift_uniqueKey = {
  id: string; // Unique Key
};

export type shift_without_PKs = {
  name: string;
  code: string;
  startTime: string;
  endTime: string;
  workingHours: number; // X小时
  lateGraceMinutes: number; // X分钟
  earlyLeaveMinutes: number; // X分钟
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type shift = shift_uniqueKey & shift_without_PKs;



export type employee_uniqueKey = {
  id: string; // Unique Key
};

export type employee_without_PKs = {
  employeeCode: string;
  fullName: string;
  phoneNumber?: string | null;
  nationalId: string;
  position: string;
  department: string;
  baseSalary: number; // X元
  allowances: number; // X元
  hireDate: Date;
  status: employee_status;
  qrCode: string;
  emergencyContactName?: string | null;
  emergencyContactPhone?: string | null;
  address?: string | null;
  profileImageUrl?: string | null;
  shiftId?: string | null; // Foreign Key to shift.id
  createdAt: Date;
  updatedAt: Date;
};

export type employee = employee_uniqueKey & employee_without_PKs;



export type attendance_uniqueKey = {
  id: string; // Unique Key
};

export type attendance_without_PKs = {
  employeeId: string; // Foreign Key to employee.id
  attendanceDate: Date;
  checkInAt?: Date | null;
  checkOutAt?: Date | null;
  status: attendance_status;
  method: attendance_method;
  lateHours: number; // X小时
  earlyLeaveHours: number; // X小时
  shiftSnapshot?: any | null; // {shiftName:string,startTime:string,endTime:string,workingHours:number,lateGraceMinutes:number,earlyLeaveMinutes:number}
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  updatedById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type attendance = attendance_uniqueKey & attendance_without_PKs;



export type customer_uniqueKey = {
  id: string; // Unique Key
};

export type customer_without_PKs = {
  customerCode: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  category?: string | null;
  status: customer_status;
  openingBalance: number; // X元
  totalPurchasedQuantity: number; // X个
  totalSalesValue: number; // X元
  totalPaid: number; // X元
  remainingBalance: number; // X元
  paymentStatus: customer_payment_status;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type customer = customer_uniqueKey & customer_without_PKs;



export type supplier_uniqueKey = {
  id: string; // Unique Key
};

export type supplier_without_PKs = {
  supplierCode: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  materialTypes?: any | null; // string[]，供应材料类型列表
  paymentTerms?: string | null;
  outstandingBalance: number; // X元
  status: supplier_status;
  notes?: string | null;
  performanceMetrics?: any | null; // {deliveryReliability:number,averageLeadTimeDays:number,returnRate:number}
  createdAt: Date;
  updatedAt: Date;
};

export type supplier = supplier_uniqueKey & supplier_without_PKs;



export type rawmaterial_uniqueKey = {
  id: string; // Unique Key
};

export type rawmaterial_without_PKs = {
  materialCode: string;
  name: string;
  materialType: string;
  measurementUnit: string;
  quantity: number; // X个
  unitPrice: number; // X元
  totalValue: number; // X元
  lowStockThreshold: number; // X个
  supplierId?: string | null; // Foreign Key to supplier.id
  lastPurchaseDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type rawmaterial = rawmaterial_uniqueKey & rawmaterial_without_PKs;



export type finalproduct_uniqueKey = {
  id: string; // Unique Key
};

export type finalproduct_without_PKs = {
  productCode: string;
  name: string;
  category?: string | null;
  quantity: number; // X个
  unitPrice: number; // X元
  totalValue: number; // X元
  lowStockThreshold: number; // X个
  status: product_status;
  createdAt: Date;
  updatedAt: Date;
};

export type finalproduct = finalproduct_uniqueKey & finalproduct_without_PKs;



export type materialpurchase_uniqueKey = {
  id: string; // Unique Key
};

export type materialpurchase_without_PKs = {
  purchaseCode: string;
  supplierId: string; // Foreign Key to supplier.id
  purchaseDate: Date;
  totalAmount: number; // X元
  paidAmount: number; // X元
  remainingAmount: number; // X元
  paymentStatus: purchase_payment_status;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type materialpurchase = materialpurchase_uniqueKey & materialpurchase_without_PKs;



export type materialpurchaseitem_uniqueKey = {
  id: string; // Unique Key
};

export type materialpurchaseitem_without_PKs = {
  purchaseId: string; // Foreign Key to materialpurchase.id
  rawMaterialId: string; // Foreign Key to rawmaterial.id
  quantity: number; // X个
  unitPrice: number; // X元
  lineTotal: number; // X元
  createdAt: Date;
  updatedAt: Date;
};

export type materialpurchaseitem = materialpurchaseitem_uniqueKey & materialpurchaseitem_without_PKs;



export type salesorder_uniqueKey = {
  id: string; // Unique Key
};

export type salesorder_without_PKs = {
  orderCode: string;
  customerId: string; // Foreign Key to customer.id
  orderDate: Date;
  deliveryDate?: Date | null;
  status: order_status;
  paymentStatus: order_payment_status;
  subtotalAmount: number; // X元
  discountAmount: number; // X元
  taxAmount: number; // X元
  totalAmount: number; // X元
  paidAmount: number; // X元
  remainingAmount: number; // X元
  invoiceNumber?: string | null;
  invoiceSnapshot?: any | null; // {customer:{name:string,phone?:string,address?:string},items:Array<{productName:string,quantity:number,unitPrice:number,discount:number,tax:number,lineTotal:number}>,totals:{subtotal:number,discount:number,tax:number,total:number},notes?:string}
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type salesorder = salesorder_uniqueKey & salesorder_without_PKs;



export type orderitem_uniqueKey = {
  id: string; // Unique Key
};

export type orderitem_without_PKs = {
  orderId: string; // Foreign Key to salesorder.id
  productId: string; // Foreign Key to finalproduct.id
  quantity: number; // X个
  unitPrice: number; // X元
  discountAmount: number; // X元
  taxAmount: number; // X元
  lineTotal: number; // X元
  createdAt: Date;
  updatedAt: Date;
};

export type orderitem = orderitem_uniqueKey & orderitem_without_PKs;



export type customerpayment_uniqueKey = {
  id: string; // Unique Key
};

export type customerpayment_without_PKs = {
  paymentCode: string;
  customerId: string; // Foreign Key to customer.id
  amount: number; // X元
  paymentMethod: payment_method;
  reference?: string | null;
  paymentDate: Date;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type customerpayment = customerpayment_uniqueKey & customerpayment_without_PKs;



export type customerpaymentallocation_uniqueKey = {
  id: string; // Unique Key
};

export type customerpaymentallocation_without_PKs = {
  customerPaymentId: string; // Foreign Key to customerpayment.id
  orderId: string; // Foreign Key to salesorder.id
  allocatedAmount: number; // X元
  createdAt: Date;
  updatedAt: Date;
};

export type customerpaymentallocation = customerpaymentallocation_uniqueKey & customerpaymentallocation_without_PKs;



export type supplierpayment_uniqueKey = {
  id: string; // Unique Key
};

export type supplierpayment_without_PKs = {
  paymentCode: string;
  supplierId: string; // Foreign Key to supplier.id
  purchaseId?: string | null; // Foreign Key to materialpurchase.id
  amount: number; // X元
  paymentMethod: payment_method;
  reference?: string | null;
  paymentDate: Date;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type supplierpayment = supplierpayment_uniqueKey & supplierpayment_without_PKs;



export type productionorder_uniqueKey = {
  id: string; // Unique Key
};

export type productionorder_without_PKs = {
  productionCode: string;
  productId: string; // Foreign Key to finalproduct.id
  plannedQuantity: number; // X个
  producedQuantity: number; // X个
  wasteQuantity: number; // X个
  productionDate: Date;
  completionDate?: Date | null;
  status: production_status;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type productionorder = productionorder_uniqueKey & productionorder_without_PKs;



export type productionmaterial_uniqueKey = {
  id: string; // Unique Key
};

export type productionmaterial_without_PKs = {
  productionOrderId: string; // Foreign Key to productionorder.id
  rawMaterialId: string; // Foreign Key to rawmaterial.id
  plannedQuantity: number; // X个
  consumedQuantity: number; // X个
  createdAt: Date;
  updatedAt: Date;
};

export type productionmaterial = productionmaterial_uniqueKey & productionmaterial_without_PKs;



export type productionemployee_uniqueKey = {
  id: string; // Unique Key
};

export type productionemployee_without_PKs = {
  productionOrderId: string; // Foreign Key to productionorder.id
  employeeId: string; // Foreign Key to employee.id
  createdAt: Date;
  updatedAt: Date;
};

export type productionemployee = productionemployee_uniqueKey & productionemployee_without_PKs;



export type inventorymovement_uniqueKey = {
  id: string; // Unique Key
};

export type inventorymovement_without_PKs = {
  itemType: inventory_item_type;
  movementType: inventory_movement_type;
  rawMaterialId?: string | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | null; // Foreign Key to finalproduct.id
  quantity: number; // X个
  quantityBefore: number; // X个
  quantityAfter: number; // X个
  sourceType?: string | null;
  sourceId?: string | null;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
};

export type inventorymovement = inventorymovement_uniqueKey & inventorymovement_without_PKs;



export type damagedinventory_uniqueKey = {
  id: string; // Unique Key
};

export type damagedinventory_without_PKs = {
  damageCode: string;
  itemType: inventory_item_type;
  rawMaterialId?: string | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | null; // Foreign Key to finalproduct.id
  quantityLost: number; // X个
  costImpact: number; // X元
  responsibleEmployeeId?: string | null; // Foreign Key to employee.id
  reason: string;
  damageDate: Date;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type damagedinventory = damagedinventory_uniqueKey & damagedinventory_without_PKs;



export type returndoc_uniqueKey = {
  id: string; // Unique Key
};

export type returndoc_without_PKs = {
  returnCode: string;
  type: return_type;
  status: return_status;
  orderId?: string | null; // Foreign Key to salesorder.id
  purchaseId?: string | null; // Foreign Key to materialpurchase.id
  customerId?: string | null; // Foreign Key to customer.id
  supplierId?: string | null; // Foreign Key to supplier.id
  returnDate: Date;
  financialImpact: number; // X元
  reason: string;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type returndoc = returndoc_uniqueKey & returndoc_without_PKs;



export type returndocitem_uniqueKey = {
  id: string; // Unique Key
};

export type returndocitem_without_PKs = {
  returnId: string; // Foreign Key to returndoc.id
  itemType: inventory_item_type;
  orderItemId?: string | null; // Foreign Key to orderitem.id
  rawMaterialId?: string | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | null; // Foreign Key to finalproduct.id
  quantity: number; // X个
  unitPrice: number; // X元
  lineImpact: number; // X元
  createdAt: Date;
  updatedAt: Date;
};

export type returndocitem = returndocitem_uniqueKey & returndocitem_without_PKs;



export type expense_uniqueKey = {
  id: string; // Unique Key
};

export type expense_without_PKs = {
  expenseCode: string;
  category: expense_category;
  subCategory?: string | null;
  description: string;
  amount: number; // X元
  sourceType: expense_source_type;
  purchaseId?: string | null; // Foreign Key to materialpurchase.id
  salaryPaymentId?: string | null; // Foreign Key to salarypayment.id
  paymentMethod?: payment_method | null;
  expenseDate: Date;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type expense = expense_uniqueKey & expense_without_PKs;



export type payroll_uniqueKey = {
  id: string; // Unique Key
};

export type payroll_without_PKs = {
  payrollCode: string;
  employeeId: string; // Foreign Key to employee.id
  periodYear: number;
  periodMonth: number;
  baseSalary: number; // X元
  allowances: number; // X元
  absenceDays: number; // X天
  lateHours: number; // X小时
  absenceDeductions: number; // X元
  lateDeductions: number; // X元
  totalDeductions: number; // X元
  finalSalary: number; // X元
  paymentStatus: payroll_payment_status;
  paymentDate?: Date | null;
  calculationSnapshot?: any | null; // {workingHours:number,formula:{late:string,absence:string,final:string},attendanceSummary:{presentDays:number,lateDays:number,absenceDays:number,earlyLeaveDays:number}}
  generatedById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type payroll = payroll_uniqueKey & payroll_without_PKs;



export type salarypayment_uniqueKey = {
  id: string; // Unique Key
};

export type salarypayment_without_PKs = {
  paymentCode: string;
  payrollId: string; // Foreign Key to payroll.id
  employeeId: string; // Foreign Key to employee.id
  amount: number; // X元
  paymentMethod: payment_method;
  paymentDate: Date;
  reference?: string | null;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type salarypayment = salarypayment_uniqueKey & salarypayment_without_PKs;



export type revenue_uniqueKey = {
  id: string; // Unique Key
};

export type revenue_without_PKs = {
  revenueCode: string;
  sourceType: revenue_source_type;
  customerPaymentId?: string | null; // Foreign Key to customerpayment.id
  description: string;
  amount: number; // X元
  paymentMethod?: payment_method | null;
  revenueDate: Date;
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type revenue = revenue_uniqueKey & revenue_without_PKs;



export type notification_uniqueKey = {
  id: string; // Unique Key
};

export type notification_without_PKs = {
  type: notification_type;
  target: notification_target;
  recipientUserId?: string | null; // Foreign Key to accountuser.id
  title: string;
  message: string;
  relatedType?: string | null;
  relatedId?: string | null;
  readStatus: notification_read_status;
  readAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type notification = notification_uniqueKey & notification_without_PKs;



export type accessrequest_uniqueKey = {
  id: string; // Unique Key
};

export type accessrequest_without_PKs = {
  requestType: access_request_type;
  requestedRole: user_role;
  status: access_request_status;
  account: string;
  email: string;
  passwordHash?: string | null;
  employeeCode?: string | null;
  staffIdentifier?: string | null;
  reason?: string | null;
  decisionReason?: string | null;
  temporaryPassword?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  reviewedById?: string | null; // Foreign Key to accountuser.id
  reviewedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type accessrequest = accessrequest_uniqueKey & accessrequest_without_PKs;



export type systemsetting_uniqueKey = {
  id: string; // Unique Key
};

export type systemsetting_without_PKs = {
  settingKey: string;
  settingValue: any; // {type:string,value:any}，系统配置值
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type systemsetting = systemsetting_uniqueKey & systemsetting_without_PKs;



export type auditlog_uniqueKey = {
  id: string; // Unique Key
};

export type auditlog_without_PKs = {
  userId?: string | null; // Foreign Key to accountuser.id
  actionType: audit_action_type;
  entityType: string;
  entityId?: string | null;
  oldValue?: any | null;
  newValue?: any | null;
  ipAddress?: string | null;
  browser?: string | null;
  createdAt: Date;
};

export type auditlog = auditlog_uniqueKey & auditlog_without_PKs;



export type backupsnapshot_uniqueKey = {
  id: string; // Unique Key
};

export type backupsnapshot_without_PKs = {
  snapshotCode: string;
  status: backup_status;
  fileName?: string | null;
  fileSize?: number | null; // XMB
  notes?: string | null;
  createdById?: string | null; // Foreign Key to accountuser.id
  createdAt: Date;
  updatedAt: Date;
};

export type backupsnapshot = backupsnapshot_uniqueKey & backupsnapshot_without_PKs;




export type StringFilter = {
  contains?: string;
  startsWith?: string;
  endsWith?: string;
  equals?: string;
  in?: string[];
  notIn?: string[];
  not?: string | StringFilter;
};

export type NumberFilter = {
  equals?: number;
  in?: number[];
  notIn?: number[];
  not?: number | NumberFilter;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
};

export type DateFilter = {
  equals?: Date;
  in?: Date[];
  notIn?: Date[];
  not?: Date | DateFilter;
  lt?: Date;
  lte?: Date;
  gt?: Date;
  gte?: Date;
};

export type userRoleFilter = {
  equals?: user_role;
  in?: user_role[];
  notIn?: user_role[];
  not?: user_role | userRoleFilter;
};

export type userStatusFilter = {
  equals?: user_status;
  in?: user_status[];
  notIn?: user_status[];
  not?: user_status | userStatusFilter;
};

export type accessRequestTypeFilter = {
  equals?: access_request_type;
  in?: access_request_type[];
  notIn?: access_request_type[];
  not?: access_request_type | accessRequestTypeFilter;
};

export type accessRequestStatusFilter = {
  equals?: access_request_status;
  in?: access_request_status[];
  notIn?: access_request_status[];
  not?: access_request_status | accessRequestStatusFilter;
};

export type employeeStatusFilter = {
  equals?: employee_status;
  in?: employee_status[];
  notIn?: employee_status[];
  not?: employee_status | employeeStatusFilter;
};

export type attendanceStatusFilter = {
  equals?: attendance_status;
  in?: attendance_status[];
  notIn?: attendance_status[];
  not?: attendance_status | attendanceStatusFilter;
};

export type attendanceMethodFilter = {
  equals?: attendance_method;
  in?: attendance_method[];
  notIn?: attendance_method[];
  not?: attendance_method | attendanceMethodFilter;
};

export type payrollPaymentStatusFilter = {
  equals?: payroll_payment_status;
  in?: payroll_payment_status[];
  notIn?: payroll_payment_status[];
  not?: payroll_payment_status | payrollPaymentStatusFilter;
};

export type customerStatusFilter = {
  equals?: customer_status;
  in?: customer_status[];
  notIn?: customer_status[];
  not?: customer_status | customerStatusFilter;
};

export type customerPaymentStatusFilter = {
  equals?: customer_payment_status;
  in?: customer_payment_status[];
  notIn?: customer_payment_status[];
  not?: customer_payment_status | customerPaymentStatusFilter;
};

export type supplierStatusFilter = {
  equals?: supplier_status;
  in?: supplier_status[];
  notIn?: supplier_status[];
  not?: supplier_status | supplierStatusFilter;
};

export type purchasePaymentStatusFilter = {
  equals?: purchase_payment_status;
  in?: purchase_payment_status[];
  notIn?: purchase_payment_status[];
  not?: purchase_payment_status | purchasePaymentStatusFilter;
};

export type orderStatusFilter = {
  equals?: order_status;
  in?: order_status[];
  notIn?: order_status[];
  not?: order_status | orderStatusFilter;
};

export type orderPaymentStatusFilter = {
  equals?: order_payment_status;
  in?: order_payment_status[];
  notIn?: order_payment_status[];
  not?: order_payment_status | orderPaymentStatusFilter;
};

export type productStatusFilter = {
  equals?: product_status;
  in?: product_status[];
  notIn?: product_status[];
  not?: product_status | productStatusFilter;
};

export type productionStatusFilter = {
  equals?: production_status;
  in?: production_status[];
  notIn?: production_status[];
  not?: production_status | productionStatusFilter;
};

export type inventoryItemTypeFilter = {
  equals?: inventory_item_type;
  in?: inventory_item_type[];
  notIn?: inventory_item_type[];
  not?: inventory_item_type | inventoryItemTypeFilter;
};

export type inventoryMovementTypeFilter = {
  equals?: inventory_movement_type;
  in?: inventory_movement_type[];
  notIn?: inventory_movement_type[];
  not?: inventory_movement_type | inventoryMovementTypeFilter;
};

export type returnTypeFilter = {
  equals?: return_type;
  in?: return_type[];
  notIn?: return_type[];
  not?: return_type | returnTypeFilter;
};

export type returnStatusFilter = {
  equals?: return_status;
  in?: return_status[];
  notIn?: return_status[];
  not?: return_status | returnStatusFilter;
};

export type expenseCategoryFilter = {
  equals?: expense_category;
  in?: expense_category[];
  notIn?: expense_category[];
  not?: expense_category | expenseCategoryFilter;
};

export type expenseSourceTypeFilter = {
  equals?: expense_source_type;
  in?: expense_source_type[];
  notIn?: expense_source_type[];
  not?: expense_source_type | expenseSourceTypeFilter;
};

export type revenueSourceTypeFilter = {
  equals?: revenue_source_type;
  in?: revenue_source_type[];
  notIn?: revenue_source_type[];
  not?: revenue_source_type | revenueSourceTypeFilter;
};

export type paymentMethodFilter = {
  equals?: payment_method;
  in?: payment_method[];
  notIn?: payment_method[];
  not?: payment_method | paymentMethodFilter;
};

export type notificationTypeFilter = {
  equals?: notification_type;
  in?: notification_type[];
  notIn?: notification_type[];
  not?: notification_type | notificationTypeFilter;
};

export type notificationTargetFilter = {
  equals?: notification_target;
  in?: notification_target[];
  notIn?: notification_target[];
  not?: notification_target | notificationTargetFilter;
};

export type notificationReadStatusFilter = {
  equals?: notification_read_status;
  in?: notification_read_status[];
  notIn?: notification_read_status[];
  not?: notification_read_status | notificationReadStatusFilter;
};

export type auditActionTypeFilter = {
  equals?: audit_action_type;
  in?: audit_action_type[];
  notIn?: audit_action_type[];
  not?: audit_action_type | auditActionTypeFilter;
};

export type backupStatusFilter = {
  equals?: backup_status;
  in?: backup_status[];
  notIn?: backup_status[];
  not?: backup_status | backupStatusFilter;
};

export type filtered_accountuser = {
  id?: string | StringFilter | null;
  account?: string | StringFilter | null;
  password?: string | StringFilter | null;
  email?: string | StringFilter | null;
  role?: user_role | userRoleFilter | null;
  status?: user_status | userStatusFilter | null;
  fullName?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  avatarUrl?: string | StringFilter | null;
  preferredLanguage?: string | StringFilter | null;
  twoFactorEnabled?: boolean | null;
  twoFactorSecret?: string | StringFilter | null;
  twoFactorRecoveryCodes?: any | null; // string[]，2FA恢复码列表
  forcePasswordChange?: boolean | null;
  loginAttemptCount?: number | NumberFilter | null;
  lockedUntil?: Date | DateFilter | null;
  lastLoginAt?: Date | DateFilter | null;
  lastLoginIp?: string | StringFilter | null;
  employeeId?: string | StringFilter | null; // Foreign Key to employee.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_usersession = {
  id?: string | StringFilter | null;
  userId?: string | StringFilter | null; // Foreign Key to accountuser.id
  token?: string | StringFilter | null;
  refreshToken?: string | StringFilter | null;
  deviceInfo?: string | StringFilter | null;
  ipAddress?: string | StringFilter | null;
  lastActivityAt?: Date | DateFilter | null;
  expiresAt?: Date | DateFilter | null;
  createdAt?: Date | DateFilter | null;
};

export type filtered_shift = {
  id?: string | StringFilter | null;
  name?: string | StringFilter | null;
  code?: string | StringFilter | null;
  startTime?: string | StringFilter | null;
  endTime?: string | StringFilter | null;
  workingHours?: number | NumberFilter | null; // X小时
  lateGraceMinutes?: number | NumberFilter | null; // X分钟
  earlyLeaveMinutes?: number | NumberFilter | null; // X分钟
  isDefault?: boolean | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_employee = {
  id?: string | StringFilter | null;
  employeeCode?: string | StringFilter | null;
  fullName?: string | StringFilter | null;
  phoneNumber?: string | StringFilter | null;
  nationalId?: string | StringFilter | null;
  position?: string | StringFilter | null;
  department?: string | StringFilter | null;
  baseSalary?: number | NumberFilter | null; // X元
  allowances?: number | NumberFilter | null; // X元
  hireDate?: Date | DateFilter | null;
  status?: employee_status | employeeStatusFilter | null;
  qrCode?: string | StringFilter | null;
  emergencyContactName?: string | StringFilter | null;
  emergencyContactPhone?: string | StringFilter | null;
  address?: string | StringFilter | null;
  profileImageUrl?: string | StringFilter | null;
  shiftId?: string | StringFilter | null; // Foreign Key to shift.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_attendance = {
  id?: string | StringFilter | null;
  employeeId?: string | StringFilter | null; // Foreign Key to employee.id
  attendanceDate?: Date | DateFilter | null;
  checkInAt?: Date | DateFilter | null;
  checkOutAt?: Date | DateFilter | null;
  status?: attendance_status | attendanceStatusFilter | null;
  method?: attendance_method | attendanceMethodFilter | null;
  lateHours?: number | NumberFilter | null; // X小时
  earlyLeaveHours?: number | NumberFilter | null; // X小时
  shiftSnapshot?: any | null; // {shiftName:string,startTime:string,endTime:string,workingHours:number,lateGraceMinutes:number,earlyLeaveMinutes:number}
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  updatedById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_customer = {
  id?: string | StringFilter | null;
  customerCode?: string | StringFilter | null;
  name?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  email?: string | StringFilter | null;
  address?: string | StringFilter | null;
  category?: string | StringFilter | null;
  status?: customer_status | customerStatusFilter | null;
  openingBalance?: number | NumberFilter | null; // X元
  totalPurchasedQuantity?: number | NumberFilter | null; // X个
  totalSalesValue?: number | NumberFilter | null; // X元
  totalPaid?: number | NumberFilter | null; // X元
  remainingBalance?: number | NumberFilter | null; // X元
  paymentStatus?: customer_payment_status | customerPaymentStatusFilter | null;
  notes?: string | StringFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_supplier = {
  id?: string | StringFilter | null;
  supplierCode?: string | StringFilter | null;
  name?: string | StringFilter | null;
  phone?: string | StringFilter | null;
  email?: string | StringFilter | null;
  address?: string | StringFilter | null;
  materialTypes?: any | null; // string[]，供应材料类型列表
  paymentTerms?: string | StringFilter | null;
  outstandingBalance?: number | NumberFilter | null; // X元
  status?: supplier_status | supplierStatusFilter | null;
  notes?: string | StringFilter | null;
  performanceMetrics?: any | null; // {deliveryReliability:number,averageLeadTimeDays:number,returnRate:number}
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_rawmaterial = {
  id?: string | StringFilter | null;
  materialCode?: string | StringFilter | null;
  name?: string | StringFilter | null;
  materialType?: string | StringFilter | null;
  measurementUnit?: string | StringFilter | null;
  quantity?: number | NumberFilter | null; // X个
  unitPrice?: number | NumberFilter | null; // X元
  totalValue?: number | NumberFilter | null; // X元
  lowStockThreshold?: number | NumberFilter | null; // X个
  supplierId?: string | StringFilter | null; // Foreign Key to supplier.id
  lastPurchaseDate?: Date | DateFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_finalproduct = {
  id?: string | StringFilter | null;
  productCode?: string | StringFilter | null;
  name?: string | StringFilter | null;
  category?: string | StringFilter | null;
  quantity?: number | NumberFilter | null; // X个
  unitPrice?: number | NumberFilter | null; // X元
  totalValue?: number | NumberFilter | null; // X元
  lowStockThreshold?: number | NumberFilter | null; // X个
  status?: product_status | productStatusFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_materialpurchase = {
  id?: string | StringFilter | null;
  purchaseCode?: string | StringFilter | null;
  supplierId?: string | StringFilter | null; // Foreign Key to supplier.id
  purchaseDate?: Date | DateFilter | null;
  totalAmount?: number | NumberFilter | null; // X元
  paidAmount?: number | NumberFilter | null; // X元
  remainingAmount?: number | NumberFilter | null; // X元
  paymentStatus?: purchase_payment_status | purchasePaymentStatusFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_materialpurchaseitem = {
  id?: string | StringFilter | null;
  purchaseId?: string | StringFilter | null; // Foreign Key to materialpurchase.id
  rawMaterialId?: string | StringFilter | null; // Foreign Key to rawmaterial.id
  quantity?: number | NumberFilter | null; // X个
  unitPrice?: number | NumberFilter | null; // X元
  lineTotal?: number | NumberFilter | null; // X元
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_salesorder = {
  id?: string | StringFilter | null;
  orderCode?: string | StringFilter | null;
  customerId?: string | StringFilter | null; // Foreign Key to customer.id
  orderDate?: Date | DateFilter | null;
  deliveryDate?: Date | DateFilter | null;
  status?: order_status | orderStatusFilter | null;
  paymentStatus?: order_payment_status | orderPaymentStatusFilter | null;
  subtotalAmount?: number | NumberFilter | null; // X元
  discountAmount?: number | NumberFilter | null; // X元
  taxAmount?: number | NumberFilter | null; // X元
  totalAmount?: number | NumberFilter | null; // X元
  paidAmount?: number | NumberFilter | null; // X元
  remainingAmount?: number | NumberFilter | null; // X元
  invoiceNumber?: string | StringFilter | null;
  invoiceSnapshot?: any | null; // {customer:{name:string,phone?:string,address?:string},items:Array<{productName:string,quantity:number,unitPrice:number,discount:number,tax:number,lineTotal:number}>,totals:{subtotal:number,discount:number,tax:number,total:number},notes?:string}
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_orderitem = {
  id?: string | StringFilter | null;
  orderId?: string | StringFilter | null; // Foreign Key to salesorder.id
  productId?: string | StringFilter | null; // Foreign Key to finalproduct.id
  quantity?: number | NumberFilter | null; // X个
  unitPrice?: number | NumberFilter | null; // X元
  discountAmount?: number | NumberFilter | null; // X元
  taxAmount?: number | NumberFilter | null; // X元
  lineTotal?: number | NumberFilter | null; // X元
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_customerpayment = {
  id?: string | StringFilter | null;
  paymentCode?: string | StringFilter | null;
  customerId?: string | StringFilter | null; // Foreign Key to customer.id
  amount?: number | NumberFilter | null; // X元
  paymentMethod?: payment_method | paymentMethodFilter | null;
  reference?: string | StringFilter | null;
  paymentDate?: Date | DateFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_customerpaymentallocation = {
  id?: string | StringFilter | null;
  customerPaymentId?: string | StringFilter | null; // Foreign Key to customerpayment.id
  orderId?: string | StringFilter | null; // Foreign Key to salesorder.id
  allocatedAmount?: number | NumberFilter | null; // X元
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_supplierpayment = {
  id?: string | StringFilter | null;
  paymentCode?: string | StringFilter | null;
  supplierId?: string | StringFilter | null; // Foreign Key to supplier.id
  purchaseId?: string | StringFilter | null; // Foreign Key to materialpurchase.id
  amount?: number | NumberFilter | null; // X元
  paymentMethod?: payment_method | paymentMethodFilter | null;
  reference?: string | StringFilter | null;
  paymentDate?: Date | DateFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_productionorder = {
  id?: string | StringFilter | null;
  productionCode?: string | StringFilter | null;
  productId?: string | StringFilter | null; // Foreign Key to finalproduct.id
  plannedQuantity?: number | NumberFilter | null; // X个
  producedQuantity?: number | NumberFilter | null; // X个
  wasteQuantity?: number | NumberFilter | null; // X个
  productionDate?: Date | DateFilter | null;
  completionDate?: Date | DateFilter | null;
  status?: production_status | productionStatusFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_productionmaterial = {
  id?: string | StringFilter | null;
  productionOrderId?: string | StringFilter | null; // Foreign Key to productionorder.id
  rawMaterialId?: string | StringFilter | null; // Foreign Key to rawmaterial.id
  plannedQuantity?: number | NumberFilter | null; // X个
  consumedQuantity?: number | NumberFilter | null; // X个
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_productionemployee = {
  id?: string | StringFilter | null;
  productionOrderId?: string | StringFilter | null; // Foreign Key to productionorder.id
  employeeId?: string | StringFilter | null; // Foreign Key to employee.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_inventorymovement = {
  id?: string | StringFilter | null;
  itemType?: inventory_item_type | inventoryItemTypeFilter | null;
  movementType?: inventory_movement_type | inventoryMovementTypeFilter | null;
  rawMaterialId?: string | StringFilter | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | StringFilter | null; // Foreign Key to finalproduct.id
  quantity?: number | NumberFilter | null; // X个
  quantityBefore?: number | NumberFilter | null; // X个
  quantityAfter?: number | NumberFilter | null; // X个
  sourceType?: string | StringFilter | null;
  sourceId?: string | StringFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
};

export type filtered_damagedinventory = {
  id?: string | StringFilter | null;
  damageCode?: string | StringFilter | null;
  itemType?: inventory_item_type | inventoryItemTypeFilter | null;
  rawMaterialId?: string | StringFilter | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | StringFilter | null; // Foreign Key to finalproduct.id
  quantityLost?: number | NumberFilter | null; // X个
  costImpact?: number | NumberFilter | null; // X元
  responsibleEmployeeId?: string | StringFilter | null; // Foreign Key to employee.id
  reason?: string | StringFilter | null;
  damageDate?: Date | DateFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_returndoc = {
  id?: string | StringFilter | null;
  returnCode?: string | StringFilter | null;
  type?: return_type | returnTypeFilter | null;
  status?: return_status | returnStatusFilter | null;
  orderId?: string | StringFilter | null; // Foreign Key to salesorder.id
  purchaseId?: string | StringFilter | null; // Foreign Key to materialpurchase.id
  customerId?: string | StringFilter | null; // Foreign Key to customer.id
  supplierId?: string | StringFilter | null; // Foreign Key to supplier.id
  returnDate?: Date | DateFilter | null;
  financialImpact?: number | NumberFilter | null; // X元
  reason?: string | StringFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_returndocitem = {
  id?: string | StringFilter | null;
  returnId?: string | StringFilter | null; // Foreign Key to returndoc.id
  itemType?: inventory_item_type | inventoryItemTypeFilter | null;
  orderItemId?: string | StringFilter | null; // Foreign Key to orderitem.id
  rawMaterialId?: string | StringFilter | null; // Foreign Key to rawmaterial.id
  finalProductId?: string | StringFilter | null; // Foreign Key to finalproduct.id
  quantity?: number | NumberFilter | null; // X个
  unitPrice?: number | NumberFilter | null; // X元
  lineImpact?: number | NumberFilter | null; // X元
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_expense = {
  id?: string | StringFilter | null;
  expenseCode?: string | StringFilter | null;
  category?: expense_category | expenseCategoryFilter | null;
  subCategory?: string | StringFilter | null;
  description?: string | StringFilter | null;
  amount?: number | NumberFilter | null; // X元
  sourceType?: expense_source_type | expenseSourceTypeFilter | null;
  purchaseId?: string | StringFilter | null; // Foreign Key to materialpurchase.id
  salaryPaymentId?: string | StringFilter | null; // Foreign Key to salarypayment.id
  paymentMethod?: payment_method | paymentMethodFilter | null;
  expenseDate?: Date | DateFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_payroll = {
  id?: string | StringFilter | null;
  payrollCode?: string | StringFilter | null;
  employeeId?: string | StringFilter | null; // Foreign Key to employee.id
  periodYear?: number | NumberFilter | null;
  periodMonth?: number | NumberFilter | null;
  baseSalary?: number | NumberFilter | null; // X元
  allowances?: number | NumberFilter | null; // X元
  absenceDays?: number | NumberFilter | null; // X天
  lateHours?: number | NumberFilter | null; // X小时
  absenceDeductions?: number | NumberFilter | null; // X元
  lateDeductions?: number | NumberFilter | null; // X元
  totalDeductions?: number | NumberFilter | null; // X元
  finalSalary?: number | NumberFilter | null; // X元
  paymentStatus?: payroll_payment_status | payrollPaymentStatusFilter | null;
  paymentDate?: Date | DateFilter | null;
  calculationSnapshot?: any | null; // {workingHours:number,formula:{late:string,absence:string,final:string},attendanceSummary:{presentDays:number,lateDays:number,absenceDays:number,earlyLeaveDays:number}}
  generatedById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_salarypayment = {
  id?: string | StringFilter | null;
  paymentCode?: string | StringFilter | null;
  payrollId?: string | StringFilter | null; // Foreign Key to payroll.id
  employeeId?: string | StringFilter | null; // Foreign Key to employee.id
  amount?: number | NumberFilter | null; // X元
  paymentMethod?: payment_method | paymentMethodFilter | null;
  paymentDate?: Date | DateFilter | null;
  reference?: string | StringFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_revenue = {
  id?: string | StringFilter | null;
  revenueCode?: string | StringFilter | null;
  sourceType?: revenue_source_type | revenueSourceTypeFilter | null;
  customerPaymentId?: string | StringFilter | null; // Foreign Key to customerpayment.id
  description?: string | StringFilter | null;
  amount?: number | NumberFilter | null; // X元
  paymentMethod?: payment_method | paymentMethodFilter | null;
  revenueDate?: Date | DateFilter | null;
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_notification = {
  id?: string | StringFilter | null;
  type?: notification_type | notificationTypeFilter | null;
  target?: notification_target | notificationTargetFilter | null;
  recipientUserId?: string | StringFilter | null; // Foreign Key to accountuser.id
  title?: string | StringFilter | null;
  message?: string | StringFilter | null;
  relatedType?: string | StringFilter | null;
  relatedId?: string | StringFilter | null;
  readStatus?: notification_read_status | notificationReadStatusFilter | null;
  readAt?: Date | DateFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_accessrequest = {
  id?: string | StringFilter | null;
  requestType?: access_request_type | accessRequestTypeFilter | null;
  requestedRole?: user_role | userRoleFilter | null;
  status?: access_request_status | accessRequestStatusFilter | null;
  account?: string | StringFilter | null;
  email?: string | StringFilter | null;
  passwordHash?: string | StringFilter | null;
  employeeCode?: string | StringFilter | null;
  staffIdentifier?: string | StringFilter | null;
  reason?: string | StringFilter | null;
  decisionReason?: string | StringFilter | null;
  temporaryPassword?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  reviewedById?: string | StringFilter | null; // Foreign Key to accountuser.id
  reviewedAt?: Date | DateFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_systemsetting = {
  id?: string | StringFilter | null;
  settingKey?: string | StringFilter | null;
  settingValue?: any | null; // {type:string,value:any}，系统配置值
  description?: string | StringFilter | null;
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type filtered_auditlog = {
  id?: string | StringFilter | null;
  userId?: string | StringFilter | null; // Foreign Key to accountuser.id
  actionType?: audit_action_type | auditActionTypeFilter | null;
  entityType?: string | StringFilter | null;
  entityId?: string | StringFilter | null;
  oldValue?: any | null;
  newValue?: any | null;
  ipAddress?: string | StringFilter | null;
  browser?: string | StringFilter | null;
  createdAt?: Date | DateFilter | null;
};

export type filtered_backupsnapshot = {
  id?: string | StringFilter | null;
  snapshotCode?: string | StringFilter | null;
  status?: backup_status | backupStatusFilter | null;
  fileName?: string | StringFilter | null;
  fileSize?: number | NumberFilter | null; // XMB
  notes?: string | StringFilter | null;
  createdById?: string | StringFilter | null; // Foreign Key to accountuser.id
  createdAt?: Date | DateFilter | null;
  updatedAt?: Date | DateFilter | null;
};

export type Entities = {
  accountuser: {
    Create(data: accountuser): Promise<accountuser | null>;
    Get(args: accountuser_uniqueKey): Promise<accountuser | null>;
    GetAll(args?: filtered_accountuser): Promise<accountuser[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_accountuser): Promise<accountuser[]>;
    Count(args?: filtered_accountuser): Promise<number>;
    Update(args: { where: accountuser_uniqueKey; data: accountuser_without_PKs }): Promise<accountuser | null>;
    Delete(args: accountuser_uniqueKey): Promise<accountuser | null>;
  };
  usersession: {
    Create(data: usersession): Promise<usersession | null>;
    Get(args: usersession_uniqueKey): Promise<usersession | null>;
    GetAll(args?: filtered_usersession): Promise<usersession[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_usersession): Promise<usersession[]>;
    Count(args?: filtered_usersession): Promise<number>;
    Update(args: { where: usersession_uniqueKey; data: usersession_without_PKs }): Promise<usersession | null>;
    Delete(args: usersession_uniqueKey): Promise<usersession | null>;
  };
  shift: {
    Create(data: shift): Promise<shift | null>;
    Get(args: shift_uniqueKey): Promise<shift | null>;
    GetAll(args?: filtered_shift): Promise<shift[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_shift): Promise<shift[]>;
    Count(args?: filtered_shift): Promise<number>;
    Update(args: { where: shift_uniqueKey; data: shift_without_PKs }): Promise<shift | null>;
    Delete(args: shift_uniqueKey): Promise<shift | null>;
  };
  employee: {
    Create(data: employee): Promise<employee | null>;
    Get(args: employee_uniqueKey): Promise<employee | null>;
    GetAll(args?: filtered_employee): Promise<employee[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_employee): Promise<employee[]>;
    Count(args?: filtered_employee): Promise<number>;
    Update(args: { where: employee_uniqueKey; data: employee_without_PKs }): Promise<employee | null>;
    Delete(args: employee_uniqueKey): Promise<employee | null>;
  };
  attendance: {
    Create(data: attendance): Promise<attendance | null>;
    Get(args: attendance_uniqueKey): Promise<attendance | null>;
    GetAll(args?: filtered_attendance): Promise<attendance[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_attendance): Promise<attendance[]>;
    Count(args?: filtered_attendance): Promise<number>;
    Update(args: { where: attendance_uniqueKey; data: attendance_without_PKs }): Promise<attendance | null>;
    Delete(args: attendance_uniqueKey): Promise<attendance | null>;
  };
  customer: {
    Create(data: customer): Promise<customer | null>;
    Get(args: customer_uniqueKey): Promise<customer | null>;
    GetAll(args?: filtered_customer): Promise<customer[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_customer): Promise<customer[]>;
    Count(args?: filtered_customer): Promise<number>;
    Update(args: { where: customer_uniqueKey; data: customer_without_PKs }): Promise<customer | null>;
    Delete(args: customer_uniqueKey): Promise<customer | null>;
  };
  supplier: {
    Create(data: supplier): Promise<supplier | null>;
    Get(args: supplier_uniqueKey): Promise<supplier | null>;
    GetAll(args?: filtered_supplier): Promise<supplier[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_supplier): Promise<supplier[]>;
    Count(args?: filtered_supplier): Promise<number>;
    Update(args: { where: supplier_uniqueKey; data: supplier_without_PKs }): Promise<supplier | null>;
    Delete(args: supplier_uniqueKey): Promise<supplier | null>;
  };
  rawmaterial: {
    Create(data: rawmaterial): Promise<rawmaterial | null>;
    Get(args: rawmaterial_uniqueKey): Promise<rawmaterial | null>;
    GetAll(args?: filtered_rawmaterial): Promise<rawmaterial[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_rawmaterial): Promise<rawmaterial[]>;
    Count(args?: filtered_rawmaterial): Promise<number>;
    Update(args: { where: rawmaterial_uniqueKey; data: rawmaterial_without_PKs }): Promise<rawmaterial | null>;
    Delete(args: rawmaterial_uniqueKey): Promise<rawmaterial | null>;
  };
  finalproduct: {
    Create(data: finalproduct): Promise<finalproduct | null>;
    Get(args: finalproduct_uniqueKey): Promise<finalproduct | null>;
    GetAll(args?: filtered_finalproduct): Promise<finalproduct[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_finalproduct): Promise<finalproduct[]>;
    Count(args?: filtered_finalproduct): Promise<number>;
    Update(args: { where: finalproduct_uniqueKey; data: finalproduct_without_PKs }): Promise<finalproduct | null>;
    Delete(args: finalproduct_uniqueKey): Promise<finalproduct | null>;
  };
  materialpurchase: {
    Create(data: materialpurchase): Promise<materialpurchase | null>;
    Get(args: materialpurchase_uniqueKey): Promise<materialpurchase | null>;
    GetAll(args?: filtered_materialpurchase): Promise<materialpurchase[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_materialpurchase): Promise<materialpurchase[]>;
    Count(args?: filtered_materialpurchase): Promise<number>;
    Update(args: { where: materialpurchase_uniqueKey; data: materialpurchase_without_PKs }): Promise<materialpurchase | null>;
    Delete(args: materialpurchase_uniqueKey): Promise<materialpurchase | null>;
  };
  materialpurchaseitem: {
    Create(data: materialpurchaseitem): Promise<materialpurchaseitem | null>;
    Get(args: materialpurchaseitem_uniqueKey): Promise<materialpurchaseitem | null>;
    GetAll(args?: filtered_materialpurchaseitem): Promise<materialpurchaseitem[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_materialpurchaseitem): Promise<materialpurchaseitem[]>;
    Count(args?: filtered_materialpurchaseitem): Promise<number>;
    Update(args: { where: materialpurchaseitem_uniqueKey; data: materialpurchaseitem_without_PKs }): Promise<materialpurchaseitem | null>;
    Delete(args: materialpurchaseitem_uniqueKey): Promise<materialpurchaseitem | null>;
  };
  salesorder: {
    Create(data: salesorder): Promise<salesorder | null>;
    Get(args: salesorder_uniqueKey): Promise<salesorder | null>;
    GetAll(args?: filtered_salesorder): Promise<salesorder[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_salesorder): Promise<salesorder[]>;
    Count(args?: filtered_salesorder): Promise<number>;
    Update(args: { where: salesorder_uniqueKey; data: salesorder_without_PKs }): Promise<salesorder | null>;
    Delete(args: salesorder_uniqueKey): Promise<salesorder | null>;
  };
  orderitem: {
    Create(data: orderitem): Promise<orderitem | null>;
    Get(args: orderitem_uniqueKey): Promise<orderitem | null>;
    GetAll(args?: filtered_orderitem): Promise<orderitem[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_orderitem): Promise<orderitem[]>;
    Count(args?: filtered_orderitem): Promise<number>;
    Update(args: { where: orderitem_uniqueKey; data: orderitem_without_PKs }): Promise<orderitem | null>;
    Delete(args: orderitem_uniqueKey): Promise<orderitem | null>;
  };
  customerpayment: {
    Create(data: customerpayment): Promise<customerpayment | null>;
    Get(args: customerpayment_uniqueKey): Promise<customerpayment | null>;
    GetAll(args?: filtered_customerpayment): Promise<customerpayment[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_customerpayment): Promise<customerpayment[]>;
    Count(args?: filtered_customerpayment): Promise<number>;
    Update(args: { where: customerpayment_uniqueKey; data: customerpayment_without_PKs }): Promise<customerpayment | null>;
    Delete(args: customerpayment_uniqueKey): Promise<customerpayment | null>;
  };
  customerpaymentallocation: {
    Create(data: customerpaymentallocation): Promise<customerpaymentallocation | null>;
    Get(args: customerpaymentallocation_uniqueKey): Promise<customerpaymentallocation | null>;
    GetAll(args?: filtered_customerpaymentallocation): Promise<customerpaymentallocation[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_customerpaymentallocation): Promise<customerpaymentallocation[]>;
    Count(args?: filtered_customerpaymentallocation): Promise<number>;
    Update(args: { where: customerpaymentallocation_uniqueKey; data: customerpaymentallocation_without_PKs }): Promise<customerpaymentallocation | null>;
    Delete(args: customerpaymentallocation_uniqueKey): Promise<customerpaymentallocation | null>;
  };
  supplierpayment: {
    Create(data: supplierpayment): Promise<supplierpayment | null>;
    Get(args: supplierpayment_uniqueKey): Promise<supplierpayment | null>;
    GetAll(args?: filtered_supplierpayment): Promise<supplierpayment[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_supplierpayment): Promise<supplierpayment[]>;
    Count(args?: filtered_supplierpayment): Promise<number>;
    Update(args: { where: supplierpayment_uniqueKey; data: supplierpayment_without_PKs }): Promise<supplierpayment | null>;
    Delete(args: supplierpayment_uniqueKey): Promise<supplierpayment | null>;
  };
  productionorder: {
    Create(data: productionorder): Promise<productionorder | null>;
    Get(args: productionorder_uniqueKey): Promise<productionorder | null>;
    GetAll(args?: filtered_productionorder): Promise<productionorder[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_productionorder): Promise<productionorder[]>;
    Count(args?: filtered_productionorder): Promise<number>;
    Update(args: { where: productionorder_uniqueKey; data: productionorder_without_PKs }): Promise<productionorder | null>;
    Delete(args: productionorder_uniqueKey): Promise<productionorder | null>;
  };
  productionmaterial: {
    Create(data: productionmaterial): Promise<productionmaterial | null>;
    Get(args: productionmaterial_uniqueKey): Promise<productionmaterial | null>;
    GetAll(args?: filtered_productionmaterial): Promise<productionmaterial[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_productionmaterial): Promise<productionmaterial[]>;
    Count(args?: filtered_productionmaterial): Promise<number>;
    Update(args: { where: productionmaterial_uniqueKey; data: productionmaterial_without_PKs }): Promise<productionmaterial | null>;
    Delete(args: productionmaterial_uniqueKey): Promise<productionmaterial | null>;
  };
  productionemployee: {
    Create(data: productionemployee): Promise<productionemployee | null>;
    Get(args: productionemployee_uniqueKey): Promise<productionemployee | null>;
    GetAll(args?: filtered_productionemployee): Promise<productionemployee[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_productionemployee): Promise<productionemployee[]>;
    Count(args?: filtered_productionemployee): Promise<number>;
    Update(args: { where: productionemployee_uniqueKey; data: productionemployee_without_PKs }): Promise<productionemployee | null>;
    Delete(args: productionemployee_uniqueKey): Promise<productionemployee | null>;
  };
  inventorymovement: {
    Create(data: inventorymovement): Promise<inventorymovement | null>;
    Get(args: inventorymovement_uniqueKey): Promise<inventorymovement | null>;
    GetAll(args?: filtered_inventorymovement): Promise<inventorymovement[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_inventorymovement): Promise<inventorymovement[]>;
    Count(args?: filtered_inventorymovement): Promise<number>;
    Update(args: { where: inventorymovement_uniqueKey; data: inventorymovement_without_PKs }): Promise<inventorymovement | null>;
    Delete(args: inventorymovement_uniqueKey): Promise<inventorymovement | null>;
  };
  damagedinventory: {
    Create(data: damagedinventory): Promise<damagedinventory | null>;
    Get(args: damagedinventory_uniqueKey): Promise<damagedinventory | null>;
    GetAll(args?: filtered_damagedinventory): Promise<damagedinventory[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_damagedinventory): Promise<damagedinventory[]>;
    Count(args?: filtered_damagedinventory): Promise<number>;
    Update(args: { where: damagedinventory_uniqueKey; data: damagedinventory_without_PKs }): Promise<damagedinventory | null>;
    Delete(args: damagedinventory_uniqueKey): Promise<damagedinventory | null>;
  };
  returndoc: {
    Create(data: returndoc): Promise<returndoc | null>;
    Get(args: returndoc_uniqueKey): Promise<returndoc | null>;
    GetAll(args?: filtered_returndoc): Promise<returndoc[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_returndoc): Promise<returndoc[]>;
    Count(args?: filtered_returndoc): Promise<number>;
    Update(args: { where: returndoc_uniqueKey; data: returndoc_without_PKs }): Promise<returndoc | null>;
    Delete(args: returndoc_uniqueKey): Promise<returndoc | null>;
  };
  returndocitem: {
    Create(data: returndocitem): Promise<returndocitem | null>;
    Get(args: returndocitem_uniqueKey): Promise<returndocitem | null>;
    GetAll(args?: filtered_returndocitem): Promise<returndocitem[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_returndocitem): Promise<returndocitem[]>;
    Count(args?: filtered_returndocitem): Promise<number>;
    Update(args: { where: returndocitem_uniqueKey; data: returndocitem_without_PKs }): Promise<returndocitem | null>;
    Delete(args: returndocitem_uniqueKey): Promise<returndocitem | null>;
  };
  expense: {
    Create(data: expense): Promise<expense | null>;
    Get(args: expense_uniqueKey): Promise<expense | null>;
    GetAll(args?: filtered_expense): Promise<expense[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_expense): Promise<expense[]>;
    Count(args?: filtered_expense): Promise<number>;
    Update(args: { where: expense_uniqueKey; data: expense_without_PKs }): Promise<expense | null>;
    Delete(args: expense_uniqueKey): Promise<expense | null>;
  };
  payroll: {
    Create(data: payroll): Promise<payroll | null>;
    Get(args: payroll_uniqueKey): Promise<payroll | null>;
    GetAll(args?: filtered_payroll): Promise<payroll[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_payroll): Promise<payroll[]>;
    Count(args?: filtered_payroll): Promise<number>;
    Update(args: { where: payroll_uniqueKey; data: payroll_without_PKs }): Promise<payroll | null>;
    Delete(args: payroll_uniqueKey): Promise<payroll | null>;
  };
  salarypayment: {
    Create(data: salarypayment): Promise<salarypayment | null>;
    Get(args: salarypayment_uniqueKey): Promise<salarypayment | null>;
    GetAll(args?: filtered_salarypayment): Promise<salarypayment[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_salarypayment): Promise<salarypayment[]>;
    Count(args?: filtered_salarypayment): Promise<number>;
    Update(args: { where: salarypayment_uniqueKey; data: salarypayment_without_PKs }): Promise<salarypayment | null>;
    Delete(args: salarypayment_uniqueKey): Promise<salarypayment | null>;
  };
  revenue: {
    Create(data: revenue): Promise<revenue | null>;
    Get(args: revenue_uniqueKey): Promise<revenue | null>;
    GetAll(args?: filtered_revenue): Promise<revenue[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_revenue): Promise<revenue[]>;
    Count(args?: filtered_revenue): Promise<number>;
    Update(args: { where: revenue_uniqueKey; data: revenue_without_PKs }): Promise<revenue | null>;
    Delete(args: revenue_uniqueKey): Promise<revenue | null>;
  };
  notification: {
    Create(data: notification): Promise<notification | null>;
    Get(args: notification_uniqueKey): Promise<notification | null>;
    GetAll(args?: filtered_notification): Promise<notification[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_notification): Promise<notification[]>;
    Count(args?: filtered_notification): Promise<number>;
    Update(args: { where: notification_uniqueKey; data: notification_without_PKs }): Promise<notification | null>;
    Delete(args: notification_uniqueKey): Promise<notification | null>;
  };
  accessrequest: {
    Create(data: accessrequest): Promise<accessrequest | null>;
    Get(args: accessrequest_uniqueKey): Promise<accessrequest | null>;
    GetAll(args?: filtered_accessrequest): Promise<accessrequest[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_accessrequest): Promise<accessrequest[]>;
    Count(args?: filtered_accessrequest): Promise<number>;
    Update(args: { where: accessrequest_uniqueKey; data: accessrequest_without_PKs }): Promise<accessrequest | null>;
    Delete(args: accessrequest_uniqueKey): Promise<accessrequest | null>;
  };
  systemsetting: {
    Create(data: systemsetting): Promise<systemsetting | null>;
    Get(args: systemsetting_uniqueKey): Promise<systemsetting | null>;
    GetAll(args?: filtered_systemsetting): Promise<systemsetting[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_systemsetting): Promise<systemsetting[]>;
    Count(args?: filtered_systemsetting): Promise<number>;
    Update(args: { where: systemsetting_uniqueKey; data: systemsetting_without_PKs }): Promise<systemsetting | null>;
    Delete(args: systemsetting_uniqueKey): Promise<systemsetting | null>;
  };
  auditlog: {
    Create(data: auditlog): Promise<auditlog | null>;
    Get(args: auditlog_uniqueKey): Promise<auditlog | null>;
    GetAll(args?: filtered_auditlog): Promise<auditlog[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_auditlog): Promise<auditlog[]>;
    Count(args?: filtered_auditlog): Promise<number>;
    Update(args: { where: auditlog_uniqueKey; data: auditlog_without_PKs }): Promise<auditlog | null>;
    Delete(args: auditlog_uniqueKey): Promise<auditlog | null>;
  };
  backupsnapshot: {
    Create(data: backupsnapshot): Promise<backupsnapshot | null>;
    Get(args: backupsnapshot_uniqueKey): Promise<backupsnapshot | null>;
    GetAll(args?: filtered_backupsnapshot): Promise<backupsnapshot[]>;
    GetPage(pageNumber?: number, pageSize?: number, args?: filtered_backupsnapshot): Promise<backupsnapshot[]>;
    Count(args?: filtered_backupsnapshot): Promise<number>;
    Update(args: { where: backupsnapshot_uniqueKey; data: backupsnapshot_without_PKs }): Promise<backupsnapshot | null>;
    Delete(args: backupsnapshot_uniqueKey): Promise<backupsnapshot | null>;
  };
};

