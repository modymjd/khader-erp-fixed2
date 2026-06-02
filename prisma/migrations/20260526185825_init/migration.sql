SET FOREIGN_KEY_CHECKS=0;
-- CreateTable
CREATE TABLE `accountuser` (
    `id` VARCHAR(36) NOT NULL,
    `account` VARCHAR(50) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `role` ENUM('ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER', 'EMPLOYEE') NOT NULL,
    `status` ENUM('PENDING_APPROVAL', 'ACTIVE', 'INACTIVE', 'LOCKED') NOT NULL DEFAULT 'PENDING_APPROVAL',
    `fullName` VARCHAR(120) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `avatarUrl` VARCHAR(700) NULL,
    `preferredLanguage` VARCHAR(10) NOT NULL DEFAULT 'ar',
    `twoFactorEnabled` BOOLEAN NOT NULL DEFAULT false,
    `twoFactorSecret` VARCHAR(255) NULL,
    `twoFactorRecoveryCodes` JSON NULL,
    `forcePasswordChange` BOOLEAN NOT NULL DEFAULT false,
    `loginAttemptCount` INTEGER NOT NULL DEFAULT 0,
    `lockedUntil` DATETIME(3) NULL,
    `lastLoginAt` DATETIME(3) NULL,
    `lastLoginIp` VARCHAR(64) NULL,
    `employeeId` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `accountuser_account_key`(`account`),
    UNIQUE INDEX `accountuser_email_key`(`email`),
    UNIQUE INDEX `accountuser_employeeId_key`(`employeeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usersession` (
    `id` VARCHAR(36) NOT NULL,
    `userId` VARCHAR(36) NOT NULL,
    `token` VARCHAR(500) NOT NULL,
    `refreshToken` VARCHAR(500) NULL,
    `deviceInfo` VARCHAR(255) NULL,
    `ipAddress` VARCHAR(64) NULL,
    `lastActivityAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `usersession_token_key`(`token`),
    UNIQUE INDEX `usersession_refreshToken_key`(`refreshToken`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `shift` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `code` VARCHAR(50) NOT NULL,
    `startTime` VARCHAR(5) NOT NULL,
    `endTime` VARCHAR(5) NOT NULL,
    `workingHours` DECIMAL(4, 2) NOT NULL,
    `lateGraceMinutes` INTEGER NOT NULL DEFAULT 0,
    `earlyLeaveMinutes` INTEGER NOT NULL DEFAULT 0,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `shift_code_key`(`code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee` (
    `id` VARCHAR(36) NOT NULL,
    `employeeCode` VARCHAR(50) NOT NULL,
    `fullName` VARCHAR(120) NOT NULL,
    `phoneNumber` VARCHAR(30) NULL,
    `nationalId` VARCHAR(50) NOT NULL,
    `position` VARCHAR(100) NOT NULL,
    `department` VARCHAR(100) NOT NULL,
    `baseSalary` DECIMAL(12, 2) NOT NULL,
    `allowances` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `hireDate` DATETIME(3) NOT NULL,
    `status` ENUM('ACTIVE', 'INACTIVE', 'TERMINATED', 'ON_LEAVE') NOT NULL DEFAULT 'ACTIVE',
    `qrCode` VARCHAR(255) NOT NULL,
    `emergencyContactName` VARCHAR(120) NULL,
    `emergencyContactPhone` VARCHAR(30) NULL,
    `address` TEXT NULL,
    `profileImageUrl` VARCHAR(700) NULL,
    `shiftId` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `employee_employeeCode_key`(`employeeCode`),
    UNIQUE INDEX `employee_nationalId_key`(`nationalId`),
    UNIQUE INDEX `employee_qrCode_key`(`qrCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `attendance` (
    `id` VARCHAR(36) NOT NULL,
    `employeeId` VARCHAR(36) NOT NULL,
    `attendanceDate` DATETIME(3) NOT NULL,
    `checkInAt` DATETIME(3) NULL,
    `checkOutAt` DATETIME(3) NULL,
    `status` ENUM('PRESENT', 'LATE', 'ABSENT', 'EARLY_LEAVE') NOT NULL,
    `method` ENUM('MANUAL', 'QR', 'SELF_SERVICE') NOT NULL,
    `lateHours` DECIMAL(6, 2) NOT NULL DEFAULT 0,
    `earlyLeaveHours` DECIMAL(6, 2) NOT NULL DEFAULT 0,
    `shiftSnapshot` JSON NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `updatedById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `attendance_employeeId_attendanceDate_key`(`employeeId`, `attendanceDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customer` (
    `id` VARCHAR(36) NOT NULL,
    `customerCode` VARCHAR(50) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `email` VARCHAR(100) NULL,
    `address` TEXT NULL,
    `category` VARCHAR(100) NULL,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `openingBalance` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `totalPurchasedQuantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `totalSalesValue` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `totalPaid` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `remainingBalance` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `paymentStatus` ENUM('FULLY_PAID', 'PARTIALLY_PAID', 'UNPAID') NOT NULL DEFAULT 'UNPAID',
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `customer_customerCode_key`(`customerCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `supplier` (
    `id` VARCHAR(36) NOT NULL,
    `supplierCode` VARCHAR(50) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `phone` VARCHAR(30) NULL,
    `email` VARCHAR(100) NULL,
    `address` TEXT NULL,
    `materialTypes` JSON NULL,
    `paymentTerms` TEXT NULL,
    `outstandingBalance` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    `notes` TEXT NULL,
    `performanceMetrics` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `supplier_supplierCode_key`(`supplierCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `rawmaterial` (
    `id` VARCHAR(36) NOT NULL,
    `materialCode` VARCHAR(50) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `materialType` VARCHAR(100) NOT NULL,
    `measurementUnit` VARCHAR(30) NOT NULL,
    `quantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `unitPrice` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `totalValue` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `lowStockThreshold` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `supplierId` VARCHAR(36) NULL,
    `lastPurchaseDate` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `rawmaterial_materialCode_key`(`materialCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `finalproduct` (
    `id` VARCHAR(36) NOT NULL,
    `productCode` VARCHAR(50) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `category` VARCHAR(100) NULL,
    `quantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `unitPrice` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `totalValue` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `lowStockThreshold` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'INACTIVE', 'DISCONTINUED') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `finalproduct_productCode_key`(`productCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `materialpurchase` (
    `id` VARCHAR(36) NOT NULL,
    `purchaseCode` VARCHAR(50) NOT NULL,
    `supplierId` VARCHAR(36) NOT NULL,
    `purchaseDate` DATETIME(3) NOT NULL,
    `totalAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `paidAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `remainingAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `paymentStatus` ENUM('UNPAID', 'PARTIALLY_PAID', 'FULLY_PAID') NOT NULL DEFAULT 'UNPAID',
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `materialpurchase_purchaseCode_key`(`purchaseCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `materialpurchaseitem` (
    `id` VARCHAR(36) NOT NULL,
    `purchaseId` VARCHAR(36) NOT NULL,
    `rawMaterialId` VARCHAR(36) NOT NULL,
    `quantity` DECIMAL(14, 3) NOT NULL,
    `unitPrice` DECIMAL(12, 2) NOT NULL,
    `lineTotal` DECIMAL(14, 2) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `salesorder` (
    `id` VARCHAR(36) NOT NULL,
    `orderCode` VARCHAR(50) NOT NULL,
    `customerId` VARCHAR(36) NOT NULL,
    `orderDate` DATETIME(3) NOT NULL,
    `deliveryDate` DATETIME(3) NULL,
    `status` ENUM('DRAFT', 'PENDING', 'CONFIRMED', 'IN_PRODUCTION', 'READY', 'DELIVERED', 'COMPLETED', 'CANCELLED', 'RETURNED') NOT NULL DEFAULT 'DRAFT',
    `paymentStatus` ENUM('UNPAID', 'PARTIALLY_PAID', 'FULLY_PAID') NOT NULL DEFAULT 'UNPAID',
    `subtotalAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `discountAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `taxAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `totalAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `paidAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `remainingAmount` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `invoiceNumber` VARCHAR(100) NULL,
    `invoiceSnapshot` JSON NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `salesorder_orderCode_key`(`orderCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orderitem` (
    `id` VARCHAR(36) NOT NULL,
    `orderId` VARCHAR(36) NOT NULL,
    `productId` VARCHAR(36) NOT NULL,
    `quantity` DECIMAL(14, 3) NOT NULL,
    `unitPrice` DECIMAL(12, 2) NOT NULL,
    `discountAmount` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `taxAmount` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `lineTotal` DECIMAL(14, 2) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customerpayment` (
    `id` VARCHAR(36) NOT NULL,
    `paymentCode` VARCHAR(50) NOT NULL,
    `customerId` VARCHAR(36) NOT NULL,
    `amount` DECIMAL(14, 2) NOT NULL,
    `paymentMethod` ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'CHEQUE', 'MOBILE_WALLET', 'OTHER') NOT NULL,
    `reference` VARCHAR(100) NULL,
    `paymentDate` DATETIME(3) NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `customerpayment_paymentCode_key`(`paymentCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customerpaymentallocation` (
    `id` VARCHAR(36) NOT NULL,
    `customerPaymentId` VARCHAR(36) NOT NULL,
    `orderId` VARCHAR(36) NOT NULL,
    `allocatedAmount` DECIMAL(14, 2) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `customerpaymentallocation_customerPaymentId_orderId_key`(`customerPaymentId`, `orderId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `supplierpayment` (
    `id` VARCHAR(36) NOT NULL,
    `paymentCode` VARCHAR(50) NOT NULL,
    `supplierId` VARCHAR(36) NOT NULL,
    `purchaseId` VARCHAR(36) NULL,
    `amount` DECIMAL(14, 2) NOT NULL,
    `paymentMethod` ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'CHEQUE', 'MOBILE_WALLET', 'OTHER') NOT NULL,
    `reference` VARCHAR(100) NULL,
    `paymentDate` DATETIME(3) NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `supplierpayment_paymentCode_key`(`paymentCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productionorder` (
    `id` VARCHAR(36) NOT NULL,
    `productionCode` VARCHAR(50) NOT NULL,
    `productId` VARCHAR(36) NOT NULL,
    `plannedQuantity` DECIMAL(14, 3) NOT NULL,
    `producedQuantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `wasteQuantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `productionDate` DATETIME(3) NOT NULL,
    `completionDate` DATETIME(3) NULL,
    `status` ENUM('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PLANNED',
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `productionorder_productionCode_key`(`productionCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productionmaterial` (
    `id` VARCHAR(36) NOT NULL,
    `productionOrderId` VARCHAR(36) NOT NULL,
    `rawMaterialId` VARCHAR(36) NOT NULL,
    `plannedQuantity` DECIMAL(14, 3) NOT NULL,
    `consumedQuantity` DECIMAL(14, 3) NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `productionmaterial_productionOrderId_rawMaterialId_key`(`productionOrderId`, `rawMaterialId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productionemployee` (
    `id` VARCHAR(36) NOT NULL,
    `productionOrderId` VARCHAR(36) NOT NULL,
    `employeeId` VARCHAR(36) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `productionemployee_productionOrderId_employeeId_key`(`productionOrderId`, `employeeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `inventorymovement` (
    `id` VARCHAR(36) NOT NULL,
    `itemType` ENUM('RAW_MATERIAL', 'FINAL_PRODUCT') NOT NULL,
    `movementType` ENUM('OPENING_BALANCE', 'PURCHASE', 'PRODUCTION_CONSUMPTION', 'PRODUCTION_OUTPUT', 'SALE', 'CUSTOMER_RETURN', 'SUPPLIER_RETURN', 'DAMAGE', 'ADJUSTMENT') NOT NULL,
    `rawMaterialId` VARCHAR(36) NULL,
    `finalProductId` VARCHAR(36) NULL,
    `quantity` DECIMAL(14, 3) NOT NULL,
    `quantityBefore` DECIMAL(14, 3) NOT NULL,
    `quantityAfter` DECIMAL(14, 3) NOT NULL,
    `sourceType` VARCHAR(50) NULL,
    `sourceId` VARCHAR(36) NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `damagedinventory` (
    `id` VARCHAR(36) NOT NULL,
    `damageCode` VARCHAR(50) NOT NULL,
    `itemType` ENUM('RAW_MATERIAL', 'FINAL_PRODUCT') NOT NULL,
    `rawMaterialId` VARCHAR(36) NULL,
    `finalProductId` VARCHAR(36) NULL,
    `quantityLost` DECIMAL(14, 3) NOT NULL,
    `costImpact` DECIMAL(14, 2) NOT NULL,
    `responsibleEmployeeId` VARCHAR(36) NULL,
    `reason` TEXT NOT NULL,
    `damageDate` DATETIME(3) NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `damagedinventory_damageCode_key`(`damageCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `returndoc` (
    `id` VARCHAR(36) NOT NULL,
    `returnCode` VARCHAR(50) NOT NULL,
    `type` ENUM('CUSTOMER_RETURN', 'SUPPLIER_RETURN', 'INTERNAL_RETURN') NOT NULL,
    `status` ENUM('DRAFT', 'PROCESSED', 'CANCELLED') NOT NULL DEFAULT 'DRAFT',
    `orderId` VARCHAR(36) NULL,
    `purchaseId` VARCHAR(36) NULL,
    `customerId` VARCHAR(36) NULL,
    `supplierId` VARCHAR(36) NULL,
    `returnDate` DATETIME(3) NOT NULL,
    `financialImpact` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `reason` TEXT NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `returndoc_returnCode_key`(`returnCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `returndocitem` (
    `id` VARCHAR(36) NOT NULL,
    `returnId` VARCHAR(36) NOT NULL,
    `itemType` ENUM('RAW_MATERIAL', 'FINAL_PRODUCT') NOT NULL,
    `orderItemId` VARCHAR(36) NULL,
    `rawMaterialId` VARCHAR(36) NULL,
    `finalProductId` VARCHAR(36) NULL,
    `quantity` DECIMAL(14, 3) NOT NULL,
    `unitPrice` DECIMAL(12, 2) NOT NULL,
    `lineImpact` DECIMAL(14, 2) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `expense` (
    `id` VARCHAR(36) NOT NULL,
    `expenseCode` VARCHAR(50) NOT NULL,
    `category` ENUM('RAW_MATERIAL', 'PAYROLL', 'EXTERNAL') NOT NULL,
    `subCategory` VARCHAR(100) NULL,
    `description` TEXT NOT NULL,
    `amount` DECIMAL(14, 2) NOT NULL,
    `sourceType` ENUM('MANUAL', 'MATERIAL_PURCHASE', 'SALARY_PAYMENT') NOT NULL,
    `purchaseId` VARCHAR(36) NULL,
    `salaryPaymentId` VARCHAR(36) NULL,
    `paymentMethod` ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'CHEQUE', 'MOBILE_WALLET', 'OTHER') NULL,
    `expenseDate` DATETIME(3) NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `expense_expenseCode_key`(`expenseCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payroll` (
    `id` VARCHAR(36) NOT NULL,
    `payrollCode` VARCHAR(50) NOT NULL,
    `employeeId` VARCHAR(36) NOT NULL,
    `periodYear` INTEGER NOT NULL,
    `periodMonth` INTEGER NOT NULL,
    `baseSalary` DECIMAL(12, 2) NOT NULL,
    `allowances` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `absenceDays` DECIMAL(6, 2) NOT NULL DEFAULT 0,
    `lateHours` DECIMAL(6, 2) NOT NULL DEFAULT 0,
    `absenceDeductions` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `lateDeductions` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `totalDeductions` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `finalSalary` DECIMAL(12, 2) NOT NULL,
    `paymentStatus` ENUM('UNPAID', 'PAID') NOT NULL DEFAULT 'UNPAID',
    `paymentDate` DATETIME(3) NULL,
    `calculationSnapshot` JSON NULL,
    `generatedById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `payroll_payrollCode_key`(`payrollCode`),
    UNIQUE INDEX `payroll_employeeId_periodYear_periodMonth_key`(`employeeId`, `periodYear`, `periodMonth`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `salarypayment` (
    `id` VARCHAR(36) NOT NULL,
    `paymentCode` VARCHAR(50) NOT NULL,
    `payrollId` VARCHAR(36) NOT NULL,
    `employeeId` VARCHAR(36) NOT NULL,
    `amount` DECIMAL(12, 2) NOT NULL,
    `paymentMethod` ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'CHEQUE', 'MOBILE_WALLET', 'OTHER') NOT NULL,
    `paymentDate` DATETIME(3) NOT NULL,
    `reference` VARCHAR(100) NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `salarypayment_paymentCode_key`(`paymentCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `revenue` (
    `id` VARCHAR(36) NOT NULL,
    `revenueCode` VARCHAR(50) NOT NULL,
    `sourceType` ENUM('ORDER_PAYMENT', 'MANUAL_REVENUE') NOT NULL,
    `customerPaymentId` VARCHAR(36) NULL,
    `description` TEXT NOT NULL,
    `amount` DECIMAL(14, 2) NOT NULL,
    `paymentMethod` ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'CHEQUE', 'MOBILE_WALLET', 'OTHER') NULL,
    `revenueDate` DATETIME(3) NOT NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `revenue_revenueCode_key`(`revenueCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `notification` (
    `id` VARCHAR(36) NOT NULL,
    `type` ENUM('LOW_STOCK', 'PAYMENT_DUE', 'ATTENDANCE_EXCEPTION', 'SECURITY_ALERT', 'GENERAL') NOT NULL,
    `target` ENUM('FRONTEND', 'BACKEND') NOT NULL,
    `recipientUserId` VARCHAR(36) NULL,
    `title` VARCHAR(200) NOT NULL,
    `message` TEXT NOT NULL,
    `relatedType` VARCHAR(50) NULL,
    `relatedId` VARCHAR(36) NULL,
    `readStatus` ENUM('UNREAD', 'READ') NOT NULL DEFAULT 'UNREAD',
    `readAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `accessrequest` (
    `id` VARCHAR(36) NOT NULL,
    `requestType` ENUM('FRONTEND_REGISTER', 'BACKEND_REGISTER', 'PASSWORD_RESET') NOT NULL,
    `requestedRole` ENUM('ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER', 'EMPLOYEE') NOT NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `account` VARCHAR(50) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `passwordHash` VARCHAR(255) NULL,
    `employeeCode` VARCHAR(50) NULL,
    `staffIdentifier` VARCHAR(50) NULL,
    `reason` TEXT NULL,
    `decisionReason` TEXT NULL,
    `temporaryPassword` VARCHAR(255) NULL,
    `createdById` VARCHAR(36) NULL,
    `reviewedById` VARCHAR(36) NULL,
    `reviewedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `systemsetting` (
    `id` VARCHAR(36) NOT NULL,
    `settingKey` VARCHAR(100) NOT NULL,
    `settingValue` JSON NOT NULL,
    `description` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `systemsetting_settingKey_key`(`settingKey`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `auditlog` (
    `id` VARCHAR(36) NOT NULL,
    `userId` VARCHAR(36) NULL,
    `actionType` ENUM('CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'REJECT', 'LOGIN', 'LOGOUT', 'PASSWORD_RESET', 'SECURITY_EVENT', 'RESTORE', 'BACKUP') NOT NULL,
    `entityType` VARCHAR(100) NOT NULL,
    `entityId` VARCHAR(36) NULL,
    `oldValue` JSON NULL,
    `newValue` JSON NULL,
    `ipAddress` VARCHAR(64) NULL,
    `browser` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `backupsnapshot` (
    `id` VARCHAR(36) NOT NULL,
    `snapshotCode` VARCHAR(50) NOT NULL,
    `status` ENUM('PENDING', 'SUCCESS', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `fileName` VARCHAR(255) NULL,
    `fileSize` DECIMAL(14, 2) NULL,
    `notes` TEXT NULL,
    `createdById` VARCHAR(36) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `backupsnapshot_snapshotCode_key`(`snapshotCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `accountuser` ADD CONSTRAINT `accountuser_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usersession` ADD CONSTRAINT `usersession_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `accountuser`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `employee` ADD CONSTRAINT `employee_shiftId_fkey` FOREIGN KEY (`shiftId`) REFERENCES `shift`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `attendance` ADD CONSTRAINT `attendance_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `attendance` ADD CONSTRAINT `attendance_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `attendance` ADD CONSTRAINT `attendance_updatedById_fkey` FOREIGN KEY (`updatedById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `rawmaterial` ADD CONSTRAINT `rawmaterial_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `materialpurchase` ADD CONSTRAINT `materialpurchase_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `materialpurchase` ADD CONSTRAINT `materialpurchase_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `materialpurchaseitem` ADD CONSTRAINT `materialpurchaseitem_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `materialpurchaseitem` ADD CONSTRAINT `materialpurchaseitem_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `salesorder` ADD CONSTRAINT `salesorder_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `salesorder` ADD CONSTRAINT `salesorder_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orderitem` ADD CONSTRAINT `orderitem_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orderitem` ADD CONSTRAINT `orderitem_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `finalproduct`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `customerpayment` ADD CONSTRAINT `customerpayment_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `customerpayment` ADD CONSTRAINT `customerpayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `customerpaymentallocation` ADD CONSTRAINT `customerpaymentallocation_customerPaymentId_fkey` FOREIGN KEY (`customerPaymentId`) REFERENCES `customerpayment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `customerpaymentallocation` ADD CONSTRAINT `customerpaymentallocation_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `supplierpayment` ADD CONSTRAINT `supplierpayment_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `supplierpayment` ADD CONSTRAINT `supplierpayment_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `supplierpayment` ADD CONSTRAINT `supplierpayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionorder` ADD CONSTRAINT `productionorder_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `finalproduct`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionorder` ADD CONSTRAINT `productionorder_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionmaterial` ADD CONSTRAINT `productionmaterial_productionOrderId_fkey` FOREIGN KEY (`productionOrderId`) REFERENCES `productionorder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionmaterial` ADD CONSTRAINT `productionmaterial_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionemployee` ADD CONSTRAINT `productionemployee_productionOrderId_fkey` FOREIGN KEY (`productionOrderId`) REFERENCES `productionorder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productionemployee` ADD CONSTRAINT `productionemployee_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `inventorymovement` ADD CONSTRAINT `inventorymovement_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `inventorymovement` ADD CONSTRAINT `inventorymovement_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `inventorymovement` ADD CONSTRAINT `inventorymovement_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `damagedinventory` ADD CONSTRAINT `damagedinventory_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `damagedinventory` ADD CONSTRAINT `damagedinventory_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `damagedinventory` ADD CONSTRAINT `damagedinventory_responsibleEmployeeId_fkey` FOREIGN KEY (`responsibleEmployeeId`) REFERENCES `employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `damagedinventory` ADD CONSTRAINT `damagedinventory_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndoc` ADD CONSTRAINT `returndoc_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndoc` ADD CONSTRAINT `returndoc_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndoc` ADD CONSTRAINT `returndoc_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndoc` ADD CONSTRAINT `returndoc_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndoc` ADD CONSTRAINT `returndoc_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndocitem` ADD CONSTRAINT `returndocitem_returnId_fkey` FOREIGN KEY (`returnId`) REFERENCES `returndoc`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndocitem` ADD CONSTRAINT `returndocitem_orderItemId_fkey` FOREIGN KEY (`orderItemId`) REFERENCES `orderitem`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndocitem` ADD CONSTRAINT `returndocitem_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `returndocitem` ADD CONSTRAINT `returndocitem_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expense` ADD CONSTRAINT `expense_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expense` ADD CONSTRAINT `expense_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expense` ADD CONSTRAINT `expense_salaryPaymentId_fkey` FOREIGN KEY (`salaryPaymentId`) REFERENCES `salarypayment`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payroll` ADD CONSTRAINT `payroll_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payroll` ADD CONSTRAINT `payroll_generatedById_fkey` FOREIGN KEY (`generatedById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `salarypayment` ADD CONSTRAINT `salarypayment_payrollId_fkey` FOREIGN KEY (`payrollId`) REFERENCES `payroll`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `salarypayment` ADD CONSTRAINT `salarypayment_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `salarypayment` ADD CONSTRAINT `salarypayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `revenue` ADD CONSTRAINT `revenue_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `revenue` ADD CONSTRAINT `revenue_customerPaymentId_fkey` FOREIGN KEY (`customerPaymentId`) REFERENCES `customerpayment`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `notification` ADD CONSTRAINT `notification_recipientUserId_fkey` FOREIGN KEY (`recipientUserId`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `accessrequest` ADD CONSTRAINT `accessrequest_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `accessrequest` ADD CONSTRAINT `accessrequest_reviewedById_fkey` FOREIGN KEY (`reviewedById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `auditlog` ADD CONSTRAINT `auditlog_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `backupsnapshot` ADD CONSTRAINT `backupsnapshot_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
SET FOREIGN_KEY_CHECKS=1;