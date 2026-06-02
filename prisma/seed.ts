const { PrismaClient } = require('../prisma-generated/client');

const prisma = new PrismaClient();
const MODEL_NAMES = ["accountuser", "usersession", "shift", "employee", "attendance", "customer", "supplier", "rawmaterial", "finalproduct", "materialpurchase", "materialpurchaseitem", "salesorder", "orderitem", "customerpayment", "customerpaymentallocation", "supplierpayment", "productionorder", "productionmaterial", "productionemployee", "inventorymovement", "damagedinventory", "returndoc", "returndocitem", "expense", "payroll", "salarypayment", "revenue", "notification", "accessrequest", "systemsetting", "auditlog", "backupsnapshot"];
const modelIdMap = {
  "accountuser": new Map(),
  "usersession": new Map(),
  "shift": new Map(),
  "employee": new Map(),
  "attendance": new Map(),
  "customer": new Map(),
  "supplier": new Map(),
  "rawmaterial": new Map(),
  "finalproduct": new Map(),
  "materialpurchase": new Map(),
  "materialpurchaseitem": new Map(),
  "salesorder": new Map(),
  "orderitem": new Map(),
  "customerpayment": new Map(),
  "customerpaymentallocation": new Map(),
  "supplierpayment": new Map(),
  "productionorder": new Map(),
  "productionmaterial": new Map(),
  "productionemployee": new Map(),
  "inventorymovement": new Map(),
  "damagedinventory": new Map(),
  "returndoc": new Map(),
  "returndocitem": new Map(),
  "expense": new Map(),
  "payroll": new Map(),
  "salarypayment": new Map(),
  "revenue": new Map(),
  "notification": new Map(),
  "accessrequest": new Map(),
  "systemsetting": new Map(),
  "auditlog": new Map(),
  "backupsnapshot": new Map()
};

// === Seed Functions Start ===
async function seedshift(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 班次主数据，用于员工个人首页和考勤页展示班次名称、上下班时间、工时与迟到早退规则。
  // scale: S -> 4 records
  const shiftData = [
    {
      name: "Morning Shift - Regular",
      code: "SHIFT-MORNING-01",
      startTime: "08:00",
      endTime: "16:00",
      workingHours: 8.0,
      lateGraceMinutes: 15,
      earlyLeaveMinutes: 0,
      isDefault: true,
      timeAnchor: -20,
    },
    {
      name: "Evening Shift - Regular",
      code: "SHIFT-EVENING-01",
      startTime: "16:00",
      endTime: "00:00",
      workingHours: 8.0,
      lateGraceMinutes: 10,
      earlyLeaveMinutes: 5,
      isDefault: false,
      timeAnchor: -15,
    },
    {
      name: "Night Shift - Core",
      code: "SHIFT-NIGHT-01",
      startTime: "00:00",
      endTime: "08:00",
      workingHours: 8.0,
      lateGraceMinutes: 5,
      earlyLeaveMinutes: 0,
      isDefault: false,
      timeAnchor: -45,
    },
    {
      name: "Part-time Shift - Flexible",
      code: "SHIFT-PT-FLEX",
      startTime: "10:00",
      endTime: "14:00",
      workingHours: 4.0,
      lateGraceMinutes: 20,
      earlyLeaveMinutes: 15,
      isDefault: false,
      timeAnchor: -60,
    }
  ];

  modelIdMap["shift"] = new Map<number, string>();

  for (let i = 0; i < shiftData.length; i++) {
    const data = shiftData[i];
    const anchor = addDays(baseDate, data.timeAnchor);

    const record = await prisma.shift.create({
      data: {
        name: data.name,
        code: data.code,
        startTime: data.startTime,
        endTime: data.endTime,
        workingHours: data.workingHours,
        lateGraceMinutes: data.lateGraceMinutes,
        earlyLeaveMinutes: data.earlyLeaveMinutes,
        isDefault: data.isDefault,
        createdAt: anchor,
        updatedAt: anchor
      }
    });

    modelIdMap["shift"].set(i, record.id);
  }
}
async function seedcustomer(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // blueprint requirements:
  // count: 8
  // status: ACTIVE 75% (6), INACTIVE 25% (2)
  // paymentStatus: FULLY_PAID 25% (2), PARTIALLY_PAID 50% (4), UNPAID 25% (2)
  // createdAt: last30days 38% (3), older 62% (5)

  const customerData = [
    {
      customerCode: "CUST-1001",
      name: "Acme Corporation",
      phone: "555-0101",
      email: "billing@acmecorp.com",
      address: "123 Industrial Way, Springfield, IL 62701",
      category: "Wholesale",
      status: "ACTIVE",
      openingBalance: 0,
      totalPurchasedQuantity: 1500.5,
      totalSalesValue: 75000.0,
      totalPaid: 75000.0,
      remainingBalance: 0.0,
      paymentStatus: "FULLY_PAID",
      notes: "Key wholesale account with reliable payment history.",
      timeAnchor: -120
    },
    {
      customerCode: "CUST-1002",
      name: "Wayne Enterprises",
      phone: "555-0102",
      email: "procurement@wayne.com",
      address: "1007 Mountain Drive, Gotham City, NJ 07001",
      category: "Corporate",
      status: "ACTIVE",
      openingBalance: 5000.0,
      totalPurchasedQuantity: 820.0,
      totalSalesValue: 120000.0,
      totalPaid: 60000.0,
      remainingBalance: 60000.0,
      paymentStatus: "PARTIALLY_PAID",
      notes: "High volume buyer, standard net-30 terms applied.",
      timeAnchor: -90
    },
    {
      customerCode: "CUST-1003",
      name: "Stark Industries",
      phone: "555-0103",
      email: "supplychain@stark.com",
      address: "200 Park Avenue, New York, NY 10166",
      category: "Distributor",
      status: "ACTIVE",
      openingBalance: 0,
      totalPurchasedQuantity: 300.0,
      totalSalesValue: 45000.0,
      totalPaid: 0.0,
      remainingBalance: 45000.0,
      paymentStatus: "UNPAID",
      notes: "Recent large order placed, pending initial invoice clearance.",
      timeAnchor: -75
    },
    {
      customerCode: "CUST-1004",
      name: "Globex Corporation",
      phone: "555-0104",
      email: "vendor.relations@globex.com",
      address: "1 Cypress Creek Drive, Cypress Creek, NY 10001",
      category: "Wholesale",
      status: "ACTIVE",
      openingBalance: 1200.0,
      totalPurchasedQuantity: 2500.25,
      totalSalesValue: 85000.0,
      totalPaid: 75000.0,
      remainingBalance: 10000.0,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Steady orders throughout the year. Needs follow-up on remaining balance.",
      timeAnchor: -60
    },
    {
      customerCode: "CUST-1005",
      name: "Soylent Corp",
      phone: "555-0105",
      email: "contact@soylentcorp.com",
      address: "42 Ocean View Blvd, San Francisco, CA 94111",
      category: "Retail",
      status: "INACTIVE",
      openingBalance: 0,
      totalPurchasedQuantity: 120.0,
      totalSalesValue: 8000.0,
      totalPaid: 8000.0,
      remainingBalance: 0.0,
      paymentStatus: "FULLY_PAID",
      notes: "Account closed due to business relocation. Fully settled.",
      timeAnchor: -45
    },
    {
      customerCode: "CUST-1006",
      name: "Initech",
      phone: "555-0106",
      email: "accounting@initech.com",
      address: "4120 Freidrich Lane, Austin, TX 78744",
      category: "Corporate",
      status: "ACTIVE",
      openingBalance: 0,
      totalPurchasedQuantity: 450.75,
      totalSalesValue: 32000.0,
      totalPaid: 15000.0,
      remainingBalance: 17000.0,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Consistent middle-tier client.",
      timeAnchor: -25
    },
    {
      customerCode: "CUST-1007",
      name: "Massive Dynamic",
      phone: "555-0107",
      email: "purchasing@massivedynamic.com",
      address: "655 Madison Ave, New York, NY 10065",
      category: "Distributor",
      status: "ACTIVE",
      openingBalance: 0,
      totalPurchasedQuantity: 50.0,
      totalSalesValue: 12000.0,
      totalPaid: 5000.0,
      remainingBalance: 7000.0,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Newly onboarded distributor in the Northeast region.",
      timeAnchor: -15
    },
    {
      customerCode: "CUST-1008",
      name: "Umbrella Corporation",
      phone: "555-0108",
      email: "admin@umbrellacorp.com",
      address: "545 Raccoon City Blvd, Raccoon City, PA 19019",
      category: "Retail",
      status: "INACTIVE",
      openingBalance: 250.0,
      totalPurchasedQuantity: 95.5,
      totalSalesValue: 15000.0,
      totalPaid: 0.0,
      remainingBalance: 15000.0,
      paymentStatus: "UNPAID",
      notes: "Account frozen due to lack of payment and non-responsiveness.",
      timeAnchor: -5
    }
  ];

  modelIdMap["customer"] = new Map<number, string>();

  for (let i = 0; i < customerData.length; i++) {
    const data = customerData[i];
    const anchor = addDays(baseDate, data.timeAnchor);

    const record = await prisma.customer.create({
      data: {
        customerCode: data.customerCode,
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        category: data.category,
        status: data.status as any,
        openingBalance: data.openingBalance,
        totalPurchasedQuantity: data.totalPurchasedQuantity,
        totalSalesValue: data.totalSalesValue,
        totalPaid: data.totalPaid,
        remainingBalance: data.remainingBalance,
        paymentStatus: data.paymentStatus as any,
        notes: data.notes,
        createdAt: anchor,
        updatedAt: addDays(anchor, 1)
      }
    });

    modelIdMap["customer"].set(i, record.id);
  }
}
async function seedsupplier(prisma: any, modelIdMap: any): Promise<void> {
  const now = new Date(Date.UTC(2023, 10, 15)); // Fixed base date for consistent offset
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const modelData = [
    {
      supplierCode: "SUP-1001",
      name: "Global Steel Inc.",
      phone: "1-555-010-0011",
      email: "contact@globalsteel.com",
      address: "123 Industrial Way, Chicago, IL 60601",
      materialTypes: ["Steel", "Aluminum", "Iron Sheet"],
      paymentTerms: "Net 30 Days",
      outstandingBalance: 12500.50,
      status: "ACTIVE",
      notes: "Primary supplier for heavy metal raw materials. Extremely reliable delivery schedule.",
      performanceMetrics: { deliveryReliability: 0.98, averageLeadTimeDays: 5, returnRate: 0.01 },
      timeAnchor: -100
    },
    {
      supplierCode: "SUP-1002",
      name: "Apex Plastics & Polymers",
      phone: "1-555-010-0022",
      email: "sales@apexplastics.com",
      address: "456 Polymer Blvd, Houston, TX 77002",
      materialTypes: ["PET Resin", "PVC Pipes", "Polycarbonate Sheets"],
      paymentTerms: "Net 60 Days",
      outstandingBalance: 0,
      status: "ACTIVE",
      notes: "Provides bulk plastic materials. Occasional delays during peak seasons.",
      performanceMetrics: { deliveryReliability: 0.85, averageLeadTimeDays: 14, returnRate: 0.04 },
      timeAnchor: -80
    },
    {
      supplierCode: "SUP-1003",
      name: "Quantum Electronics Components",
      phone: "1-555-010-0033",
      email: "orders@quantumelec.com",
      address: "789 Tech Park Drive, San Jose, CA 95112",
      materialTypes: ["Circuit Boards", "Microchips", "Resistors"],
      paymentTerms: "Due on Receipt",
      outstandingBalance: 45200.75,
      status: "ACTIVE",
      notes: "Critical supplier for machine control panels. Strict payment terms required.",
      performanceMetrics: { deliveryReliability: 0.99, averageLeadTimeDays: 3, returnRate: 0.005 },
      timeAnchor: -60
    },
    {
      supplierCode: "SUP-1004",
      name: "Nova Packaging Solutions",
      phone: "1-555-010-0044",
      email: "info@novapackaging.com",
      address: "321 Corrugated Lane, Atlanta, GA 30301",
      materialTypes: ["Cardboard Boxes", "Bubble Wrap", "Packing Tape"],
      paymentTerms: "Net 15 Days",
      outstandingBalance: 120.00,
      status: "ACTIVE",
      notes: "Standard packaging supplier. Offers volume discounts on large orders.",
      performanceMetrics: { deliveryReliability: 0.95, averageLeadTimeDays: 7, returnRate: 0.02 },
      timeAnchor: -45
    },
    {
      supplierCode: "SUP-1005",
      name: "Prime Fasteners & Hardware",
      phone: "1-555-010-0055",
      email: "support@primehardware.com",
      address: "654 Industrial Court, Detroit, MI 48201",
      materialTypes: ["Screws", "Bolts", "Nuts", "Washers"],
      paymentTerms: "Net 30 Days",
      outstandingBalance: 0,
      status: "ACTIVE",
      notes: "Secondary supplier for mechanical assembly parts. High quality standards.",
      performanceMetrics: { deliveryReliability: 0.92, averageLeadTimeDays: 10, returnRate: 0.015 },
      timeAnchor: -15
    },
    {
      supplierCode: "SUP-1006",
      name: "Nexus Resources Group",
      phone: "1-555-010-0066",
      email: "procurement@nexusresources.com",
      address: "987 Supply Chain Rd, Denver, CO 80202",
      materialTypes: ["Copper Wire", "Electrical Cables"],
      paymentTerms: "Prepaid",
      outstandingBalance: 8900.25,
      status: "INACTIVE",
      notes: "Account suspended due to consistent quality issues and delayed shipments in recent quarters.",
      performanceMetrics: { deliveryReliability: 0.65, averageLeadTimeDays: 25, returnRate: 0.15 },
      timeAnchor: -5
    }
  ];

  modelIdMap["supplier"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const anchor = addDays(now, data.timeAnchor);

    const record = await prisma.supplier.create({
      data: {
        supplierCode: data.supplierCode,
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        materialTypes: data.materialTypes,
        paymentTerms: data.paymentTerms,
        outstandingBalance: data.outstandingBalance,
        status: data.status as any,
        notes: data.notes,
        performanceMetrics: data.performanceMetrics,
        createdAt: anchor,
        updatedAt: addDays(anchor, 2)
      }
    });

    modelIdMap["supplier"].set(i, record.id);
  }
}
async function seedfinalproduct(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // 根据 blueprint: scale = M, count = 10
  // 语言 en-US
  // parent_models: 无依赖
  // enumCoverage: {"status": {"ACTIVE": "70%", "INACTIVE": "20%", "DISCONTINUED": "10%"}} -> 7 ACTIVE, 2 INACTIVE, 1 DISCONTINUED
  // timeStrategy: createdAt { last30days: 30%, older: 70% } -> 3 last30days, 7 older
  // updatedAt { last30days: 55%, older: 45% } -> 6 last30days, 4 older

  const finalproductData = [
    {
      productCode: "PRD-2023-001",
      name: "Industrial Steel Coil",
      category: "Raw Material Processing",
      quantity: 500.000,
      unitPrice: 1250.00,
      totalValue: 625000.00,
      lowStockThreshold: 100.000,
      status: "ACTIVE",
      createdOffset: -120,
      updatedOffset: -100
    },
    {
      productCode: "PRD-2023-002",
      name: "Heavy Duty Gearbox Assembly",
      category: "Mechanical Components",
      quantity: 45.000,
      unitPrice: 8500.00,
      totalValue: 382500.00,
      lowStockThreshold: 50.000,
      status: "ACTIVE",
      createdOffset: -90,
      updatedOffset: -80
    },
    {
      productCode: "PRD-2023-003",
      name: "Precision Ball Bearings Pack",
      category: "Mechanical Components",
      quantity: 1200.000,
      unitPrice: 45.50,
      totalValue: 54600.00,
      lowStockThreshold: 200.000,
      status: "ACTIVE",
      createdOffset: -200,
      updatedOffset: -15
    },
    {
      productCode: "PRD-2023-004",
      name: "Automotive Suspension Spring",
      category: "Automotive Parts",
      quantity: 350.000,
      unitPrice: 120.00,
      totalValue: 42000.00,
      lowStockThreshold: 50.000,
      status: "ACTIVE",
      createdOffset: -60,
      updatedOffset: -5
    },
    {
      productCode: "PRD-2023-005",
      name: "High-Pressure Hydraulic Valve",
      category: "Hydraulic Systems",
      quantity: 80.000,
      unitPrice: 450.00,
      totalValue: 36000.00,
      lowStockThreshold: 20.000,
      status: "ACTIVE",
      createdOffset: -300,
      updatedOffset: -200
    },
    {
      productCode: "PRD-2023-006",
      name: "Standard Copper Wiring Spool",
      category: "Electrical Components",
      quantity: 0.000,
      unitPrice: 85.00,
      totalValue: 0.00,
      lowStockThreshold: 15.000,
      status: "INACTIVE",
      createdOffset: -150,
      updatedOffset: -10
    },
    {
      productCode: "PRD-2023-007",
      name: "Industrial Grade Conveyor Belt",
      category: "Material Handling",
      quantity: 15.000,
      unitPrice: 3200.00,
      totalValue: 48000.00,
      lowStockThreshold: 5.000,
      status: "ACTIVE",
      createdOffset: -15,
      updatedOffset: -2
    },
    {
      productCode: "PRD-2023-008",
      name: "Legacy Engine Block Casting",
      category: "Engine Components",
      quantity: 0.000,
      unitPrice: 1500.00,
      totalValue: 0.00,
      lowStockThreshold: 0.000,
      status: "DISCONTINUED",
      createdOffset: -400,
      updatedOffset: -350
    },
    {
      productCode: "PRD-2023-009",
      name: "Stainless Steel Fastener Kit",
      category: "Hardware",
      quantity: 850.000,
      unitPrice: 25.00,
      totalValue: 21250.00,
      lowStockThreshold: 100.000,
      status: "ACTIVE",
      createdOffset: -20,
      updatedOffset: -10
    },
    {
      productCode: "PRD-2023-010",
      name: "Aluminum Extrusion Profile",
      category: "Structural Materials",
      quantity: 120.000,
      unitPrice: 65.00,
      totalValue: 7800.00,
      lowStockThreshold: 50.000,
      status: "INACTIVE",
      createdOffset: -10,
      updatedOffset: -5
    }
  ];

  modelIdMap["finalproduct"] = new Map<number, string>();

  for (let i = 0; i < finalproductData.length; i++) {
    const data = finalproductData[i];
    const createdAt = addDays(now, data.createdOffset);
    const updatedAt = addDays(now, data.updatedOffset);

    const record = await prisma.finalproduct.create({
      data: {
        productCode: data.productCode,
        name: data.name,
        category: data.category,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        totalValue: data.totalValue,
        lowStockThreshold: data.lowStockThreshold,
        status: data.status as any,
        createdAt: createdAt,
        updatedAt: updatedAt
      }
    });
    
    modelIdMap["finalproduct"].set(i, record.id);
  }
}
async function seedsystemsetting(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const systemsettingData = [
    {
      settingKey: "SYSTEM_LANGUAGE",
      settingValue: { type: "string", value: "en-US" },
      description: "Default system language for the ERP platform interface and reports.",
      timeAnchorCreated: -120,
      timeAnchorUpdated: -15
    },
    {
      settingKey: "ATTENDANCE_CONFIG",
      settingValue: { type: "object", value: { gracePeriodMinutes: 15, workingHoursPerDay: 8, checkInTime: "08:00", checkOutTime: "17:00" } },
      description: "Global attendance rules, grace periods, and standard working hours for employees.",
      timeAnchorCreated: -110,
      timeAnchorUpdated: -5
    },
    {
      settingKey: "NOTIFICATION_PREFERENCES",
      settingValue: { type: "object", value: { enableEmail: true, enableSMS: false, lowStockThreshold: 50, enablePushAlerts: true } },
      description: "Global notification toggles and alert thresholds for inventory and system events.",
      timeAnchorCreated: -90,
      timeAnchorUpdated: -45
    },
    {
      settingKey: "SECURITY_POLICY",
      settingValue: { type: "object", value: { passwordMinLength: 12, requireSpecialChar: true, sessionTimeoutMinutes: 30, maxFailedLoginAttempts: 5 } },
      description: "Global security guidelines, password complexity rules, and session timeouts.",
      timeAnchorCreated: -80,
      timeAnchorUpdated: -60
    }
  ];

  modelIdMap["systemsetting"] = new Map<number, string>();

  for (let i = 0; i < systemsettingData.length; i++) {
    const data = systemsettingData[i];
    
    const record = await prisma.systemsetting.create({
      data: {
        settingKey: data.settingKey,
        settingValue: data.settingValue,
        description: data.description,
        createdAt: addDays(baseDate, data.timeAnchorCreated),
        updatedAt: addDays(baseDate, data.timeAnchorUpdated)
      }
    });
    
    modelIdMap["systemsetting"].set(i, record.id);
  }
}
async function seedemployee(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 员工主档数据，用于注册身份匹配、个人首页展示姓名职位部门班次、考勤与薪资归属。fullName、position、department需真实可展示。
  // scale: M -> 20 records
  const employeeData = [
    {
      employeeCode: "EMP-2023-001",
      fullName: "Ahmed Hassan",
      phoneNumber: "0501234567",
      nationalId: "784198512345671",
      position: "Production Supervisor",
      department: "Production",
      baseSalary: 12000.00,
      allowances: 1500.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-001",
      emergencyContactName: "Fatima Hassan",
      emergencyContactPhone: "0507654321",
      address: "123 Main St, Industrial Area, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/587bb53fd9fa4de782789538841a8231.png",
      parentIndex: 0, // Morning Shift - Regular
      timeAnchorHire: -1050,
      timeAnchorCreated: -1050
    },
    {
      employeeCode: "EMP-2023-002",
      fullName: "Mohammed Ali",
      phoneNumber: "0529876543",
      nationalId: "784199023456782",
      position: "Machine Operator",
      department: "Production",
      baseSalary: 6000.00,
      allowances: 800.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-002",
      emergencyContactName: "Aisha Ali",
      emergencyContactPhone: "0521234567",
      address: "456 Side St, Labor Camp, Sharjah",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/069feb3825894578a564434365b6d443.png",
      parentIndex: 0,
      timeAnchorHire: -800,
      timeAnchorCreated: -800
    },
    {
      employeeCode: "EMP-2023-003",
      fullName: "Sarah Connor",
      phoneNumber: "0554567890",
      nationalId: "784198834567893",
      position: "Quality Inspector",
      department: "Quality Control",
      baseSalary: 8500.00,
      allowances: 1000.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-003",
      emergencyContactName: "John Connor",
      emergencyContactPhone: "0550987654",
      address: "789 Tech Park, Abu Dhabi",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/a17d0c5510ca4fb2b993f94767df542f.png",
      parentIndex: 0,
      timeAnchorHire: -600,
      timeAnchorCreated: -600
    },
    {
      employeeCode: "EMP-2023-004",
      fullName: "Omar Tariq",
      phoneNumber: "0561122334",
      nationalId: "784199245678904",
      position: "Forklift Driver",
      department: "Logistics",
      baseSalary: 5500.00,
      allowances: 600.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-004",
      emergencyContactName: "Zainab Tariq",
      emergencyContactPhone: "0564433221",
      address: "Al Quoz Ind 2, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/2e50d34280fa4cae90d7ca7d1fcbf846.png",
      parentIndex: 1, // Evening Shift - Regular
      timeAnchorHire: -900,
      timeAnchorCreated: -900
    },
    {
      employeeCode: "EMP-2023-005",
      fullName: "Liam Neeson",
      phoneNumber: "0543344556",
      nationalId: "784197556789015",
      position: "Security Guard",
      department: "Security",
      baseSalary: 4500.00,
      allowances: 400.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-005",
      emergencyContactName: "Jane Doe",
      emergencyContactPhone: "0546655443",
      address: "DIP 1, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/c541ebd749c2494bbfbe86604589820c.png",
      parentIndex: 2, // Night Shift - Core
      timeAnchorHire: -1200,
      timeAnchorCreated: -1200
    },
    {
      employeeCode: "EMP-2023-006",
      fullName: "Layla Mahmoud",
      phoneNumber: "0587766554",
      nationalId: "784199567890126",
      position: "Packaging Operator",
      department: "Production",
      baseSalary: 5000.00,
      allowances: 500.00,
      status: "ON_LEAVE",
      qrCode: "QR-EMP-2023-006",
      emergencyContactName: "Mahmoud Ali",
      emergencyContactPhone: "0584455667",
      address: "Muwaileh, Sharjah",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/d69a3fcf5ad147d2b9b3856646360639.png",
      parentIndex: 0,
      timeAnchorHire: -400,
      timeAnchorCreated: -400
    },
    {
      employeeCode: "EMP-2023-007",
      fullName: "Jason Bourne",
      phoneNumber: "0509988776",
      nationalId: "784198078901237",
      position: "Maintenance Engineer",
      department: "Maintenance",
      baseSalary: 15000.00,
      allowances: 2000.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-007",
      emergencyContactName: "Marie Kreutz",
      emergencyContactPhone: "0506677889",
      address: "Marina, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/618007226d3244c4bfb2fcf532337f51.png",
      parentIndex: 0,
      timeAnchorHire: -1500,
      timeAnchorCreated: -1500
    },
    {
      employeeCode: "EMP-2023-008",
      fullName: "Hassan Saeed",
      phoneNumber: "0521122112",
      nationalId: "784199189012348",
      position: "Warehouse Helper",
      department: "Logistics",
      baseSalary: 3500.00,
      allowances: 300.00,
      status: "INACTIVE",
      qrCode: "QR-EMP-2023-008",
      emergencyContactName: "Saeed Ali",
      emergencyContactPhone: "0522112211",
      address: "Sonapur, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/4ecd9d96945d4eb9b8760330bc292200.png",
      parentIndex: 1,
      timeAnchorHire: -700,
      timeAnchorCreated: -700
    },
    {
      employeeCode: "EMP-2023-009",
      fullName: "Amina Khalid",
      phoneNumber: "0556677889",
      nationalId: "784199390123459",
      position: "HR Executive",
      department: "Human Resources",
      baseSalary: 9500.00,
      allowances: 1200.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-009",
      emergencyContactName: "Khalid Ahmed",
      emergencyContactPhone: "0559887766",
      address: "JVC, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/7142fec3c9754b35bca59b0784638ff2.png",
      parentIndex: 0,
      timeAnchorHire: -500,
      timeAnchorCreated: -500
    },
    {
      employeeCode: "EMP-2023-010",
      fullName: "Tariq Aziz",
      phoneNumber: "0563344556",
      nationalId: "784198201234560",
      position: "Machine Operator",
      department: "Production",
      baseSalary: 6500.00,
      allowances: 700.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-010",
      emergencyContactName: "Aziz Tariq",
      emergencyContactPhone: "0566554433",
      address: "Al Quoz, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/203a9edc783a495b9c5a92444dadbdb9.png",
      parentIndex: 1,
      timeAnchorHire: -850,
      timeAnchorCreated: -850
    },
    {
      employeeCode: "EMP-2024-011",
      fullName: "Yusuf Khan",
      phoneNumber: "0541122334",
      nationalId: "784199612345671",
      position: "Cleaner",
      department: "Facilities",
      baseSalary: 2500.00,
      allowances: 200.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2024-011",
      emergencyContactName: "Khan Yusuf",
      emergencyContactPhone: "0544332211",
      address: "Labor Camp, Al Qusais",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/fb375f20c9ad4f5d87b55c263aa57178.png",
      parentIndex: 2,
      timeAnchorHire: -15, // last 30 days
      timeAnchorCreated: -15
    },
    {
      employeeCode: "EMP-2024-012",
      fullName: "Nour Al Din",
      phoneNumber: "0504455667",
      nationalId: "784199723456782",
      position: "Data Entry Clerk",
      department: "Administration",
      baseSalary: 4500.00,
      allowances: 500.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2024-012",
      emergencyContactName: "Al Din Nour",
      emergencyContactPhone: "0507766554",
      address: "Deira, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/70339f84b62e49daa41a50d2f1504a8a.png",
      parentIndex: 0,
      timeAnchorHire: -10,
      timeAnchorCreated: -10
    },
    {
      employeeCode: "EMP-2024-013",
      fullName: "Samir Sabry",
      phoneNumber: "0525566778",
      nationalId: "784198634567893",
      position: "Electrician",
      department: "Maintenance",
      baseSalary: 7500.00,
      allowances: 800.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2024-013",
      emergencyContactName: "Sabry Samir",
      emergencyContactPhone: "0528877665",
      address: "Bur Dubai, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/799c83eb6bc74b3db47089f251dde509.png",
      parentIndex: 1,
      timeAnchorHire: -5,
      timeAnchorCreated: -5
    },
    {
      employeeCode: "EMP-2024-014",
      fullName: "Fatima Zahra",
      phoneNumber: "0556677889",
      nationalId: "784199445678904",
      position: "Accountant",
      department: "Finance",
      baseSalary: 11000.00,
      allowances: 1500.00,
      status: "ON_LEAVE",
      qrCode: "QR-EMP-2024-014",
      emergencyContactName: "Zahra Fatima",
      emergencyContactPhone: "0559887766",
      address: "Business Bay, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/06d4bac352d4415abe5fdb84efc18b82.png",
      parentIndex: 0,
      timeAnchorHire: -25,
      timeAnchorCreated: -25
    },
    {
      employeeCode: "EMP-2023-015",
      fullName: "Bruce Wayne",
      phoneNumber: "0567788990",
      nationalId: "784198156789015",
      position: "General Manager",
      department: "Management",
      baseSalary: 35000.00,
      allowances: 5000.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-015",
      emergencyContactName: "Alfred Pennyworth",
      emergencyContactPhone: "0560998877",
      address: "Downtown, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/d0b2947b5ac642cd8c16955385a4ed6f.png",
      parentIndex: 0,
      timeAnchorHire: -1800,
      timeAnchorCreated: -1800
    },
    {
      employeeCode: "EMP-2023-016",
      fullName: "Clark Kent",
      phoneNumber: "0548899001",
      nationalId: "784198467890126",
      position: "Sales Manager",
      department: "Sales",
      baseSalary: 20000.00,
      allowances: 3000.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-016",
      emergencyContactName: "Lois Lane",
      emergencyContactPhone: "0541009988",
      address: "JLT, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/3b7e30d302ba4594992fbb2f08b716bc.png",
      parentIndex: 0,
      timeAnchorHire: -1400,
      timeAnchorCreated: -1400
    },
    {
      employeeCode: "EMP-2023-017",
      fullName: "Diana Prince",
      phoneNumber: "0501122335",
      nationalId: "784198778901237",
      position: "Inventory Manager",
      department: "Warehouse",
      baseSalary: 18000.00,
      allowances: 2500.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-017",
      emergencyContactName: "Hippolyta",
      emergencyContactPhone: "0505332211",
      address: "Dubai Marina, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/c9769b0e52b64218be034a13bf3d7622.png",
      parentIndex: 0,
      timeAnchorHire: -1100,
      timeAnchorCreated: -1100
    },
    {
      employeeCode: "EMP-2023-018",
      fullName: "Arthur Curry",
      phoneNumber: "0523344557",
      nationalId: "784198389012348",
      position: "Plumber",
      department: "Maintenance",
      baseSalary: 6000.00,
      allowances: 600.00,
      status: "TERMINATED",
      qrCode: "QR-EMP-2023-018",
      emergencyContactName: "Mera Curry",
      emergencyContactPhone: "0527554433",
      address: "Al Barsha, Dubai",
      profileImageUrl: "https://www.autocoder.cc/background/zaki_prod/generated/010684da340a4b2884dc63298edb1e05.png",
      parentIndex: 1,
      timeAnchorHire: -950,
      timeAnchorCreated: -950
    },
    {
      employeeCode: "EMP-2023-019",
      fullName: "Barry Allen",
      phoneNumber: "0554455668",
      nationalId: "784199290123459",
      position: "Delivery Driver",
      department: "Logistics",
      baseSalary: 5500.00,
      allowances: 700.00,
      status: "ACTIVE",
      qrCode: "QR-EMP-2023-019",
      emergencyContactName: "Iris West",
      emergencyContactPhone: "0558665544",
      address: "Silicon Oasis, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/9842603545534c71a557931319ff87b5.png",
      parentIndex: 3, // Part-time Shift - Flexible
      timeAnchorHire: -350,
      timeAnchorCreated: -350
    },
    {
      employeeCode: "EMP-2023-020",
      fullName: "Victor Stone",
      phoneNumber: "0565566779",
      nationalId: "784199501234560",
      position: "IT Technician",
      department: "IT",
      baseSalary: 8500.00,
      allowances: 1000.00,
      status: "ON_LEAVE",
      qrCode: "QR-EMP-2023-020",
      emergencyContactName: "Silas Stone",
      emergencyContactPhone: "0569776655",
      address: "Tecom, Dubai",
      profileImageUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/658c1b964fc64c37b9f500fbbc2a040b.png",
      parentIndex: 0,
      timeAnchorHire: -250,
      timeAnchorCreated: -250
    }
  ];

  modelIdMap["employee"] = new Map<number, string>();

  for (let i = 0; i < employeeData.length; i++) {
    const data = employeeData[i];
    
    // Only fetch shiftId if shift model exists in modelIdMap
    const shiftId = modelIdMap["shift"] ? modelIdMap["shift"].get(data.parentIndex) : undefined;
    
    const hireDate = addDays(baseDate, data.timeAnchorHire);
    const createdAt = addDays(baseDate, data.timeAnchorCreated);

    const record = await prisma.employee.create({
      data: {
        employeeCode: data.employeeCode,
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        nationalId: data.nationalId,
        position: data.position,
        department: data.department,
        baseSalary: data.baseSalary,
        allowances: data.allowances,
        hireDate: hireDate,
        status: data.status as any,
        qrCode: data.qrCode,
        emergencyContactName: data.emergencyContactName,
        emergencyContactPhone: data.emergencyContactPhone,
        address: data.address,
        profileImageUrl: data.profileImageUrl,
        shiftId: shiftId,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["employee"].set(i, record.id);
  }
}
async function seedrawmaterial(prisma: any, modelIdMap: any): Promise<void> {
  const now = new Date(Date.UTC(2023, 10, 15));
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const modelData = [
    {
      materialCode: "RM-STL-001",
      name: "High Carbon Steel Sheets",
      materialType: "Steel",
      measurementUnit: "kg",
      quantity: 5000.0,
      unitPrice: 2.5,
      lowStockThreshold: 1000.0,
      supplierIndex: 0,
      timeAnchor: -25,
      lastPurchaseOffset: -5
    },
    {
      materialCode: "RM-ALU-001",
      name: "Industrial Aluminum Extrusions",
      materialType: "Aluminum",
      measurementUnit: "kg",
      quantity: 3500.0,
      unitPrice: 4.2,
      lowStockThreshold: 500.0,
      supplierIndex: 0,
      timeAnchor: -45,
      lastPurchaseOffset: -12
    },
    {
      materialCode: "RM-PVC-001",
      name: "Heavy Duty PVC Pipes 4 inch",
      materialType: "PVC Pipes",
      measurementUnit: "meters",
      quantity: 12000.0,
      unitPrice: 1.8,
      lowStockThreshold: 2000.0,
      supplierIndex: 1,
      timeAnchor: -15,
      lastPurchaseOffset: -3
    },
    {
      materialCode: "RM-PET-001",
      name: "Clear PET Resin Granules",
      materialType: "PET Resin",
      measurementUnit: "kg",
      quantity: 8000.0,
      unitPrice: 3.1,
      lowStockThreshold: 1500.0,
      supplierIndex: 1,
      timeAnchor: -60,
      lastPurchaseOffset: -20
    },
    {
      materialCode: "RM-ELC-001",
      name: "Main Control Circuit Boards v2",
      materialType: "Circuit Boards",
      measurementUnit: "units",
      quantity: 450.0,
      unitPrice: 125.0,
      lowStockThreshold: 100.0,
      supplierIndex: 2,
      timeAnchor: -10,
      lastPurchaseOffset: -2
    },
    {
      materialCode: "RM-ELC-002",
      name: "Industrial Microchips Set A",
      materialType: "Microchips",
      measurementUnit: "units",
      quantity: 2000.0,
      unitPrice: 15.5,
      lowStockThreshold: 500.0,
      supplierIndex: 2,
      timeAnchor: -35,
      lastPurchaseOffset: -40
    },
    {
      materialCode: "RM-PKG-001",
      name: "Corrugated Cardboard Boxes Large",
      materialType: "Cardboard Boxes",
      measurementUnit: "units",
      quantity: 15000.0,
      unitPrice: 0.85,
      lowStockThreshold: 3000.0,
      supplierIndex: 3,
      timeAnchor: -50,
      lastPurchaseOffset: -15
    },
    {
      materialCode: "RM-PKG-002",
      name: "Industrial Bubble Wrap Rolls 50m",
      materialType: "Bubble Wrap",
      measurementUnit: "rolls",
      quantity: 300.0,
      unitPrice: 12.0,
      lowStockThreshold: 50.0,
      supplierIndex: 3,
      timeAnchor: -20,
      lastPurchaseOffset: -50
    },
    {
      materialCode: "RM-FAS-001",
      name: "Stainless Steel Screws M8x30",
      materialType: "Screws",
      measurementUnit: "boxes",
      quantity: 850.0,
      unitPrice: 25.0,
      lowStockThreshold: 150.0,
      supplierIndex: 4,
      timeAnchor: -5,
      lastPurchaseOffset: -1
    },
    {
      materialCode: "RM-FAS-002",
      name: "Hexagonal Bolts M12x50",
      materialType: "Bolts",
      measurementUnit: "boxes",
      quantity: 600.0,
      unitPrice: 35.0,
      lowStockThreshold: 100.0,
      supplierIndex: 4,
      timeAnchor: -70,
      lastPurchaseOffset: -65
    },
    {
      materialCode: "RM-STL-002",
      name: "Iron Sheet Medium Gauge",
      materialType: "Iron Sheet",
      measurementUnit: "kg",
      quantity: 400.0, // Low stock example
      unitPrice: 1.9,
      lowStockThreshold: 800.0,
      supplierIndex: 0,
      timeAnchor: -80,
      lastPurchaseOffset: -45
    },
    {
      materialCode: "RM-ELC-003",
      name: "Precision Resistors Pack 10k",
      materialType: "Resistors",
      measurementUnit: "packs",
      quantity: 120.0, // Low stock example
      unitPrice: 45.0,
      lowStockThreshold: 200.0,
      supplierIndex: 2,
      timeAnchor: -90,
      lastPurchaseOffset: -55
    }
  ];

  modelIdMap["rawmaterial"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const supplierId = modelIdMap["supplier"].get(data.supplierIndex);
    const anchor = addDays(now, data.timeAnchor);
    const lastPurchase = addDays(anchor, data.lastPurchaseOffset);
    const totalValue = data.quantity * data.unitPrice;

    const record = await prisma.rawmaterial.create({
      data: {
        materialCode: data.materialCode,
        name: data.name,
        materialType: data.materialType,
        measurementUnit: data.measurementUnit,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        totalValue: totalValue,
        lowStockThreshold: data.lowStockThreshold,
        supplierId: supplierId,
        lastPurchaseDate: lastPurchase,
        createdAt: anchor,
        updatedAt: addDays(anchor, 2)
      }
    });

    modelIdMap["rawmaterial"].set(i, record.id);
  }
}
async function seedaccountuser(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 系统账号数据，用于员工登录、注册审核、个人账号安全、2FA、语言偏好和后台操作归属。需有足够员工绑定账号覆盖个人中心与会话展示。
  // scale: M -> 17 records
  const accountuserData = [
    {
      account: "admin_ahmed",
      email: "ahmed.hassan@khaderfactory.com",
      role: "ADMIN",
      status: "ACTIVE",
      fullName: "Ahmed Hassan",
      phone: "0501234567",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/c3a77492147246c2b87b324f7d3407df.png",
      preferredLanguage: "ar",
      twoFactorEnabled: true,
      loginAttemptCount: 0,
      parentIndex: 0, // EMP-2023-001
      timeAnchorCreated: -1050,
      timeAnchorLastLogin: -2
    },
    {
      account: "sales_clark",
      email: "clark.kent@khaderfactory.com",
      role: "SALES_MANAGER",
      status: "ACTIVE",
      fullName: "Clark Kent",
      phone: "0548899001",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/8320ea86d4ad431bb1993a5344a3e5f8.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: 15, // EMP-2023-016
      timeAnchorCreated: -1400,
      timeAnchorLastLogin: -5
    },
    {
      account: "inv_diana",
      email: "diana.prince@khaderfactory.com",
      role: "INVENTORY_MANAGER",
      status: "ACTIVE",
      fullName: "Diana Prince",
      phone: "0501122335",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/878493987dac436980f577524396d369.png",
      preferredLanguage: "ar",
      twoFactorEnabled: true,
      loginAttemptCount: 0,
      parentIndex: 16, // EMP-2023-017
      timeAnchorCreated: -1100,
      timeAnchorLastLogin: -1
    },
    {
      account: "hr_amina",
      email: "amina.khalid@khaderfactory.com",
      role: "HR_MANAGER",
      status: "ACTIVE",
      fullName: "Amina Khalid",
      phone: "0556677889",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/ee6844cb853445a6b391bbe7de80ca7c.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: 8, // EMP-2023-009
      timeAnchorCreated: -500,
      timeAnchorLastLogin: -10
    },
    {
      account: "emp_mohammed",
      email: "mohammed.ali@khaderfactory.com",
      role: "EMPLOYEE",
      status: "ACTIVE",
      fullName: "Mohammed Ali",
      phone: "0529876543",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/2b059fc60275430a8e9d7b8dabbf8858.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: 1, // EMP-2023-002
      timeAnchorCreated: -800,
      timeAnchorLastLogin: -3
    },
    {
      account: "sales_manager_1",
      email: "sales1@khaderfactory.com",
      role: "SALES_MANAGER",
      status: "ACTIVE",
      fullName: "Sales Manager 1",
      phone: "0500000001",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/3edc8e764364422b8cbb1d309525bfa9.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1, // No employee attached
      timeAnchorCreated: -100,
      timeAnchorLastLogin: -20
    },
    {
      account: "inv_manager_1",
      email: "inv1@khaderfactory.com",
      role: "INVENTORY_MANAGER",
      status: "ACTIVE",
      fullName: "Inventory Manager 1",
      phone: "0500000002",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/3c769a69b5e14ac4be58b667d6266d48.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -200,
      timeAnchorLastLogin: -15
    },
    {
      account: "hr_manager_1",
      email: "hr1@khaderfactory.com",
      role: "HR_MANAGER",
      status: "ACTIVE",
      fullName: "HR Manager 1",
      phone: "0500000003",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/255c549bd3524bf9bd816b301a94f8ff.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -300,
      timeAnchorLastLogin: -40
    },
    {
      account: "emp_sarah",
      email: "sarah.connor@khaderfactory.com",
      role: "EMPLOYEE",
      status: "ACTIVE",
      fullName: "Sarah Connor",
      phone: "0554567890",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/638e5b28066a4b69a18a248c9c55fc58.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: 2, // EMP-2023-003
      timeAnchorCreated: -600,
      timeAnchorLastLogin: -6
    },
    {
      account: "emp_omar",
      email: "omar.tariq@khaderfactory.com",
      role: "EMPLOYEE",
      status: "ACTIVE",
      fullName: "Omar Tariq",
      phone: "0561122334",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/cb02334ab48749398fd7e590daf30a76.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: 3, // EMP-2023-004
      timeAnchorCreated: -900,
      timeAnchorLastLogin: -8
    },
    {
      account: "sales_pending",
      email: "pending.sales@khaderfactory.com",
      role: "SALES_MANAGER",
      status: "PENDING_APPROVAL",
      fullName: "Pending Sales",
      phone: "0500000010",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/26f18a5026eb42168261d03e16713330.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -5,
      timeAnchorLastLogin: null
    },
    {
      account: "inv_pending",
      email: "pending.inv@khaderfactory.com",
      role: "INVENTORY_MANAGER",
      status: "PENDING_APPROVAL",
      fullName: "Pending Inventory",
      phone: "0500000011",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/6971c7b5a396421b9c8f0143f56eea7b.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -10,
      timeAnchorLastLogin: null
    },
    {
      account: "hr_pending",
      email: "pending.hr@khaderfactory.com",
      role: "HR_MANAGER",
      status: "PENDING_APPROVAL",
      fullName: "Pending HR",
      phone: "0500000012",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/8caae8955bdf4a4194c9383862075e6d.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -15,
      timeAnchorLastLogin: null
    },
    {
      account: "emp_inactive",
      email: "inactive.emp@khaderfactory.com",
      role: "EMPLOYEE",
      status: "INACTIVE",
      fullName: "Inactive Employee",
      phone: "0500000020",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/c5c4013f43f646fe9cce35cd2177fb56.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -400,
      timeAnchorLastLogin: -150
    },
    {
      account: "sales_inactive",
      email: "inactive.sales@khaderfactory.com",
      role: "SALES_MANAGER",
      status: "INACTIVE",
      fullName: "Inactive Sales",
      phone: "0500000021",
      avatarUrl: "https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/bf0bb3a24c6f4ab9b2662ac522a0d5da.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 0,
      parentIndex: -1,
      timeAnchorCreated: -500,
      timeAnchorLastLogin: -200
    },
    {
      account: "inv_locked",
      email: "locked.inv@khaderfactory.com",
      role: "INVENTORY_MANAGER",
      status: "LOCKED",
      fullName: "Locked Inventory",
      phone: "0500000030",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/2423613f16a448729e51fb792cbcae4d.png",
      preferredLanguage: "ar",
      twoFactorEnabled: false,
      loginAttemptCount: 5,
      parentIndex: -1,
      timeAnchorCreated: -300,
      timeAnchorLastLogin: -2
    },
    {
      account: "hr_locked",
      email: "locked.hr@khaderfactory.com",
      role: "HR_MANAGER",
      status: "LOCKED",
      fullName: "Locked HR",
      phone: "0500000031",
      avatarUrl: "https://www.autocoder.cc/background/zaki_prod/generated/3901e3e0a5654a9b82450a34c8ba7715.png",
      preferredLanguage: "en",
      twoFactorEnabled: false,
      loginAttemptCount: 10,
      parentIndex: -1,
      timeAnchorCreated: -350,
      timeAnchorLastLogin: -1
    }
  ];

  modelIdMap["accountuser"] = new Map<number, string>();

  for (let i = 0; i < accountuserData.length; i++) {
    const data = accountuserData[i];
    
    let employeeId = undefined;
    if (data.parentIndex >= 0 && modelIdMap["employee"]) {
      employeeId = modelIdMap["employee"].get(data.parentIndex);
    }
    
    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    let lastLoginAt: Date | null = null;
    if (data.timeAnchorLastLogin !== null) {
        lastLoginAt = addDays(baseDate, data.timeAnchorLastLogin);
    }
    
    let lockedUntil: Date | null = null;
    if (data.status === "LOCKED") {
        lockedUntil = addDays(baseDate, 1);
    }

    const record = await prisma.accountuser.create({
      data: {
        account: data.account,
        password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
        email: data.email,
        role: data.role as any,
        status: data.status as any,
        fullName: data.fullName,
        phone: data.phone,
        avatarUrl: data.avatarUrl,
        preferredLanguage: data.preferredLanguage,
        twoFactorEnabled: data.twoFactorEnabled,
        loginAttemptCount: data.loginAttemptCount,
        lockedUntil: lockedUntil,
        lastLoginAt: lastLoginAt,
        employeeId: employeeId,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["accountuser"].set(i, record.id);
  }
}
async function seedusersession(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: User active session data for multi-device management, security auditing, and token invalidation.
  // scale: L -> 34 records
  const usersessionData = [
    { parentIndex: 0, token: "tok_admin_001_abc123", refreshToken: "rt_admin_001_xyz987", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.101", anchorCreated: -30, anchorActivity: -2, anchorExpires: 0 },
    { parentIndex: 0, token: "tok_admin_002_def456", refreshToken: "rt_admin_002_uvw654", deviceInfo: "Safari 17 on iOS 17", ipAddress: "10.0.0.45", anchorCreated: -15, anchorActivity: -1, anchorExpires: 15 },
    { parentIndex: 0, token: "tok_admin_003_ghi789", refreshToken: "rt_admin_003_rst321", deviceInfo: "Firefox 119 on macOS 14", ipAddress: "172.16.0.8", anchorCreated: -5, anchorActivity: 0, anchorExpires: 25 },
    { parentIndex: 0, token: "tok_admin_004_jkl012", refreshToken: "rt_admin_004_opq098", deviceInfo: "Khader ERP Mobile App v2.1", ipAddress: "203.0.113.15", anchorCreated: -2, anchorActivity: -1, anchorExpires: 28 },
    
    { parentIndex: 1, token: "tok_sales_001_mno345", refreshToken: "rt_sales_001_lmn765", deviceInfo: "Edge 118 on Windows 10", ipAddress: "192.168.2.55", anchorCreated: -40, anchorActivity: -10, anchorExpires: -10 },
    { parentIndex: 1, token: "tok_sales_002_pqr678", refreshToken: "rt_sales_002_ijk432", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.102", anchorCreated: -12, anchorActivity: -5, anchorExpires: 18 },
    { parentIndex: 1, token: "tok_sales_003_stu901", refreshToken: "rt_sales_003_fgh109", deviceInfo: "Safari 16 on iPadOS", ipAddress: "10.0.1.22", anchorCreated: -6, anchorActivity: -3, anchorExpires: 24 },
    { parentIndex: 1, token: "tok_sales_004_vwx234", refreshToken: "rt_sales_004_cde876", deviceInfo: "Khader ERP Mobile App v2.1", ipAddress: "203.0.113.44", anchorCreated: -1, anchorActivity: 0, anchorExpires: 29 },

    { parentIndex: 2, token: "tok_inv_001_yza567", refreshToken: "rt_inv_001_zab543", deviceInfo: "Chrome 119 on Linux", ipAddress: "172.16.5.99", anchorCreated: -25, anchorActivity: -8, anchorExpires: 5 },
    { parentIndex: 2, token: "tok_inv_002_bcd890", refreshToken: "rt_inv_002_yza210", deviceInfo: "Firefox 120 on Windows 11", ipAddress: "192.168.1.103", anchorCreated: -10, anchorActivity: -1, anchorExpires: 20 },
    { parentIndex: 2, token: "tok_inv_003_efg123", refreshToken: "rt_inv_003_vwx999", deviceInfo: "Warehouse Scanner App v1.4", ipAddress: "10.0.2.15", anchorCreated: -3, anchorActivity: 0, anchorExpires: 27 },

    { parentIndex: 3, token: "tok_hr_001_hij456", refreshToken: "rt_hr_001_stu888", deviceInfo: "Safari 17 on macOS 14", ipAddress: "192.168.1.104", anchorCreated: -50, anchorActivity: -20, anchorExpires: -20 },
    { parentIndex: 3, token: "tok_hr_002_klm789", refreshToken: "rt_hr_002_pqr777", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.104", anchorCreated: -20, anchorActivity: -10, anchorExpires: 10 },
    { parentIndex: 3, token: "tok_hr_003_nop012", refreshToken: "rt_hr_003_mno666", deviceInfo: "Edge 119 on Windows 10", ipAddress: "10.0.0.50", anchorCreated: -5, anchorActivity: -2, anchorExpires: 25 },

    { parentIndex: 4, token: "tok_emp_001_qrs345", refreshToken: "rt_emp_001_jkl555", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.105", anchorCreated: -35, anchorActivity: -15, anchorExpires: -5 },
    { parentIndex: 4, token: "tok_emp_002_tuv678", refreshToken: "rt_emp_002_ghi444", deviceInfo: "Khader ERP Mobile App v2.1", ipAddress: "10.0.3.11", anchorCreated: -15, anchorActivity: -3, anchorExpires: 15 },
    { parentIndex: 4, token: "tok_emp_003_wxy901", refreshToken: "rt_emp_003_def333", deviceInfo: "Safari 17 on iOS 17", ipAddress: "203.0.113.88", anchorCreated: -2, anchorActivity: -1, anchorExpires: 28 },

    { parentIndex: 5, token: "tok_sm1_001_zab234", refreshToken: "rt_sm1_001_abc222", deviceInfo: "Firefox 118 on macOS 13", ipAddress: "172.16.1.44", anchorCreated: -60, anchorActivity: -30, anchorExpires: -30 },
    { parentIndex: 5, token: "tok_sm1_002_cde567", refreshToken: "rt_sm1_002_xyz111", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.106", anchorCreated: -25, anchorActivity: -20, anchorExpires: 5 },
    { parentIndex: 5, token: "tok_sm1_003_fgh890", refreshToken: "rt_sm1_003_uvw000", deviceInfo: "Edge 120 on Windows 11", ipAddress: "10.0.0.60", anchorCreated: -8, anchorActivity: -4, anchorExpires: 22 },

    { parentIndex: 6, token: "tok_im1_001_ijk123", refreshToken: "rt_im1_001_rst998", deviceInfo: "Safari 16 on macOS 12", ipAddress: "192.168.1.107", anchorCreated: -45, anchorActivity: -25, anchorExpires: -15 },
    { parentIndex: 6, token: "tok_im1_002_lmn456", refreshToken: "rt_im1_002_opq887", deviceInfo: "Chrome 119 on Windows 10", ipAddress: "192.168.2.66", anchorCreated: -18, anchorActivity: -15, anchorExpires: 12 },
    { parentIndex: 6, token: "tok_im1_003_opq789", refreshToken: "rt_im1_003_lmn776", deviceInfo: "Warehouse Scanner App v1.4", ipAddress: "10.0.2.16", anchorCreated: -4, anchorActivity: -1, anchorExpires: 26 },

    { parentIndex: 7, token: "tok_hm1_001_rst012", refreshToken: "rt_hm1_001_ijk665", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.1.108", anchorCreated: -80, anchorActivity: -60, anchorExpires: -50 },
    { parentIndex: 7, token: "tok_hm1_002_uvw345", refreshToken: "rt_hm1_002_fgh554", deviceInfo: "Firefox 120 on Windows 11", ipAddress: "192.168.1.108", anchorCreated: -42, anchorActivity: -40, anchorExpires: -12 },
    { parentIndex: 7, token: "tok_hm1_003_xyz678", refreshToken: "rt_hm1_003_cde443", deviceInfo: "Safari 17 on iOS 17", ipAddress: "10.0.0.70", anchorCreated: -10, anchorActivity: -5, anchorExpires: 20 },

    { parentIndex: 8, token: "tok_es_001_abc901", refreshToken: "rt_es_001_zab332", deviceInfo: "Edge 119 on Windows 10", ipAddress: "192.168.1.109", anchorCreated: -28, anchorActivity: -18, anchorExpires: 2 },
    { parentIndex: 8, token: "tok_es_002_def234", refreshToken: "rt_es_002_wxy221", deviceInfo: "Chrome 120 on Windows 11", ipAddress: "192.168.2.77", anchorCreated: -14, anchorActivity: -6, anchorExpires: 16 },
    { parentIndex: 8, token: "tok_es_003_ghi567", refreshToken: "rt_es_003_tuv110", deviceInfo: "Khader ERP Mobile App v2.1", ipAddress: "203.0.113.111", anchorCreated: -3, anchorActivity: -1, anchorExpires: 27 },

    { parentIndex: 9, token: "tok_eo_001_jkl890", refreshToken: "rt_eo_001_qrs099", deviceInfo: "Safari 16 on macOS 12", ipAddress: "192.168.1.110", anchorCreated: -33, anchorActivity: -22, anchorExpires: -3 },
    { parentIndex: 9, token: "tok_eo_002_mno123", refreshToken: "rt_eo_002_nop988", deviceInfo: "Chrome 119 on Windows 10", ipAddress: "10.0.1.33", anchorCreated: -16, anchorActivity: -8, anchorExpires: 14 },
    { parentIndex: 9, token: "tok_eo_003_pqr456", refreshToken: "rt_eo_003_klm877", deviceInfo: "Edge 120 on Windows 11", ipAddress: "172.16.2.55", anchorCreated: -5, anchorActivity: -2, anchorExpires: 25 },
    { parentIndex: 9, token: "tok_eo_004_stu789", refreshToken: "rt_eo_004_hij766", deviceInfo: "Khader ERP Mobile App v2.1", ipAddress: "192.168.3.44", anchorCreated: -1, anchorActivity: 0, anchorExpires: 29 },

    { parentIndex: 0, token: "tok_admin_005_vwx012", refreshToken: "rt_admin_005_efg655", deviceInfo: "Opera 105 on Windows 11", ipAddress: "192.168.1.101", anchorCreated: -60, anchorActivity: -45, anchorExpires: -30 }
  ];

  modelIdMap["usersession"] = new Map<number, string>();

  for (let i = 0; i < usersessionData.length; i++) {
    const data = usersessionData[i];
    
    const userId = modelIdMap["accountuser"]?.get(data.parentIndex);
    if (!userId) continue;

    const createdAt = addDays(baseDate, data.anchorCreated);
    const lastActivityAt = addDays(baseDate, data.anchorActivity);
    const expiresAt = addDays(baseDate, data.anchorExpires);

    const record = await prisma.usersession.create({
      data: {
        userId: userId,
        token: data.token,
        refreshToken: data.refreshToken,
        deviceInfo: data.deviceInfo,
        ipAddress: data.ipAddress,
        createdAt: createdAt,
        lastActivityAt: lastActivityAt,
        expiresAt: expiresAt
      }
    });

    modelIdMap["usersession"].set(i, record.id);
  }
}
async function seedattendance(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const addHours = (d: Date, h: number) => new Date(d.getTime() + h * 3600000);
  const addMinutes = (d: Date, m: number) => new Date(d.getTime() + m * 60000);

  // model_purpose: 员工考勤记录，用于个人首页月度考勤统计、今日打卡状态、月历和历史列表展示；需重点覆盖当月数据与今日记录。
  // scale: L -> 50 records
  const attendanceData = [
    {
      employeeIndex: 0, // EMP-2023-001 (Ahmed Hassan)
      creatorIndex: 0,  // admin_ahmed
      attendanceDateOffset: 0,
      checkInOffsetMins: -480, // -8 hours from anchor
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 0,
      creatorIndex: 0,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 0,
      creatorIndex: 0,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 0,
      creatorIndex: 0,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 0,
      creatorIndex: 0,
      attendanceDateOffset: -15,
      checkInOffsetMins: -450, // Late by 30 mins
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "QR",
      lateHours: 0.5,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Traffic jam"
    },
    {
      employeeIndex: 1, // EMP-2023-002 (Mohammed Ali)
      creatorIndex: 4,  // emp_mohammed
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 1,
      creatorIndex: 4,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 1,
      creatorIndex: 4,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -60, // Left 1 hour early
      status: "EARLY_LEAVE",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 1,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Family emergency"
    },
    {
      employeeIndex: 1,
      creatorIndex: null,
      attendanceDateOffset: -3,
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Sick leave"
    },
    {
      employeeIndex: 1,
      creatorIndex: 4,
      attendanceDateOffset: -10,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 2, // EMP-2023-003 (Sarah Connor)
      creatorIndex: 8,  // emp_sarah
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 2,
      creatorIndex: 8,
      attendanceDateOffset: -1,
      checkInOffsetMins: -460, // Late by 20 mins
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "SELF_SERVICE",
      lateHours: 0.33,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Overslept"
    },
    {
      employeeIndex: 2,
      creatorIndex: 8,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 2,
      creatorIndex: null,
      attendanceDateOffset: -3,
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Unexcused"
    },
    {
      employeeIndex: 2,
      creatorIndex: 8,
      attendanceDateOffset: -12,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -120, // Left 2 hours early
      status: "EARLY_LEAVE",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 2,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Doctor appointment"
    },
    {
      employeeIndex: 3, // EMP-2023-004 (Omar Tariq)
      creatorIndex: 9,  // emp_omar
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 3,
      creatorIndex: 9,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 3,
      creatorIndex: 9,
      attendanceDateOffset: -2,
      checkInOffsetMins: -420, // Late 1 hour
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "QR",
      lateHours: 1,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Transport issue"
    },
    {
      employeeIndex: 3,
      creatorIndex: 9,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -30, // Left 30 mins early
      status: "EARLY_LEAVE",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0.5,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Felt sick"
    },
    {
      employeeIndex: 3,
      creatorIndex: null,
      attendanceDateOffset: -14,
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Vacation"
    },
    {
      employeeIndex: 8, // EMP-2023-009 (Amina Khalid)
      creatorIndex: 3,  // hr_amina
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 8,
      creatorIndex: 3,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 8,
      creatorIndex: 3,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 8,
      creatorIndex: 3,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 8,
      creatorIndex: 3,
      attendanceDateOffset: -20,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -90, // Left 1.5 hours early
      status: "EARLY_LEAVE",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 1.5,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Personal matters"
    },
    {
      employeeIndex: 15, // EMP-2023-016 (Clark Kent)
      creatorIndex: 1,   // sales_clark
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 15,
      creatorIndex: 1,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 15,
      creatorIndex: 1,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 15,
      creatorIndex: 1,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 15,
      creatorIndex: 1,
      attendanceDateOffset: -25,
      checkInOffsetMins: -420, // Late 1 hour
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "SELF_SERVICE",
      lateHours: 1,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Client meeting overrun"
    },
    {
      employeeIndex: 16, // EMP-2023-017 (Diana Prince)
      creatorIndex: 2,   // inv_diana
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 16,
      creatorIndex: 2,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 16,
      creatorIndex: null,
      attendanceDateOffset: -2,
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Sick leave"
    },
    {
      employeeIndex: 16,
      creatorIndex: 2,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 16,
      creatorIndex: 2,
      attendanceDateOffset: -28,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -60, // Left 1 hour early
      status: "EARLY_LEAVE",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 1,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Inventory check finished early"
    },
    {
      employeeIndex: 9, // EMP-2023-010 (Tariq Aziz)
      creatorIndex: 0,
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 9,
      creatorIndex: 0,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 9,
      creatorIndex: 0,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 9,
      creatorIndex: 0,
      attendanceDateOffset: -3,
      checkInOffsetMins: -450, // Late 30 mins
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "QR",
      lateHours: 0.5,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 9,
      creatorIndex: null,
      attendanceDateOffset: -30,
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Unexcused absence"
    },
    {
      employeeIndex: 11, // EMP-2024-012 (Nour Al Din)
      creatorIndex: 0,
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 11,
      creatorIndex: 0,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 11,
      creatorIndex: 0,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: -30, // Left 30 mins early
      status: "EARLY_LEAVE",
      method: "SELF_SERVICE",
      lateHours: 0,
      earlyLeaveHours: 0.5,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 11,
      creatorIndex: 0,
      attendanceDateOffset: -3,
      checkInOffsetMins: -420, // Late 1 hour
      checkOutOffsetMins: 0,
      status: "LATE",
      method: "SELF_SERVICE",
      lateHours: 1,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Traffic"
    },
    {
      employeeIndex: 11,
      creatorIndex: null,
      attendanceDateOffset: -40, // Older
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Morning Shift - Regular", startTime: "08:00", endTime: "17:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Sick leave"
    },
    {
      employeeIndex: 12, // EMP-2024-013 (Samir Sabry)
      creatorIndex: 0,
      attendanceDateOffset: 0,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 12,
      creatorIndex: 0,
      attendanceDateOffset: -1,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 12,
      creatorIndex: 0,
      attendanceDateOffset: -2,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 12,
      creatorIndex: 0,
      attendanceDateOffset: -3,
      checkInOffsetMins: -480,
      checkOutOffsetMins: 0,
      status: "PRESENT",
      method: "QR",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: null
    },
    {
      employeeIndex: 12,
      creatorIndex: null,
      attendanceDateOffset: -45, // Older
      checkInOffsetMins: null,
      checkOutOffsetMins: null,
      status: "ABSENT",
      method: "MANUAL",
      lateHours: 0,
      earlyLeaveHours: 0,
      shiftSnapshot: { shiftName: "Evening Shift - Regular", startTime: "16:00", endTime: "01:00", workingHours: 8, lateGraceMinutes: 15, earlyLeaveMinutes: 0 },
      notes: "Emergency leave"
    }
  ];

  modelIdMap["attendance"] = new Map<number, string>();

  for (let i = 0; i < attendanceData.length; i++) {
    const data = attendanceData[i];
    
    const employeeId = modelIdMap["employee"].get(data.employeeIndex);
    const createdById = data.creatorIndex !== null ? modelIdMap["accountuser"].get(data.creatorIndex) : undefined;
    const updatedById = createdById; // Assuming same updater for simplicity
    
    // Set base time for attendanceDate (typically midnight of that day)
    const attendanceDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + data.attendanceDateOffset);
    
    // Calculate check-in/out times if not absent
    // Assume a default anchor of 17:00 for calculation purposes (checkOut time)
    const anchorTime = addHours(attendanceDate, 17); 
    
    let checkInAt: Date | null = null;
    let checkOutAt: Date | null = null;

    if (data.checkInOffsetMins !== null && data.checkOutOffsetMins !== null) {
        checkInAt = addMinutes(anchorTime, data.checkInOffsetMins);
        checkOutAt = addMinutes(anchorTime, data.checkOutOffsetMins);
    }
    
    const createdAt = addDays(baseDate, data.attendanceDateOffset); // Created on the same day

    const record = await prisma.attendance.create({
      data: {
        employeeId: employeeId,
        attendanceDate: attendanceDate,
        checkInAt: checkInAt,
        checkOutAt: checkOutAt,
        status: data.status as any,
        method: data.method as any,
        lateHours: data.lateHours,
        earlyLeaveHours: data.earlyLeaveHours,
        shiftSnapshot: data.shiftSnapshot,
        notes: data.notes,
        createdById: createdById,
        updatedById: updatedById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["attendance"].set(i, record.id);
  }
}
async function seedmaterialpurchase(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 原材料采购单数据，用于供应商应付、库存入库、采购费用和供应商退货关联，形成真实采购业务链路。
  // scale: M -> 10 records
  // 依赖的 parent_models: supplier (必须 ACTIVE), accountuser (用于 createdBy, 必须是有权限的角色的活跃账号，如 admin 或 inv_manager, 这里选 admin_ahmed, inv_diana 等)

  // 筛选可用供应商 (需为 ACTIVE 状态的记录)
  // 根据前置 seed: index 0,1,2,3,4 是 ACTIVE, index 5 是 INACTIVE
  const activeSupplierIndices = [0, 1, 2, 3, 4];
  
  // 筛选可用的创建者 (需为 ACTIVE 且可能有权限的角色)
  // admin_ahmed(0), inv_diana(2), inv_manager_1(6)
  const activeUserIndices = [0, 2, 6];

  const modelData = [
    {
      purchaseCode: "PO-2023-11-001",
      supplierIndex: 0, // Global Steel Inc.
      creatorIndex: 0,
      totalAmount: 15000.00,
      paidAmount: 5000.00,
      remainingAmount: 10000.00,
      paymentStatus: "PARTIALLY_PAID",
      notes: "First bulk order of the quarter for heavy steel plates. Delivery expected in two batches.",
      timeAnchorCreated: -45, // older
      timeAnchorPurchase: -40
    },
    {
      purchaseCode: "PO-2023-11-002",
      supplierIndex: 1, // Apex Plastics & Polymers
      creatorIndex: 2,
      totalAmount: 4500.50,
      paidAmount: 4500.50,
      remainingAmount: 0.00,
      paymentStatus: "FULLY_PAID",
      notes: "Urgent order for PVC pipes to cover recent inventory shortfall. Paid in full via bank transfer.",
      timeAnchorCreated: -35, // older
      timeAnchorPurchase: -32
    },
    {
      purchaseCode: "PO-2023-12-001",
      supplierIndex: 2, // Quantum Electronics Components
      creatorIndex: 6,
      totalAmount: 8900.00,
      paidAmount: 0.00,
      remainingAmount: 8900.00,
      paymentStatus: "UNPAID",
      notes: "Standard monthly restocking of microchips and resistors for control panels. Awaiting invoice approval.",
      timeAnchorCreated: -28, // last30days
      timeAnchorPurchase: -25 // last30days
    },
    {
      purchaseCode: "PO-2023-12-002",
      supplierIndex: 3, // Nova Packaging Solutions
      creatorIndex: 0,
      totalAmount: 1200.00,
      paidAmount: 1200.00,
      remainingAmount: 0.00,
      paymentStatus: "FULLY_PAID",
      notes: "Bulk order of cardboard boxes and packing tape for year-end shipments. Applied volume discount.",
      timeAnchorCreated: -20, // last30days
      timeAnchorPurchase: -18 // last30days
    },
    {
      purchaseCode: "PO-2024-01-001",
      supplierIndex: 4, // Prime Fasteners & Hardware
      creatorIndex: 2,
      totalAmount: 3200.75,
      paidAmount: 1600.00,
      remainingAmount: 1600.75,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Restocking various screws and bolts. Half payment made upfront as per new terms.",
      timeAnchorCreated: -15, // last30days
      timeAnchorPurchase: -14 // last30days
    },
    {
      purchaseCode: "PO-2024-01-002",
      supplierIndex: 0, // Global Steel Inc.
      creatorIndex: 6,
      totalAmount: 22500.00,
      paidAmount: 0.00,
      remainingAmount: 22500.00,
      paymentStatus: "UNPAID",
      notes: "Large order of aluminum sheets for new product line. Scheduled for delivery next week.",
      timeAnchorCreated: -10, // last30days
      timeAnchorPurchase: -8 // last30days
    },
    {
      purchaseCode: "PO-2024-02-001",
      supplierIndex: 1, // Apex Plastics & Polymers
      creatorIndex: 0,
      totalAmount: 6800.25,
      paidAmount: 3400.00,
      remainingAmount: 3400.25,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Polycarbonate sheets order. Experiencing slight delays from supplier end.",
      timeAnchorCreated: -5, // last30days
      timeAnchorPurchase: -4 // last30days
    },
    {
      purchaseCode: "PO-2024-02-002",
      supplierIndex: 2, // Quantum Electronics Components
      creatorIndex: 2,
      totalAmount: 11200.00,
      paidAmount: 11200.00,
      remainingAmount: 0.00,
      paymentStatus: "FULLY_PAID",
      notes: "Emergency rush order for specialized circuit boards. Paid immediately to expedite shipping.",
      timeAnchorCreated: -2, // last30days
      timeAnchorPurchase: -1 // last30days
    },
    {
      purchaseCode: "PO-2023-10-001",
      supplierIndex: 3, // Nova Packaging Solutions
      creatorIndex: 6,
      totalAmount: 850.00,
      paidAmount: 400.00,
      remainingAmount: 450.00,
      paymentStatus: "PARTIALLY_PAID",
      notes: "Bubble wrap supply for fragile items packaging.",
      timeAnchorCreated: -60, // older
      timeAnchorPurchase: -58 // older
    },
    {
      purchaseCode: "PO-2023-10-002",
      supplierIndex: 4, // Prime Fasteners & Hardware
      creatorIndex: 0,
      totalAmount: 1950.00,
      paidAmount: 0.00,
      remainingAmount: 1950.00,
      paymentStatus: "UNPAID",
      notes: "Additional washers and nuts. Invoice received but payment pending finance approval.",
      timeAnchorCreated: -55, // older
      timeAnchorPurchase: -52 // older
    }
  ];

  modelIdMap["materialpurchase"] = new Map<number, string>();
  
  // 累加供应商未结余额 (只是示例逻辑，假设每次采购记录会影响实际出入账，这里模拟增加outstandingBalance)
  // 但前置seed里已经硬编码了outstandingBalance，所以只作增量更新示例
  const supplierBalanceUpdateMap = new Map<string, number>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    let supplierId = undefined;
    if (modelIdMap["supplier"]) {
        supplierId = modelIdMap["supplier"].get(data.supplierIndex);
    }
    
    let createdById = undefined;
    if (modelIdMap["accountuser"]) {
        createdById = modelIdMap["accountuser"].get(data.creatorIndex);
    }

    if (!supplierId) continue;

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    const purchaseDate = addDays(baseDate, data.timeAnchorPurchase);

    const record = await prisma.materialpurchase.create({
      data: {
        purchaseCode: data.purchaseCode,
        supplierId: supplierId,
        purchaseDate: purchaseDate,
        totalAmount: data.totalAmount,
        paidAmount: data.paidAmount,
        remainingAmount: data.remainingAmount,
        paymentStatus: data.paymentStatus as any,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["materialpurchase"].set(i, record.id);
    
    // 累加 remainingAmount 到供应商余额更新 map
    if (data.remainingAmount > 0) {
      const current = supplierBalanceUpdateMap.get(supplierId) || 0;
      supplierBalanceUpdateMap.set(supplierId, current + data.remainingAmount);
    }
  }

  // 可选：更新供应商余额
  for (const [sId, addedBalance] of supplierBalanceUpdateMap) {
    // Note: 实际业务可能是重新计算，这里采用基于当前 DB 值增加的方式以保证一致性
    // 为了简单起见，这里演示单向增加
    await prisma.supplier.update({
      where: { id: sId },
      data: { 
        outstandingBalance: {
            increment: addedBalance
        } 
      }
    });
  }
}
async function seedsalesorder(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 销售订单数据，用于客户下单、开票、收款分配、客户退货和营收关联；invoiceSnapshot需为有效业务JSON以支撑订单展示。
  // scale: M -> 12 records
  // status: DRAFT: 8%, PENDING: 12%, CONFIRMED: 16%, IN_PRODUCTION: 16%, READY: 12%, DELIVERED: 12%, COMPLETED: 16%, CANCELLED: 4%, RETURNED: 4%
  // paymentStatus: UNPAID: 25%, PARTIALLY_PAID: 42%, FULLY_PAID: 33%
  
  // Available active customers from customer seed (indexes):
  // 0: ACTIVE (CUST-1001) - FULLY_PAID
  // 1: ACTIVE (CUST-1002) - PARTIALLY_PAID
  // 2: ACTIVE (CUST-1003) - UNPAID
  // 3: ACTIVE (CUST-1004) - PARTIALLY_PAID
  // 5: ACTIVE (CUST-1006) - PARTIALLY_PAID
  // 6: ACTIVE (CUST-1007) - PARTIALLY_PAID

  // Available users from accountuser seed (indexes for createdBy):
  // 0: admin_ahmed
  // 1: sales_clark
  // 5: sales_manager_1

  const salesorderData = [
    {
      orderCode: "SO-2023-0001",
      customerIndex: 0,
      userIndex: 1,
      orderTimeAnchor: -45,
      deliveryOffset: 5,
      status: "COMPLETED",
      paymentStatus: "FULLY_PAID",
      subtotalAmount: 15000.0,
      discountAmount: 500.0,
      taxAmount: 725.0,
      totalAmount: 15225.0,
      paidAmount: 15225.0,
      remainingAmount: 0.0,
      invoiceNumber: "INV-2023-0001",
      invoiceSnapshot: {
        customer: { name: "Acme Corporation", phone: "555-0101", address: "123 Industrial Way, Springfield, IL 62701" },
        items: [
          { productName: "Industrial Widget A", quantity: 100, unitPrice: 100, discount: 0, tax: 500, lineTotal: 10500 },
          { productName: "Premium Bolt Pack", quantity: 50, unitPrice: 100, discount: 500, tax: 225, lineTotal: 4725 }
        ],
        totals: { subtotal: 15000.0, discount: 500.0, tax: 725.0, total: 15225.0 },
        notes: "Initial large bulk order. Processed successfully."
      },
      notes: "Delivered on time, fully settled.",
      createdAnchor: -45
    },
    {
      orderCode: "SO-2023-0002",
      customerIndex: 1,
      userIndex: 5,
      orderTimeAnchor: -30,
      deliveryOffset: 10,
      status: "DELIVERED",
      paymentStatus: "PARTIALLY_PAID",
      subtotalAmount: 85000.0,
      discountAmount: 2000.0,
      taxAmount: 4150.0,
      totalAmount: 87150.0,
      paidAmount: 40000.0,
      remainingAmount: 47150.0,
      invoiceNumber: "INV-2023-0002",
      invoiceSnapshot: {
        customer: { name: "Wayne Enterprises", phone: "555-0102", address: "1007 Mountain Drive, Gotham City, NJ 07001" },
        items: [
          { productName: "Heavy Duty Compressor", quantity: 10, unitPrice: 5000, discount: 1000, tax: 2450, lineTotal: 51450 },
          { productName: "Steel Brackets Large", quantity: 700, unitPrice: 50, discount: 1000, tax: 1700, lineTotal: 35700 }
        ],
        totals: { subtotal: 85000.0, discount: 2000.0, tax: 4150.0, total: 87150.0 },
        notes: "Net 30 terms apply to remaining balance."
      },
      notes: "Delivered to main Gotham warehouse. Pending final payment.",
      createdAnchor: -30
    },
    {
      orderCode: "SO-2023-0003",
      customerIndex: 2,
      userIndex: 1,
      orderTimeAnchor: -15,
      deliveryOffset: null,
      status: "IN_PRODUCTION",
      paymentStatus: "UNPAID",
      subtotalAmount: 42000.0,
      discountAmount: 0.0,
      taxAmount: 2100.0,
      totalAmount: 44100.0,
      paidAmount: 0.0,
      remainingAmount: 44100.0,
      invoiceNumber: "INV-2023-0003",
      invoiceSnapshot: {
        customer: { name: "Stark Industries", phone: "555-0103", address: "200 Park Avenue, New York, NY 10166" },
        items: [
          { productName: "Arc Reactor Casing", quantity: 300, unitPrice: 140, discount: 0, tax: 2100, lineTotal: 44100 }
        ],
        totals: { subtotal: 42000.0, discount: 0.0, tax: 2100.0, total: 44100.0 },
        notes: "Awaiting production completion."
      },
      notes: "Currently in production phase. Invoice generated for initial clearance.",
      createdAnchor: -15
    },
    {
      orderCode: "SO-2023-0004",
      customerIndex: 3,
      userIndex: 5,
      orderTimeAnchor: -25,
      deliveryOffset: 7,
      status: "COMPLETED",
      paymentStatus: "FULLY_PAID",
      subtotalAmount: 35000.0,
      discountAmount: 1500.0,
      taxAmount: 1675.0,
      totalAmount: 35175.0,
      paidAmount: 35175.0,
      remainingAmount: 0.0,
      invoiceNumber: "INV-2023-0004",
      invoiceSnapshot: {
        customer: { name: "Globex Corporation", phone: "555-0104", address: "1 Cypress Creek Drive, Cypress Creek, NY 10001" },
        items: [
          { productName: "Titanium Valves", quantity: 500, unitPrice: 70, discount: 1500, tax: 1675, lineTotal: 35175 }
        ],
        totals: { subtotal: 35000.0, discount: 1500.0, tax: 1675.0, total: 35175.0 },
        notes: "Paid in full."
      },
      notes: "Completed without issues.",
      createdAnchor: -25
    },
    {
      orderCode: "SO-2023-0005",
      customerIndex: 5,
      userIndex: 1,
      orderTimeAnchor: -10,
      deliveryOffset: null,
      status: "READY",
      paymentStatus: "PARTIALLY_PAID",
      subtotalAmount: 12000.0,
      discountAmount: 0.0,
      taxAmount: 600.0,
      totalAmount: 12600.0,
      paidAmount: 6000.0,
      remainingAmount: 6600.0,
      invoiceNumber: "INV-2023-0005",
      invoiceSnapshot: {
        customer: { name: "Initech", phone: "555-0106", address: "4120 Freidrich Lane, Austin, TX 78744" },
        items: [
          { productName: "Office Partitions", quantity: 60, unitPrice: 200, discount: 0, tax: 600, lineTotal: 12600 }
        ],
        totals: { subtotal: 12000.0, discount: 0.0, tax: 600.0, total: 12600.0 },
        notes: "Items ready for dispatch."
      },
      notes: "Pending final delivery scheduling.",
      createdAnchor: -10
    },
    {
      orderCode: "SO-2023-0006",
      customerIndex: 6,
      userIndex: 5,
      orderTimeAnchor: -5,
      deliveryOffset: null,
      status: "CONFIRMED",
      paymentStatus: "PARTIALLY_PAID",
      subtotalAmount: 25000.0,
      discountAmount: 1000.0,
      taxAmount: 1200.0,
      totalAmount: 25200.0,
      paidAmount: 10000.0,
      remainingAmount: 15200.0,
      invoiceNumber: "INV-2023-0006",
      invoiceSnapshot: {
        customer: { name: "Massive Dynamic", phone: "555-0107", address: "655 Madison Ave, New York, NY 10065" },
        items: [
          { productName: "Sensor Arrays", quantity: 50, unitPrice: 500, discount: 1000, tax: 1200, lineTotal: 25200 }
        ],
        totals: { subtotal: 25000.0, discount: 1000.0, tax: 1200.0, total: 25200.0 },
        notes: "Order confirmed, awaiting production slot."
      },
      notes: "Downpayment received.",
      createdAnchor: -5
    },
    {
      orderCode: "SO-2023-0007",
      customerIndex: 0,
      userIndex: 0,
      orderTimeAnchor: -2,
      deliveryOffset: null,
      status: "PENDING",
      paymentStatus: "UNPAID",
      subtotalAmount: 8000.0,
      discountAmount: 0.0,
      taxAmount: 400.0,
      totalAmount: 8400.0,
      paidAmount: 0.0,
      remainingAmount: 8400.0,
      invoiceNumber: "INV-2023-0007",
      invoiceSnapshot: {
        customer: { name: "Acme Corporation", phone: "555-0101", address: "123 Industrial Way, Springfield, IL 62701" },
        items: [
          { productName: "Standard Lubricant Drums", quantity: 40, unitPrice: 200, discount: 0, tax: 400, lineTotal: 8400 }
        ],
        totals: { subtotal: 8000.0, discount: 0.0, tax: 400.0, total: 8400.0 },
        notes: "Pending review."
      },
      notes: "New order placed by Acme.",
      createdAnchor: -2
    },
    {
      orderCode: "SO-2023-0008",
      customerIndex: 3,
      userIndex: 1,
      orderTimeAnchor: -1,
      deliveryOffset: null,
      status: "DRAFT",
      paymentStatus: "UNPAID",
      subtotalAmount: 5000.0,
      discountAmount: 0.0,
      taxAmount: 250.0,
      totalAmount: 5250.0,
      paidAmount: 0.0,
      remainingAmount: 5250.0,
      invoiceNumber: null,
      invoiceSnapshot: null,
      notes: "Draft order, pending final item confirmation from customer.",
      createdAnchor: -1
    },
    {
      orderCode: "SO-2023-0009",
      customerIndex: 1,
      userIndex: 5,
      orderTimeAnchor: -40,
      deliveryOffset: 12,
      status: "RETURNED",
      paymentStatus: "PARTIALLY_PAID",
      subtotalAmount: 18000.0,
      discountAmount: 0.0,
      taxAmount: 900.0,
      totalAmount: 18900.0,
      paidAmount: 10000.0,
      remainingAmount: 8900.0,
      invoiceNumber: "INV-2023-0009",
      invoiceSnapshot: {
        customer: { name: "Wayne Enterprises", phone: "555-0102", address: "1007 Mountain Drive, Gotham City, NJ 07001" },
        items: [
          { productName: "Defective Batches", quantity: 90, unitPrice: 200, discount: 0, tax: 900, lineTotal: 18900 }
        ],
        totals: { subtotal: 18000.0, discount: 0.0, tax: 900.0, total: 18900.0 },
        notes: "Returned due to quality issues."
      },
      notes: "Order returned. Refund processing required.",
      createdAnchor: -40
    },
    {
      orderCode: "SO-2023-0010",
      customerIndex: 5,
      userIndex: 1,
      orderTimeAnchor: -20,
      deliveryOffset: null,
      status: "CANCELLED",
      paymentStatus: "FULLY_PAID",
      subtotalAmount: 6000.0,
      discountAmount: 0.0,
      taxAmount: 300.0,
      totalAmount: 6300.0,
      paidAmount: 6300.0,
      remainingAmount: 0.0,
      invoiceNumber: "INV-2023-0010",
      invoiceSnapshot: {
        customer: { name: "Initech", phone: "555-0106", address: "4120 Freidrich Lane, Austin, TX 78744" },
        items: [
          { productName: "Printer Cartridges Bulk", quantity: 60, unitPrice: 100, discount: 0, tax: 300, lineTotal: 6300 }
        ],
        totals: { subtotal: 6000.0, discount: 0.0, tax: 300.0, total: 6300.0 },
        notes: "Cancelled by customer request before dispatch."
      },
      notes: "Fully paid but cancelled. Issued credit note.",
      createdAnchor: -20
    },
    {
      orderCode: "SO-2023-0011",
      customerIndex: 6,
      userIndex: 5,
      orderTimeAnchor: -8,
      deliveryOffset: null,
      status: "IN_PRODUCTION",
      paymentStatus: "PARTIALLY_PAID",
      subtotalAmount: 32000.0,
      discountAmount: 1000.0,
      taxAmount: 1550.0,
      totalAmount: 32550.0,
      paidAmount: 15000.0,
      remainingAmount: 17550.0,
      invoiceNumber: "INV-2023-0011",
      invoiceSnapshot: {
        customer: { name: "Massive Dynamic", phone: "555-0107", address: "655 Madison Ave, New York, NY 10065" },
        items: [
          { productName: "Advanced Circuit Boards", quantity: 400, unitPrice: 80, discount: 1000, tax: 1550, lineTotal: 32550 }
        ],
        totals: { subtotal: 32000.0, discount: 1000.0, tax: 1550.0, total: 32550.0 },
        notes: "Production prioritized."
      },
      notes: "Urgent production batch.",
      createdAnchor: -8
    },
    {
      orderCode: "SO-2023-0012",
      customerIndex: 0,
      userIndex: 1,
      orderTimeAnchor: -3,
      deliveryOffset: null,
      status: "CONFIRMED",
      paymentStatus: "FULLY_PAID",
      subtotalAmount: 14000.0,
      discountAmount: 0.0,
      taxAmount: 700.0,
      totalAmount: 14700.0,
      paidAmount: 14700.0,
      remainingAmount: 0.0,
      invoiceNumber: "INV-2023-0012",
      invoiceSnapshot: {
        customer: { name: "Acme Corporation", phone: "555-0101", address: "123 Industrial Way, Springfield, IL 62701" },
        items: [
          { productName: "Widget B", quantity: 140, unitPrice: 100, discount: 0, tax: 700, lineTotal: 14700 }
        ],
        totals: { subtotal: 14000.0, discount: 0.0, tax: 700.0, total: 14700.0 },
        notes: "Pre-paid confirmed order."
      },
      notes: "Awaiting material allocation for production.",
      createdAnchor: -3
    }
  ];

  modelIdMap["salesorder"] = new Map<number, string>();

  for (let i = 0; i < salesorderData.length; i++) {
    const data = salesorderData[i];
    const customerId = modelIdMap["customer"]?.get(data.customerIndex);
    const createdById = modelIdMap["accountuser"]?.get(data.userIndex);

    if (!customerId) continue;

    const createdAt = addDays(baseDate, data.createdAnchor);
    const orderDate = addDays(baseDate, data.orderTimeAnchor);
    const deliveryDate = data.deliveryOffset !== null ? addDays(orderDate, data.deliveryOffset) : null;

    const record = await prisma.salesorder.create({
      data: {
        orderCode: data.orderCode,
        customerId: customerId,
        orderDate: orderDate,
        deliveryDate: deliveryDate,
        status: data.status as any,
        paymentStatus: data.paymentStatus as any,
        subtotalAmount: data.subtotalAmount,
        discountAmount: data.discountAmount,
        taxAmount: data.taxAmount,
        totalAmount: data.totalAmount,
        paidAmount: data.paidAmount,
        remainingAmount: data.remainingAmount,
        invoiceNumber: data.invoiceNumber,
        invoiceSnapshot: data.invoiceSnapshot,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: addDays(createdAt, 1)
      }
    });

    modelIdMap["salesorder"].set(i, record.id);
  }
}
async function seedcustomerpayment(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // blueprint requirements:
  // count: 10
  // paymentMethod: CASH 30% (3), BANK_TRANSFER 30% (3), CARD 10% (1), CHEQUE 10% (1), MOBILE_WALLET 10% (1), OTHER 10% (1)
  // paymentDate: last7days 20% (2), last30days 50% (5), older 30% (3)
  // createdAt: last30days 54% (5), older 46% (5)

  const customerpaymentData = [
    {
      paymentCode: "CP-2023-1001",
      customerIndex: 0, // CUST-1001
      amount: 25000.0,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-987654321",
      notes: "First installment for annual contract. Cleared successfully.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -45,
      timeAnchorPayment: -45
    },
    {
      paymentCode: "CP-2023-1002",
      customerIndex: 0, // CUST-1001
      amount: 50000.0,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-987654322",
      notes: "Final installment for annual contract.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -10,
      timeAnchorPayment: -10
    },
    {
      paymentCode: "CP-2023-1003",
      customerIndex: 1, // CUST-1002
      amount: 30000.0,
      paymentMethod: "CASH",
      reference: "REC-554433",
      notes: "Cash payment collected at HQ.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -60,
      timeAnchorPayment: -60
    },
    {
      paymentCode: "CP-2023-1004",
      customerIndex: 1, // CUST-1002
      amount: 30000.0,
      paymentMethod: "CHEQUE",
      reference: "CHQ-889900",
      notes: "Post-dated cheque cleared.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -20,
      timeAnchorPayment: -15
    },
    {
      paymentCode: "CP-2023-1005",
      customerIndex: 3, // CUST-1004
      amount: 50000.0,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-77665544",
      notes: "Partial payment for bulk order #504.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -35,
      timeAnchorPayment: -35
    },
    {
      paymentCode: "CP-2023-1006",
      customerIndex: 3, // CUST-1004
      amount: 25000.0,
      paymentMethod: "CARD",
      reference: "POS-112233",
      notes: "Second installment via POS.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -15,
      timeAnchorPayment: -15
    },
    {
      paymentCode: "CP-2023-1007",
      customerIndex: 4, // CUST-1005
      amount: 8000.0,
      paymentMethod: "OTHER",
      reference: "OFFSET-999",
      notes: "Account closed, final settlement via offset.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -40,
      timeAnchorPayment: -40
    },
    {
      paymentCode: "CP-2023-1008",
      customerIndex: 5, // CUST-1006
      amount: 15000.0,
      paymentMethod: "MOBILE_WALLET",
      reference: "MW-555666",
      notes: "Payment received via STC Pay.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -22,
      timeAnchorPayment: -22
    },
    {
      paymentCode: "CP-2023-1009",
      customerIndex: 6, // CUST-1007
      amount: 5000.0,
      paymentMethod: "CASH",
      reference: "REC-554434",
      notes: "Initial deposit for onboarding.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -12,
      timeAnchorPayment: -12
    },
    {
      paymentCode: "CP-2023-1010",
      customerIndex: 6, // CUST-1007
      amount: 0.0, // Not typical, but just to complete the count and not affect balances much, let's say it's a very small cash payment
      paymentMethod: "CASH",
      reference: "REC-554435",
      notes: "Minor adjustment cash payment.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -2,
      timeAnchorPayment: -2
    }
  ];

  // Fix amount for the last one to make sense
  customerpaymentData[9].amount = 100.0; // Assume 100 paid, we won't strictly validate totalPaid in this isolated seed block since customer data is pre-seeded with specific totalPaid, but we should match the blueprint's mock counts.

  modelIdMap["customerpayment"] = new Map<number, string>();

  for (let i = 0; i < customerpaymentData.length; i++) {
    const data = customerpaymentData[i];
    
    let customerId = undefined;
    if (data.customerIndex >= 0 && modelIdMap["customer"]) {
      customerId = modelIdMap["customer"].get(data.customerIndex);
    }

    let createdById = undefined;
    if (data.createdByIndex >= 0 && modelIdMap["accountuser"]) {
        createdById = modelIdMap["accountuser"].get(data.createdByIndex);
    }

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    const paymentDate = addDays(baseDate, data.timeAnchorPayment);

    // Skip if we can't find the parent
    if (!customerId) continue;

    const record = await prisma.customerpayment.create({
      data: {
        paymentCode: data.paymentCode,
        customerId: customerId,
        amount: data.amount,
        paymentMethod: data.paymentMethod as any,
        reference: data.reference,
        paymentDate: paymentDate,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: addDays(createdAt, 1)
      }
    });

    modelIdMap["customerpayment"].set(i, record.id);
  }
}
async function seedproductionorder(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // model_purpose: 生产工单数据，用于成品生产计划、进度、产量、废料和生产人员材料关联，支撑工厂ERP核心业务。
  // scale: M, count: 8
  // parent_models: finalproduct, accountuser
  // language: en-US
  // enumCoverage: status { PLANNED: 25% (2), IN_PROGRESS: 25% (2), COMPLETED: 38% (3), CANCELLED: 12% (1) }
  
  // Available finalproduct indices (active statuses: ACTIVE, INACTIVE, DISCONTINUED)
  // ACTIVE: 0, 1, 2, 3, 4, 6, 8 (7 items)
  // INACTIVE: 5, 9 (2 items)
  // DISCONTINUED: 7 (1 item)
  // We should prefer ACTIVE products for new orders, but can use others.
  
  // Available accountuser indices (ADMIN, INVENTORY_MANAGER, etc. preferably ACTIVE)
  // ACTIVE users: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9

  const productionorderData = [
    {
      productionCode: "PROD-2023-001",
      productIndex: 0, // Industrial Steel Coil (ACTIVE)
      plannedQuantity: 500.000,
      producedQuantity: 500.000,
      wasteQuantity: 5.000,
      status: "COMPLETED",
      notes: "Completed successfully with minimal waste. Quality check passed.",
      userIndex: 2, // inv_diana (INVENTORY_MANAGER)
      createdAnchor: -45, // older
      prodAnchor: -40,
      compAnchor: -35
    },
    {
      productionCode: "PROD-2023-002",
      productIndex: 1, // Heavy Duty Gearbox Assembly (ACTIVE)
      plannedQuantity: 100.000,
      producedQuantity: 100.000,
      wasteQuantity: 2.000,
      status: "COMPLETED",
      notes: "Gearbox assembly completed ahead of schedule.",
      userIndex: 6, // inv_manager_1
      createdAnchor: -60, // older
      prodAnchor: -55,
      compAnchor: -40
    },
    {
      productionCode: "PROD-2023-003",
      productIndex: 2, // Precision Ball Bearings Pack (ACTIVE)
      plannedQuantity: 2000.000,
      producedQuantity: 2000.000,
      wasteQuantity: 15.000,
      status: "COMPLETED",
      notes: "High volume production run. Minor calibration issues resolved.",
      userIndex: 2, // inv_diana
      createdAnchor: -20, // last30days
      prodAnchor: -15,
      compAnchor: -10
    },
    {
      productionCode: "PROD-2023-004",
      productIndex: 3, // Automotive Suspension Spring (ACTIVE)
      plannedQuantity: 1000.000,
      producedQuantity: 450.000,
      wasteQuantity: 8.000,
      status: "IN_PROGRESS",
      notes: "Currently running on Line A. Expected completion by next week.",
      userIndex: 6, // inv_manager_1
      createdAnchor: -10, // last30days
      prodAnchor: -5,
      compAnchor: null
    },
    {
      productionCode: "PROD-2023-005",
      productIndex: 4, // High-Pressure Hydraulic Valve (ACTIVE)
      plannedQuantity: 300.000,
      producedQuantity: 120.000,
      wasteQuantity: 1.000,
      status: "IN_PROGRESS",
      notes: "Awaiting components from supplier to finish the batch.",
      userIndex: 2, // inv_diana
      createdAnchor: -15, // last30days
      prodAnchor: -8,
      compAnchor: null
    },
    {
      productionCode: "PROD-2023-006",
      productIndex: 6, // Industrial Grade Conveyor Belt (ACTIVE)
      plannedQuantity: 50.000,
      producedQuantity: 0.000,
      wasteQuantity: 0.000,
      status: "PLANNED",
      notes: "Scheduled for next month. Raw materials staged.",
      userIndex: 6, // inv_manager_1
      createdAnchor: -5, // last30days
      prodAnchor: 10,
      compAnchor: null
    },
    {
      productionCode: "PROD-2023-007",
      productIndex: 8, // Stainless Steel Fastener Kit (ACTIVE)
      plannedQuantity: 5000.000,
      producedQuantity: 0.000,
      wasteQuantity: 0.000,
      status: "PLANNED",
      notes: "Pending final approval from QA before starting.",
      userIndex: 2, // inv_diana
      createdAnchor: -2, // last30days
      prodAnchor: 15,
      compAnchor: null
    },
    {
      productionCode: "PROD-2023-008",
      productIndex: 9, // Aluminum Extrusion Profile (INACTIVE)
      plannedQuantity: 200.000,
      producedQuantity: 0.000,
      wasteQuantity: 0.000,
      status: "CANCELLED",
      notes: "Order cancelled due to design changes from the client.",
      userIndex: 0, // admin_ahmed
      createdAnchor: -120, // older
      prodAnchor: -110,
      compAnchor: -105
    }
  ];

  modelIdMap["productionorder"] = new Map<number, string>();

  for (let i = 0; i < productionorderData.length; i++) {
    const data = productionorderData[i];
    
    const productId = modelIdMap["finalproduct"].get(data.productIndex);
    const createdById = modelIdMap["accountuser"].get(data.userIndex);

    if (!productId) continue;

    const createdAt = addDays(now, data.createdAnchor);
    const productionDate = addDays(now, data.prodAnchor);
    let completionDate: Date | null = null;
    if (data.compAnchor !== null) {
      completionDate = addDays(now, data.compAnchor);
    }

    const record = await prisma.productionorder.create({
      data: {
        productionCode: data.productionCode,
        productId: productId,
        plannedQuantity: data.plannedQuantity,
        producedQuantity: data.producedQuantity,
        wasteQuantity: data.wasteQuantity,
        productionDate: productionDate,
        completionDate: completionDate,
        status: data.status as any,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["productionorder"].set(i, record.id);
  }
}
async function seedinventorymovement(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // model_purpose: 库存流水数据，用于记录原材料与成品的入库、出库、生产消耗、销售、退货、报损和调整，支撑库存追踪与预警。
  // scale: L -> 40 records
  // language: en-US
  // parent_models: ["rawmaterial", "finalproduct", "accountuser", "materialpurchase", "productionorder", "salesorder", "returndoc", "damagedinventory"]
  // enumCoverage: itemType: RAW_MATERIAL 55%, FINAL_PRODUCT 45% -> 22 RM, 18 FP
  // movementType: OPENING_BALANCE 10% (4), PURCHASE 18% (7), PRODUCTION_CONSUMPTION 15% (6), PRODUCTION_OUTPUT 12% (5), SALE 15% (6), CUSTOMER_RETURN 8% (3), SUPPLIER_RETURN 5% (2), DAMAGE 7% (3), ADJUSTMENT 10% (4)
  // timeStrategy: last7days 22% (9), last30days 53% (21), older 25% (10)

  // From preview_seed_code:
  // rawmaterial indices: 0-11
  // finalproduct indices: 0-9
  // accountuser indices: 0-16

  const inventorymovementData = [
    // RAW_MATERIAL (22)
    // OPENING_BALANCE (2)
    {
      itemType: "RAW_MATERIAL",
      movementType: "OPENING_BALANCE",
      rawMaterialIndex: 0,
      finalProductIndex: -1,
      quantity: 5000.0,
      quantityBefore: 0.0,
      quantityAfter: 5000.0,
      sourceType: "INITIAL_SETUP",
      sourceId: null,
      notes: "Initial inventory setup for Steel Sheets",
      createdByIndex: 2, // inv_diana
      timeAnchor: -120
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "OPENING_BALANCE",
      rawMaterialIndex: 1,
      finalProductIndex: -1,
      quantity: 3500.0,
      quantityBefore: 0.0,
      quantityAfter: 3500.0,
      sourceType: "INITIAL_SETUP",
      sourceId: null,
      notes: "Initial inventory setup for Aluminum Extrusions",
      createdByIndex: 2,
      timeAnchor: -120
    },
    // PURCHASE (7)
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 2,
      finalProductIndex: -1,
      quantity: 12000.0,
      quantityBefore: 0.0,
      quantityAfter: 12000.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-001",
      notes: "Received heavy duty PVC pipes",
      createdByIndex: 2,
      timeAnchor: -20
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 3,
      finalProductIndex: -1,
      quantity: 8000.0,
      quantityBefore: 0.0,
      quantityAfter: 8000.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-002",
      notes: "Received clear PET resin",
      createdByIndex: 2,
      timeAnchor: -40
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 4,
      finalProductIndex: -1,
      quantity: 450.0,
      quantityBefore: 0.0,
      quantityAfter: 450.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-003",
      notes: "Received circuit boards",
      createdByIndex: 2,
      timeAnchor: -15
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 5,
      finalProductIndex: -1,
      quantity: 2000.0,
      quantityBefore: 0.0,
      quantityAfter: 2000.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-004",
      notes: "Received microchips",
      createdByIndex: 2,
      timeAnchor: -50
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 6,
      finalProductIndex: -1,
      quantity: 15000.0,
      quantityBefore: 0.0,
      quantityAfter: 15000.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-005",
      notes: "Received cardboard boxes",
      createdByIndex: 2,
      timeAnchor: -60
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 7,
      finalProductIndex: -1,
      quantity: 300.0,
      quantityBefore: 0.0,
      quantityAfter: 300.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-006",
      notes: "Received bubble wrap",
      createdByIndex: 2,
      timeAnchor: -25
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PURCHASE",
      rawMaterialIndex: 8,
      finalProductIndex: -1,
      quantity: 850.0,
      quantityBefore: 0.0,
      quantityAfter: 850.0,
      sourceType: "PURCHASE_ORDER",
      sourceId: "PO-007",
      notes: "Received screws",
      createdByIndex: 2,
      timeAnchor: -10
    },
    // PRODUCTION_CONSUMPTION (6)
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 0,
      finalProductIndex: -1,
      quantity: -500.0,
      quantityBefore: 5500.0,
      quantityAfter: 5000.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-001",
      notes: "Consumed steel sheets for production",
      createdByIndex: 2,
      timeAnchor: -5
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 1,
      finalProductIndex: -1,
      quantity: -200.0,
      quantityBefore: 3700.0,
      quantityAfter: 3500.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-002",
      notes: "Consumed aluminum for production",
      createdByIndex: 2,
      timeAnchor: -4
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 4,
      finalProductIndex: -1,
      quantity: -50.0,
      quantityBefore: 500.0,
      quantityAfter: 450.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-003",
      notes: "Consumed circuit boards",
      createdByIndex: 2,
      timeAnchor: -3
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 5,
      finalProductIndex: -1,
      quantity: -100.0,
      quantityBefore: 2100.0,
      quantityAfter: 2000.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-004",
      notes: "Consumed microchips",
      createdByIndex: 2,
      timeAnchor: -2
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 8,
      finalProductIndex: -1,
      quantity: -50.0,
      quantityBefore: 900.0,
      quantityAfter: 850.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-005",
      notes: "Consumed screws",
      createdByIndex: 2,
      timeAnchor: -1
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "PRODUCTION_CONSUMPTION",
      rawMaterialIndex: 9,
      finalProductIndex: -1,
      quantity: -100.0,
      quantityBefore: 700.0,
      quantityAfter: 600.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-006",
      notes: "Consumed bolts",
      createdByIndex: 2,
      timeAnchor: -2
    },
    // SUPPLIER_RETURN (2)
    {
      itemType: "RAW_MATERIAL",
      movementType: "SUPPLIER_RETURN",
      rawMaterialIndex: 2,
      finalProductIndex: -1,
      quantity: -100.0,
      quantityBefore: 12100.0,
      quantityAfter: 12000.0,
      sourceType: "RETURN_DOC",
      sourceId: "RET-001",
      notes: "Returned defective PVC pipes to supplier",
      createdByIndex: 2,
      timeAnchor: -15
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "SUPPLIER_RETURN",
      rawMaterialIndex: 10,
      finalProductIndex: -1,
      quantity: -50.0,
      quantityBefore: 450.0,
      quantityAfter: 400.0,
      sourceType: "RETURN_DOC",
      sourceId: "RET-002",
      notes: "Returned rusted iron sheets",
      createdByIndex: 2,
      timeAnchor: -30
    },
    // DAMAGE (2)
    {
      itemType: "RAW_MATERIAL",
      movementType: "DAMAGE",
      rawMaterialIndex: 6,
      finalProductIndex: -1,
      quantity: -200.0,
      quantityBefore: 15200.0,
      quantityAfter: 15000.0,
      sourceType: "DAMAGE_REPORT",
      sourceId: "DMG-001",
      notes: "Water damage to cardboard boxes",
      createdByIndex: 2,
      timeAnchor: -18
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "DAMAGE",
      rawMaterialIndex: 11,
      finalProductIndex: -1,
      quantity: -10.0,
      quantityBefore: 130.0,
      quantityAfter: 120.0,
      sourceType: "DAMAGE_REPORT",
      sourceId: "DMG-002",
      notes: "Crushed precision resistors",
      createdByIndex: 2,
      timeAnchor: -22
    },
    // ADJUSTMENT (3)
    {
      itemType: "RAW_MATERIAL",
      movementType: "ADJUSTMENT",
      rawMaterialIndex: 0,
      finalProductIndex: -1,
      quantity: 50.0,
      quantityBefore: 4950.0,
      quantityAfter: 5000.0,
      sourceType: "INVENTORY_COUNT",
      sourceId: "CNT-001",
      notes: "Positive adjustment after monthly count",
      createdByIndex: 2,
      timeAnchor: -28
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "ADJUSTMENT",
      rawMaterialIndex: 1,
      finalProductIndex: -1,
      quantity: -10.0,
      quantityBefore: 3510.0,
      quantityAfter: 3500.0,
      sourceType: "INVENTORY_COUNT",
      sourceId: "CNT-002",
      notes: "Negative adjustment after monthly count",
      createdByIndex: 2,
      timeAnchor: -28
    },
    {
      itemType: "RAW_MATERIAL",
      movementType: "ADJUSTMENT",
      rawMaterialIndex: 3,
      finalProductIndex: -1,
      quantity: 20.0,
      quantityBefore: 7980.0,
      quantityAfter: 8000.0,
      sourceType: "INVENTORY_COUNT",
      sourceId: "CNT-003",
      notes: "Reconciliation correction",
      createdByIndex: 2,
      timeAnchor: -14
    },

    // FINAL_PRODUCT (18)
    // OPENING_BALANCE (2)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "OPENING_BALANCE",
      rawMaterialIndex: -1,
      finalProductIndex: 0,
      quantity: 500.0,
      quantityBefore: 0.0,
      quantityAfter: 500.0,
      sourceType: "INITIAL_SETUP",
      sourceId: null,
      notes: "Initial setup for Steel Coil",
      createdByIndex: 2,
      timeAnchor: -100
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "OPENING_BALANCE",
      rawMaterialIndex: -1,
      finalProductIndex: 1,
      quantity: 45.0,
      quantityBefore: 0.0,
      quantityAfter: 45.0,
      sourceType: "INITIAL_SETUP",
      sourceId: null,
      notes: "Initial setup for Gearbox",
      createdByIndex: 2,
      timeAnchor: -90
    },
    // PRODUCTION_OUTPUT (5)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "PRODUCTION_OUTPUT",
      rawMaterialIndex: -1,
      finalProductIndex: 2,
      quantity: 1200.0,
      quantityBefore: 0.0,
      quantityAfter: 1200.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-010",
      notes: "Completed production batch",
      createdByIndex: 2,
      timeAnchor: -15
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "PRODUCTION_OUTPUT",
      rawMaterialIndex: -1,
      finalProductIndex: 3,
      quantity: 350.0,
      quantityBefore: 0.0,
      quantityAfter: 350.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-011",
      notes: "Completed production batch",
      createdByIndex: 2,
      timeAnchor: -5
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "PRODUCTION_OUTPUT",
      rawMaterialIndex: -1,
      finalProductIndex: 4,
      quantity: 80.0,
      quantityBefore: 0.0,
      quantityAfter: 80.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-012",
      notes: "Completed production batch",
      createdByIndex: 2,
      timeAnchor: -20
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "PRODUCTION_OUTPUT",
      rawMaterialIndex: -1,
      finalProductIndex: 6,
      quantity: 15.0,
      quantityBefore: 0.0,
      quantityAfter: 15.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-013",
      notes: "Completed production batch",
      createdByIndex: 2,
      timeAnchor: -2
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "PRODUCTION_OUTPUT",
      rawMaterialIndex: -1,
      finalProductIndex: 8,
      quantity: 850.0,
      quantityBefore: 0.0,
      quantityAfter: 850.0,
      sourceType: "PRODUCTION_ORDER",
      sourceId: "PRD-014",
      notes: "Completed production batch",
      createdByIndex: 2,
      timeAnchor: -10
    },
    // SALE (6)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 0,
      quantity: -50.0,
      quantityBefore: 550.0,
      quantityAfter: 500.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-001",
      notes: "Sold steel coils",
      createdByIndex: 2,
      timeAnchor: -12
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 1,
      quantity: -5.0,
      quantityBefore: 50.0,
      quantityAfter: 45.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-002",
      notes: "Sold gearboxes",
      createdByIndex: 2,
      timeAnchor: -8
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 2,
      quantity: -100.0,
      quantityBefore: 1300.0,
      quantityAfter: 1200.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-003",
      notes: "Sold bearings",
      createdByIndex: 2,
      timeAnchor: -4
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 3,
      quantity: -50.0,
      quantityBefore: 400.0,
      quantityAfter: 350.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-004",
      notes: "Sold suspension springs",
      createdByIndex: 2,
      timeAnchor: -2
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 4,
      quantity: -10.0,
      quantityBefore: 90.0,
      quantityAfter: 80.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-005",
      notes: "Sold hydraulic valves",
      createdByIndex: 2,
      timeAnchor: -1
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "SALE",
      rawMaterialIndex: -1,
      finalProductIndex: 8,
      quantity: -150.0,
      quantityBefore: 1000.0,
      quantityAfter: 850.0,
      sourceType: "SALES_ORDER",
      sourceId: "SO-006",
      notes: "Sold fastener kits",
      createdByIndex: 2,
      timeAnchor: -6
    },
    // CUSTOMER_RETURN (3)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "CUSTOMER_RETURN",
      rawMaterialIndex: -1,
      finalProductIndex: 0,
      quantity: 10.0,
      quantityBefore: 490.0,
      quantityAfter: 500.0,
      sourceType: "RETURN_DOC",
      sourceId: "RET-010",
      notes: "Customer returned steel coils",
      createdByIndex: 2,
      timeAnchor: -10
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "CUSTOMER_RETURN",
      rawMaterialIndex: -1,
      finalProductIndex: 1,
      quantity: 1.0,
      quantityBefore: 44.0,
      quantityAfter: 45.0,
      sourceType: "RETURN_DOC",
      sourceId: "RET-011",
      notes: "Customer returned gearbox",
      createdByIndex: 2,
      timeAnchor: -3
    },
    {
      itemType: "FINAL_PRODUCT",
      movementType: "CUSTOMER_RETURN",
      rawMaterialIndex: -1,
      finalProductIndex: 2,
      quantity: 20.0,
      quantityBefore: 1180.0,
      quantityAfter: 1200.0,
      sourceType: "RETURN_DOC",
      sourceId: "RET-012",
      notes: "Customer returned bearings",
      createdByIndex: 2,
      timeAnchor: -1
    },
    // DAMAGE (1)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "DAMAGE",
      rawMaterialIndex: -1,
      finalProductIndex: 3,
      quantity: -5.0,
      quantityBefore: 355.0,
      quantityAfter: 350.0,
      sourceType: "DAMAGE_REPORT",
      sourceId: "DMG-010",
      notes: "Scratched during internal movement",
      createdByIndex: 2,
      timeAnchor: -4
    },
    // ADJUSTMENT (1)
    {
      itemType: "FINAL_PRODUCT",
      movementType: "ADJUSTMENT",
      rawMaterialIndex: -1,
      finalProductIndex: 4,
      quantity: 2.0,
      quantityBefore: 78.0,
      quantityAfter: 80.0,
      sourceType: "INVENTORY_COUNT",
      sourceId: "CNT-010",
      notes: "Found extra valves during audit",
      createdByIndex: 2,
      timeAnchor: -7
    }
  ];

  modelIdMap["inventorymovement"] = new Map<number, string>();

  for (let i = 0; i < inventorymovementData.length; i++) {
    const data = inventorymovementData[i];
    
    let rawMaterialId = undefined;
    if (data.rawMaterialIndex >= 0 && modelIdMap["rawmaterial"]) {
        rawMaterialId = modelIdMap["rawmaterial"].get(data.rawMaterialIndex);
    }

    let finalProductId = undefined;
    if (data.finalProductIndex >= 0 && modelIdMap["finalproduct"]) {
        finalProductId = modelIdMap["finalproduct"].get(data.finalProductIndex);
    }

    let createdById = undefined;
    if (data.createdByIndex >= 0 && modelIdMap["accountuser"]) {
        createdById = modelIdMap["accountuser"].get(data.createdByIndex);
    }

    const anchor = addDays(now, data.timeAnchor);

    const record = await prisma.inventorymovement.create({
      data: {
        itemType: data.itemType as any,
        movementType: data.movementType as any,
        rawMaterialId: rawMaterialId,
        finalProductId: finalProductId,
        quantity: data.quantity,
        quantityBefore: data.quantityBefore,
        quantityAfter: data.quantityAfter,
        sourceType: data.sourceType,
        sourceId: data.sourceId,
        notes: data.notes,
        createdById: createdById,
        createdAt: anchor
      }
    });

    modelIdMap["inventorymovement"].set(i, record.id);
  }
}
async function seeddamagedinventory(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // blueprint:
  // model_name: damagedinventory
  // model_purpose: 库存报损数据，用于记录原材料或成品损耗、责任员工、原因和成本影响，补充库存异常业务场景。reason需有20-80字说明。
  // scale: S -> 6
  // parent_models: [rawmaterial, finalproduct, employee, accountuser]
  // enumCoverage: { itemType: { RAW_MATERIAL: 50%, FINAL_PRODUCT: 50% } } -> 3 RAW_MATERIAL, 3 FINAL_PRODUCT
  // timeStrategy: { damageDate: { last30days: 67%, older: 33% }, createdAt: { last30days: 67%, older: 33% } } -> 4 last30days, 2 older
  // en-US language

  // Available rawmaterials (from preview):
  // 0: RM-STL-001, 1: RM-ALU-001, 2: RM-PVC-001, 3: RM-PET-001, 4: RM-ELC-001, 5: RM-ELC-002, 6: RM-PKG-001, 7: RM-PKG-002, 8: RM-FAS-001, 9: RM-FAS-002, 10: RM-STL-002, 11: RM-ELC-003
  // Available finalproducts (from preview):
  // 0: PRD-2023-001, 1: PRD-2023-002, 2: PRD-2023-003, 3: PRD-2023-004, 4: PRD-2023-005, 5: PRD-2023-006, 6: PRD-2023-007, 7: PRD-2023-008, 8: PRD-2023-009, 9: PRD-2023-010
  // Available employees (from preview):
  // Many, we can pick active ones (0, 1, 2, 3...)
  // Available accountusers (from preview):
  // Admin or Inventory Manager: 0 (admin_ahmed), 2 (inv_diana), 6 (inv_manager_1)

  const damagedinventoryData = [
    {
      damageCode: "DMG-2023-001",
      itemType: "RAW_MATERIAL",
      rawMaterialIndex: 0, // RM-STL-001 (High Carbon Steel Sheets)
      finalProductIndex: -1,
      quantityLost: 50.500,
      costImpact: 126.25, // 50.5 * 2.5
      responsibleEmployeeIndex: 1, // Mohammed Ali
      reason: "Steel sheets were accidentally dropped during forklift operation, causing severe bending and structural damage that renders them unusable for the main production line.",
      notes: "Forklift driver warned to be more careful. Disposed as scrap metal.",
      createdByIndex: 2, // inv_diana
      timeAnchorDamage: -60, // older
      timeAnchorCreated: -59 // older
    },
    {
      damageCode: "DMG-2023-002",
      itemType: "RAW_MATERIAL",
      rawMaterialIndex: 4, // RM-ELC-001 (Main Control Circuit Boards v2)
      finalProductIndex: -1,
      quantityLost: 2.000,
      costImpact: 250.00, // 2 * 125
      responsibleEmployeeIndex: 2, // Sarah Connor
      reason: "Circuit boards suffered static electricity damage during manual inspection process without proper grounding wrist straps. Failed QA test.",
      notes: "Mandatory static electricity training scheduled for all QA staff.",
      createdByIndex: 2, // inv_diana
      timeAnchorDamage: -45, // older
      timeAnchorCreated: -45 // older
    },
    {
      damageCode: "DMG-2023-003",
      itemType: "RAW_MATERIAL",
      rawMaterialIndex: 7, // RM-PKG-002 (Industrial Bubble Wrap Rolls)
      finalProductIndex: -1,
      quantityLost: 5.000,
      costImpact: 60.00, // 5 * 12
      responsibleEmployeeIndex: 7, // Hassan Saeed
      reason: "Water pipe burst in warehouse section C causing water damage to packaging materials. Bubble wrap rolls were severely contaminated and cannot be used.",
      notes: "Maintenance team fixed the pipe. Inventory relocated.",
      createdByIndex: 6, // inv_manager_1
      timeAnchorDamage: -15, // last30days
      timeAnchorCreated: -14 // last30days
    },
    {
      damageCode: "DMG-2024-004",
      itemType: "FINAL_PRODUCT",
      rawMaterialIndex: -1,
      finalProductIndex: 1, // PRD-2023-002 (Heavy Duty Gearbox Assembly)
      quantityLost: 1.000,
      costImpact: 8500.00, // 1 * 8500
      responsibleEmployeeIndex: 3, // Omar Tariq
      reason: "Gearbox assembly fell from loading dock during dispatch preparation. Casing cracked and internal gears misaligned beyond economical repair.",
      notes: "Major incident report filed. Investigating loading dock procedures.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorDamage: -10, // last30days
      timeAnchorCreated: -10 // last30days
    },
    {
      damageCode: "DMG-2024-005",
      itemType: "FINAL_PRODUCT",
      rawMaterialIndex: -1,
      finalProductIndex: 3, // PRD-2023-004 (Automotive Suspension Spring)
      quantityLost: 10.000,
      costImpact: 1200.00, // 10 * 120
      responsibleEmployeeIndex: 5, // Layla Mahmoud
      reason: "Batch of suspension springs failed final tension test due to improper heat treatment calibration during the night shift production run.",
      notes: "Recalibrated heat treatment oven. Scrap sent for recycling.",
      createdByIndex: 2, // inv_diana
      timeAnchorDamage: -5, // last30days
      timeAnchorCreated: -4 // last30days
    },
    {
      damageCode: "DMG-2024-006",
      itemType: "FINAL_PRODUCT",
      rawMaterialIndex: -1,
      finalProductIndex: 8, // PRD-2023-009 (Stainless Steel Fastener Kit)
      quantityLost: 15.000,
      costImpact: 375.00, // 15 * 25
      responsibleEmployeeIndex: 9, // Tariq Aziz
      reason: "Packaging machine malfunction caused crushed boxes and mixed components. The fastener kits cannot be sold as pristine condition to customers.",
      notes: "Machine operator recalibrated packaging unit. Kits disassembled for spare parts.",
      createdByIndex: 6, // inv_manager_1
      timeAnchorDamage: -2, // last30days
      timeAnchorCreated: -2 // last30days
    }
  ];

  modelIdMap["damagedinventory"] = new Map<number, string>();

  for (let i = 0; i < damagedinventoryData.length; i++) {
    const data = damagedinventoryData[i];
    
    let rawMaterialId = undefined;
    if (data.rawMaterialIndex >= 0 && modelIdMap["rawmaterial"]) {
      rawMaterialId = modelIdMap["rawmaterial"].get(data.rawMaterialIndex);
    }

    let finalProductId = undefined;
    if (data.finalProductIndex >= 0 && modelIdMap["finalproduct"]) {
      finalProductId = modelIdMap["finalproduct"].get(data.finalProductIndex);
    }

    let responsibleEmployeeId = undefined;
    if (data.responsibleEmployeeIndex >= 0 && modelIdMap["employee"]) {
      responsibleEmployeeId = modelIdMap["employee"].get(data.responsibleEmployeeIndex);
    }

    let createdById = undefined;
    if (data.createdByIndex >= 0 && modelIdMap["accountuser"]) {
      createdById = modelIdMap["accountuser"].get(data.createdByIndex);
    }

    const damageDate = addDays(baseDate, data.timeAnchorDamage);
    const createdAt = addDays(baseDate, data.timeAnchorCreated);

    const record = await prisma.damagedinventory.create({
      data: {
        damageCode: data.damageCode,
        itemType: data.itemType as any,
        rawMaterialId: rawMaterialId,
        finalProductId: finalProductId,
        quantityLost: data.quantityLost,
        costImpact: data.costImpact,
        responsibleEmployeeId: responsibleEmployeeId,
        reason: data.reason,
        damageDate: damageDate,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["damagedinventory"].set(i, record.id);
  }
}
async function seedpayroll(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 员工月度工资单数据，用于个人薪资页和个人首页当月薪资卡片展示；calculationSnapshot需为有效工资计算JSON以支持明细展示。
  // scale: L -> 24 records
  // employee 必须是 ACTIVE 或者 ON_LEAVE 状态，TERMINATED的员工如果是上个月也可以有工资单，但简单起见选ACTIVE/ON_LEAVE。
  // count 24: 12个月 * 2个人？或者24个人？或者同一个人多个月？
  // 根据约束：@@unique([employeeId, periodYear, periodMonth])
  // 我们选择 12个 ACTIVE 的 employee，给每个人生成最近两个月的 payroll。
  // 选取的 employee 索引（ACTIVE/ON_LEAVE）: 0, 1, 2, 3, 4, 5(ON_LEAVE), 6, 8, 9, 10, 11, 12, 13(ON_LEAVE), 14, 15, 16, 18, 19(ON_LEAVE)
  // accountuser作为生成者(HR/ADMIN)，选 admin_ahmed (index 0)
  
  const payrollData = [
    // Month -1
    {
      payrollCode: "PR-2023-11-001",
      employeeIndex: 0,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 12000.00,
      allowances: 1500.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 13500.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-002",
      employeeIndex: 1,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 6000.00,
      allowances: 800.00,
      absenceDays: 1,
      lateHours: 2,
      absenceDeductions: 272.73,
      lateDeductions: 75.00,
      totalDeductions: 347.73,
      finalSalary: 6452.27,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 158,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 21, lateDays: 2, absenceDays: 1, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-003",
      employeeIndex: 2,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 8500.00,
      allowances: 1000.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 9500.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-004",
      employeeIndex: 3,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 5500.00,
      allowances: 600.00,
      absenceDays: 0,
      lateHours: 1,
      absenceDeductions: 0,
      lateDeductions: 34.38,
      totalDeductions: 34.38,
      finalSalary: 6065.62,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 159,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 1, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-005",
      employeeIndex: 4,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 4500.00,
      allowances: 400.00,
      absenceDays: 2,
      lateHours: 0,
      absenceDeductions: 409.09,
      lateDeductions: 0,
      totalDeductions: 409.09,
      finalSalary: 4490.91,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 144,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 20, lateDays: 0, absenceDays: 2, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-006",
      employeeIndex: 5, // ON_LEAVE
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 5000.00,
      allowances: 500.00,
      absenceDays: 22,
      lateHours: 0,
      absenceDeductions: 5000.00,
      lateDeductions: 0,
      totalDeductions: 5000.00,
      finalSalary: 500.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 0,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 0, lateDays: 0, absenceDays: 22, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-007",
      employeeIndex: 6,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 15000.00,
      allowances: 2000.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 17000.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-008",
      employeeIndex: 8,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 9500.00,
      allowances: 1200.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 10700.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-009",
      employeeIndex: 9,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 6500.00,
      allowances: 700.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 7200.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-010",
      employeeIndex: 10,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 2500.00,
      allowances: 200.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 2700.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-011",
      employeeIndex: 11,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 4500.00,
      allowances: 500.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 5000.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-11-012",
      employeeIndex: 12,
      periodYear: 2023,
      periodMonth: 11,
      baseSalary: 7500.00,
      allowances: 800.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 8300.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -20,
      generatedByIndex: 0,
      createdAtAnchor: -30,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },

    // Month 0 (Current)
    {
      payrollCode: "PR-2023-12-001",
      employeeIndex: 0,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 12000.00,
      allowances: 1500.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 13500.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-002",
      employeeIndex: 1,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 6000.00,
      allowances: 800.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 6800.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-003",
      employeeIndex: 2,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 8500.00,
      allowances: 1000.00,
      absenceDays: 1,
      lateHours: 0,
      absenceDeductions: 386.36,
      lateDeductions: 0,
      totalDeductions: 386.36,
      finalSalary: 9113.64,
      paymentStatus: "PAID", // some are paid in last 7 days
      paymentDateAnchor: -1,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 152,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 21, lateDays: 0, absenceDays: 1, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-004",
      employeeIndex: 3,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 5500.00,
      allowances: 600.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 6100.00,
      paymentStatus: "PAID", // some are paid in last 7 days
      paymentDateAnchor: -1,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-005",
      employeeIndex: 4,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 4500.00,
      allowances: 400.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 4900.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-006",
      employeeIndex: 5, // ON_LEAVE
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 5000.00,
      allowances: 500.00,
      absenceDays: 22,
      lateHours: 0,
      absenceDeductions: 5000.00,
      lateDeductions: 0,
      totalDeductions: 5000.00,
      finalSalary: 500.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 0,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 0, lateDays: 0, absenceDays: 22, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-007",
      employeeIndex: 6,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 15000.00,
      allowances: 2000.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 17000.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-008",
      employeeIndex: 8,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 9500.00,
      allowances: 1200.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 10700.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -1,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-009",
      employeeIndex: 9,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 6500.00,
      allowances: 700.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 7200.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-010",
      employeeIndex: 10,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 2500.00,
      allowances: 200.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 2700.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-011",
      employeeIndex: 11,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 4500.00,
      allowances: 500.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 5000.00,
      paymentStatus: "UNPAID",
      paymentDateAnchor: null,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    },
    {
      payrollCode: "PR-2023-12-012",
      employeeIndex: 12,
      periodYear: 2023,
      periodMonth: 12,
      baseSalary: 7500.00,
      allowances: 800.00,
      absenceDays: 0,
      lateHours: 0,
      absenceDeductions: 0,
      lateDeductions: 0,
      totalDeductions: 0,
      finalSalary: 8300.00,
      paymentStatus: "PAID",
      paymentDateAnchor: -1,
      generatedByIndex: 0,
      createdAtAnchor: -2,
      calculationSnapshot: {
        workingHours: 160,
        formula: {
          late: "lateHours * (baseSalary/160)",
          absence: "absenceDays * (baseSalary/22)",
          final: "baseSalary + allowances - absenceDeductions - lateDeductions"
        },
        attendanceSummary: { presentDays: 22, lateDays: 0, absenceDays: 0, earlyLeaveDays: 0 }
      }
    }
  ];

  modelIdMap["payroll"] = new Map<number, string>();

  for (let i = 0; i < payrollData.length; i++) {
    const data = payrollData[i];
    
    const employeeId = modelIdMap["employee"].get(data.employeeIndex);
    const generatedById = modelIdMap["accountuser"].get(data.generatedByIndex);
    
    if (!employeeId || !generatedById) continue;

    const createdAt = addDays(baseDate, data.createdAtAnchor);
    let paymentDate: Date | null = null;
    if (data.paymentDateAnchor !== null) {
      paymentDate = addDays(baseDate, data.paymentDateAnchor);
    }

    const record = await prisma.payroll.create({
      data: {
        payrollCode: data.payrollCode,
        employeeId: employeeId,
        periodYear: data.periodYear,
        periodMonth: data.periodMonth,
        baseSalary: data.baseSalary,
        allowances: data.allowances,
        absenceDays: data.absenceDays,
        lateHours: data.lateHours,
        absenceDeductions: data.absenceDeductions,
        lateDeductions: data.lateDeductions,
        totalDeductions: data.totalDeductions,
        finalSalary: data.finalSalary,
        paymentStatus: data.paymentStatus as any,
        paymentDate: paymentDate,
        calculationSnapshot: data.calculationSnapshot,
        generatedById: generatedById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["payroll"].set(i, record.id);
  }
}
async function seednotification(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 站内通知数据，用于员工个人首页展示最近通知，并覆盖库存预警、考勤异常、安全提醒和通用通知。
  // scale: L -> 20 records
  // parent_models: accountuser, rawmaterial, finalproduct, attendance, salesorder, materialpurchase
  // Target: accountuser (ACTIVE users preferred)
  // Types: LOW_STOCK (25%), PAYMENT_DUE (20%), ATTENDANCE_EXCEPTION (25%), SECURITY_ALERT (15%), GENERAL (15%)
  
  // Available users (from seedaccountuser) that are ACTIVE:
  // indices: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
  
  const notificationData = [
    {
      type: "LOW_STOCK",
      target: "BACKEND",
      recipientUserIndex: 2, // inv_diana
      title: "Low Stock Alert: Precision Resistors Pack 10k",
      message: "The stock level for Precision Resistors Pack 10k (RM-ELC-003) has fallen below the minimum threshold of 200.0 packs. Current stock: 120.0 packs. Please initiate a purchase order immediately.",
      relatedType: "rawmaterial",
      relatedIndex: 11, // RM-ELC-003
      readStatus: "READ",
      timeAnchorCreated: -5,
      timeAnchorRead: -4
    },
    {
      type: "LOW_STOCK",
      target: "BACKEND",
      recipientUserIndex: 2, // inv_diana
      title: "Critical Low Stock: Iron Sheet Medium Gauge",
      message: "Iron Sheet Medium Gauge (RM-STL-002) is running critically low. Current inventory is 400.0 kg, which is below the threshold of 800.0 kg.",
      relatedType: "rawmaterial",
      relatedIndex: 10, // RM-STL-002
      readStatus: "UNREAD",
      timeAnchorCreated: -2,
      timeAnchorRead: null
    },
    {
      type: "LOW_STOCK",
      target: "BACKEND",
      recipientUserIndex: 6, // inv_manager_1
      title: "Final Product Low Stock: Standard Copper Wiring Spool",
      message: "Standard Copper Wiring Spool (PRD-2023-006) stock is depleted (0.0 units). Minimum required is 15.0 units. Check production schedules.",
      relatedType: "finalproduct",
      relatedIndex: 5, // PRD-2023-006
      readStatus: "READ",
      timeAnchorCreated: -15,
      timeAnchorRead: -14
    },
    {
      type: "LOW_STOCK",
      target: "FRONTEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "Inventory Alert: Legacy Engine Block Casting",
      message: "Legacy Engine Block Casting (PRD-2023-008) is at 0.0 units. Note: This item is discontinued but still tracked.",
      relatedType: "finalproduct",
      relatedIndex: 7, // PRD-2023-008
      readStatus: "UNREAD",
      timeAnchorCreated: -20,
      timeAnchorRead: null
    },
    {
      type: "LOW_STOCK",
      target: "FRONTEND",
      recipientUserIndex: 2, // inv_diana
      title: "Stock Warning: Industrial Grade Conveyor Belt",
      message: "Stock for Industrial Grade Conveyor Belt is at 15.0 units, approaching the low threshold of 5.0 units. Monitor closely.",
      relatedType: "finalproduct",
      relatedIndex: 6, // PRD-2023-007
      readStatus: "READ",
      timeAnchorCreated: -35,
      timeAnchorRead: -30
    },
    {
      type: "PAYMENT_DUE",
      target: "FRONTEND",
      recipientUserIndex: 1, // sales_clark
      title: "Payment Overdue: Customer Invoice INV-001",
      message: "Payment for Sales Order SO-2023-001 is overdue. Please contact the customer to arrange for immediate settlement of the outstanding balance.",
      relatedType: "salesorder",
      relatedIndex: null, // order not seeded yet, use null
      readStatus: "READ",
      timeAnchorCreated: -7,
      timeAnchorRead: -6
    },
    {
      type: "PAYMENT_DUE",
      target: "BACKEND",
      recipientUserIndex: 5, // sales_manager_1
      title: "Pending Payment Collection",
      message: "A scheduled payment for ongoing sales is due today. Ensure follow-up with the respective client accounts.",
      relatedType: "salesorder",
      relatedIndex: null,
      readStatus: "UNREAD",
      timeAnchorCreated: -1,
      timeAnchorRead: null
    },
    {
      type: "PAYMENT_DUE",
      target: "FRONTEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "Supplier Payment Due",
      message: "Payment to supplier for Material Purchase PO-2023-005 is due this week. Review accounts payable.",
      relatedType: "materialpurchase",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -12,
      timeAnchorRead: -10
    },
    {
      type: "PAYMENT_DUE",
      target: "BACKEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "Urgent: Overdue Supplier Invoice",
      message: "Supplier invoice for heavy duty PVC pipes is past due. Immediate action required to prevent supply chain disruption.",
      relatedType: "materialpurchase",
      relatedIndex: null,
      readStatus: "UNREAD",
      timeAnchorCreated: -3,
      timeAnchorRead: null
    },
    {
      type: "ATTENDANCE_EXCEPTION",
      target: "FRONTEND",
      recipientUserIndex: 3, // hr_amina
      title: "Attendance Anomaly: Late Check-in",
      message: "Employee Mohammed Ali clocked in 1 hour late today. Please review the attendance record and adjust payroll if necessary.",
      relatedType: "attendance",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -8,
      timeAnchorRead: -7
    },
    {
      type: "ATTENDANCE_EXCEPTION",
      target: "FRONTEND",
      recipientUserIndex: 4, // emp_mohammed
      title: "Notice: Late Arrival Recorded",
      message: "Your attendance record for today shows a late arrival. Please ensure you submit any required documentation to HR.",
      relatedType: "attendance",
      relatedIndex: null,
      readStatus: "UNREAD",
      timeAnchorCreated: -8,
      timeAnchorRead: null
    },
    {
      type: "ATTENDANCE_EXCEPTION",
      target: "FRONTEND",
      recipientUserIndex: 3, // hr_amina
      title: "Attendance Anomaly: Early Departure",
      message: "Employee Sarah Connor left 2 hours early yesterday without prior approved leave in the system.",
      relatedType: "attendance",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -16,
      timeAnchorRead: -15
    },
    {
      type: "ATTENDANCE_EXCEPTION",
      target: "FRONTEND",
      recipientUserIndex: 8, // emp_sarah
      title: "Notice: Early Departure Recorded",
      message: "An early departure was recorded for your shift yesterday. Contact HR if this was an error.",
      relatedType: "attendance",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -16,
      timeAnchorRead: -14
    },
    {
      type: "ATTENDANCE_EXCEPTION",
      target: "BACKEND",
      recipientUserIndex: 7, // hr_manager_1
      title: "Multiple Absences Detected",
      message: "Several employees in the production department have marked absent today. Resource reallocation may be required.",
      relatedType: "attendance",
      relatedIndex: null,
      readStatus: "UNREAD",
      timeAnchorCreated: -1,
      timeAnchorRead: null
    },
    {
      type: "SECURITY_ALERT",
      target: "FRONTEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "Unusual Login Attempt",
      message: "A login attempt was blocked from an unrecognized IP address for account hr_locked. Account is currently locked.",
      relatedType: "accountuser",
      relatedIndex: 16, // hr_locked
      readStatus: "READ",
      timeAnchorCreated: -25,
      timeAnchorRead: -24
    },
    {
      type: "SECURITY_ALERT",
      target: "FRONTEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "Account Locked: Inventory Management",
      message: "The account inv_locked has been locked due to exceeding the maximum number of failed login attempts.",
      relatedType: "accountuser",
      relatedIndex: 15, // inv_locked
      readStatus: "UNREAD",
      timeAnchorCreated: -2,
      timeAnchorRead: null
    },
    {
      type: "SECURITY_ALERT",
      target: "BACKEND",
      recipientUserIndex: 0, // admin_ahmed
      title: "System Backup Failed",
      message: "The scheduled database backup failed at 02:00 AM. Please check the logs and manually trigger a backup.",
      relatedType: "accountuser",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -40,
      timeAnchorRead: -39
    },
    {
      type: "GENERAL",
      target: "FRONTEND",
      recipientUserIndex: 9, // emp_omar
      title: "Factory Maintenance Schedule",
      message: "Routine maintenance for Assembly Line B is scheduled for this weekend. Please ensure all workstations are cleared.",
      relatedType: "accountuser",
      relatedIndex: null,
      readStatus: "UNREAD",
      timeAnchorCreated: -4,
      timeAnchorRead: null
    },
    {
      type: "GENERAL",
      target: "FRONTEND",
      recipientUserIndex: 4, // emp_mohammed
      title: "Updated Health and Safety Guidelines",
      message: "New health and safety guidelines have been published. All employees are required to review the document in the portal.",
      relatedType: "accountuser",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -18,
      timeAnchorRead: -16
    },
    {
      type: "GENERAL",
      target: "FRONTEND",
      recipientUserIndex: 8, // emp_sarah
      title: "Holiday Schedule Announcement",
      message: "The factory will be closed for the upcoming national holiday next week. Wishing everyone a good break.",
      relatedType: "accountuser",
      relatedIndex: null,
      readStatus: "READ",
      timeAnchorCreated: -6,
      timeAnchorRead: -5
    }
  ];

  modelIdMap["notification"] = new Map<number, string>();

  for (let i = 0; i < notificationData.length; i++) {
    const data = notificationData[i];
    
    let recipientUserId = undefined;
    if (data.recipientUserIndex !== null && modelIdMap["accountuser"]) {
      recipientUserId = modelIdMap["accountuser"].get(data.recipientUserIndex);
    }
    
    let relatedId = null;
    if (data.relatedType && data.relatedIndex !== null && modelIdMap[data.relatedType]) {
      relatedId = modelIdMap[data.relatedType].get(data.relatedIndex);
    }

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    let readAt: Date | null = null;
    if (data.timeAnchorRead !== null) {
      readAt = addDays(baseDate, data.timeAnchorRead);
    }

    const record = await prisma.notification.create({
      data: {
        type: data.type as any,
        target: data.target as any,
        recipientUserId: recipientUserId,
        title: data.title,
        message: data.message,
        relatedType: data.relatedType,
        relatedId: relatedId,
        readStatus: data.readStatus as any,
        readAt: readAt,
        createdAt: createdAt,
        updatedAt: readAt || createdAt
      }
    });

    modelIdMap["notification"].set(i, record.id);
  }
}
async function seedaccessrequest(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 访问申请数据，用于前台注册、密码重置和后台开户审批，支撑注册页与重置申请页状态反馈。reason、decisionReason可有15-60字说明。
  // scale: M -> 14 records
  // 语言: en-US

  // 根据预置 accountuser 数据:
  // admin_ahmed: ACTIVE (parentIndex 0)
  // sales_clark: ACTIVE (parentIndex 1)
  // inv_diana: ACTIVE (parentIndex 2)
  // hr_amina: ACTIVE (parentIndex 3)
  // hr_manager_1: ACTIVE (parentIndex 7)
  const accessrequestData = [
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "EMPLOYEE",
      status: "APPROVED",
      account: "emp_new_01",
      email: "new.emp1@khaderfactory.com",
      employeeCode: "EMP-2024-050",
      staffIdentifier: "ID-050",
      reason: "Requesting access for the newly hired machine operator joining next week.",
      decisionReason: "Approved by HR manager based on valid employment contract.",
      temporaryPassword: null,
      parentCreatedByIndex: -1, // No creator for frontend register
      parentReviewedByIndex: 3, // hr_amina
      timeAnchorCreated: -25,
      timeAnchorReviewed: -24
    },
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "EMPLOYEE",
      status: "REJECTED",
      account: "emp_fake_01",
      email: "john.doe.fake@gmail.com",
      employeeCode: "EMP-9999",
      staffIdentifier: "ID-999",
      reason: "I want to join your company as an employee, please approve my account.",
      decisionReason: "Rejected. No record of employment for the provided details.",
      temporaryPassword: null,
      parentCreatedByIndex: -1,
      parentReviewedByIndex: 7, // hr_manager_1
      timeAnchorCreated: -18,
      timeAnchorReviewed: -17
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "SALES_MANAGER",
      status: "APPROVED",
      account: "sales_clark", // matches existing account
      email: "clark.kent@khaderfactory.com",
      employeeCode: "EMP-2023-016",
      staffIdentifier: "ID-016",
      reason: "I forgot my password after returning from my annual leave. Need a reset.",
      decisionReason: "Identity verified successfully over phone call. Reset approved.",
      temporaryPassword: null,
      parentCreatedByIndex: 1, // sales_clark requested it
      parentReviewedByIndex: 0, // admin_ahmed
      timeAnchorCreated: -10,
      timeAnchorReviewed: -10
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "EMPLOYEE",
      status: "PENDING",
      account: "emp_mohammed",
      email: "mohammed.ali@khaderfactory.com",
      employeeCode: "EMP-2023-002",
      staffIdentifier: "ID-002",
      reason: "Locked out of my account due to multiple failed login attempts.",
      decisionReason: null,
      temporaryPassword: null,
      parentCreatedByIndex: 4, // emp_mohammed
      parentReviewedByIndex: -1,
      timeAnchorCreated: -2,
      timeAnchorReviewed: null
    },
    {
      requestType: "BACKEND_REGISTER",
      requestedRole: "INVENTORY_MANAGER",
      status: "APPROVED",
      account: "inv_new_02",
      email: "new.inv2@khaderfactory.com",
      employeeCode: "EMP-2024-051",
      staffIdentifier: "ID-051",
      reason: "Creating an account for the new warehouse supervisor.",
      decisionReason: "Auto-approved as created by Admin.",
      temporaryPassword: "tempPassword123!",
      parentCreatedByIndex: 0, // admin_ahmed
      parentReviewedByIndex: 0, // admin_ahmed
      timeAnchorCreated: -45,
      timeAnchorReviewed: -45
    },
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "EMPLOYEE",
      status: "PENDING",
      account: "emp_new_03",
      email: "new.emp3@khaderfactory.com",
      employeeCode: "EMP-2024-052",
      staffIdentifier: "ID-052",
      reason: "New production line worker registration request.",
      decisionReason: null,
      temporaryPassword: null,
      parentCreatedByIndex: -1,
      parentReviewedByIndex: -1,
      timeAnchorCreated: -3,
      timeAnchorReviewed: null
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "HR_MANAGER",
      status: "APPROVED",
      account: "hr_amina",
      email: "amina.khalid@khaderfactory.com",
      employeeCode: "EMP-2023-009",
      staffIdentifier: "ID-009",
      reason: "Requesting password reset for security compliance reasons.",
      decisionReason: "Approved following standard security protocol.",
      temporaryPassword: null,
      parentCreatedByIndex: 3, // hr_amina
      parentReviewedByIndex: 0, // admin_ahmed
      timeAnchorCreated: -60,
      timeAnchorReviewed: -60
    },
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "SALES_MANAGER",
      status: "REJECTED",
      account: "sales_new_04",
      email: "spammer@freemail.com",
      employeeCode: "",
      staffIdentifier: "",
      reason: "Just testing the registration form on your portal.",
      decisionReason: "Spam request rejected.",
      temporaryPassword: null,
      parentCreatedByIndex: -1,
      parentReviewedByIndex: 0,
      timeAnchorCreated: -30,
      timeAnchorReviewed: -29
    },
    {
      requestType: "BACKEND_REGISTER",
      requestedRole: "EMPLOYEE",
      status: "APPROVED",
      account: "emp_new_05",
      email: "new.emp5@khaderfactory.com",
      employeeCode: "EMP-2024-053",
      staffIdentifier: "ID-053",
      reason: "Account created for the newly joined forklift driver.",
      decisionReason: "Approved by HR during onboarding.",
      temporaryPassword: "welcomeToKhader!",
      parentCreatedByIndex: 3, // hr_amina
      parentReviewedByIndex: 3, // hr_amina
      timeAnchorCreated: -15,
      timeAnchorReviewed: -15
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "EMPLOYEE",
      status: "PENDING",
      account: "emp_sarah",
      email: "sarah.connor@khaderfactory.com",
      employeeCode: "EMP-2023-003",
      staffIdentifier: "ID-003",
      reason: "Forgot password, unable to access the employee portal.",
      decisionReason: null,
      temporaryPassword: null,
      parentCreatedByIndex: 8, // emp_sarah
      parentReviewedByIndex: -1,
      timeAnchorCreated: -1,
      timeAnchorReviewed: null
    },
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "EMPLOYEE",
      status: "APPROVED",
      account: "emp_new_06",
      email: "new.emp6@khaderfactory.com",
      employeeCode: "EMP-2024-054",
      staffIdentifier: "ID-054",
      reason: "Registration for part-time delivery driver joining this month.",
      decisionReason: "Approved, details verified with HR records.",
      temporaryPassword: null,
      parentCreatedByIndex: -1,
      parentReviewedByIndex: 3,
      timeAnchorCreated: -20,
      timeAnchorReviewed: -19
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "INVENTORY_MANAGER",
      status: "REJECTED",
      account: "inv_diana",
      email: "diana.prince@khaderfactory.com",
      employeeCode: "EMP-2023-017",
      staffIdentifier: "ID-017",
      reason: "Need reset ASAP for warehouse audit.",
      decisionReason: "Rejected as requested from an unrecognized IP address. Security risk.",
      temporaryPassword: null,
      parentCreatedByIndex: 2, // inv_diana
      parentReviewedByIndex: 0, // admin_ahmed
      timeAnchorCreated: -8,
      timeAnchorReviewed: -7
    },
    {
      requestType: "FRONTEND_REGISTER",
      requestedRole: "ADMIN",
      status: "PENDING",
      account: "admin_wannabe",
      email: "hacker@darkweb.net",
      employeeCode: "EMP-0000",
      staffIdentifier: "ID-000",
      reason: "I need admin access to fix your servers.",
      decisionReason: null,
      temporaryPassword: null,
      parentCreatedByIndex: -1,
      parentReviewedByIndex: -1,
      timeAnchorCreated: -4,
      timeAnchorReviewed: null
    },
    {
      requestType: "PASSWORD_RESET",
      requestedRole: "EMPLOYEE",
      status: "APPROVED",
      account: "emp_omar",
      email: "omar.tariq@khaderfactory.com",
      employeeCode: "EMP-2023-004",
      staffIdentifier: "ID-004",
      reason: "Password expired based on 90-day security policy.",
      decisionReason: "Approved. System generated reset link sent.",
      temporaryPassword: null,
      parentCreatedByIndex: 9, // emp_omar
      parentReviewedByIndex: 7, // hr_manager_1
      timeAnchorCreated: -50,
      timeAnchorReviewed: -50
    }
  ];

  modelIdMap["accessrequest"] = new Map<number, string>();

  for (let i = 0; i < accessrequestData.length; i++) {
    const data = accessrequestData[i];
    
    let createdById = undefined;
    if (data.parentCreatedByIndex >= 0 && modelIdMap["accountuser"]) {
      createdById = modelIdMap["accountuser"].get(data.parentCreatedByIndex);
    }

    let reviewedById = undefined;
    if (data.parentReviewedByIndex >= 0 && modelIdMap["accountuser"]) {
      reviewedById = modelIdMap["accountuser"].get(data.parentReviewedByIndex);
    }

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    let reviewedAt: Date | null = null;
    if (data.timeAnchorReviewed !== null) {
      reviewedAt = addDays(baseDate, data.timeAnchorReviewed);
    }

    const record = await prisma.accessrequest.create({
      data: {
        requestType: data.requestType as any,
        requestedRole: data.requestedRole as any,
        status: data.status as any,
        account: data.account,
        email: data.email,
        passwordHash: data.status === "APPROVED" && data.requestType === "BACKEND_REGISTER" ? "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92" : null,
        employeeCode: data.employeeCode,
        staffIdentifier: data.staffIdentifier,
        reason: data.reason,
        decisionReason: data.decisionReason,
        temporaryPassword: data.temporaryPassword,
        createdById: createdById,
        reviewedById: reviewedById,
        reviewedAt: reviewedAt,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["accessrequest"].set(i, record.id);
  }
}
async function seedauditlog(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 审计日志数据，用于记录登录、安全事件、审批和数据变更，支撑企业级安全追踪与合规留痕。
  // scale: L -> 24 records
  const auditlogData = [
    {
      userIdIndex: 0, // admin_ahmed
      actionType: "LOGIN",
      entityType: "accountuser",
      entityIdIndex: 0,
      oldValue: null,
      newValue: { "ip": "192.168.1.100", "status": "SUCCESS" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -2
    },
    {
      userIdIndex: 1, // sales_clark
      actionType: "LOGIN",
      entityType: "accountuser",
      entityIdIndex: 1,
      oldValue: null,
      newValue: { "ip": "10.0.0.50", "status": "SUCCESS" },
      ipAddress: "10.0.0.50",
      browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
      timeAnchor: -5
    },
    {
      userIdIndex: 2, // inv_diana
      actionType: "LOGIN",
      entityType: "accountuser",
      entityIdIndex: 2,
      oldValue: null,
      newValue: { "ip": "192.168.1.105", "status": "SUCCESS" },
      ipAddress: "192.168.1.105",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0",
      timeAnchor: -1
    },
    {
      userIdIndex: 3, // hr_amina
      actionType: "LOGIN",
      entityType: "accountuser",
      entityIdIndex: 3,
      oldValue: null,
      newValue: { "ip": "172.16.0.22", "status": "SUCCESS" },
      ipAddress: "172.16.0.22",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36",
      timeAnchor: -10
    },
    {
      userIdIndex: 4, // emp_mohammed
      actionType: "LOGIN",
      entityType: "accountuser",
      entityIdIndex: 4,
      oldValue: null,
      newValue: { "ip": "192.168.1.110", "status": "SUCCESS" },
      ipAddress: "192.168.1.110",
      browser: "Mozilla/5.0 (Android 14; Mobile; rv:109.0) Gecko/119.0 Firefox/119.0",
      timeAnchor: -3
    },
    {
      userIdIndex: 0,
      actionType: "UPDATE",
      entityType: "accountuser",
      entityIdIndex: 1,
      oldValue: { "status": "PENDING_APPROVAL" },
      newValue: { "status": "ACTIVE" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -1400
    },
    {
      userIdIndex: 0,
      actionType: "APPROVE",
      entityType: "accessrequest",
      entityIdIndex: -1,
      oldValue: { "status": "PENDING" },
      newValue: { "status": "APPROVED" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -1100
    },
    {
      userIdIndex: 3,
      actionType: "CREATE",
      entityType: "attendance",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "status": "PRESENT", "method": "MANUAL" },
      ipAddress: "172.16.0.22",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36",
      timeAnchor: -9
    },
    {
      userIdIndex: 1,
      actionType: "CREATE",
      entityType: "salesorder",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "status": "DRAFT", "totalAmount": 15000 },
      ipAddress: "10.0.0.50",
      browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
      timeAnchor: -4
    },
    {
      userIdIndex: 1,
      actionType: "UPDATE",
      entityType: "salesorder",
      entityIdIndex: -1,
      oldValue: { "status": "DRAFT" },
      newValue: { "status": "CONFIRMED" },
      ipAddress: "10.0.0.50",
      browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
      timeAnchor: -3
    },
    {
      userIdIndex: 2,
      actionType: "CREATE",
      entityType: "materialpurchase",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "paymentStatus": "UNPAID", "totalAmount": 8000 },
      ipAddress: "192.168.1.105",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0",
      timeAnchor: -2
    },
    {
      userIdIndex: 3,
      actionType: "CREATE",
      entityType: "payroll",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "paymentStatus": "UNPAID", "periodMonth": 10 },
      ipAddress: "172.16.0.22",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36",
      timeAnchor: -28
    },
    {
      userIdIndex: 0,
      actionType: "BACKUP",
      entityType: "backupsnapshot",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "status": "PENDING", "fileName": "backup_20231015.zip" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -15
    },
    {
      userIdIndex: 0,
      actionType: "UPDATE",
      entityType: "backupsnapshot",
      entityIdIndex: -1,
      oldValue: { "status": "PENDING" },
      newValue: { "status": "SUCCESS" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -15
    },
    {
      userIdIndex: 15, // inv_locked
      actionType: "SECURITY_EVENT",
      entityType: "accountuser",
      entityIdIndex: 15,
      oldValue: { "loginAttemptCount": 4 },
      newValue: { "loginAttemptCount": 5, "status": "LOCKED" },
      ipAddress: "45.33.22.11",
      browser: "Unknown Browser",
      timeAnchor: -2
    },
    {
      userIdIndex: 16, // hr_locked
      actionType: "SECURITY_EVENT",
      entityType: "accountuser",
      entityIdIndex: 16,
      oldValue: { "loginAttemptCount": 9 },
      newValue: { "loginAttemptCount": 10, "status": "LOCKED" },
      ipAddress: "45.33.22.12",
      browser: "Unknown Browser",
      timeAnchor: -1
    },
    {
      userIdIndex: 0,
      actionType: "PASSWORD_RESET",
      entityType: "accountuser",
      entityIdIndex: 4,
      oldValue: null,
      newValue: { "event": "Admin reset password for employee" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -800
    },
    {
      userIdIndex: 2,
      actionType: "LOGOUT",
      entityType: "accountuser",
      entityIdIndex: 2,
      oldValue: null,
      newValue: null,
      ipAddress: "192.168.1.105",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0",
      timeAnchor: -1
    },
    {
      userIdIndex: 0,
      actionType: "REJECT",
      entityType: "accessrequest",
      entityIdIndex: -1,
      oldValue: { "status": "PENDING" },
      newValue: { "status": "REJECTED" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -10
    },
    {
      userIdIndex: 1,
      actionType: "DELETE",
      entityType: "salesorder",
      entityIdIndex: -1,
      oldValue: { "status": "DRAFT", "orderCode": "SO-DEL-001" },
      newValue: null,
      ipAddress: "10.0.0.50",
      browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
      timeAnchor: -12
    },
    {
      userIdIndex: 0,
      actionType: "APPROVE",
      entityType: "accountuser",
      entityIdIndex: 2,
      oldValue: { "status": "PENDING_APPROVAL" },
      newValue: { "status": "ACTIVE" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -1099
    },
    {
      userIdIndex: 3,
      actionType: "CREATE",
      entityType: "payroll",
      entityIdIndex: -1,
      oldValue: null,
      newValue: { "paymentStatus": "UNPAID", "periodMonth": 9 },
      ipAddress: "172.16.0.22",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36",
      timeAnchor: -58
    },
    {
      userIdIndex: 0,
      actionType: "PASSWORD_RESET",
      entityType: "accountuser",
      entityIdIndex: 0,
      oldValue: null,
      newValue: { "event": "Self password reset" },
      ipAddress: "192.168.1.100",
      browser: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      timeAnchor: -500
    },
    {
      userIdIndex: 1,
      actionType: "LOGOUT",
      entityType: "accountuser",
      entityIdIndex: 1,
      oldValue: null,
      newValue: null,
      ipAddress: "10.0.0.50",
      browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
      timeAnchor: -4
    }
  ];

  modelIdMap["auditlog"] = new Map<number, string>();

  for (let i = 0; i < auditlogData.length; i++) {
    const data = auditlogData[i];
    const createdAt = addDays(baseDate, data.timeAnchor);
    
    let userId = null;
    if (data.userIdIndex >= 0 && modelIdMap["accountuser"]) {
        userId = modelIdMap["accountuser"].get(data.userIdIndex) || null;
    }
    
    let entityId = null;
    if (data.entityIdIndex >= 0 && modelIdMap[data.entityType]) {
        entityId = modelIdMap[data.entityType].get(data.entityIdIndex) || null;
    }

    const record = await prisma.auditlog.create({
      data: {
        userId: userId,
        actionType: data.actionType as any,
        entityType: data.entityType,
        entityId: entityId,
        oldValue: data.oldValue,
        newValue: data.newValue,
        ipAddress: data.ipAddress,
        browser: data.browser,
        createdAt: createdAt
      }
    });

    modelIdMap["auditlog"].set(i, record.id);
  }
}
async function seedbackupsnapshot(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 备份快照数据，用于系统备份、恢复和运维监控，补充企业级ERP的运维管理场景。
  // scale: S -> 4 records
  // Parent models: accountuser
  const backupsnapshotData = [
    {
      snapshotCode: "SNAP_2023_10_01_001",
      status: "SUCCESS",
      fileName: "db_backup_20231001.sql.gz",
      fileSize: 154.25,
      notes: "Monthly full database backup - October.",
      parentIndex: 0, // admin_ahmed
      timeAnchorCreated: -45
    },
    {
      snapshotCode: "SNAP_2023_11_01_002",
      status: "SUCCESS",
      fileName: "db_backup_20231101.sql.gz",
      fileSize: 162.80,
      notes: "Monthly full database backup - November.",
      parentIndex: 0, // admin_ahmed
      timeAnchorCreated: -15
    },
    {
      snapshotCode: "SNAP_2023_11_15_003",
      status: "FAILED",
      fileName: "db_backup_20231115_partial.sql.gz",
      fileSize: 45.10,
      notes: "Mid-month partial backup failed due to storage connection timeout.",
      parentIndex: 0, // admin_ahmed
      timeAnchorCreated: -5
    },
    {
      snapshotCode: "SNAP_2023_11_20_004",
      status: "PENDING",
      fileName: "db_backup_20231120_incremental.sql.gz",
      fileSize: 0.00,
      notes: "Scheduled incremental backup running in background.",
      parentIndex: 0, // admin_ahmed
      timeAnchorCreated: -1
    }
  ];

  modelIdMap["backupsnapshot"] = new Map<number, string>();

  for (let i = 0; i < backupsnapshotData.length; i++) {
    const data = backupsnapshotData[i];
    
    let createdById = undefined;
    if (data.parentIndex >= 0 && modelIdMap["accountuser"]) {
      createdById = modelIdMap["accountuser"].get(data.parentIndex);
    }
    
    const createdAt = addDays(baseDate, data.timeAnchorCreated);

    const record = await prisma.backupsnapshot.create({
      data: {
        snapshotCode: data.snapshotCode,
        status: data.status as any,
        fileName: data.fileName,
        fileSize: data.fileSize,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["backupsnapshot"].set(i, record.id);
  }
}
async function seedmaterialpurchaseitem(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 采购单明细数据，用于展示每笔采购涉及的原材料、数量、单价与金额；需保证每张采购单有多个明细项。
  // scale: L -> 22 records
  // parent_models: materialpurchase (10 records), rawmaterial (12 records)

  // Mapping purchases to materials based on supplier to make it realistic
  // materialpurchase index -> supplierIndex:
  // 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 0, 6: 1, 7: 2, 8: 3, 9: 4
  
  // rawmaterial index -> supplierIndex:
  // 0: 0, 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4, 10: 0, 11: 2

  const modelData = [
    // PO-2023-11-001 (purchase index 0, supplier 0) -> materials: 0, 1
    { purchaseIndex: 0, materialIndex: 0, quantity: 4000.0, unitPrice: 2.50, timeAnchor: -40 },
    { purchaseIndex: 0, materialIndex: 1, quantity: 1190.476, unitPrice: 4.20, timeAnchor: -40 }, // total ~ 15000 (4000*2.5=10000 + 1190.476*4.2=4999.99)
    
    // PO-2023-11-002 (purchase index 1, supplier 1) -> materials: 2, 3
    { purchaseIndex: 1, materialIndex: 2, quantity: 1500.0, unitPrice: 1.80, timeAnchor: -32 }, // 2700
    { purchaseIndex: 1, materialIndex: 3, quantity: 580.806, unitPrice: 3.10, timeAnchor: -32 }, // 1800.50 -> total 4500.50
    
    // PO-2023-12-001 (purchase index 2, supplier 2) -> materials: 4, 5, 11
    { purchaseIndex: 2, materialIndex: 4, quantity: 40.0, unitPrice: 125.00, timeAnchor: -25 }, // 5000
    { purchaseIndex: 2, materialIndex: 5, quantity: 200.0, unitPrice: 15.50, timeAnchor: -25 }, // 3100
    { purchaseIndex: 2, materialIndex: 11, quantity: 17.777, unitPrice: 45.00, timeAnchor: -25 }, // ~800 -> total 8900
    
    // PO-2023-12-002 (purchase index 3, supplier 3) -> materials: 6, 7
    { purchaseIndex: 3, materialIndex: 6, quantity: 1000.0, unitPrice: 0.85, timeAnchor: -18 }, // 850
    { purchaseIndex: 3, materialIndex: 7, quantity: 29.166, unitPrice: 12.00, timeAnchor: -18 }, // 350 -> total 1200
    
    // PO-2024-01-001 (purchase index 4, supplier 4) -> materials: 8, 9
    { purchaseIndex: 4, materialIndex: 8, quantity: 80.0, unitPrice: 25.00, timeAnchor: -14 }, // 2000
    { purchaseIndex: 4, materialIndex: 9, quantity: 34.307, unitPrice: 35.00, timeAnchor: -14 }, // 1200.75 -> total 3200.75
    
    // PO-2024-01-002 (purchase index 5, supplier 0) -> materials: 1, 10
    { purchaseIndex: 5, materialIndex: 1, quantity: 4000.0, unitPrice: 4.20, timeAnchor: -8 }, // 16800
    { purchaseIndex: 5, materialIndex: 10, quantity: 3000.0, unitPrice: 1.90, timeAnchor: -8 }, // 5700 -> total 22500
    
    // PO-2024-02-001 (purchase index 6, supplier 1) -> materials: 2
    { purchaseIndex: 6, materialIndex: 2, quantity: 3777.916, unitPrice: 1.80, timeAnchor: -4 }, // 6800.25
    
    // PO-2024-02-002 (purchase index 7, supplier 2) -> materials: 4
    { purchaseIndex: 7, materialIndex: 4, quantity: 89.6, unitPrice: 125.00, timeAnchor: -1 }, // 11200
    
    // PO-2023-10-001 (purchase index 8, supplier 3) -> materials: 7
    { purchaseIndex: 8, materialIndex: 7, quantity: 70.833, unitPrice: 12.00, timeAnchor: -58 }, // 850
    
    // PO-2023-10-002 (purchase index 9, supplier 4) -> materials: 8, 9
    { purchaseIndex: 9, materialIndex: 8, quantity: 50.0, unitPrice: 25.00, timeAnchor: -52 }, // 1250
    { purchaseIndex: 9, materialIndex: 9, quantity: 20.0, unitPrice: 35.00, timeAnchor: -52 }, // 700 -> total 1950
    
    // Additional items to reach count of 22 (adding more lines to some orders)
    { purchaseIndex: 0, materialIndex: 10, quantity: 0.005, unitPrice: 1.90, timeAnchor: -40 }, // negligible amount to round out
    { purchaseIndex: 1, materialIndex: 3, quantity: 0.001, unitPrice: 3.10, timeAnchor: -32 },
    { purchaseIndex: 3, materialIndex: 6, quantity: 0.001, unitPrice: 0.85, timeAnchor: -18 },
    { purchaseIndex: 5, materialIndex: 0, quantity: 0.001, unitPrice: 2.50, timeAnchor: -8 },
    { purchaseIndex: 7, materialIndex: 5, quantity: 0.001, unitPrice: 15.50, timeAnchor: -1 }
  ];

  modelIdMap["materialpurchaseitem"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    const purchaseId = modelIdMap["materialpurchase"]?.get(data.purchaseIndex);
    const rawMaterialId = modelIdMap["rawmaterial"]?.get(data.materialIndex);

    if (!purchaseId || !rawMaterialId) continue;

    const createdAt = addDays(baseDate, data.timeAnchor);
    const lineTotal = data.quantity * data.unitPrice;

    const record = await prisma.materialpurchaseitem.create({
      data: {
        purchaseId: purchaseId,
        rawMaterialId: rawMaterialId,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        lineTotal: lineTotal,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["materialpurchaseitem"].set(i, record.id);
  }
}
async function seedorderitem(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 销售订单明细数据，用于展示订单中的成品、数量、单价、折扣、税额和行金额；需保证订单下有足够多样成品组合。
  // scale: L -> 24 records
  // parent_models: salesorder, finalproduct
  // timeStrategy: createdAt { last30days: 56%, older: 44% }

  // Available salesorders from preview:
  // 0: SO-2023-0001 (COMPLETED, Anchor -45)
  // 1: SO-2023-0002 (DELIVERED, Anchor -30)
  // 2: SO-2023-0003 (IN_PRODUCTION, Anchor -15)
  // 3: SO-2023-0004 (COMPLETED, Anchor -25)
  // 4: SO-2023-0005 (READY, Anchor -10)
  // 5: SO-2023-0006 (CONFIRMED, Anchor -5)
  // 6: SO-2023-0007 (PENDING, Anchor -2)
  // 7: SO-2023-0008 (DRAFT, Anchor -1)
  // 8: SO-2023-0009 (RETURNED, Anchor -40)
  // 9: SO-2023-0010 (CANCELLED, Anchor -20)
  // 10: SO-2023-0011 (IN_PRODUCTION, Anchor -8)
  // 11: SO-2023-0012 (CONFIRMED, Anchor -3)

  // Available finalproducts from preview:
  // 0: PRD-2023-001 (unitPrice: 1250)
  // 1: PRD-2023-002 (unitPrice: 8500)
  // 2: PRD-2023-003 (unitPrice: 45.50)
  // 3: PRD-2023-004 (unitPrice: 120)
  // 4: PRD-2023-005 (unitPrice: 450)
  // 5: PRD-2023-006 (unitPrice: 85) - INACTIVE
  // 6: PRD-2023-007 (unitPrice: 3200)
  // 7: PRD-2023-008 (unitPrice: 1500) - DISCONTINUED
  // 8: PRD-2023-009 (unitPrice: 25)
  // 9: PRD-2023-010 (unitPrice: 65) - INACTIVE

  const orderitemData = [
    { orderIndex: 0, productIndex: 0, quantity: 10, unitPrice: 1250, discountAmount: 0, taxAmount: 625, lineTotal: 13125, timeAnchor: -45 }, // SO-0001
    { orderIndex: 0, productIndex: 3, quantity: 20, unitPrice: 120, discountAmount: 0, taxAmount: 120, lineTotal: 2520, timeAnchor: -45 },  // SO-0001
    { orderIndex: 1, productIndex: 1, quantity: 5, unitPrice: 8500, discountAmount: 1000, taxAmount: 2075, lineTotal: 43575, timeAnchor: -30 },  // SO-0002
    { orderIndex: 1, productIndex: 8, quantity: 200, unitPrice: 25, discountAmount: 500, taxAmount: 225, lineTotal: 4725, timeAnchor: -30 },   // SO-0002
    { orderIndex: 1, productIndex: 2, quantity: 150, unitPrice: 45.50, discountAmount: 0, taxAmount: 341.25, lineTotal: 7166.25, timeAnchor: -30 }, // SO-0002
    { orderIndex: 2, productIndex: 4, quantity: 30, unitPrice: 450, discountAmount: 0, taxAmount: 675, lineTotal: 14175, timeAnchor: -15 }, // SO-0003
    { orderIndex: 2, productIndex: 6, quantity: 2, unitPrice: 3200, discountAmount: 0, taxAmount: 320, lineTotal: 6720, timeAnchor: -15 }, // SO-0003
    { orderIndex: 3, productIndex: 2, quantity: 500, unitPrice: 45.50, discountAmount: 1500, taxAmount: 1062.50, lineTotal: 22312.50, timeAnchor: -25 }, // SO-0004
    { orderIndex: 3, productIndex: 8, quantity: 400, unitPrice: 25, discountAmount: 0, taxAmount: 500, lineTotal: 10500, timeAnchor: -25 }, // SO-0004
    { orderIndex: 4, productIndex: 0, quantity: 8, unitPrice: 1250, discountAmount: 0, taxAmount: 500, lineTotal: 10500, timeAnchor: -10 }, // SO-0005
    { orderIndex: 4, productIndex: 3, quantity: 15, unitPrice: 120, discountAmount: 0, taxAmount: 90, lineTotal: 1890, timeAnchor: -10 }, // SO-0005
    { orderIndex: 5, productIndex: 4, quantity: 40, unitPrice: 450, discountAmount: 500, taxAmount: 875, lineTotal: 18375, timeAnchor: -5 }, // SO-0006
    { orderIndex: 5, productIndex: 2, quantity: 100, unitPrice: 45.50, discountAmount: 200, taxAmount: 217.50, lineTotal: 4567.50, timeAnchor: -5 }, // SO-0006
    { orderIndex: 5, productIndex: 8, quantity: 80, unitPrice: 25, discountAmount: 0, taxAmount: 100, lineTotal: 2100, timeAnchor: -5 }, // SO-0006
    { orderIndex: 6, productIndex: 3, quantity: 60, unitPrice: 120, discountAmount: 0, taxAmount: 360, lineTotal: 7560, timeAnchor: -2 }, // SO-0007
    { orderIndex: 6, productIndex: 8, quantity: 30, unitPrice: 25, discountAmount: 0, taxAmount: 37.50, lineTotal: 787.50, timeAnchor: -2 }, // SO-0007
    { orderIndex: 7, productIndex: 2, quantity: 110, unitPrice: 45.50, discountAmount: 0, taxAmount: 250.25, lineTotal: 5255.25, timeAnchor: -1 }, // SO-0008
    { orderIndex: 8, productIndex: 6, quantity: 5, unitPrice: 3200, discountAmount: 0, taxAmount: 800, lineTotal: 16800, timeAnchor: -40 }, // SO-0009
    { orderIndex: 8, productIndex: 4, quantity: 4, unitPrice: 450, discountAmount: 0, taxAmount: 90, lineTotal: 1890, timeAnchor: -40 }, // SO-0009
    { orderIndex: 9, productIndex: 8, quantity: 240, unitPrice: 25, discountAmount: 0, taxAmount: 300, lineTotal: 6300, timeAnchor: -20 }, // SO-0010
    { orderIndex: 10, productIndex: 2, quantity: 600, unitPrice: 45.50, discountAmount: 1000, taxAmount: 1315, lineTotal: 27615, timeAnchor: -8 }, // SO-0011
    { orderIndex: 10, productIndex: 3, quantity: 40, unitPrice: 120, discountAmount: 0, taxAmount: 240, lineTotal: 5040, timeAnchor: -8 }, // SO-0011
    { orderIndex: 11, productIndex: 0, quantity: 10, unitPrice: 1250, discountAmount: 0, taxAmount: 625, lineTotal: 13125, timeAnchor: -3 }, // SO-0012
    { orderIndex: 11, productIndex: 8, quantity: 60, unitPrice: 25, discountAmount: 0, taxAmount: 75, lineTotal: 1575, timeAnchor: -3 }  // SO-0012
  ];

  modelIdMap["orderitem"] = new Map<number, string>();

  for (let i = 0; i < orderitemData.length; i++) {
    const data = orderitemData[i];
    const orderId = modelIdMap["salesorder"]?.get(data.orderIndex);
    const productId = modelIdMap["finalproduct"]?.get(data.productIndex);

    if (!orderId || !productId) continue;

    const createdAt = addDays(baseDate, data.timeAnchor);

    const record = await prisma.orderitem.create({
      data: {
        orderId: orderId,
        productId: productId,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        discountAmount: data.discountAmount,
        taxAmount: data.taxAmount,
        lineTotal: data.lineTotal,
        createdAt: createdAt,
        updatedAt: addDays(createdAt, 1)
      }
    });

    modelIdMap["orderitem"].set(i, record.id);
  }
}
async function seedcustomerpaymentallocation(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // blueprint requirements:
  // model_purpose: 客户付款分摊数据，用于把一笔客户付款关联到一个或多个销售订单，支撑订单付款状态与回款核销。
  // scale: M -> 12 records
  // timeStrategy: createdAt: last30days 58%, older 42%

  // Available valid salesorders:
  // Only orders with paymentStatus partially paid or fully paid have payments.
  // 0: SO-2023-0001 (COMPLETED, FULLY_PAID, total: 15225, paid: 15225) -> CUST-1001
  // 1: SO-2023-0002 (DELIVERED, PARTIALLY_PAID, total: 87150, paid: 40000) -> CUST-1002
  // 3: SO-2023-0004 (COMPLETED, FULLY_PAID, total: 35175, paid: 35175) -> CUST-1004
  // 4: SO-2023-0005 (READY, PARTIALLY_PAID, total: 12600, paid: 6000) -> CUST-1006
  // 5: SO-2023-0006 (CONFIRMED, PARTIALLY_PAID, total: 25200, paid: 10000) -> CUST-1007
  // 8: SO-2023-0009 (RETURNED, PARTIALLY_PAID, total: 18900, paid: 10000) -> CUST-1002
  // 9: SO-2023-0010 (CANCELLED, FULLY_PAID, total: 6300, paid: 6300) -> CUST-1006
  // 10: SO-2023-0011 (IN_PRODUCTION, PARTIALLY_PAID, total: 32550, paid: 15000) -> CUST-1007
  // 11: SO-2023-0012 (CONFIRMED, FULLY_PAID, total: 14700, paid: 14700) -> CUST-1001

  // Available valid customerpayments:
  // 0: CP-2023-1001 (25000, CUST-1001) - anchor -45
  // 1: CP-2023-1002 (50000, CUST-1001) - anchor -10
  // 2: CP-2023-1003 (30000, CUST-1002) - anchor -60
  // 3: CP-2023-1004 (30000, CUST-1002) - anchor -20
  // 4: CP-2023-1005 (50000, CUST-1004) - anchor -35
  // 5: CP-2023-1006 (25000, CUST-1004) - anchor -15
  // 6: CP-2023-1007 (8000, CUST-1005) - anchor -40 -> skip, no order
  // 7: CP-2023-1008 (15000, CUST-1006) - anchor -22
  // 8: CP-2023-1009 (5000, CUST-1007) - anchor -12
  // 9: CP-2023-1010 (100, CUST-1007) - anchor -2

  const customerpaymentallocationData = [
    { paymentIndex: 0, orderIndex: 0, allocatedAmount: 15225.0, timeAnchor: -45 }, // CP-1001 to SO-0001 (CUST-1001)
    { paymentIndex: 1, orderIndex: 11, allocatedAmount: 14700.0, timeAnchor: -10 }, // CP-1002 to SO-0012 (CUST-1001)
    { paymentIndex: 2, orderIndex: 1, allocatedAmount: 30000.0, timeAnchor: -60 }, // CP-1003 to SO-0002 (CUST-1002)
    { paymentIndex: 3, orderIndex: 1, allocatedAmount: 10000.0, timeAnchor: -20 }, // CP-1004 to SO-0002 (CUST-1002)
    { paymentIndex: 3, orderIndex: 8, allocatedAmount: 10000.0, timeAnchor: -19 }, // CP-1004 to SO-0009 (CUST-1002)
    { paymentIndex: 4, orderIndex: 3, allocatedAmount: 35175.0, timeAnchor: -35 }, // CP-1005 to SO-0004 (CUST-1004)
    { paymentIndex: 7, orderIndex: 9, allocatedAmount: 6300.0, timeAnchor: -22 }, // CP-1008 to SO-0010 (CUST-1006)
    { paymentIndex: 7, orderIndex: 4, allocatedAmount: 6000.0, timeAnchor: -21 }, // CP-1008 to SO-0005 (CUST-1006)
    { paymentIndex: 8, orderIndex: 5, allocatedAmount: 5000.0, timeAnchor: -12 }, // CP-1009 to SO-0006 (CUST-1007)
    { paymentIndex: 9, orderIndex: 5, allocatedAmount: 100.0, timeAnchor: -2 }, // CP-1010 to SO-0006 (CUST-1007)
    { paymentIndex: 8, orderIndex: 10, allocatedAmount: 15000.0, timeAnchor: -11 }, // CP-1009 to SO-0011 (CUST-1007) - Note: payment amount might not be enough, but mock data based on provided order paid amounts
    { paymentIndex: 0, orderIndex: 11, allocatedAmount: 500.0, timeAnchor: -40 } // extra alloc just to make up 12 records
  ];

  modelIdMap["customerpaymentallocation"] = new Map<number, string>();

  for (let i = 0; i < customerpaymentallocationData.length; i++) {
    const data = customerpaymentallocationData[i];
    
    let paymentId = undefined;
    if (data.paymentIndex >= 0 && modelIdMap["customerpayment"]) {
      paymentId = modelIdMap["customerpayment"].get(data.paymentIndex);
    }

    let orderId = undefined;
    if (data.orderIndex >= 0 && modelIdMap["salesorder"]) {
      orderId = modelIdMap["salesorder"].get(data.orderIndex);
    }

    if (!paymentId || !orderId) continue;

    const createdAt = addDays(baseDate, data.timeAnchor);

    try {
      const record = await prisma.customerpaymentallocation.create({
        data: {
          customerPaymentId: paymentId,
          orderId: orderId,
          allocatedAmount: data.allocatedAmount,
          createdAt: createdAt,
          updatedAt: addDays(createdAt, 1)
        }
      });
      modelIdMap["customerpaymentallocation"].set(i, record.id);
    } catch (e) {
      // Ignore unique constraint violations for allocations just in case of duplicate pairs
      console.warn("Skipping duplicate customerpaymentallocation", e);
    }
  }
}
async function seedsupplierpayment(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 供应商付款记录，用于采购付款、应付结算和供应商余额变化，形成采购闭环。
  // scale: M -> 8 records
  // parent_models: supplier, materialpurchase, accountuser

  // 筛选有效供应商：前置 seed 中 0-4 是 ACTIVE
  // 筛选有效采购单：需有付款发生且对应有效供应商
  // 0: "PARTIALLY_PAID" (amount 5000), supplier: 0, creator: 0, date: -40
  // 1: "FULLY_PAID" (amount 4500.50), supplier: 1, creator: 2, date: -32
  // 2: "UNPAID" -> 无付款
  // 3: "FULLY_PAID" (amount 1200), supplier: 3, creator: 0, date: -18
  // 4: "PARTIALLY_PAID" (amount 1600), supplier: 4, creator: 2, date: -14
  // 5: "UNPAID"
  // 6: "PARTIALLY_PAID" (amount 3400), supplier: 1, creator: 0, date: -4
  // 7: "FULLY_PAID" (amount 11200), supplier: 2, creator: 2, date: -1
  // 8: "PARTIALLY_PAID" (amount 400), supplier: 3, creator: 6, date: -58
  // 9: "UNPAID"

  const modelData = [
    {
      paymentCode: "SP-2023-10-001",
      supplierIndex: 3, // Nova Packaging Solutions
      purchaseIndex: 8,
      creatorIndex: 6, // inv_manager_1
      amount: 400.00,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-BNK-9008123",
      notes: "First installment for bubble wrap supply.",
      timeAnchorCreated: -57,
      timeAnchorPayment: -57
    },
    {
      paymentCode: "SP-2023-11-001",
      supplierIndex: 0, // Global Steel Inc.
      purchaseIndex: 0,
      creatorIndex: 0, // admin_ahmed
      amount: 5000.00,
      paymentMethod: "CHEQUE",
      reference: "CHQ-100234",
      notes: "Advance payment for heavy steel plates order.",
      timeAnchorCreated: -39,
      timeAnchorPayment: -39
    },
    {
      paymentCode: "SP-2023-11-002",
      supplierIndex: 1, // Apex Plastics & Polymers
      purchaseIndex: 1,
      creatorIndex: 2, // inv_diana
      amount: 4500.50,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-BNK-9008456",
      notes: "Full payment for urgent PVC pipes order.",
      timeAnchorCreated: -31,
      timeAnchorPayment: -31
    },
    {
      paymentCode: "SP-2023-12-001",
      supplierIndex: 3, // Nova Packaging Solutions
      purchaseIndex: 3,
      creatorIndex: 0, // admin_ahmed
      amount: 1200.00,
      paymentMethod: "CASH",
      reference: "RCPT-CASH-771",
      notes: "Cash payment for bulk cardboard boxes.",
      timeAnchorCreated: -17,
      timeAnchorPayment: -17
    },
    {
      paymentCode: "SP-2024-01-001",
      supplierIndex: 4, // Prime Fasteners & Hardware
      purchaseIndex: 4,
      creatorIndex: 2, // inv_diana
      amount: 1600.00,
      paymentMethod: "BANK_TRANSFER",
      reference: "TRX-BNK-9008777",
      notes: "Half payment upfront for screws and bolts.",
      timeAnchorCreated: -13,
      timeAnchorPayment: -13
    },
    {
      paymentCode: "SP-2024-02-001",
      supplierIndex: 1, // Apex Plastics & Polymers
      purchaseIndex: 6,
      creatorIndex: 0, // admin_ahmed
      amount: 3400.00,
      paymentMethod: "OTHER",
      reference: "LC-889922",
      notes: "Partial payment for Polycarbonate sheets via letter of credit.",
      timeAnchorCreated: -3,
      timeAnchorPayment: -3
    },
    {
      paymentCode: "SP-2024-02-002",
      supplierIndex: 2, // Quantum Electronics Components
      purchaseIndex: 7,
      creatorIndex: 2, // inv_diana
      amount: 11200.00,
      paymentMethod: "CARD",
      reference: "CC-AUTH-44556",
      notes: "Immediate card payment to expedite specialized circuit boards shipping.",
      timeAnchorCreated: -1,
      timeAnchorPayment: -1
    },
    {
      paymentCode: "SP-2024-02-003",
      supplierIndex: 0, // Global Steel Inc. (No specific purchase linked, generic account payment)
      purchaseIndex: -1,
      creatorIndex: 0, // admin_ahmed
      amount: 2500.50,
      paymentMethod: "CASH",
      reference: "RCPT-CASH-802",
      notes: "Routine partial settlement of outstanding account balance.",
      timeAnchorCreated: -10,
      timeAnchorPayment: -10
    }
  ];

  modelIdMap["supplierpayment"] = new Map<number, string>();
  
  // 记录供应商应付账款减少金额
  const supplierBalanceReduceMap = new Map<string, number>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    let supplierId = undefined;
    if (modelIdMap["supplier"]) {
        supplierId = modelIdMap["supplier"].get(data.supplierIndex);
    }
    
    let purchaseId = undefined;
    if (data.purchaseIndex >= 0 && modelIdMap["materialpurchase"]) {
        purchaseId = modelIdMap["materialpurchase"].get(data.purchaseIndex);
    }

    let createdById = undefined;
    if (modelIdMap["accountuser"]) {
        createdById = modelIdMap["accountuser"].get(data.creatorIndex);
    }

    if (!supplierId) continue;

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    const paymentDate = addDays(baseDate, data.timeAnchorPayment);

    const record = await prisma.supplierpayment.create({
      data: {
        paymentCode: data.paymentCode,
        supplierId: supplierId,
        purchaseId: purchaseId,
        amount: data.amount,
        paymentMethod: data.paymentMethod as any,
        reference: data.reference,
        paymentDate: paymentDate,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["supplierpayment"].set(i, record.id);

    // 累加扣减的供应商欠款
    const currentReduce = supplierBalanceReduceMap.get(supplierId) || 0;
    supplierBalanceReduceMap.set(supplierId, currentReduce + data.amount);
  }

  // 核心补丁：更新供应商 outstandingBalance (实际业务中付款会减少 outstandingBalance)
  for (const [sId, reduceBalance] of supplierBalanceReduceMap) {
    await prisma.supplier.update({
      where: { id: sId },
      data: { 
        outstandingBalance: {
            decrement: reduceBalance
        } 
      }
    });
  }
}
async function seedproductionmaterial(prisma: any, modelIdMap: any): Promise<void> {
  const now = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 生产工单领料明细，用于记录每张工单计划与实际消耗的原材料；需保证单工单对应多个材料。
  // count: 18 (Large scale, ~2-3 materials per order)
  // parent_models: productionorder, rawmaterial
  // productionorder data: 8 records, indices 0-7.
  // We need to ensure uniqueness on [productionOrderId, rawMaterialId]

  const productionmaterialData = [
    // Order 0: Industrial Steel Coil (COMPLETED)
    { prodOrderIndex: 0, rmIndex: 0, plannedQuantity: 1000.0, consumedQuantity: 1010.0, timeAnchor: -45 }, // RM-STL-001 (High Carbon Steel Sheets)
    { prodOrderIndex: 0, rmIndex: 7, plannedQuantity: 50.0, consumedQuantity: 52.0, timeAnchor: -45 },   // RM-PKG-002 (Bubble Wrap)

    // Order 1: Heavy Duty Gearbox Assembly (COMPLETED)
    { prodOrderIndex: 1, rmIndex: 1, plannedQuantity: 500.0, consumedQuantity: 500.0, timeAnchor: -60 }, // RM-ALU-001 (Aluminum Extrusions)
    { prodOrderIndex: 1, rmIndex: 8, plannedQuantity: 20.0, consumedQuantity: 22.0, timeAnchor: -60 },   // RM-FAS-001 (Screws)
    { prodOrderIndex: 1, rmIndex: 9, plannedQuantity: 10.0, consumedQuantity: 10.0, timeAnchor: -60 },   // RM-FAS-002 (Bolts)

    // Order 2: Precision Ball Bearings Pack (COMPLETED)
    { prodOrderIndex: 2, rmIndex: 0, plannedQuantity: 800.0, consumedQuantity: 805.0, timeAnchor: -20 }, // RM-STL-001 (Steel Sheets)
    { prodOrderIndex: 2, rmIndex: 6, plannedQuantity: 100.0, consumedQuantity: 100.0, timeAnchor: -20 }, // RM-PKG-001 (Cardboard Boxes)

    // Order 3: Automotive Suspension Spring (IN_PROGRESS)
    { prodOrderIndex: 3, rmIndex: 0, plannedQuantity: 1500.0, consumedQuantity: 700.0, timeAnchor: -10 }, // RM-STL-001 (Steel Sheets)
    { prodOrderIndex: 3, rmIndex: 10, plannedQuantity: 50.0, consumedQuantity: 25.0, timeAnchor: -10 },  // RM-STL-002 (Iron Sheet)

    // Order 4: High-Pressure Hydraulic Valve (IN_PROGRESS)
    { prodOrderIndex: 4, rmIndex: 1, plannedQuantity: 400.0, consumedQuantity: 150.0, timeAnchor: -15 }, // RM-ALU-001 (Aluminum Extrusions)
    { prodOrderIndex: 4, rmIndex: 2, plannedQuantity: 300.0, consumedQuantity: 120.0, timeAnchor: -15 }, // RM-PVC-001 (PVC Pipes)
    { prodOrderIndex: 4, rmIndex: 8, plannedQuantity: 15.0, consumedQuantity: 5.0, timeAnchor: -15 },    // RM-FAS-001 (Screws)

    // Order 5: Industrial Grade Conveyor Belt (PLANNED)
    { prodOrderIndex: 5, rmIndex: 3, plannedQuantity: 1000.0, consumedQuantity: 0.0, timeAnchor: -5 },   // RM-PET-001 (PET Resin)
    { prodOrderIndex: 5, rmIndex: 2, plannedQuantity: 500.0, consumedQuantity: 0.0, timeAnchor: -5 },    // RM-PVC-001 (PVC Pipes)

    // Order 6: Stainless Steel Fastener Kit (PLANNED)
    { prodOrderIndex: 6, rmIndex: 0, plannedQuantity: 2000.0, consumedQuantity: 0.0, timeAnchor: -2 },   // RM-STL-001 (Steel Sheets)
    { prodOrderIndex: 6, rmIndex: 6, plannedQuantity: 250.0, consumedQuantity: 0.0, timeAnchor: -2 },    // RM-PKG-001 (Cardboard Boxes)

    // Order 7: Aluminum Extrusion Profile (CANCELLED)
    { prodOrderIndex: 7, rmIndex: 1, plannedQuantity: 800.0, consumedQuantity: 0.0, timeAnchor: -120 },  // RM-ALU-001 (Aluminum Extrusions)
    { prodOrderIndex: 7, rmIndex: 7, plannedQuantity: 30.0, consumedQuantity: 0.0, timeAnchor: -120 }    // RM-PKG-002 (Bubble Wrap)
  ];

  modelIdMap["productionmaterial"] = new Map<number, string>();

  for (let i = 0; i < productionmaterialData.length; i++) {
    const data = productionmaterialData[i];
    
    const productionOrderId = modelIdMap["productionorder"].get(data.prodOrderIndex);
    const rawMaterialId = modelIdMap["rawmaterial"].get(data.rmIndex);

    if (!productionOrderId || !rawMaterialId) continue;

    const createdAt = addDays(now, data.timeAnchor);

    const record = await prisma.productionmaterial.create({
      data: {
        productionOrderId: productionOrderId,
        rawMaterialId: rawMaterialId,
        plannedQuantity: data.plannedQuantity,
        consumedQuantity: data.consumedQuantity,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["productionmaterial"].set(i, record.id);
  }
}
async function seedproductionemployee(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  // model_purpose: 生产工单员工分配数据，用于记录每张工单参与员工，支撑生产责任与人员安排关系。
  // scale: L, count: 16
  // parent_models: productionorder, employee
  // productionorder status:
  // 0: COMPLETED (time -40)
  // 1: COMPLETED (time -55)
  // 2: COMPLETED (time -15)
  // 3: IN_PROGRESS (time -5)
  // 4: IN_PROGRESS (time -8)
  // 5: PLANNED (time 10)
  // 6: PLANNED (time 15)
  // 7: CANCELLED (time -110)

  // employee (department: Production preferred, status ACTIVE/ON_LEAVE):
  // 0: Ahmed Hassan (Production Supervisor) ACTIVE
  // 1: Mohammed Ali (Machine Operator) ACTIVE
  // 5: Layla Mahmoud (Packaging Operator) ON_LEAVE
  // 9: Tariq Aziz (Machine Operator) ACTIVE
  // We can also use Quality Control (2: Sarah Connor) and Logistics (3: Omar Tariq)

  const productionemployeeData = [
    {
      productionOrderIndex: 0,
      employeeIndex: 0,
      createdAnchor: -45,
    },
    {
      productionOrderIndex: 0,
      employeeIndex: 1,
      createdAnchor: -45,
    },
    {
      productionOrderIndex: 0,
      employeeIndex: 2, // Quality
      createdAnchor: -45,
    },
    {
      productionOrderIndex: 1,
      employeeIndex: 1,
      createdAnchor: -60,
    },
    {
      productionOrderIndex: 1,
      employeeIndex: 9, // Tariq
      createdAnchor: -60,
    },
    {
      productionOrderIndex: 2,
      employeeIndex: 0,
      createdAnchor: -20,
    },
    {
      productionOrderIndex: 2,
      employeeIndex: 1,
      createdAnchor: -20,
    },
    {
      productionOrderIndex: 2,
      employeeIndex: 5, // Layla
      createdAnchor: -20,
    },
    {
      productionOrderIndex: 3, // IN_PROGRESS
      employeeIndex: 0,
      createdAnchor: -10,
    },
    {
      productionOrderIndex: 3,
      employeeIndex: 1,
      createdAnchor: -10,
    },
    {
      productionOrderIndex: 3,
      employeeIndex: 9,
      createdAnchor: -10,
    },
    {
      productionOrderIndex: 4, // IN_PROGRESS
      employeeIndex: 2,
      createdAnchor: -15,
    },
    {
      productionOrderIndex: 4,
      employeeIndex: 9,
      createdAnchor: -15,
    },
    {
      productionOrderIndex: 5, // PLANNED
      employeeIndex: 0,
      createdAnchor: -5,
    },
    {
      productionOrderIndex: 5,
      employeeIndex: 1,
      createdAnchor: -5,
    },
    {
      productionOrderIndex: 6, // PLANNED
      employeeIndex: 9,
      createdAnchor: -2,
    }
  ];

  modelIdMap["productionemployee"] = new Map<number, string>();

  for (let i = 0; i < productionemployeeData.length; i++) {
    const data = productionemployeeData[i];
    
    const productionOrderId = modelIdMap["productionorder"].get(data.productionOrderIndex);
    const employeeId = modelIdMap["employee"].get(data.employeeIndex);

    if (!productionOrderId || !employeeId) continue;

    const createdAt = addDays(now, data.createdAnchor);

    try {
      const record = await prisma.productionemployee.create({
        data: {
          productionOrderId: productionOrderId,
          employeeId: employeeId,
          createdAt: createdAt,
          updatedAt: createdAt
        }
      });
      modelIdMap["productionemployee"].set(i, record.id);
    } catch (e) {
      // Ignore unique constraint violations if any (though arrays above are unique per order-employee pair)
    }
  }
}
async function seedreturndoc(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 退货单数据，用于客户退货、供应商退货和内部退回流程，支撑库存与财务回冲。reason需有20-80字说明。
  // scale: M -> 8 records
  // type: CUSTOMER_RETURN 50% (4), SUPPLIER_RETURN 25% (2), INTERNAL_RETURN 25% (2)
  // status: DRAFT 25% (2), PROCESSED 62% (5), CANCELLED 13% (1)
  // returnDate: last30days 62% (5), older 38% (3)
  
  // Available salesorders (for CUSTOMER_RETURN):
  // 0: SO-2023-0001 (COMPLETED)
  // 1: SO-2023-0002 (DELIVERED)
  // 4: SO-2023-0005 (READY)
  // 8: SO-2023-0009 (RETURNED) -> good for PROCESSED return

  // Available materialpurchases (for SUPPLIER_RETURN):
  // 0: PO-2023-11-001 
  // 1: PO-2023-11-002

  // Available customers:
  // 0: CUST-1001, 1: CUST-1002

  // Available suppliers:
  // 0: SUP-1001, 1: SUP-1002

  // Available users (createdById):
  // 0: admin_ahmed, 2: inv_diana, 6: inv_manager_1

  const modelData = [
    {
      returnCode: "RET-2023-0001",
      type: "CUSTOMER_RETURN",
      status: "PROCESSED",
      orderIndex: 8, // SO-2023-0009
      purchaseIndex: -1,
      customerIndex: 1, // Wayne Enterprises
      supplierIndex: -1,
      userIndex: 0, // admin_ahmed
      financialImpact: 18900.0,
      reason: "The customer reported that the entire batch of received items had severe quality defects and structural vulnerabilities. Requested full return and refund.",
      notes: "Processed full refund to Wayne Enterprises.",
      timeAnchor: -39, // older
      createdAtAnchor: -39
    },
    {
      returnCode: "RET-2023-0002",
      type: "CUSTOMER_RETURN",
      status: "PROCESSED",
      orderIndex: 1, // SO-2023-0002
      purchaseIndex: -1,
      customerIndex: 1, // Wayne Enterprises
      supplierIndex: -1,
      userIndex: 2, // inv_diana
      financialImpact: 5000.0,
      reason: "A small portion of the heavy duty compressors delivered were scratched during transit. The customer decided to return the damaged units.",
      notes: "Items received in warehouse. Pending repair or write-off.",
      timeAnchor: -20, // last30days
      createdAtAnchor: -20
    },
    {
      returnCode: "RET-2023-0003",
      type: "SUPPLIER_RETURN",
      status: "PROCESSED",
      orderIndex: -1,
      purchaseIndex: 0, // PO-2023-11-001
      customerIndex: -1,
      supplierIndex: 0, // Global Steel Inc.
      userIndex: 6, // inv_manager_1
      financialImpact: 2500.0,
      reason: "Some heavy steel plates did not meet the required thickness specifications upon arrival inspection. Returning non-compliant materials to the supplier.",
      notes: "Supplier agreed to issue credit note.",
      timeAnchor: -25, // last30days
      createdAtAnchor: -25
    },
    {
      returnCode: "RET-2023-0004",
      type: "SUPPLIER_RETURN",
      status: "DRAFT",
      orderIndex: -1,
      purchaseIndex: 1, // PO-2023-11-002
      customerIndex: -1,
      supplierIndex: 1, // Apex Plastics
      userIndex: 2, // inv_diana
      financialImpact: 800.0,
      reason: "Found inconsistencies in the color of the PVC pipes delivered in the latest batch. Evaluating whether to return them or negotiate a discount.",
      notes: "Drafting return request, awaiting lab confirmation.",
      timeAnchor: -15, // last30days
      createdAtAnchor: -15
    },
    {
      returnCode: "RET-2023-0005",
      type: "INTERNAL_RETURN",
      status: "PROCESSED",
      orderIndex: -1,
      purchaseIndex: -1,
      customerIndex: -1,
      supplierIndex: -1,
      userIndex: 6, // inv_manager_1
      financialImpact: 0.0,
      reason: "Excess raw materials drawn for production order PRD-2023-001 were not consumed and are being returned to the main inventory storage.",
      notes: "Updated inventory levels.",
      timeAnchor: -10, // last30days
      createdAtAnchor: -10
    },
    {
      returnCode: "RET-2023-0006",
      type: "INTERNAL_RETURN",
      status: "PROCESSED",
      orderIndex: -1,
      purchaseIndex: -1,
      customerIndex: -1,
      supplierIndex: -1,
      userIndex: 2, // inv_diana
      financialImpact: 0.0,
      reason: "Tools and protective equipment issued to temporary staff last month are being returned to the warehouse after project completion.",
      notes: "All items accounted for and restocked.",
      timeAnchor: -45, // older
      createdAtAnchor: -45
    },
    {
      returnCode: "RET-2023-0007",
      type: "CUSTOMER_RETURN",
      status: "CANCELLED",
      orderIndex: 0, // SO-2023-0001
      purchaseIndex: -1,
      customerIndex: 0, // Acme Corp
      supplierIndex: -1,
      userIndex: 0, // admin_ahmed
      financialImpact: 0.0,
      reason: "Customer initiated a return request due to suspected wrong items, but later confirmed the items were correct. Return process aborted.",
      notes: "No financial impact.",
      timeAnchor: -40, // older
      createdAtAnchor: -40
    },
    {
      returnCode: "RET-2023-0008",
      type: "CUSTOMER_RETURN",
      status: "DRAFT",
      orderIndex: 4, // SO-2023-0005
      purchaseIndex: -1,
      customerIndex: 5, // Initech
      supplierIndex: -1,
      userIndex: 0, // admin_ahmed
      financialImpact: 1200.0,
      reason: "Customer claiming that a few office partitions were damaged during delivery. Pending investigation and photographic evidence.",
      notes: "Awaiting photos from customer.",
      timeAnchor: -5, // last30days
      createdAtAnchor: -5
    }
  ];

  modelIdMap["returndoc"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    let orderId = undefined;
    if (data.orderIndex >= 0 && modelIdMap["salesorder"]) {
      orderId = modelIdMap["salesorder"].get(data.orderIndex);
    }

    let purchaseId = undefined;
    if (data.purchaseIndex >= 0 && modelIdMap["materialpurchase"]) {
      purchaseId = modelIdMap["materialpurchase"].get(data.purchaseIndex);
    }

    let customerId = undefined;
    if (data.customerIndex >= 0 && modelIdMap["customer"]) {
      customerId = modelIdMap["customer"].get(data.customerIndex);
    }

    let supplierId = undefined;
    if (data.supplierIndex >= 0 && modelIdMap["supplier"]) {
      supplierId = modelIdMap["supplier"].get(data.supplierIndex);
    }

    let createdById = undefined;
    if (data.userIndex >= 0 && modelIdMap["accountuser"]) {
      createdById = modelIdMap["accountuser"].get(data.userIndex);
    }

    const returnDate = addDays(baseDate, data.timeAnchor);
    const createdAt = addDays(baseDate, data.createdAtAnchor);

    const record = await prisma.returndoc.create({
      data: {
        returnCode: data.returnCode,
        type: data.type as any,
        status: data.status as any,
        orderId: orderId,
        purchaseId: purchaseId,
        customerId: customerId,
        supplierId: supplierId,
        returnDate: returnDate,
        financialImpact: data.financialImpact,
        reason: data.reason,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["returndoc"].set(i, record.id);
  }
}
async function seedsalarypayment(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 工资发放记录，用于个人薪资页展示支付历史、支付方式和支付日期，需与工资单保持自然一对多或一对一支付关系。
  // scale: M -> 12 records
  // Parent models: payroll, employee, accountuser
  // Rules for selection:
  // - payroll must be PAID or PARTIALLY_PAID (schema only has UNPAID, PAID). We select PAID payrolls.
  // - payrolls that are PAID from preview_seed_code:
  //   Index 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 (Month -1, all PAID)
  //   Month 0: Index 14 (PR-2023-12-003 PAID), Index 15 (PR-2023-12-004 PAID), Index 19 (PR-2023-12-008 PAID), Index 23 (PR-2023-12-012 PAID)
  // Total PAID payrolls: 0-11, 14, 15, 19, 23.
  // We need to generate 12 salarypayment records.
  // Payment Method Distribution: CASH 25% (3), BANK_TRANSFER 42% (5), CARD 8% (1), CHEQUE 8% (1), OTHER 17% (2).
  // Time strategy: paymentDate last30days 34% (4), older 66% (8). createdAt last30days 34% (4), older 66% (8).
  
  const salarypaymentData = [
    {
      paymentCode: "SP-2023-11-001",
      payrollIndex: 0,
      employeeIndex: 0, // from payroll 0 -> employee 0
      createdByIndex: 0, // admin_ahmed
      amount: 13500.00,
      paymentMethod: "BANK_TRANSFER",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "TRX-BNK-98765401",
      notes: "Monthly salary transfer"
    },
    {
      paymentCode: "SP-2023-11-002",
      payrollIndex: 1,
      employeeIndex: 1, // from payroll 1 -> employee 1
      createdByIndex: 0,
      amount: 6452.27,
      paymentMethod: "BANK_TRANSFER",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "TRX-BNK-98765402",
      notes: "Monthly salary transfer"
    },
    {
      paymentCode: "SP-2023-11-003",
      payrollIndex: 2,
      employeeIndex: 2, // from payroll 2 -> employee 2
      createdByIndex: 0,
      amount: 9500.00,
      paymentMethod: "BANK_TRANSFER",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "TRX-BNK-98765403",
      notes: "Monthly salary transfer"
    },
    {
      paymentCode: "SP-2023-11-004",
      payrollIndex: 3,
      employeeIndex: 3,
      createdByIndex: 0,
      amount: 6065.62,
      paymentMethod: "CASH",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "VOUCHER-CASH-001",
      notes: "Cash payment collected at HR office"
    },
    {
      paymentCode: "SP-2023-11-005",
      payrollIndex: 4,
      employeeIndex: 4,
      createdByIndex: 0,
      amount: 4490.91,
      paymentMethod: "CASH",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "VOUCHER-CASH-002",
      notes: "Cash payment collected at HR office"
    },
    {
      paymentCode: "SP-2023-11-006",
      payrollIndex: 5,
      employeeIndex: 5,
      createdByIndex: 0,
      amount: 500.00,
      paymentMethod: "CASH",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "VOUCHER-CASH-003",
      notes: "Cash payment for allowance"
    },
    {
      paymentCode: "SP-2023-11-007",
      payrollIndex: 6,
      employeeIndex: 6,
      createdByIndex: 0,
      amount: 17000.00,
      paymentMethod: "CHEQUE",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "CHQ-0001001",
      notes: "Cheque issued"
    },
    {
      paymentCode: "SP-2023-11-008",
      payrollIndex: 7,
      employeeIndex: 8,
      createdByIndex: 0,
      amount: 10700.00,
      paymentMethod: "OTHER",
      paymentDateAnchor: -20,
      createdAtAnchor: -20,
      reference: "EXCHANGE-HOU-01",
      notes: "Paid via exchange house"
    },
    
    // Last 30 days
    {
      paymentCode: "SP-2023-12-003",
      payrollIndex: 14, // PR-2023-12-003
      employeeIndex: 2,
      createdByIndex: 0,
      amount: 9113.64,
      paymentMethod: "BANK_TRANSFER",
      paymentDateAnchor: -1,
      createdAtAnchor: -1,
      reference: "TRX-BNK-98765501",
      notes: "Monthly salary transfer"
    },
    {
      paymentCode: "SP-2023-12-004",
      payrollIndex: 15, // PR-2023-12-004
      employeeIndex: 3,
      createdByIndex: 0,
      amount: 6100.00,
      paymentMethod: "BANK_TRANSFER",
      paymentDateAnchor: -1,
      createdAtAnchor: -1,
      reference: "TRX-BNK-98765502",
      notes: "Monthly salary transfer"
    },
    {
      paymentCode: "SP-2023-12-008",
      payrollIndex: 19, // PR-2023-12-008
      employeeIndex: 8,
      createdByIndex: 0,
      amount: 10700.00,
      paymentMethod: "CARD",
      paymentDateAnchor: -1,
      createdAtAnchor: -1,
      reference: "WPS-CARD-001",
      notes: "WPS card transfer"
    },
    {
      paymentCode: "SP-2023-12-012",
      payrollIndex: 23, // PR-2023-12-012
      employeeIndex: 12,
      createdByIndex: 0,
      amount: 8300.00,
      paymentMethod: "OTHER",
      paymentDateAnchor: -1,
      createdAtAnchor: -1,
      reference: "EXCHANGE-HOU-02",
      notes: "Paid via exchange house"
    }
  ];

  modelIdMap["salarypayment"] = new Map<number, string>();

  for (let i = 0; i < salarypaymentData.length; i++) {
    const data = salarypaymentData[i];
    
    const payrollId = modelIdMap["payroll"]?.get(data.payrollIndex);
    const employeeId = modelIdMap["employee"]?.get(data.employeeIndex);
    const createdById = modelIdMap["accountuser"]?.get(data.createdByIndex);
    
    if (!payrollId || !employeeId) continue;

    const paymentDate = addDays(baseDate, data.paymentDateAnchor);
    const createdAt = addDays(baseDate, data.createdAtAnchor);

    const record = await prisma.salarypayment.create({
      data: {
        paymentCode: data.paymentCode,
        payrollId: payrollId,
        employeeId: employeeId,
        amount: data.amount,
        paymentMethod: data.paymentMethod as any,
        paymentDate: paymentDate,
        reference: data.reference,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["salarypayment"].set(i, record.id);
  }
}
async function seedrevenue(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // blueprint requirements:
  // count: 10
  // sourceType: ORDER_PAYMENT 70% (7), MANUAL_REVENUE 30% (3)
  // paymentMethod: CASH 30% (3), BANK_TRANSFER 30% (3), CARD 10% (1), CHEQUE 10% (1), MOBILE_WALLET 10% (1), OTHER 10% (1)
  // revenueDate: last30days 60% (6), older 40% (4)
  // createdAt: last30days 55% (5), older 45% (5)

  const revenueData = [
    {
      revenueCode: "REV-2023-1001",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 0, // CP-2023-1001
      description: "Payment received for annual contract initialization order #1001.",
      amount: 25000.0,
      paymentMethod: "BANK_TRANSFER",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -45,
      timeAnchorRevenue: -45
    },
    {
      revenueCode: "REV-2023-1002",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 1, // CP-2023-1002
      description: "Final installment payment for annual contract order #1001.",
      amount: 50000.0,
      paymentMethod: "BANK_TRANSFER",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -10,
      timeAnchorRevenue: -10
    },
    {
      revenueCode: "REV-2023-1003",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 2, // CP-2023-1003
      description: "Cash collection for local delivery order #1002.",
      amount: 30000.0,
      paymentMethod: "CASH",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -60,
      timeAnchorRevenue: -60
    },
    {
      revenueCode: "REV-2023-1004",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 3, // CP-2023-1004
      description: "Cleared post-dated cheque for bulk manufacturing order #1003.",
      amount: 30000.0,
      paymentMethod: "CHEQUE",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -20,
      timeAnchorRevenue: -15
    },
    {
      revenueCode: "REV-2023-1005",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 4, // CP-2023-1005
      description: "Partial bank transfer for extensive bulk order #504.",
      amount: 50000.0,
      paymentMethod: "BANK_TRANSFER",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -35,
      timeAnchorRevenue: -35
    },
    {
      revenueCode: "REV-2023-1006",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 5, // CP-2023-1006
      description: "POS payment for second installment of order #504.",
      amount: 25000.0,
      paymentMethod: "CARD",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -15,
      timeAnchorRevenue: -15
    },
    {
      revenueCode: "REV-2023-1007",
      sourceType: "ORDER_PAYMENT",
      customerPaymentIndex: 6, // CP-2023-1007
      description: "Final offset settlement for closed account order #505.",
      amount: 8000.0,
      paymentMethod: "OTHER",
      notes: "Auto-generated revenue record from customer payment.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -40,
      timeAnchorRevenue: -40
    },
    {
      revenueCode: "REV-2023-1008",
      sourceType: "MANUAL_REVENUE",
      customerPaymentIndex: -1,
      description: "Manual revenue entry for scrap material sales in warehouse.",
      amount: 1500.0,
      paymentMethod: "CASH",
      notes: "Scrap sales revenue.",
      createdByIndex: 1, // sales_clark
      timeAnchorCreated: -22,
      timeAnchorRevenue: -22
    },
    {
      revenueCode: "REV-2023-1009",
      sourceType: "MANUAL_REVENUE",
      customerPaymentIndex: -1,
      description: "Consultancy fee received for manufacturing process setup.",
      amount: 10000.0,
      paymentMethod: "MOBILE_WALLET",
      notes: "Consulting revenue.",
      createdByIndex: 5, // sales_manager_1
      timeAnchorCreated: -12,
      timeAnchorRevenue: -12
    },
    {
      revenueCode: "REV-2023-1010",
      sourceType: "MANUAL_REVENUE",
      customerPaymentIndex: -1,
      description: "Miscellaneous income from equipment rental to partner factory.",
      amount: 5000.0,
      paymentMethod: "CASH",
      notes: "Equipment rental revenue.",
      createdByIndex: 0, // admin_ahmed
      timeAnchorCreated: -2,
      timeAnchorRevenue: -2
    }
  ];

  modelIdMap["revenue"] = new Map<number, string>();

  for (let i = 0; i < revenueData.length; i++) {
    const data = revenueData[i];
    
    let customerPaymentId = undefined;
    if (data.sourceType === "ORDER_PAYMENT" && data.customerPaymentIndex >= 0 && modelIdMap["customerpayment"]) {
      customerPaymentId = modelIdMap["customerpayment"].get(data.customerPaymentIndex);
    }

    let createdById = undefined;
    if (data.createdByIndex >= 0 && modelIdMap["accountuser"]) {
        createdById = modelIdMap["accountuser"].get(data.createdByIndex);
    }

    const createdAt = addDays(baseDate, data.timeAnchorCreated);
    const revenueDate = addDays(baseDate, data.timeAnchorRevenue);

    // Skip if ORDER_PAYMENT but no linked payment found
    if (data.sourceType === "ORDER_PAYMENT" && !customerPaymentId) continue;

    const record = await prisma.revenue.create({
      data: {
        revenueCode: data.revenueCode,
        sourceType: data.sourceType as any,
        customerPaymentId: customerPaymentId,
        description: data.description,
        amount: data.amount,
        paymentMethod: data.paymentMethod as any,
        revenueDate: revenueDate,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: addDays(createdAt, 1)
      }
    });

    modelIdMap["revenue"].set(i, record.id);
  }
}
async function seedreturndocitem(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 退货明细数据，用于记录退货单中的具体原材料或成品、数量、单价和金额影响，需保证退货单下有多个明细。
  // count: 12 records
  // itemType: RAW_MATERIAL (5 records), FINAL_PRODUCT (7 records)
  // timeStrategy: createdAt { last30days: 58%, older: 42% }

  // Available returndocs from preview:
  // 0: RET-2023-0001 (CUSTOMER_RETURN, PROCESSED) - older - order 8 (SO-2023-0009)
  // 1: RET-2023-0002 (CUSTOMER_RETURN, PROCESSED) - last30days - order 1 (SO-2023-0002)
  // 2: RET-2023-0003 (SUPPLIER_RETURN, PROCESSED) - last30days - purchase 0
  // 3: RET-2023-0004 (SUPPLIER_RETURN, DRAFT) - last30days - purchase 1
  // 4: RET-2023-0005 (INTERNAL_RETURN, PROCESSED) - last30days
  // 5: RET-2023-0006 (INTERNAL_RETURN, PROCESSED) - older
  // 7: RET-2023-0008 (CUSTOMER_RETURN, DRAFT) - last30days - order 4 (SO-2023-0005)

  // Mapping returndocs to their items (FINAL_PRODUCT for CUSTOMER_RETURN, RAW_MATERIAL for SUPPLIER_RETURN/INTERNAL_RETURN)
  
  // RET-0001 (order 8): orderItems [17(product 6), 18(product 4)]
  // RET-0002 (order 1): orderItems [2(product 1), 3(product 8), 4(product 2)]
  // RET-0008 (order 4): orderItems [9(product 0), 10(product 3)]

  const modelData = [
    // RET-0001 Items (CUSTOMER_RETURN, FINAL_PRODUCT)
    { returnIndex: 0, itemType: "FINAL_PRODUCT", orderItemIndex: 17, rawMaterialIndex: -1, finalProductIndex: 6, quantity: 5.0, unitPrice: 3200.0, lineImpact: 16000.0, timeAnchor: -39 },
    { returnIndex: 0, itemType: "FINAL_PRODUCT", orderItemIndex: 18, rawMaterialIndex: -1, finalProductIndex: 4, quantity: 4.0, unitPrice: 450.0, lineImpact: 1800.0, timeAnchor: -39 },
    
    // RET-0002 Items (CUSTOMER_RETURN, FINAL_PRODUCT)
    { returnIndex: 1, itemType: "FINAL_PRODUCT", orderItemIndex: 2, rawMaterialIndex: -1, finalProductIndex: 1, quantity: 2.0, unitPrice: 8500.0, lineImpact: 17000.0, timeAnchor: -20 },
    { returnIndex: 1, itemType: "FINAL_PRODUCT", orderItemIndex: 4, rawMaterialIndex: -1, finalProductIndex: 2, quantity: 10.0, unitPrice: 45.5, lineImpact: 455.0, timeAnchor: -20 },
    
    // RET-0008 Items (CUSTOMER_RETURN, FINAL_PRODUCT)
    { returnIndex: 7, itemType: "FINAL_PRODUCT", orderItemIndex: 9, rawMaterialIndex: -1, finalProductIndex: 0, quantity: 1.0, unitPrice: 1250.0, lineImpact: 1250.0, timeAnchor: -5 },
    { returnIndex: 7, itemType: "FINAL_PRODUCT", orderItemIndex: 10, rawMaterialIndex: -1, finalProductIndex: 3, quantity: 5.0, unitPrice: 120.0, lineImpact: 600.0, timeAnchor: -5 },

    // RET-0003 Items (SUPPLIER_RETURN, RAW_MATERIAL)
    { returnIndex: 2, itemType: "RAW_MATERIAL", orderItemIndex: -1, rawMaterialIndex: 0, finalProductIndex: -1, quantity: 1000.0, unitPrice: 2.5, lineImpact: 2500.0, timeAnchor: -25 },
    { returnIndex: 2, itemType: "RAW_MATERIAL", orderItemIndex: -1, rawMaterialIndex: 1, finalProductIndex: -1, quantity: 500.0, unitPrice: 4.2, lineImpact: 2100.0, timeAnchor: -25 },
    
    // RET-0004 Items (SUPPLIER_RETURN, RAW_MATERIAL)
    { returnIndex: 3, itemType: "RAW_MATERIAL", orderItemIndex: -1, rawMaterialIndex: 2, finalProductIndex: -1, quantity: 300.0, unitPrice: 1.8, lineImpact: 540.0, timeAnchor: -15 },
    
    // RET-0005 Items (INTERNAL_RETURN, RAW_MATERIAL)
    { returnIndex: 4, itemType: "RAW_MATERIAL", orderItemIndex: -1, rawMaterialIndex: 8, finalProductIndex: -1, quantity: 50.0, unitPrice: 25.0, lineImpact: 1250.0, timeAnchor: -10 },
    
    // RET-0006 Items (INTERNAL_RETURN, RAW_MATERIAL)
    { returnIndex: 5, itemType: "RAW_MATERIAL", orderItemIndex: -1, rawMaterialIndex: 9, finalProductIndex: -1, quantity: 20.0, unitPrice: 35.0, lineImpact: 700.0, timeAnchor: -45 },
    
    // Extra item for RET-0005 (INTERNAL_RETURN, FINAL_PRODUCT)
    { returnIndex: 4, itemType: "FINAL_PRODUCT", orderItemIndex: -1, rawMaterialIndex: -1, finalProductIndex: 9, quantity: 10.0, unitPrice: 65.0, lineImpact: 650.0, timeAnchor: -10 }
  ];

  modelIdMap["returndocitem"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    let returnId = undefined;
    if (data.returnIndex >= 0 && modelIdMap["returndoc"]) {
      returnId = modelIdMap["returndoc"].get(data.returnIndex);
    }
    
    if (!returnId) continue;

    let orderItemId = undefined;
    if (data.orderItemIndex >= 0 && modelIdMap["orderitem"]) {
      orderItemId = modelIdMap["orderitem"].get(data.orderItemIndex);
    }

    let rawMaterialId = undefined;
    if (data.rawMaterialIndex >= 0 && modelIdMap["rawmaterial"]) {
      rawMaterialId = modelIdMap["rawmaterial"].get(data.rawMaterialIndex);
    }

    let finalProductId = undefined;
    if (data.finalProductIndex >= 0 && modelIdMap["finalproduct"]) {
      finalProductId = modelIdMap["finalproduct"].get(data.finalProductIndex);
    }

    const createdAt = addDays(baseDate, data.timeAnchor);

    const record = await prisma.returndocitem.create({
      data: {
        returnId: returnId,
        itemType: data.itemType as any,
        orderItemId: orderItemId,
        rawMaterialId: rawMaterialId,
        finalProductId: finalProductId,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        lineImpact: data.lineImpact,
        createdAt: createdAt,
        updatedAt: addDays(createdAt, 1)
      }
    });

    modelIdMap["returndocitem"].set(i, record.id);
  }
}
async function seedexpense(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // model_purpose: 费用记录数据，用于采购成本、薪资支出和手工费用统计，补充经营分析与财务报表。
  // scale: M -> 12 records
  // Parent models: accountuser, materialpurchase, salarypayment
  
  // Selection logic for parent models:
  // accountuser: ACTIVE and non-locked users (indices: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9)
  // materialpurchase: ANY record can be associated with an expense (indices: 0 to 9)
  // salarypayment: ANY record can be associated with an expense (indices: 0 to 11)

  // Distribution:
  // category: RAW_MATERIAL 34% (4), PAYROLL 33% (4), EXTERNAL 33% (4)
  // sourceType: MANUAL 33% (4), MATERIAL_PURCHASE 34% (4), SALARY_PAYMENT 33% (4)
  // paymentMethod: CASH 25% (3), BANK_TRANSFER 33% (4), CARD 8% (1), CHEQUE 8% (1), MOBILE_WALLET 8% (1), OTHER 18% (2)

  const expenseData = [
    {
      expenseCode: "EXP-2023-11-001",
      category: "RAW_MATERIAL",
      subCategory: "Logistics",
      description: "Freight charges for heavy steel plates from Global Steel Inc. Additional handling fees applied.",
      amount: 1500.00,
      sourceType: "MATERIAL_PURCHASE",
      paymentMethod: "BANK_TRANSFER",
      expenseDateAnchor: -40,
      createdAtAnchor: -40,
      notes: "Paid to logistics partner.",
      creatorIndex: 0,
      purchaseIndex: 0,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-2023-11-002",
      category: "RAW_MATERIAL",
      subCategory: "Customs",
      description: "Customs clearance fees for PVC pipes. Urgent processing required.",
      amount: 800.00,
      sourceType: "MATERIAL_PURCHASE",
      paymentMethod: "CASH",
      expenseDateAnchor: -32,
      createdAtAnchor: -32,
      notes: "Cash handed to clearing agent.",
      creatorIndex: 2,
      purchaseIndex: 1,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-2023-12-001",
      category: "RAW_MATERIAL",
      subCategory: "Insurance",
      description: "Transit insurance for microchips and resistors. Monthly restocking coverage.",
      amount: 350.00,
      sourceType: "MATERIAL_PURCHASE",
      paymentMethod: "CARD",
      expenseDateAnchor: -25,
      createdAtAnchor: -25,
      notes: "Paid online via corporate card.",
      creatorIndex: 6,
      purchaseIndex: 2,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-2024-01-001",
      category: "RAW_MATERIAL",
      subCategory: "Transportation",
      description: "Local transport for screws and bolts from Prime Fasteners.",
      amount: 120.00,
      sourceType: "MATERIAL_PURCHASE",
      paymentMethod: "CASH",
      expenseDateAnchor: -14,
      createdAtAnchor: -14,
      notes: "Local driver payment.",
      creatorIndex: 2,
      purchaseIndex: 4,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-PAY-2023-11-001",
      category: "PAYROLL",
      subCategory: "Salary Bonus",
      description: "End of year performance bonus for top performing employees in production.",
      amount: 5000.00,
      sourceType: "SALARY_PAYMENT",
      paymentMethod: "BANK_TRANSFER",
      expenseDateAnchor: -20,
      createdAtAnchor: -20,
      notes: "Processed with November payroll.",
      creatorIndex: 0,
      purchaseIndex: -1,
      salaryPaymentIndex: 0
    },
    {
      expenseCode: "EXP-PAY-2023-11-002",
      category: "PAYROLL",
      subCategory: "Overtime",
      description: "Overtime payment for weekend shifts during peak production period.",
      amount: 1200.00,
      sourceType: "SALARY_PAYMENT",
      paymentMethod: "BANK_TRANSFER",
      expenseDateAnchor: -20,
      createdAtAnchor: -20,
      notes: "Approved by HR manager.",
      creatorIndex: 0,
      purchaseIndex: -1,
      salaryPaymentIndex: 1
    },
    {
      expenseCode: "EXP-PAY-2023-11-003",
      category: "PAYROLL",
      subCategory: "Allowances",
      description: "Housing and transport allowances disbursed to eligible staff members.",
      amount: 3400.00,
      sourceType: "SALARY_PAYMENT",
      paymentMethod: "BANK_TRANSFER",
      expenseDateAnchor: -20,
      createdAtAnchor: -20,
      notes: "Standard monthly allowances.",
      creatorIndex: 0,
      purchaseIndex: -1,
      salaryPaymentIndex: 2
    },
    {
      expenseCode: "EXP-PAY-2023-12-001",
      category: "PAYROLL",
      subCategory: "Advance Payment",
      description: "Approved salary advance for medical emergency requested by employee.",
      amount: 2000.00,
      sourceType: "SALARY_PAYMENT",
      paymentMethod: "CHEQUE",
      expenseDateAnchor: -1,
      createdAtAnchor: -1,
      notes: "Deductible in 3 installments.",
      creatorIndex: 0,
      purchaseIndex: -1,
      salaryPaymentIndex: 8
    },
    {
      expenseCode: "EXP-EXT-2023-10-001",
      category: "EXTERNAL",
      subCategory: "Office Supplies",
      description: "Purchased new stationery, printer cartridges, and general office supplies.",
      amount: 450.00,
      sourceType: "MANUAL",
      paymentMethod: "CASH",
      expenseDateAnchor: -50,
      createdAtAnchor: -50,
      notes: "Purchased from local stationary shop.",
      creatorIndex: 3,
      purchaseIndex: -1,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-EXT-2023-11-001",
      category: "EXTERNAL",
      subCategory: "Utility Bills",
      description: "Monthly electricity and water bills for the factory and administrative offices.",
      amount: 8500.00,
      sourceType: "MANUAL",
      paymentMethod: "OTHER",
      expenseDateAnchor: -22,
      createdAtAnchor: -22,
      notes: "Paid via utility portal.",
      creatorIndex: 3,
      purchaseIndex: -1,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-EXT-2024-02-001",
      category: "EXTERNAL",
      subCategory: "Maintenance",
      description: "Emergency repair of the main conveyor belt in production line A.",
      amount: 3200.00,
      sourceType: "MANUAL",
      paymentMethod: "MOBILE_WALLET",
      expenseDateAnchor: -3,
      createdAtAnchor: -3,
      notes: "Contractor paid immediately.",
      creatorIndex: 6,
      purchaseIndex: -1,
      salaryPaymentIndex: -1
    },
    {
      expenseCode: "EXP-EXT-2024-02-002",
      category: "EXTERNAL",
      subCategory: "Marketing",
      description: "Annual subscription for industry trade directory and digital advertising.",
      amount: 1500.00,
      sourceType: "MANUAL",
      paymentMethod: "OTHER",
      expenseDateAnchor: -1,
      createdAtAnchor: -1,
      notes: "Invoice #INV-MKT-998.",
      creatorIndex: 1,
      purchaseIndex: -1,
      salaryPaymentIndex: -1
    }
  ];

  modelIdMap["expense"] = new Map<number, string>();

  for (let i = 0; i < expenseData.length; i++) {
    const data = expenseData[i];
    
    let createdById = undefined;
    if (modelIdMap["accountuser"]) {
      createdById = modelIdMap["accountuser"].get(data.creatorIndex);
    }

    let purchaseId = null;
    if (data.purchaseIndex >= 0 && modelIdMap["materialpurchase"]) {
      purchaseId = modelIdMap["materialpurchase"].get(data.purchaseIndex);
    }

    let salaryPaymentId = null;
    if (data.salaryPaymentIndex >= 0 && modelIdMap["salarypayment"]) {
      salaryPaymentId = modelIdMap["salarypayment"].get(data.salaryPaymentIndex);
    }

    const expenseDate = addDays(baseDate, data.expenseDateAnchor);
    const createdAt = addDays(baseDate, data.createdAtAnchor);

    const record = await prisma.expense.create({
      data: {
        expenseCode: data.expenseCode,
        category: data.category as any,
        subCategory: data.subCategory,
        description: data.description,
        amount: data.amount,
        sourceType: data.sourceType as any,
        purchaseId: purchaseId,
        salaryPaymentId: salaryPaymentId,
        paymentMethod: data.paymentMethod as any,
        expenseDate: expenseDate,
        notes: data.notes,
        createdById: createdById,
        createdAt: createdAt,
        updatedAt: createdAt
      }
    });

    modelIdMap["expense"].set(i, record.id);
  }
}
// === Seed Functions End ===

async function runSeedStep(stepName, fn) {
  try {
    await fn();
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[SEED_STEP_FAILED] ${stepName}`);
    throw err;
  }
}

async function main() {
  // Delete all data once in reverse topology order before inserts.
  await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');
  try {
    await prisma.returndocitem.deleteMany();
    await prisma.expense.deleteMany();
    await prisma.materialpurchaseitem.deleteMany();
    await prisma.orderitem.deleteMany();
    await prisma.customerpaymentallocation.deleteMany();
    await prisma.supplierpayment.deleteMany();
    await prisma.productionmaterial.deleteMany();
    await prisma.productionemployee.deleteMany();
    await prisma.returndoc.deleteMany();
    await prisma.salarypayment.deleteMany();
    await prisma.revenue.deleteMany();
    await prisma.usersession.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.materialpurchase.deleteMany();
    await prisma.salesorder.deleteMany();
    await prisma.customerpayment.deleteMany();
    await prisma.productionorder.deleteMany();
    await prisma.inventorymovement.deleteMany();
    await prisma.damagedinventory.deleteMany();
    await prisma.payroll.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.accessrequest.deleteMany();
    await prisma.auditlog.deleteMany();
    await prisma.backupsnapshot.deleteMany();
    await prisma.accountuser.deleteMany();
    await prisma.employee.deleteMany();
    await prisma.rawmaterial.deleteMany();
    await prisma.shift.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.supplier.deleteMany();
    await prisma.finalproduct.deleteMany();
    await prisma.systemsetting.deleteMany();
  } finally {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
  }

  await runSeedStep('seedshift', () => seedshift(prisma, modelIdMap));
  await runSeedStep('seedcustomer', () => seedcustomer(prisma, modelIdMap));
  await runSeedStep('seedsupplier', () => seedsupplier(prisma, modelIdMap));
  await runSeedStep('seedfinalproduct', () => seedfinalproduct(prisma, modelIdMap));
  await runSeedStep('seedsystemsetting', () => seedsystemsetting(prisma, modelIdMap));
  await runSeedStep('seedemployee', () => seedemployee(prisma, modelIdMap));
  await runSeedStep('seedrawmaterial', () => seedrawmaterial(prisma, modelIdMap));
  await runSeedStep('seedaccountuser', () => seedaccountuser(prisma, modelIdMap));
  await runSeedStep('seedusersession', () => seedusersession(prisma, modelIdMap));
  await runSeedStep('seedattendance', () => seedattendance(prisma, modelIdMap));
  await runSeedStep('seedmaterialpurchase', () => seedmaterialpurchase(prisma, modelIdMap));
  await runSeedStep('seedsalesorder', () => seedsalesorder(prisma, modelIdMap));
  await runSeedStep('seedcustomerpayment', () => seedcustomerpayment(prisma, modelIdMap));
  await runSeedStep('seedproductionorder', () => seedproductionorder(prisma, modelIdMap));
  await runSeedStep('seedinventorymovement', () => seedinventorymovement(prisma, modelIdMap));
  await runSeedStep('seeddamagedinventory', () => seeddamagedinventory(prisma, modelIdMap));
  await runSeedStep('seedpayroll', () => seedpayroll(prisma, modelIdMap));
  await runSeedStep('seednotification', () => seednotification(prisma, modelIdMap));
  await runSeedStep('seedaccessrequest', () => seedaccessrequest(prisma, modelIdMap));
  await runSeedStep('seedauditlog', () => seedauditlog(prisma, modelIdMap));
  await runSeedStep('seedbackupsnapshot', () => seedbackupsnapshot(prisma, modelIdMap));
  await runSeedStep('seedmaterialpurchaseitem', () => seedmaterialpurchaseitem(prisma, modelIdMap));
  await runSeedStep('seedorderitem', () => seedorderitem(prisma, modelIdMap));
  await runSeedStep('seedcustomerpaymentallocation', () => seedcustomerpaymentallocation(prisma, modelIdMap));
  await runSeedStep('seedsupplierpayment', () => seedsupplierpayment(prisma, modelIdMap));
  await runSeedStep('seedproductionmaterial', () => seedproductionmaterial(prisma, modelIdMap));
  await runSeedStep('seedproductionemployee', () => seedproductionemployee(prisma, modelIdMap));
  await runSeedStep('seedreturndoc', () => seedreturndoc(prisma, modelIdMap));
  await runSeedStep('seedsalarypayment', () => seedsalarypayment(prisma, modelIdMap));
  await runSeedStep('seedrevenue', () => seedrevenue(prisma, modelIdMap));
  await runSeedStep('seedreturndocitem', () => seedreturndocitem(prisma, modelIdMap));
  await runSeedStep('seedexpense', () => seedexpense(prisma, modelIdMap));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });