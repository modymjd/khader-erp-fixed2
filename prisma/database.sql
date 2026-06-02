-- Database snapshot: PROJ_d3ba611b_snap_20260528_113130_435
-- Created at: 2026-05-29 11:37:44.126045
-- Include structure: True
-- Include data: True

SET FOREIGN_KEY_CHECKS = 0;

-- Table structure for `_prisma_migrations`
DROP TABLE IF EXISTS `_prisma_migrations`;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `_prisma_migrations`
INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('1132bfa6-930c-4690-94f4-b64933b640d8', '5884c7c40b7ad0225d382de527f0e7228b891346d7b1b974c8434f6001a4f92a', '2026-05-26 18:58:40', '20260526185825_init', NULL, NULL, '2026-05-26 18:58:26', 1);

-- Table structure for `accessrequest`
DROP TABLE IF EXISTS `accessrequest`;
CREATE TABLE `accessrequest` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `requestType` enum('FRONTEND_REGISTER','BACKEND_REGISTER','PASSWORD_RESET') COLLATE utf8mb4_unicode_ci NOT NULL,
  `requestedRole` enum('ADMIN','SALES_MANAGER','INVENTORY_MANAGER','HR_MANAGER','EMPLOYEE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('PENDING','APPROVED','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `account` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `employeeCode` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `staffIdentifier` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reason` text COLLATE utf8mb4_unicode_ci,
  `decisionReason` text COLLATE utf8mb4_unicode_ci,
  `temporaryPassword` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reviewedById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reviewedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `accessrequest_createdById_fkey` (`createdById`),
  KEY `accessrequest_reviewedById_fkey` (`reviewedById`),
  CONSTRAINT `accessrequest_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `accessrequest_reviewedById_fkey` FOREIGN KEY (`reviewedById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `accessrequest`
INSERT INTO `accessrequest` (`id`, `requestType`, `requestedRole`, `status`, `account`, `email`, `passwordHash`, `employeeCode`, `staffIdentifier`, `reason`, `decisionReason`, `temporaryPassword`, `createdById`, `reviewedById`, `reviewedAt`, `createdAt`, `updatedAt`) VALUES
('288b69b3-1669-4538-b9c3-fc8e6e6e90e6', 'PASSWORD_RESET', 'EMPLOYEE', 'APPROVED', 'emp_omar', 'omar.tariq@khaderfactory.com', NULL, 'EMP-2023-004', 'ID-004', 'Password expired based on 90-day security policy.', 'Approved. System generated reset link sent.', NULL, 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', '6d10392d-309f-442b-9dba-6fe7840da5f7', '2026-04-06 19:03:31', '2026-04-06 19:03:31', '2026-04-06 19:03:31'),
('358fdb9e-516b-4881-b76c-f357b490a5a0', 'PASSWORD_RESET', 'EMPLOYEE', 'PENDING', 'emp_sarah', 'sarah.connor@khaderfactory.com', NULL, 'EMP-2023-003', 'ID-003', 'Forgot password, unable to access the employee portal.', NULL, NULL, 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', NULL, NULL, '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('43a43786-5fd7-4ac1-a93e-e9d0ebcf14a6', 'FRONTEND_REGISTER', 'SALES_MANAGER', 'REJECTED', 'sales_new_04', 'spammer@freemail.com', NULL, '', '', 'Just testing the registration form on your portal.', 'Spam request rejected.', NULL, NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-27 19:03:31', '2026-04-26 19:03:31', '2026-04-26 19:03:31'),
('7133a10b-d734-4007-827c-d0e23ce68c79', 'BACKEND_REGISTER', 'INVENTORY_MANAGER', 'APPROVED', 'inv_new_02', 'new.inv2@khaderfactory.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'EMP-2024-051', 'ID-051', 'Creating an account for the new warehouse supervisor.', 'Auto-approved as created by Admin.', 'tempPassword123!', '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-11 19:03:31', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('868863ae-529f-4501-aa0b-9b4bd6fc73ec', 'FRONTEND_REGISTER', 'EMPLOYEE', 'APPROVED', 'emp_new_06', 'new.emp6@khaderfactory.com', NULL, 'EMP-2024-054', 'ID-054', 'Registration for part-time delivery driver joining this month.', 'Approved, details verified with HR records.', NULL, NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-07 19:03:31', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('8709ad83-bf9f-45b7-a9fe-c28ed8fa8406', 'PASSWORD_RESET', 'SALES_MANAGER', 'APPROVED', 'sales_clark', 'clark.kent@khaderfactory.com', NULL, 'EMP-2023-016', 'ID-016', 'I forgot my password after returning from my annual leave. Need a reset.', 'Identity verified successfully over phone call. Reset approved.', NULL, 'cc266535-e5a4-4db9-b59b-5028b1eba193', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-16 19:03:31', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('87c659ba-e717-4aed-921d-e43782857709', 'PASSWORD_RESET', 'EMPLOYEE', 'PENDING', 'emp_mohammed', 'mohammed.ali@khaderfactory.com', NULL, 'EMP-2023-002', 'ID-002', 'Locked out of my account due to multiple failed login attempts.', NULL, NULL, 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('936a28d9-9814-4830-8b10-f6c8f3e056c7', 'FRONTEND_REGISTER', 'EMPLOYEE', 'APPROVED', 'emp_new_01', 'new.emp1@khaderfactory.com', NULL, 'EMP-2024-050', 'ID-050', 'Requesting access for the newly hired machine operator joining next week.', 'Approved by HR manager based on valid employment contract.', NULL, NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-02 19:03:31', '2026-05-01 19:03:31', '2026-05-01 19:03:31'),
('ac4bf946-6fba-442a-b56a-8082f63fe5aa', 'FRONTEND_REGISTER', 'EMPLOYEE', 'PENDING', 'emp_new_03', 'new.emp3@khaderfactory.com', NULL, 'EMP-2024-052', 'ID-052', 'New production line worker registration request.', NULL, NULL, NULL, NULL, NULL, '2026-05-23 19:03:31', '2026-05-23 19:03:31'),
('b4af4ade-0b0f-4e53-bce3-56a449c64a6e', 'PASSWORD_RESET', 'INVENTORY_MANAGER', 'REJECTED', 'inv_diana', 'diana.prince@khaderfactory.com', NULL, 'EMP-2023-017', 'ID-017', 'Need reset ASAP for warehouse audit.', 'Rejected as requested from an unrecognized IP address. Security risk.', NULL, '181d4534-8452-4e9f-9c44-5c989e114c9f', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-19 19:03:31', '2026-05-18 19:03:31', '2026-05-18 19:03:31'),
('b690e39f-1be7-4ece-afbf-4456d8aa6c1e', 'BACKEND_REGISTER', 'EMPLOYEE', 'APPROVED', 'emp_new_05', 'new.emp5@khaderfactory.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'EMP-2024-053', 'ID-053', 'Account created for the newly joined forklift driver.', 'Approved by HR during onboarding.', 'welcomeToKhader!', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-11 19:03:31', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('bfafc7fe-6efc-4acd-9c55-4486987950ea', 'FRONTEND_REGISTER', 'EMPLOYEE', 'REJECTED', 'emp_fake_01', 'john.doe.fake@gmail.com', NULL, 'EMP-9999', 'ID-999', 'I want to join your company as an employee, please approve my account.', 'Rejected. No record of employment for the provided details.', NULL, NULL, '6d10392d-309f-442b-9dba-6fe7840da5f7', '2026-05-09 19:03:31', '2026-05-08 19:03:31', '2026-05-08 19:03:31'),
('f7e4dffb-02c5-4429-b939-6034887e063d', 'FRONTEND_REGISTER', 'ADMIN', 'PENDING', 'admin_wannabe', 'hacker@darkweb.net', NULL, 'EMP-0000', 'ID-000', 'I need admin access to fix your servers.', NULL, NULL, NULL, NULL, NULL, '2026-05-22 19:03:31', '2026-05-22 19:03:31'),
('fbdccca8-88ac-4bf8-b7ee-ea1aedee0261', 'PASSWORD_RESET', 'HR_MANAGER', 'APPROVED', 'hr_amina', 'amina.khalid@khaderfactory.com', NULL, 'EMP-2023-009', 'ID-009', 'Requesting password reset for security compliance reasons.', 'Approved following standard security protocol.', NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-03-27 19:03:31', '2026-03-27 19:03:31', '2026-03-27 19:03:31');

-- Table structure for `accountuser`
DROP TABLE IF EXISTS `accountuser`;
CREATE TABLE `accountuser` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `account` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('ADMIN','SALES_MANAGER','INVENTORY_MANAGER','HR_MANAGER','EMPLOYEE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('PENDING_APPROVAL','ACTIVE','INACTIVE','LOCKED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING_APPROVAL',
  `fullName` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatarUrl` varchar(700) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `preferredLanguage` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ar',
  `twoFactorEnabled` tinyint(1) NOT NULL DEFAULT '0',
  `twoFactorSecret` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `twoFactorRecoveryCodes` json DEFAULT NULL,
  `forcePasswordChange` tinyint(1) NOT NULL DEFAULT '0',
  `loginAttemptCount` int NOT NULL DEFAULT '0',
  `lockedUntil` datetime(3) DEFAULT NULL,
  `lastLoginAt` datetime(3) DEFAULT NULL,
  `lastLoginIp` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `employeeId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `accountuser_account_key` (`account`),
  UNIQUE KEY `accountuser_email_key` (`email`),
  UNIQUE KEY `accountuser_employeeId_key` (`employeeId`),
  CONSTRAINT `accountuser_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `accountuser`
INSERT INTO `accountuser` (`id`, `account`, `password`, `email`, `role`, `status`, `fullName`, `phone`, `avatarUrl`, `preferredLanguage`, `twoFactorEnabled`, `twoFactorSecret`, `twoFactorRecoveryCodes`, `forcePasswordChange`, `loginAttemptCount`, `lockedUntil`, `lastLoginAt`, `lastLoginIp`, `employeeId`, `createdAt`, `updatedAt`) VALUES
('16c48b71-728e-4c3d-9d1e-1645eee43b45', 'sales_pending', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'pending.sales@khaderfactory.com', 'SALES_MANAGER', 'PENDING_APPROVAL', 'Pending Sales', '0500000010', 'https://www.autocoder.cc/background/zaki_prod/generated/26f18a5026eb42168261d03e16713330.png', 'ar', 0, NULL, NULL, 0, 0, NULL, NULL, NULL, NULL, '2026-05-21 19:03:30', '2026-05-21 19:03:30'),
('181d4534-8452-4e9f-9c44-5c989e114c9f', 'inv_diana', 'd3dec3f35387156495cbc21471313f87155f878f3435b693f50077c2be479033', 'diana.prince@khaderfactory.com', 'INVENTORY_MANAGER', 'ACTIVE', 'Diana Prince', '0501122335', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/878493987dac436980f577524396d369.png', 'ar', 1, NULL, NULL, 0, 0, NULL, '2026-05-28 13:03:31', NULL, '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2023-05-22 19:03:30', '2026-05-28 13:03:31'),
('1c6ce1af-af30-4e05-85b2-f01220c52a37', 'sales_inactive', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'inactive.sales@khaderfactory.com', 'SALES_MANAGER', 'INACTIVE', 'Inactive Sales', '0500000021', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/bf0bb3a24c6f4ab9b2662ac522a0d5da.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2025-11-07 19:03:30', NULL, NULL, '2025-01-11 19:03:30', '2025-01-11 19:03:30'),
('38f87de9-c207-47bc-b4f8-f097881fd553', 'admin_ahmed', 'd3dec3f35387156495cbc21471313f87155f878f3435b693f50077c2be479033', 'ahmed.hassan@khaderfactory.com', 'ADMIN', 'ACTIVE', 'Ahmed Hassan', '0501234567', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/c3a77492147246c2b87b324f7d3407df.png', 'ar', 1, NULL, NULL, 0, 0, NULL, '2026-05-28 13:08:56', NULL, '5ee4c278-0661-4381-80ee-049ac475a360', '2023-07-11 19:03:30', '2026-05-28 13:08:56'),
('3c75543a-e287-4abe-93c6-21d0cd34d325', 'hr_pending', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'pending.hr@khaderfactory.com', 'HR_MANAGER', 'PENDING_APPROVAL', 'Pending HR', '0500000012', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/8caae8955bdf4a4194c9383862075e6d.png', 'ar', 0, NULL, NULL, 0, 0, NULL, NULL, NULL, NULL, '2026-05-11 19:03:30', '2026-05-11 19:03:30'),
('3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'hr_amina', 'd3dec3f35387156495cbc21471313f87155f878f3435b693f50077c2be479033', 'amina.khalid@khaderfactory.com', 'HR_MANAGER', 'ACTIVE', 'Amina Khalid', '0556677889', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/ee6844cb853445a6b391bbe7de80ca7c.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2026-05-28 13:04:38', NULL, '4926df80-8578-48d7-974c-93645dd5c6ca', '2025-01-11 19:03:30', '2026-05-28 13:04:38'),
('49ce199d-cb8c-4c29-89c5-945905b2eba9', 'sales_manager_1', 'd3dec3f35387156495cbc21471313f87155f878f3435b693f50077c2be479033', 'sales1@khaderfactory.com', 'SALES_MANAGER', 'ACTIVE', 'Sales Manager 1', '0500000001', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/3edc8e764364422b8cbb1d309525bfa9.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2026-05-28 13:06:02', NULL, NULL, '2026-02-15 19:03:30', '2026-05-28 13:06:02'),
('55cd1426-358c-4e92-b9ab-dda45c3ae963', 'inv_pending', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'pending.inv@khaderfactory.com', 'INVENTORY_MANAGER', 'PENDING_APPROVAL', 'Pending Inventory', '0500000011', 'https://www.autocoder.cc/background/zaki_prod/generated/6971c7b5a396421b9c8f0143f56eea7b.png', 'en', 0, NULL, NULL, 0, 0, NULL, NULL, NULL, NULL, '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('65b3d22a-9be1-42cf-b154-5433e4cc1e50', 'hr_locked', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'locked.hr@khaderfactory.com', 'HR_MANAGER', 'LOCKED', 'Locked HR', '0500000031', 'https://www.autocoder.cc/background/zaki_prod/generated/3901e3e0a5654a9b82450a34c8ba7715.png', 'en', 0, NULL, NULL, 0, 10, '2026-05-27 19:03:30', '2026-05-25 19:03:30', NULL, NULL, '2025-06-10 19:03:30', '2025-06-10 19:03:30'),
('6d10392d-309f-442b-9dba-6fe7840da5f7', 'hr_manager_1', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'hr1@khaderfactory.com', 'HR_MANAGER', 'ACTIVE', 'HR Manager 1', '0500000003', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/255c549bd3524bf9bd816b301a94f8ff.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2026-04-16 19:03:30', NULL, NULL, '2025-07-30 19:03:30', '2025-07-30 19:03:30'),
('811dcef8-ecfa-4c8a-8e21-56bb9468984b', 'inv_locked', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'locked.inv@khaderfactory.com', 'INVENTORY_MANAGER', 'LOCKED', 'Locked Inventory', '0500000030', 'https://www.autocoder.cc/background/zaki_prod/generated/2423613f16a448729e51fb792cbcae4d.png', 'ar', 0, NULL, NULL, 0, 5, '2026-05-27 19:03:30', '2026-05-24 19:03:30', NULL, NULL, '2025-07-30 19:03:30', '2025-07-30 19:03:30'),
('bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'emp_mohammed', 'd3dec3f35387156495cbc21471313f87155f878f3435b693f50077c2be479033', 'mohammed.ali@khaderfactory.com', 'EMPLOYEE', 'ACTIVE', 'Mohammed Ali', '0529876543', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/2b059fc60275430a8e9d7b8dabbf8858.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2026-05-28 12:50:08', NULL, '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2024-03-17 19:03:30', '2026-05-28 12:50:08'),
('cc266535-e5a4-4db9-b59b-5028b1eba193', 'sales_clark', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'clark.kent@khaderfactory.com', 'SALES_MANAGER', 'ACTIVE', 'Clark Kent', '0548899001', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/8320ea86d4ad431bb1993a5344a3e5f8.png', 'en', 0, NULL, NULL, 0, 0, NULL, '2026-05-21 19:03:30', NULL, '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2022-07-26 19:03:30', '2022-07-26 19:03:30'),
('d2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'emp_sarah', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'sarah.connor@khaderfactory.com', 'EMPLOYEE', 'ACTIVE', 'Sarah Connor', '0554567890', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/638e5b28066a4b69a18a248c9c55fc58.png', 'en', 0, NULL, NULL, 0, 0, NULL, '2026-05-20 19:03:30', NULL, 'db690d80-7c2c-4802-931a-22f330819cdb', '2024-10-03 19:03:30', '2024-10-03 19:03:30'),
('dcb4bb7f-96dc-4f73-8e0a-5f8424e61aa8', 'emp_inactive', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'inactive.emp@khaderfactory.com', 'EMPLOYEE', 'INACTIVE', 'Inactive Employee', '0500000020', 'https://www.autocoder.cc/background/zaki_prod/generated/c5c4013f43f646fe9cce35cd2177fb56.png', 'en', 0, NULL, NULL, 0, 0, NULL, '2025-12-27 19:03:30', NULL, NULL, '2025-04-21 19:03:30', '2025-04-21 19:03:30'),
('e1eb29ca-9032-4880-bc9a-23b3fc22e349', 'inv_manager_1', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'inv1@khaderfactory.com', 'INVENTORY_MANAGER', 'ACTIVE', 'Inventory Manager 1', '0500000002', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/3c769a69b5e14ac4be58b667d6266d48.png', 'en', 0, NULL, NULL, 0, 0, NULL, '2026-05-11 19:03:30', NULL, NULL, '2025-11-07 19:03:30', '2025-11-07 19:03:30'),
('f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'emp_omar', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'omar.tariq@khaderfactory.com', 'EMPLOYEE', 'ACTIVE', 'Omar Tariq', '0561122334', 'https://www.autocoder.cc/background/zaki_prod/generated/cb02334ab48749398fd7e590daf30a76.png', 'ar', 0, NULL, NULL, 0, 0, NULL, '2026-05-18 19:03:30', NULL, 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2023-12-08 19:03:30', '2023-12-08 19:03:30');

-- Table structure for `attendance`
DROP TABLE IF EXISTS `attendance`;
CREATE TABLE `attendance` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `attendanceDate` datetime(3) NOT NULL,
  `checkInAt` datetime(3) DEFAULT NULL,
  `checkOutAt` datetime(3) DEFAULT NULL,
  `status` enum('PRESENT','LATE','ABSENT','EARLY_LEAVE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `method` enum('MANUAL','QR','SELF_SERVICE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `lateHours` decimal(6,2) NOT NULL DEFAULT '0.00',
  `earlyLeaveHours` decimal(6,2) NOT NULL DEFAULT '0.00',
  `shiftSnapshot` json DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `updatedById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `attendance_employeeId_attendanceDate_key` (`employeeId`,`attendanceDate`),
  KEY `attendance_createdById_fkey` (`createdById`),
  KEY `attendance_updatedById_fkey` (`updatedById`),
  CONSTRAINT `attendance_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `attendance_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `attendance_updatedById_fkey` FOREIGN KEY (`updatedById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `attendance`
INSERT INTO `attendance` (`id`, `employeeId`, `attendanceDate`, `checkInAt`, `checkOutAt`, `status`, `method`, `lateHours`, `earlyLeaveHours`, `shiftSnapshot`, `notes`, `createdById`, `updatedById`, `createdAt`, `updatedAt`) VALUES
('13392a61-0482-4a46-827f-bff5ba62c38c', '4926df80-8578-48d7-974c-93645dd5c6ca', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('136caccc-c75f-4c36-a159-e4d8930b5cf2', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('16e38c77-ae94-4d2e-851d-ec8f77917cf1', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-23 00:00:00', '2026-05-23 09:30:00', '2026-05-23 17:00:00', 'LATE', 'QR', '0.50', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('1aff9295-4b07-420f-9c9a-f97d74f1f7e2', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-23 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Sick leave', NULL, NULL, '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('1fc8535c-b2f4-43db-b77d-ef311f581db0', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-16 00:00:00', '2026-05-16 09:00:00', '2026-05-16 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('215e52bf-9503-448d-b309-5645d60d6622', '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2026-05-01 00:00:00', '2026-05-01 10:00:00', '2026-05-01 17:00:00', 'LATE', 'SELF_SERVICE', '1.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Client meeting overrun', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-01 19:03:30', '2026-05-01 19:03:30'),
('38dd0bfa-3880-44ad-8e88-d99ffae25119', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-05-24 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Sick leave', NULL, NULL, '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('3d877a32-ef87-4462-bee7-67d5b32b8adc', '4926df80-8578-48d7-974c-93645dd5c6ca', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('40dde21b-df22-4da3-96b1-dab369b4285d', '4926df80-8578-48d7-974c-93645dd5c6ca', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('426ec7e4-5f3c-48df-bb13-e341598c7c50', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('42e4e10e-ef31-4fc1-a54d-dd1d0d30874c', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('4555693a-2018-4907-9289-ded919d517b7', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('472ba7ec-392f-40d1-9082-ca885dc76992', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('4bc481d2-4f84-4dde-99cf-d79b4fb0c9c0', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 16:30:00', 'EARLY_LEAVE', 'SELF_SERVICE', '0.00', '0.50', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('4d575bd2-6767-4004-a43c-41fbd84bbfb8', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-04-28 00:00:00', '2026-04-28 09:00:00', '2026-04-28 16:00:00', 'EARLY_LEAVE', 'QR', '0.00', '1.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Inventory check finished early', '181d4534-8452-4e9f-9c44-5c989e114c9f', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-28 19:03:30', '2026-04-28 19:03:30'),
('50547a31-c063-441d-b79b-5bb99728d895', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', '2026-05-23 00:00:00', '2026-05-23 10:00:00', '2026-05-23 17:00:00', 'LATE', 'SELF_SERVICE', '1.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Traffic', '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('5308fcb5-2296-44e2-afd4-24cba0fd46fa', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-28 00:00:00', '2026-05-28 12:51:53', '2026-05-28 12:52:28', 'EARLY_LEAVE', 'SELF_SERVICE', '4.86', '3.13', '{"endTime": "16:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, NULL, NULL, '2026-05-28 12:51:53', '2026-05-28 12:52:28'),
('5f873394-66e4-4d93-928c-7078be27c747', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 16:30:00', 'EARLY_LEAVE', 'QR', '0.00', '0.50', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Felt sick', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('70587f5b-5bd0-47c6-8c6c-553f402e6482', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '181d4534-8452-4e9f-9c44-5c989e114c9f', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('715c4ea3-bb48-4a3f-b446-84bdbb624133', '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('76cd8b9c-2741-465e-bca2-1c9796a7d6d2', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('76cf9507-92c3-419c-953d-cea11b12c250', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('79a14302-2e41-4d77-92f3-362dbd9050d9', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('7aba886a-9d84-4341-bbd4-6795fa634f6d', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2026-05-24 00:00:00', '2026-05-24 10:00:00', '2026-05-24 17:00:00', 'LATE', 'QR', '1.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Transport issue', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('7f019ac1-d583-4d1d-a7db-5b875c105818', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-14 00:00:00', '2026-05-14 09:00:00', '2026-05-14 15:00:00', 'EARLY_LEAVE', 'QR', '0.00', '2.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Doctor appointment', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', '2026-05-14 19:03:30', '2026-05-14 19:03:30'),
('81c77761-f1a8-4010-be71-4868eb2c6d27', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('8246a46f-e2a6-4a03-987d-df65553943bd', '04dd65ac-ff71-4533-b524-7f5b8a5d79f5', '2026-05-26 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "14:00", "shiftName": "Part-time Shift - Flexible", "startTime": "10:00", "workingHours": 4, "lateGraceMinutes": 20, "earlyLeaveMinutes": 15}', 'Escalated by HR - Missing Check-in', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, '2026-05-26 19:32:23', '2026-05-26 19:32:23'),
('8745b3fe-8aa1-4c6a-87ea-c2344435ab5c', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('8822eaec-7d76-48b3-a5cc-38e091b1e98d', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('88bbcd68-36e1-4b70-a3e0-6ef455ed2ff3', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('972e314a-add4-4bed-94b0-a71497207cf0', '4926df80-8578-48d7-974c-93645dd5c6ca', '2026-05-06 00:00:00', '2026-05-06 09:00:00', '2026-05-06 15:30:00', 'EARLY_LEAVE', 'QR', '0.00', '1.50', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Personal matters', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-06 19:03:30', '2026-05-06 19:03:30'),
('9f2ba46c-4573-4d6a-89fd-a9fc56c45e5a', '04dd65ac-ff71-4533-b524-7f5b8a5d79f5', '2026-05-27 00:00:00', '2026-05-27 22:58:55', NULL, 'LATE', 'MANUAL', '12.98', '0.00', '{"endTime": "14:00", "shiftName": "Part-time Shift - Flexible", "startTime": "10:00", "workingHours": 4, "lateGraceMinutes": 20, "earlyLeaveMinutes": 15}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, '2026-05-27 22:58:55', '2026-05-27 22:58:55'),
('9ff60159-f346-4425-928b-716d1321891c', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('a3bdf382-e3b5-438e-85f3-a3d9c825587f', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('abd35a49-2e1a-4e2c-bdc7-91f96142ff47', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 16:00:00', 'EARLY_LEAVE', 'SELF_SERVICE', '0.00', '1.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Family emergency', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('abeb2b9f-0f93-4847-bcc8-5469891ccf1c', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', '2026-04-16 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Sick leave', NULL, NULL, '2026-04-16 19:03:30', '2026-04-16 19:03:30'),
('ac9d9127-7142-42e0-abd3-21ecabd1d1ce', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-11 00:00:00', '2026-05-11 09:30:00', '2026-05-11 17:00:00', 'ABSENT', 'QR', '0.50', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'ragel mesh mohtram', '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-11 19:03:30', '2026-05-26 19:34:09'),
('ad2d3eca-cd3d-457a-b12d-be5681b996f7', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '181d4534-8452-4e9f-9c44-5c989e114c9f', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('ad8dceed-6c68-4c1c-a4a3-f3c896544d30', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '181d4534-8452-4e9f-9c44-5c989e114c9f', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('b256fa89-34fa-400e-9a61-b9727229ffff', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2026-05-12 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Vacation', NULL, NULL, '2026-05-12 19:03:30', '2026-05-12 19:03:30'),
('c8c5d371-8c63-4410-97fa-ddb3296aefcf', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('c939fdae-f2fc-4b99-bf5d-c1af30ec7ff8', '31cc3229-e17e-48b1-acac-7f58163ec2d8', '2026-05-28 00:00:00', '2026-05-28 12:47:47', NULL, 'LATE', 'MANUAL', '4.80', '0.00', '{"endTime": "16:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, '2026-05-28 12:47:47', '2026-05-28 12:47:47'),
('ce47c946-d776-4f6c-bfb8-64bf5cc98ec3', '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2026-05-23 00:00:00', '2026-05-23 09:00:00', '2026-05-23 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('cefc50d7-10b2-47d6-b24d-a5466cee81f9', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('d5635bf9-8808-4fe4-9215-581e0f225731', '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('db8a736a-ef47-4482-b038-dba416204652', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-25 00:00:00', '2026-05-25 09:20:00', '2026-05-25 17:00:00', 'LATE', 'SELF_SERVICE', '0.33', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Overslept', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', '2026-05-25 19:03:30', '2026-05-25 19:03:30'),
('ded85129-eb04-4fd8-a41a-7f9302d933b3', '4926df80-8578-48d7-974c-93645dd5c6ca', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('e75d8e17-8fb3-4f74-abbb-77fb1e054e8d', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '2026-04-11 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Emergency leave', NULL, NULL, '2026-04-11 19:03:30', '2026-04-11 19:03:30'),
('eaabfb4d-fafd-44a2-8789-0293eb970fcc', '5331fe39-2eb6-4ff5-864c-d3737cbc4475', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('ee0879e9-9edf-4285-ac5e-c6fc29c10266', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-04-26 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Unexcused absence', NULL, NULL, '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('f2da5ece-fc6c-44ed-943f-04f6a12a3303', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-23 00:00:00', NULL, NULL, 'ABSENT', 'MANUAL', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', 'Unexcused', NULL, NULL, '2026-05-23 19:03:30', '2026-05-23 19:03:30'),
('f4b0f869-fa29-458e-9136-06ad3607d000', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '2026-05-26 00:00:00', '2026-05-26 09:00:00', '2026-05-26 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', '2026-05-26 19:03:30', '2026-05-26 19:03:30'),
('fc3773e9-afda-4c23-b15e-79dc2ad91fdf', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-24 00:00:00', '2026-05-24 09:00:00', '2026-05-24 17:00:00', 'PRESENT', 'QR', '0.00', '0.00', '{"endTime": "01:00", "shiftName": "Evening Shift - Regular", "startTime": "16:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('fe79c5e3-a120-43ea-a4c8-dd6658e071b4', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', '2026-05-25 00:00:00', '2026-05-25 09:00:00', '2026-05-25 17:00:00', 'PRESENT', 'SELF_SERVICE', '0.00', '0.00', '{"endTime": "17:00", "shiftName": "Morning Shift - Regular", "startTime": "08:00", "workingHours": 8, "lateGraceMinutes": 15, "earlyLeaveMinutes": 0}', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:30', '2026-05-25 19:03:30');

-- Table structure for `auditlog`
DROP TABLE IF EXISTS `auditlog`;
CREATE TABLE `auditlog` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `actionType` enum('CREATE','UPDATE','DELETE','APPROVE','REJECT','LOGIN','LOGOUT','PASSWORD_RESET','SECURITY_EVENT','RESTORE','BACKUP') COLLATE utf8mb4_unicode_ci NOT NULL,
  `entityType` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `entityId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `oldValue` json DEFAULT NULL,
  `newValue` json DEFAULT NULL,
  `ipAddress` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `browser` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `auditlog_userId_fkey` (`userId`),
  CONSTRAINT `auditlog_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `auditlog`
INSERT INTO `auditlog` (`id`, `userId`, `actionType`, `entityType`, `entityId`, `oldValue`, `newValue`, `ipAddress`, `browser`, `createdAt`) VALUES
('04d1dc30-18d9-4ab1-9541-69f230faa74e', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:20:56'),
('09e0f935-b92c-4482-8e98-672e7bbf447f', '38f87de9-c207-47bc-b4f8-f097881fd553', 'BACKUP', 'backupsnapshot', 'e521fb92-db62-4551-ba1d-6531f4293180', NULL, '{"status": "SUCCESS", "snapshotCode": "SNAP-1779924018057"}', NULL, NULL, '2026-05-27 23:20:18'),
('11d13923-eabc-4b24-9bcb-632608f960e4', '38f87de9-c207-47bc-b4f8-f097881fd553', 'APPROVE', 'accountuser', '181d4534-8452-4e9f-9c44-5c989e114c9f', '{"status": "PENDING_APPROVAL"}', '{"status": "ACTIVE"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2023-05-23 19:03:31'),
('1d37a8be-1336-489d-8274-abe492b849d3', '38f87de9-c207-47bc-b4f8-f097881fd553', 'UPDATE', 'salesorder', 'c8c3481a-bbb6-47b3-ac8d-bfd8398059fb', '{"status": "PENDING"}', '{"status": "CONFIRMED"}', NULL, NULL, '2026-05-26 19:25:20'),
('1df79dc8-2d37-4b92-90ba-0ff29a5ca4ca', '38f87de9-c207-47bc-b4f8-f097881fd553', 'UPDATE', 'accountuser', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '{"status": "PENDING_APPROVAL"}', '{"status": "ACTIVE"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2022-07-26 19:03:31'),
('1e8612f0-35bb-4d0b-a4f3-f1f0a1184989', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'LOGIN', 'accountuser', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'null', '{"ip": "192.168.1.105", "status": "SUCCESS"}', '192.168.1.105', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0', '2026-05-25 19:03:31'),
('20743598-205c-4baa-a1cf-04d6fd69ec9e', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:41:50'),
('22c5e7e6-fd5f-4648-a1f0-f796584afe93', '38f87de9-c207-47bc-b4f8-f097881fd553', 'REJECT', 'accessrequest', NULL, '{"status": "PENDING"}', '{"status": "REJECTED"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2026-05-16 19:03:31'),
('253c4fcb-553a-4981-a82d-f22382f8951b', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:41:38'),
('268e313c-dd2e-48c5-8ad3-7c1f6192a5aa', '38f87de9-c207-47bc-b4f8-f097881fd553', 'CREATE', 'rawmaterial', '12db961a-2618-4a33-994f-fc8361f34aa7', NULL, '{"name": "اعهتخ", "quantity": 100, "unitPrice": 10, "totalValue": 1000, "materialCode": "RM-1779921404550", "lowStockThreshold": 5}', NULL, NULL, '2026-05-27 22:36:44'),
('3132f117-e414-4a05-9062-391d52c4aa3f', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:41:56'),
('3367dd87-c9b9-43a3-9864-6b101469baa1', '38f87de9-c207-47bc-b4f8-f097881fd553', 'BACKUP', 'backupsnapshot', NULL, 'null', '{"status": "PENDING", "fileName": "backup_20231015.zip"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2026-05-11 19:03:31'),
('38ef1551-4b99-4a67-8989-7ad352f5af53', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'DELETE', 'salesorder', NULL, '{"status": "DRAFT", "orderCode": "SO-DEL-001"}', 'null', '10.0.0.50', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', '2026-05-14 19:03:31'),
('3e0d42eb-6352-4795-a738-6c2463f97631', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'LOGOUT', 'accountuser', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'null', 'null', '192.168.1.105', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0', '2026-05-25 19:03:31'),
('40a20ae7-325e-4c00-b45e-ba1270462912', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:22:11'),
('523bd691-702c-4ccc-a1d4-c84ec6d2b8b7', '38f87de9-c207-47bc-b4f8-f097881fd553', 'UPDATE', 'attendance', 'ac9d9127-7142-42e0-abd3-21ecabd1d1ce', '{"notes": "Traffic jam", "status": "LATE", "checkInAt": "2026-05-11T09:30:00.000Z", "checkOutAt": "2026-05-11T17:00:00.000Z"}', '{"notes": "ragel mesh mohtram", "status": "ABSENT", "checkInAt": "2026-05-11T09:30:00.000Z", "checkOutAt": "2026-05-11T17:00:00.000Z", "reasonForCorrection": "ragel mesh mohtram"}', NULL, NULL, '2026-05-26 19:34:09'),
('54a449d6-65dc-4a0f-8baf-1321631fd98b', '38f87de9-c207-47bc-b4f8-f097881fd553', 'CREATE', 'customerpayment', 'b39d1ffb-c42b-4a8a-b384-93f509f5f431', NULL, '{"amount": 3003, "method": "CASH", "paymentCode": "PAY-1780054276870", "allocatedOrders": ["0bfaf741-c8c1-4003-b591-8f3863161930"]}', NULL, NULL, '2026-05-29 11:31:16'),
('57f15d68-0df3-4b2b-bcf4-9ec3781660d3', '38f87de9-c207-47bc-b4f8-f097881fd553', 'CREATE', 'revenue', '93f98f4f-8c19-430c-b00c-3ac2efdfc6af', NULL, '"{\\"revenueCode\\":\\"MREV-1779825140318\\",\\"amount\\":10000,\\"sourceType\\":\\"MANUAL_REVENUE\\",\\"date\\":\\"2026-05-26T00:00:00.000Z\\"}"', NULL, NULL, '2026-05-26 19:52:20'),
('6669c572-41ba-47d2-a20c-3c4accda1cca', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-26 19:22:36'),
('694dc5db-52dd-4029-a8c6-5337d8a63246', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'CREATE', 'materialpurchase', NULL, 'null', '{"totalAmount": 8000, "paymentStatus": "UNPAID"}', '192.168.1.105', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/119.0', '2026-05-24 19:03:31'),
('6dd74064-e012-4bd2-894a-618054335bd9', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', 'null', '{"ip": "192.168.1.100", "status": "SUCCESS"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2026-05-24 19:03:31'),
('73d8f3ef-025f-480c-8d02-6a9d026278bf', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'LOGIN', 'accountuser', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'null', '{"ip": "172.16.0.22", "status": "SUCCESS"}', '172.16.0.22', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36', '2026-05-16 19:03:31'),
('742d247d-cbb0-4224-b2a3-be95954c5922', '38f87de9-c207-47bc-b4f8-f097881fd553', 'PASSWORD_RESET', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', 'null', '{"event": "Self password reset"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2025-01-11 19:03:31'),
('782ecd2c-4149-47fd-8be8-59535c69daa7', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-27 22:16:53'),
('7d512da1-8de5-4151-8601-3663a8cae115', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:28:29'),
('7e1f7730-c4fb-4c17-995f-013bfcaa58b8', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'CREATE', 'payroll', NULL, 'null', '{"periodMonth": 9, "paymentStatus": "UNPAID"}', '172.16.0.22', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36', '2026-03-29 19:03:31'),
('81882ba6-a028-4688-a4dd-e67ff5e0c042', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'CREATE', 'salesorder', NULL, 'null', '{"status": "DRAFT", "totalAmount": 15000}', '10.0.0.50', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', '2026-05-22 19:03:31'),
('87e7cfbf-0a4c-48b3-b48c-05ef28bf2b6b', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-27 22:12:03'),
('8ad03f1f-801e-4ebb-98bd-ea43f53c7cc3', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:21:08'),
('8ff6f220-4555-4886-b542-26a0f8a5a28f', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:24:54'),
('909e99b1-a8b3-4fbc-8362-b2c4d8d0d71c', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-26 19:54:31'),
('91920a48-786d-4705-aaa2-1fc68450f363', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:20:58'),
('96d1e5fa-702e-44f5-9a08-78b95f5f88cb', '811dcef8-ecfa-4c8a-8e21-56bb9468984b', 'SECURITY_EVENT', 'accountuser', '811dcef8-ecfa-4c8a-8e21-56bb9468984b', '{"loginAttemptCount": 4}', '{"status": "LOCKED", "loginAttemptCount": 5}', '45.33.22.11', 'Unknown Browser', '2026-05-24 19:03:31'),
('99297530-a249-43e6-8b7a-d539f7be5ad5', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:42:24'),
('a9361c65-91d4-4ffb-a2a3-f37ffe17a712', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:52:56'),
('b33c47de-cd68-4783-b9fe-56cb471a74fc', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-27 22:11:16'),
('b72a65c3-e1e7-4322-8128-925bbe335918', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-28 13:08:56'),
('b7912bd3-2a0d-4bd1-bbf4-0769f94e945b', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'LOGIN', 'accountuser', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'null', '{"ip": "10.0.0.50", "status": "SUCCESS"}', '10.0.0.50', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', '2026-05-21 19:03:31'),
('b80420c8-b0b4-4734-a70b-efb88374fbb2', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 12:50:08'),
('c257a3e3-305a-4657-9dfd-20103616249e', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'null', '{"ip": "192.168.1.110", "status": "SUCCESS"}', '192.168.1.110', 'Mozilla/5.0 (Android 14; Mobile; rv:109.0) Gecko/119.0 Firefox/119.0', '2026-05-23 19:03:31'),
('c599051e-4e2f-4f06-9ff7-80ad70ec1dc9', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'CREATE', 'attendance', NULL, 'null', '{"method": "MANUAL", "status": "PRESENT"}', '172.16.0.22', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36', '2026-05-17 19:03:31'),
('ccfec3d1-a7ad-43dd-a82f-272b1dfd0598', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:43:22'),
('cd2c3039-a938-4f74-90a0-d834471e15e3', '38f87de9-c207-47bc-b4f8-f097881fd553', 'UPDATE', 'backupsnapshot', NULL, '{"status": "PENDING"}', '{"status": "SUCCESS"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2026-05-11 19:03:31'),
('d12ef935-cbb2-4b0f-a464-411b3c2d9151', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-26 19:42:40'),
('d5a0629e-8629-4164-a166-4b84dd9d073f', '49ce199d-cb8c-4c29-89c5-945905b2eba9', 'LOGIN', 'accountuser', '49ce199d-cb8c-4c29-89c5-945905b2eba9', NULL, NULL, NULL, NULL, '2026-05-28 13:06:02'),
('d7d975c4-751f-4d6b-9144-7aed56ca98ba', '38f87de9-c207-47bc-b4f8-f097881fd553', 'CREATE', 'salesorder', 'c8c3481a-bbb6-47b3-ac8d-bfd8398059fb', NULL, '{"status": "PENDING", "orderCode": "SO-1779823508764", "totalAmount": 8500}', NULL, NULL, '2026-05-26 19:25:08'),
('dacd53f2-4180-4d68-803a-8e46d44b0430', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'LOGIN', 'accountuser', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', NULL, NULL, NULL, NULL, '2026-05-28 13:04:38'),
('e0fa7419-f97d-4f5e-a506-f695de540650', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'LOGIN', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', NULL, NULL, NULL, NULL, '2026-05-28 11:43:41'),
('e2f8c89c-4c38-41f2-b95a-f5b374ecee96', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-28 11:45:13'),
('e84ed8fe-29ee-47fe-b753-a7c6452dfb30', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-28 12:34:38'),
('eac28596-2e7c-4af9-b993-be9b375f57aa', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'LOGIN', 'accountuser', '181d4534-8452-4e9f-9c44-5c989e114c9f', NULL, NULL, NULL, NULL, '2026-05-28 13:03:31'),
('ef41d9b2-fc2e-4fbc-93d7-87ebe2924bb2', '65b3d22a-9be1-42cf-b154-5433e4cc1e50', 'SECURITY_EVENT', 'accountuser', '65b3d22a-9be1-42cf-b154-5433e4cc1e50', '{"loginAttemptCount": 9}', '{"status": "LOCKED", "loginAttemptCount": 10}', '45.33.22.12', 'Unknown Browser', '2026-05-25 19:03:31'),
('f0b02463-acaf-4d22-aabc-70232ee1540e', '38f87de9-c207-47bc-b4f8-f097881fd553', 'APPROVE', 'accessrequest', NULL, '{"status": "PENDING"}', '{"status": "APPROVED"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2023-05-22 19:03:31'),
('f102cbb3-8a64-454a-bf93-0fbccb8e03d6', '38f87de9-c207-47bc-b4f8-f097881fd553', 'CREATE', 'salesorder', '5374f33b-368a-41b9-81ff-a4e5065f2bf1', NULL, '{"status": "PENDING", "orderCode": "SO-1779825493928", "totalAmount": 32000}', NULL, NULL, '2026-05-26 19:58:13'),
('f18f641d-709b-481f-9a28-64c768e10373', NULL, 'SECURITY_EVENT', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, '{"event": "LOGIN_FAILED", "locked": false, "attempts": 2}', NULL, NULL, '2026-05-28 11:44:44'),
('f5b7fdbd-ca12-4a83-ad7f-9753aa577050', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'LOGOUT', 'accountuser', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'null', 'null', '10.0.0.50', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', '2026-05-22 19:03:31'),
('f76b34f3-23b3-496e-84c2-143842d70c98', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'UPDATE', 'salesorder', NULL, '{"status": "DRAFT"}', '{"status": "CONFIRMED"}', '10.0.0.50', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', '2026-05-23 19:03:31'),
('f777202d-1f29-4ca4-aeeb-e566dc7880c4', '38f87de9-c207-47bc-b4f8-f097881fd553', 'BACKUP', 'backupsnapshot', '60098e76-dd1f-4a48-b9de-9e13523b001f', NULL, '{"status": "SUCCESS", "snapshotCode": "SNAP-1779968800430"}', NULL, NULL, '2026-05-28 11:46:40'),
('f886db38-48da-44af-97f3-17290246e875', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'CREATE', 'payroll', NULL, 'null', '{"periodMonth": 10, "paymentStatus": "UNPAID"}', '172.16.0.22', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36', '2026-04-28 19:03:31'),
('f8d68f5b-6949-4acd-9a70-90544df01684', '38f87de9-c207-47bc-b4f8-f097881fd553', 'LOGIN', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, NULL, NULL, NULL, '2026-05-26 19:43:44'),
('fc18256a-4239-4303-88de-bef1ef9ac702', NULL, 'SECURITY_EVENT', 'accountuser', '38f87de9-c207-47bc-b4f8-f097881fd553', NULL, '{"event": "LOGIN_FAILED", "locked": false, "attempts": 1}', NULL, NULL, '2026-05-28 11:44:41'),
('ff8efef4-af16-4d9a-b9c6-c6fdab4e5a23', '38f87de9-c207-47bc-b4f8-f097881fd553', 'PASSWORD_RESET', 'accountuser', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'null', '{"event": "Admin reset password for employee"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36', '2024-03-17 19:03:31');

-- Table structure for `backupsnapshot`
DROP TABLE IF EXISTS `backupsnapshot`;
CREATE TABLE `backupsnapshot` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `snapshotCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('PENDING','SUCCESS','FAILED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fileSize` decimal(14,2) DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `backupsnapshot_snapshotCode_key` (`snapshotCode`),
  KEY `backupsnapshot_createdById_fkey` (`createdById`),
  CONSTRAINT `backupsnapshot_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `backupsnapshot`
INSERT INTO `backupsnapshot` (`id`, `snapshotCode`, `status`, `fileName`, `fileSize`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('1c81bc14-75e6-4a77-a2d8-c306215cc59b', 'SNAP_2023_11_01_002', 'SUCCESS', 'db_backup_20231101.sql.gz', '162.80', 'Monthly full database backup - November.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('60098e76-dd1f-4a48-b9de-9e13523b001f', 'SNAP-1779968800430', 'SUCCESS', 'SNAP-1779968800430.bak', '597.00', 'وزز', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-28 11:46:40', '2026-05-28 11:46:40'),
('8d642441-805d-44f8-b901-624f27d026a2', 'SNAP_2023_10_01_001', 'SUCCESS', 'db_backup_20231001.sql.gz', '154.25', 'Monthly full database backup - October.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('cd904518-17e9-4a15-ad4b-17d4796a772a', 'SNAP_2023_11_20_004', 'PENDING', 'db_backup_20231120_incremental.sql.gz', '0.00', 'Scheduled incremental backup running in background.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('d4c104a3-56fd-4b16-bf23-5912c2100b94', 'SNAP_2023_11_15_003', 'FAILED', 'db_backup_20231115_partial.sql.gz', '45.10', 'Mid-month partial backup failed due to storage connection timeout.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-21 19:03:31', '2026-05-21 19:03:31'),
('e521fb92-db62-4551-ba1d-6531f4293180', 'SNAP-1779924018057', 'SUCCESS', 'SNAP-1779924018057.bak', '264.00', 'بربسر', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-27 23:20:18', '2026-05-27 23:20:18');

-- Table structure for `customer`
DROP TABLE IF EXISTS `customer`;
CREATE TABLE `customer` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `openingBalance` decimal(14,2) NOT NULL DEFAULT '0.00',
  `totalPurchasedQuantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `totalSalesValue` decimal(14,2) NOT NULL DEFAULT '0.00',
  `totalPaid` decimal(14,2) NOT NULL DEFAULT '0.00',
  `remainingBalance` decimal(14,2) NOT NULL DEFAULT '0.00',
  `paymentStatus` enum('FULLY_PAID','PARTIALLY_PAID','UNPAID') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNPAID',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `customer_customerCode_key` (`customerCode`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `customer`
INSERT INTO `customer` (`id`, `customerCode`, `name`, `phone`, `email`, `address`, `category`, `status`, `openingBalance`, `totalPurchasedQuantity`, `totalSalesValue`, `totalPaid`, `remainingBalance`, `paymentStatus`, `notes`, `createdAt`, `updatedAt`) VALUES
('07544f09-9341-49ae-8f8a-fa5028f8a7e8', 'CUST-1003', 'صناعات ستارك', '555-0103', 'supplychain@stark.com', '200 شارع بارك، نيويورك، نيويورك 10166', 'Distributor', 'ACTIVE', '0.00', '300.000', '45000.00', '3003.00', '41997.00', 'PARTIALLY_PAID', 'تم تقديم طلب كبير مؤخراً، في انتظار تسوية الفاتورة الأولية.', '2026-03-12 19:03:30', '2026-05-29 11:31:16'),
('485fe435-fed3-4d95-828a-3182535eecef', 'CUST-1001', 'شركة أكمي', '555-0101', 'billing@acmecorp.com', '123 الطريق الصناعي، سبرينغفيلد، إلينوي 62701', 'Wholesale', 'ACTIVE', '0.00', '1500.500', '83500.00', '75000.00', '8500.00', 'PARTIALLY_PAID', 'حساب بيع بالجملة رئيسي بسجل دفع موثوق.', '2026-01-26 19:03:30', '2026-05-26 19:25:08'),
('7e045d62-57a1-43e1-9d80-1ef1de927f76', 'CUST-1006', 'إنيتيك', '555-0106', 'accounting@initech.com', '4120 شارع فريدريش، أوستن، تكساس 78744', 'Corporate', 'ACTIVE', '0.00', '450.750', '64000.00', '15300.00', '48700.00', 'PARTIALLY_PAID', 'عميل من الفئة المتوسطة يتسم بالاستمرارية.', '2026-05-01 19:03:30', '2026-05-26 19:58:13'),
('86c53254-8e22-40cf-a589-5c4e556d53a2', 'CUST-1005', 'شركة سويلنت', '555-0105', 'contact@soylentcorp.com', '42 جادة إطلالة المحيط، سان فرانسيسكو، كاليفورنيا 94111', 'Retail', 'INACTIVE', '0.00', '120.000', '8000.00', '8000.00', '0.00', 'FULLY_PAID', 'تم إغلاق الحساب بسبب انتقال العمل. تمت التسوية بالكامل.', '2026-04-11 19:03:30', '2026-04-12 19:03:30'),
('8758f410-6e52-4015-aa68-d92dbf04fa33', 'CUST-1008', 'شركة أمبريلا', '555-0108', 'admin@umbrellacorp.com', '545 جادة مدينة راكون، مدينة راكون، بنسلفانيا 19019', 'Retail', 'INACTIVE', '250.00', '95.500', '15000.00', '0.00', '15000.00', 'UNPAID', 'تم تجميد الحساب لعدم السداد وعدم الاستجابة.', '2026-05-21 19:03:30', '2026-05-22 19:03:30'),
('90df692f-5192-40f6-8ce9-68696bf3ab25', 'CUST-1007', 'ماسيف ديناميك', '555-0107', 'purchasing@massivedynamic.com', '655 شارع ماديسون، نيويورك، نيويورك 10065', 'Distributor', 'ACTIVE', '0.00', '50.000', '12000.00', '5000.00', '7000.00', 'PARTIALLY_PAID', 'موزع انضم حديثاً في منطقة الشمال الشرقي.', '2026-05-11 19:03:30', '2026-05-12 19:03:30'),
('a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', 'CUST-1002', 'مشاريع واين', '555-0102', 'procurement@wayne.com', '1007 ماونتن درايف، مدينة غوثام، نيو جيرسي 07001', 'Corporate', 'ACTIVE', '5000.00', '820.000', '120000.00', '60000.00', '60000.00', 'PARTIALLY_PAID', 'مشتري بكميات كبيرة، تطبق شروط سداد قياسية صافي 30 يوماً.', '2026-02-25 19:03:30', '2026-02-26 19:03:30'),
('be45b926-46f8-4c18-8a60-8a71cab1e70b', 'CUST-1004', 'شركة جلوبكس', '555-0104', 'vendor.relations@globex.com', '1 طريق سايبريس كريك، سايبريس كريك، نيويورك 10001', 'Wholesale', 'ACTIVE', '1200.00', '2500.250', '85000.00', '75000.00', '10000.00', 'PARTIALLY_PAID', 'طلبات مستمرة على مدار العام. يحتاج إلى متابعة بشأن الرصيد المتبقي.', '2026-03-27 19:03:30', '2026-03-28 19:03:30');

-- Table structure for `customerpayment`
DROP TABLE IF EXISTS `customerpayment`;
CREATE TABLE `customerpayment` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `paymentCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(14,2) NOT NULL,
  `paymentMethod` enum('CASH','BANK_TRANSFER','CARD','CHEQUE','MOBILE_WALLET','OTHER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paymentDate` datetime(3) NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `customerpayment_paymentCode_key` (`paymentCode`),
  KEY `customerpayment_createdById_fkey` (`createdById`),
  KEY `customerpayment_customerId_fkey` (`customerId`),
  CONSTRAINT `customerpayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `customerpayment_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `customerpayment`
INSERT INTO `customerpayment` (`id`, `paymentCode`, `customerId`, `amount`, `paymentMethod`, `reference`, `paymentDate`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('58e17efd-2085-43a5-8df2-f85654b600b6', 'CP-1779825493937', '7e045d62-57a1-43e1-9d80-1ef1de927f76', '300.00', 'CASH', '663399#', '2026-05-26 00:00:00', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:58:13', '2026-05-26 19:58:13'),
('5d4207ee-d995-490e-8600-7b6c74a5d551', 'CP-2023-1010', '90df692f-5192-40f6-8ce9-68696bf3ab25', '100.00', 'CASH', 'REC-554435', '2026-05-24 19:03:30', 'Minor adjustment cash payment.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-25 19:03:30'),
('67b42214-91ae-4e8f-bc3b-a4c7231c0d75', 'CP-2023-1008', '7e045d62-57a1-43e1-9d80-1ef1de927f76', '15000.00', 'MOBILE_WALLET', 'MW-555666', '2026-05-04 19:03:30', 'Payment received via STC Pay.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-04 19:03:30', '2026-05-05 19:03:30'),
('68518665-d5b5-4d31-a75b-b386fb60d754', 'CP-2023-1009', '90df692f-5192-40f6-8ce9-68696bf3ab25', '5000.00', 'CASH', 'REC-554434', '2026-05-14 19:03:30', 'Initial deposit for onboarding.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-14 19:03:30', '2026-05-15 19:03:30'),
('6e565a52-3778-4baa-a5f9-70a77bcca70b', 'CP-2023-1003', 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', '30000.00', 'CASH', 'REC-554433', '2026-03-27 19:03:30', 'Cash payment collected at HQ.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-03-27 19:03:30', '2026-03-28 19:03:30'),
('8f26a2bf-bc76-4bc7-a098-06e81d6ecd4e', 'CP-2023-1004', 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', '30000.00', 'CHEQUE', 'CHQ-889900', '2026-05-11 19:03:30', 'Post-dated cheque cleared.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:30', '2026-05-07 19:03:30'),
('9e4c9b8f-3fda-4cf1-be07-2c0abf9cef37', 'CP-2023-1001', '485fe435-fed3-4d95-828a-3182535eecef', '25000.00', 'BANK_TRANSFER', 'TRX-987654321', '2026-04-11 19:03:30', 'First installment for annual contract. Cleared successfully.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-11 19:03:30', '2026-04-12 19:03:30'),
('b39d1ffb-c42b-4a8a-b384-93f509f5f431', 'PAY-1780054276870', '07544f09-9341-49ae-8f8a-fa5028f8a7e8', '3003.00', 'CASH', NULL, '2026-05-29 00:00:00', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-29 11:31:16', '2026-05-29 11:31:16'),
('bdbc366b-80b5-41d9-b6ed-1be3cd3b416a', 'CP-2023-1002', '485fe435-fed3-4d95-828a-3182535eecef', '50000.00', 'BANK_TRANSFER', 'TRX-987654322', '2026-05-16 19:03:30', 'Final installment for annual contract.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-16 19:03:30', '2026-05-17 19:03:30'),
('ce7ba586-d4ad-42ce-b8cc-7e311eca033f', 'CP-2023-1006', 'be45b926-46f8-4c18-8a60-8a71cab1e70b', '25000.00', 'CARD', 'POS-112233', '2026-05-11 19:03:30', 'Second installment via POS.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-11 19:03:30', '2026-05-12 19:03:30'),
('f1758d92-9bca-4f9f-b13d-6a5533b45156', 'CP-2023-1005', 'be45b926-46f8-4c18-8a60-8a71cab1e70b', '50000.00', 'BANK_TRANSFER', 'TRX-77665544', '2026-04-21 19:03:30', 'Partial payment for bulk order #504.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-04-21 19:03:30', '2026-04-22 19:03:30'),
('f72f0e91-c4ee-487c-981c-bac44a2a7912', 'CP-2023-1007', '86c53254-8e22-40cf-a589-5c4e556d53a2', '8000.00', 'OTHER', 'OFFSET-999', '2026-04-16 19:03:30', 'Account closed, final settlement via offset.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-16 19:03:30', '2026-04-17 19:03:30');

-- Table structure for `customerpaymentallocation`
DROP TABLE IF EXISTS `customerpaymentallocation`;
CREATE TABLE `customerpaymentallocation` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerPaymentId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `allocatedAmount` decimal(14,2) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `customerpaymentallocation_customerPaymentId_orderId_key` (`customerPaymentId`,`orderId`),
  KEY `customerpaymentallocation_orderId_fkey` (`orderId`),
  CONSTRAINT `customerpaymentallocation_customerPaymentId_fkey` FOREIGN KEY (`customerPaymentId`) REFERENCES `customerpayment` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `customerpaymentallocation_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `customerpaymentallocation`
INSERT INTO `customerpaymentallocation` (`id`, `customerPaymentId`, `orderId`, `allocatedAmount`, `createdAt`, `updatedAt`) VALUES
('049a8134-6536-47b1-ba57-179669f4fcbc', 'f1758d92-9bca-4f9f-b13d-6a5533b45156', '63ecbc3e-8301-40d3-8fa3-80b38d60a73d', '35175.00', '2026-04-21 19:03:31', '2026-04-22 19:03:31'),
('0722ad2a-189d-4c7b-a21e-68fedaab7456', '67b42214-91ae-4e8f-bc3b-a4c7231c0d75', '7ce1e74a-25ae-4875-9e1e-1fa4509c8d2d', '6000.00', '2026-05-05 19:03:31', '2026-05-06 19:03:31'),
('0cd0e7d3-8620-438d-afc0-f0566ee91246', '8f26a2bf-bc76-4bc7-a098-06e81d6ecd4e', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', '10000.00', '2026-05-06 19:03:31', '2026-05-07 19:03:31'),
('1cab2521-7484-4815-84e9-5ba15294631a', '58e17efd-2085-43a5-8df2-f85654b600b6', '5374f33b-368a-41b9-81ff-a4e5065f2bf1', '300.00', '2026-05-26 19:58:13', '2026-05-26 19:58:13'),
('4d9d9032-8cb0-4efb-bcaa-94535c0b87cb', '9e4c9b8f-3fda-4cf1-be07-2c0abf9cef37', 'a9014aa5-034f-4605-aa90-a9eb363f3fb2', '15225.00', '2026-04-11 19:03:31', '2026-04-12 19:03:31'),
('5f035ad7-ea54-4663-a967-2060e87c729f', '9e4c9b8f-3fda-4cf1-be07-2c0abf9cef37', '3a81db15-e341-4e82-bb57-1efa12a3dbb7', '500.00', '2026-04-16 19:03:31', '2026-04-17 19:03:31'),
('5f6cac0b-b58c-4b0d-aa3c-4bf80f4e5940', '8f26a2bf-bc76-4bc7-a098-06e81d6ecd4e', '15b9ab3a-1068-4ad3-9373-b6573c69876a', '10000.00', '2026-05-07 19:03:31', '2026-05-08 19:03:31'),
('935923c7-2e6f-4e6f-bbb6-223083dfca15', '68518665-d5b5-4d31-a75b-b386fb60d754', '9feda432-ce78-4cf3-a301-9de438623981', '5000.00', '2026-05-14 19:03:31', '2026-05-15 19:03:31'),
('957064cb-ea73-4e8b-be33-a2edae50a5fb', 'bdbc366b-80b5-41d9-b6ed-1be3cd3b416a', '3a81db15-e341-4e82-bb57-1efa12a3dbb7', '14700.00', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('c7573d3a-e0d7-4e5c-993f-81bd293c7511', '5d4207ee-d995-490e-8600-7b6c74a5d551', '9feda432-ce78-4cf3-a301-9de438623981', '100.00', '2026-05-24 19:03:31', '2026-05-25 19:03:31'),
('d6c83a08-f6bb-4287-8d19-4e8b7c547f0f', '68518665-d5b5-4d31-a75b-b386fb60d754', '5ae60cf5-d591-4cad-adc0-6659079cf71d', '15000.00', '2026-05-15 19:03:31', '2026-05-16 19:03:31'),
('e4144096-d381-4805-9b95-bd7321f70bc4', '6e565a52-3778-4baa-a5f9-70a77bcca70b', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', '30000.00', '2026-03-27 19:03:31', '2026-03-28 19:03:31'),
('e9de47bc-928c-4774-9702-c224d6247f12', 'b39d1ffb-c42b-4a8a-b384-93f509f5f431', '0bfaf741-c8c1-4003-b591-8f3863161930', '3003.00', '2026-05-29 11:31:16', '2026-05-29 11:31:16'),
('ea1e24da-20b4-453e-8d75-bc93a66a8f6d', '67b42214-91ae-4e8f-bc3b-a4c7231c0d75', '195d98df-4d41-4e13-aa9b-44c231012e89', '6300.00', '2026-05-04 19:03:31', '2026-05-05 19:03:31');

-- Table structure for `damagedinventory`
DROP TABLE IF EXISTS `damagedinventory`;
CREATE TABLE `damagedinventory` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `damageCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `itemType` enum('RAW_MATERIAL','FINAL_PRODUCT') COLLATE utf8mb4_unicode_ci NOT NULL,
  `rawMaterialId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `finalProductId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantityLost` decimal(14,3) NOT NULL,
  `costImpact` decimal(14,2) NOT NULL,
  `responsibleEmployeeId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reason` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `damageDate` datetime(3) NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `damagedinventory_damageCode_key` (`damageCode`),
  KEY `damagedinventory_createdById_fkey` (`createdById`),
  KEY `damagedinventory_finalProductId_fkey` (`finalProductId`),
  KEY `damagedinventory_rawMaterialId_fkey` (`rawMaterialId`),
  KEY `damagedinventory_responsibleEmployeeId_fkey` (`responsibleEmployeeId`),
  CONSTRAINT `damagedinventory_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `damagedinventory_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `damagedinventory_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `damagedinventory_responsibleEmployeeId_fkey` FOREIGN KEY (`responsibleEmployeeId`) REFERENCES `employee` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `damagedinventory`
INSERT INTO `damagedinventory` (`id`, `damageCode`, `itemType`, `rawMaterialId`, `finalProductId`, `quantityLost`, `costImpact`, `responsibleEmployeeId`, `reason`, `damageDate`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('5475ae2c-d18c-4840-96f4-0cf9c41453f8', 'DMG-2023-003', 'RAW_MATERIAL', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', NULL, '5.000', '60.00', '9828a03c-4639-4139-b900-78677a5d442c', 'Water pipe burst in warehouse section C causing water damage to packaging materials. Bubble wrap rolls were severely contaminated and cannot be used.', '2026-05-11 19:03:30', 'Maintenance team fixed the pipe. Inventory relocated.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-12 19:03:30', '2026-05-12 19:03:30'),
('7dad5291-4000-4a5f-b2ad-2505ed2ff913', 'DMG-2024-005', 'FINAL_PRODUCT', NULL, 'da73eff9-391b-4099-a43f-d3f9c03c686b', '10.000', '1200.00', '0c46fa93-edae-4fc9-9174-fa246b6f1c14', 'Batch of suspension springs failed final tension test due to improper heat treatment calibration during the night shift production run.', '2026-05-21 19:03:30', 'Recalibrated heat treatment oven. Scrap sent for recycling.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-22 19:03:30', '2026-05-22 19:03:30'),
('a8f58e91-6305-47d9-a0b3-cf170accc356', 'DMG-2024-006', 'FINAL_PRODUCT', NULL, 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '15.000', '375.00', '42178aef-8faf-47d2-92bc-4662cbb5949d', 'Packaging machine malfunction caused crushed boxes and mixed components. The fastener kits cannot be sold as pristine condition to customers.', '2026-05-24 19:03:30', 'Machine operator recalibrated packaging unit. Kits disassembled for spare parts.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('ab938c4a-3339-40ac-a970-dba5bdefcc33', 'DMG-2023-002', 'RAW_MATERIAL', '96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', NULL, '2.000', '250.00', 'db690d80-7c2c-4802-931a-22f330819cdb', 'Circuit boards suffered static electricity damage during manual inspection process without proper grounding wrist straps. Failed QA test.', '2026-04-11 19:03:30', 'Mandatory static electricity training scheduled for all QA staff.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-11 19:03:30', '2026-04-11 19:03:30'),
('d0a13d44-8a67-4994-a00b-351a3dc5d83e', 'DMG-2024-004', 'FINAL_PRODUCT', NULL, '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '1.000', '8500.00', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', 'Gearbox assembly fell from loading dock during dispatch preparation. Casing cracked and internal gears misaligned beyond economical repair.', '2026-05-16 19:03:30', 'Major incident report filed. Investigating loading dock procedures.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('f19c36c4-79c3-445c-a1e0-a23b2a1d3e10', 'DMG-2023-001', 'RAW_MATERIAL', 'a610f172-e627-4313-b3df-6ca7422ad3c7', NULL, '50.500', '126.25', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', 'Steel sheets were accidentally dropped during forklift operation, causing severe bending and structural damage that renders them unusable for the main production line.', '2026-03-27 19:03:30', 'Forklift driver warned to be more careful. Disposed as scrap metal.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-03-28 19:03:30', '2026-03-28 19:03:30');

-- Table structure for `employee`
DROP TABLE IF EXISTS `employee`;
CREATE TABLE `employee` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fullName` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phoneNumber` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nationalId` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `position` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `baseSalary` decimal(12,2) NOT NULL,
  `allowances` decimal(12,2) NOT NULL DEFAULT '0.00',
  `hireDate` datetime(3) NOT NULL,
  `status` enum('ACTIVE','INACTIVE','TERMINATED','ON_LEAVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `qrCode` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `emergencyContactName` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `emergencyContactPhone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `profileImageUrl` varchar(700) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shiftId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `employee_employeeCode_key` (`employeeCode`),
  UNIQUE KEY `employee_nationalId_key` (`nationalId`),
  UNIQUE KEY `employee_qrCode_key` (`qrCode`),
  KEY `employee_shiftId_fkey` (`shiftId`),
  CONSTRAINT `employee_shiftId_fkey` FOREIGN KEY (`shiftId`) REFERENCES `shift` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `employee`
INSERT INTO `employee` (`id`, `employeeCode`, `fullName`, `phoneNumber`, `nationalId`, `position`, `department`, `baseSalary`, `allowances`, `hireDate`, `status`, `qrCode`, `emergencyContactName`, `emergencyContactPhone`, `address`, `profileImageUrl`, `shiftId`, `createdAt`, `updatedAt`) VALUES
('04dd65ac-ff71-4533-b524-7f5b8a5d79f5', 'EMP-2023-019', 'باري ألين', '0554455668', '784199290123459', 'سائق توصيل', 'الخدمات اللوجستية', '5500.00', '700.00', '2025-06-10 19:03:30', 'ACTIVE', 'QR-EMP-2023-019', 'آيريس ويست', '0558665544', 'واحة دبي للسيليكون، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/9842603545534c71a557931319ff87b5.png', 'd26eecbd-0659-44f3-808c-a2b80b59e3e5', '2025-06-10 19:03:30', '2025-06-10 19:03:30'),
('0c46fa93-edae-4fc9-9174-fa246b6f1c14', 'EMP-2023-006', 'ليلى محمود', '0587766554', '784199567890126', 'عامل تعبئة وتغليف', 'الإنتاج', '5000.00', '500.00', '2025-04-21 19:03:30', 'ON_LEAVE', 'QR-EMP-2023-006', 'محمود علي', '0584455667', 'مويلح، الشارقة', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_test/generated/d69a3fcf5ad147d2b9b3856646360639.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2025-04-21 19:03:30', '2025-04-21 19:03:30'),
('31cc3229-e17e-48b1-acac-7f58163ec2d8', 'EMP-2023-017', 'ديانا برينس', '0501122335', '784198778901237', 'مدير المخزون', 'المستودع', '18000.00', '2500.00', '2023-05-22 19:03:30', 'ACTIVE', 'QR-EMP-2023-017', 'هيبوليتا', '0505332211', 'دبي مارينا، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/c9769b0e52b64218be034a13bf3d7622.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2023-05-22 19:03:30', '2023-05-22 19:03:30'),
('3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', 'EMP-2023-002', 'محمد علي', '0529876543', '784199023456782', 'مشغل آلات', 'الإنتاج', '6000.00', '800.00', '2024-03-17 19:03:30', 'ACTIVE', 'QR-EMP-2023-002', 'عائشة علي', '0521234567', '456 شارع جانبي، سكن عمال، الشارقة', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/069feb3825894578a564434365b6d443.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2024-03-17 19:03:30', '2024-03-17 19:03:30'),
('42178aef-8faf-47d2-92bc-4662cbb5949d', 'EMP-2023-010', 'طارق عزيز', '0563344556', '784198201234560', 'مشغل آلات', 'الإنتاج', '6500.00', '700.00', '2024-01-27 19:03:30', 'ACTIVE', 'QR-EMP-2023-010', 'عزيز طارق', '0566554433', 'القوز، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/203a9edc783a495b9c5a92444dadbdb9.png', 'ffa08c87-c204-4bb4-ac0a-88c1f917e677', '2024-01-27 19:03:30', '2024-01-27 19:03:30'),
('4926df80-8578-48d7-974c-93645dd5c6ca', 'EMP-2023-009', 'آمنة خالد', '0556677889', '784199390123459', 'مسؤول موارد بشرية', 'الموارد البشرية', '9500.00', '1200.00', '2025-01-11 19:03:30', 'ACTIVE', 'QR-EMP-2023-009', 'خالد أحمد', '0559887766', 'قرية جميرا الدائرية، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/7142fec3c9754b35bca59b0784638ff2.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2025-01-11 19:03:30', '2025-01-11 19:03:30'),
('5331fe39-2eb6-4ff5-864c-d3737cbc4475', 'EMP-2023-016', 'كلارك كينت', '0548899001', '784198467890126', 'مدير مبيعات', 'المبيعات', '20000.00', '3000.00', '2022-07-26 19:03:30', 'ACTIVE', 'QR-EMP-2023-016', 'لويس لين', '0541009988', 'أبراج بحيرات جميرا، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/3b7e30d302ba4594992fbb2f08b716bc.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2022-07-26 19:03:30', '2022-07-26 19:03:30'),
('596f15a3-8bcf-4742-9091-c2bcf07b2f4c', 'EMP-2023-018', 'آرثر كاري', '0523344557', '784198389012348', 'سباك', 'الصيانة', '6000.00', '600.00', '2023-10-19 19:03:30', 'TERMINATED', 'QR-EMP-2023-018', 'ميرا كاري', '0527554433', 'البرشاء، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/010684da340a4b2884dc63298edb1e05.png', 'ffa08c87-c204-4bb4-ac0a-88c1f917e677', '2023-10-19 19:03:30', '2023-10-19 19:03:30'),
('5da76adc-1eef-4d5d-b75a-e343d6b777ce', 'EMP-2024-014', 'فاطمة الزهراء', '0556677889', '784199445678904', 'محاسب', 'المالية', '11000.00', '1500.00', '2026-05-01 19:03:30', 'ON_LEAVE', 'QR-EMP-2024-014', 'زهراء فاطمة', '0559887766', 'الخليج التجاري، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/06d4bac352d4415abe5fdb84efc18b82.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2026-05-01 19:03:30', '2026-05-01 19:03:30'),
('5ee4c278-0661-4381-80ee-049ac475a360', 'EMP-2023-001', 'أحمد حسن', '0501234567', '784198512345671', 'مشرف إنتاج', 'الإنتاج', '12000.00', '1500.00', '2023-07-11 19:03:30', 'ACTIVE', 'QR-EMP-2023-001', 'فاطمة حسن', '0507654321', '123 شارع رئيسي، المنطقة الصناعية، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/587bb53fd9fa4de782789538841a8231.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2023-07-11 19:03:30', '2023-07-11 19:03:30'),
('68eefb3c-eef4-4950-a3be-02e7e10fa8e0', 'EMP-2024-012', 'نور الدين', '0504455667', '784199723456782', 'موظف إدخال بيانات', 'الإدارة', '4500.00', '500.00', '2026-05-16 19:03:30', 'ACTIVE', 'QR-EMP-2024-012', 'الدين نور', '0507766554', 'ديرة، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/70339f84b62e49daa41a50d2f1504a8a.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('707eafa1-26f9-44ac-873e-0130936db10d', 'EMP-2023-020', 'فيكتور ستون', '0565566779', '784199501234560', 'فني تقنية معلومات', 'تقنية المعلومات', '8500.00', '1000.00', '2025-09-18 19:03:30', 'ON_LEAVE', 'QR-EMP-2023-020', 'سيلاس ستون', '0569776655', 'تيكوم، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/658c1b964fc64c37b9f500fbbc2a040b.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2025-09-18 19:03:30', '2025-09-18 19:03:30'),
('7e25c22d-0159-4143-a62c-ffad5771b9ab', 'EMP-2023-007', 'جيسون بورن', '0509988776', '784198078901237', 'مهندس صيانة', 'الصيانة', '15000.00', '2000.00', '2022-04-17 19:03:30', 'ACTIVE', 'QR-EMP-2023-007', 'ماري كروتز', '0506677889', 'مارينا، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/618007226d3244c4bfb2fcf532337f51.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2022-04-17 19:03:30', '2022-04-17 19:03:30'),
('9828a03c-4639-4139-b900-78677a5d442c', 'EMP-2023-008', 'حسن سعيد', '0521122112', '784199189012348', 'مساعد مستودع', 'الخدمات اللوجستية', '3500.00', '300.00', '2024-06-25 19:03:30', 'INACTIVE', 'QR-EMP-2023-008', 'سعيد علي', '0522112211', 'سونابور، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/4ecd9d96945d4eb9b8760330bc292200.png', 'ffa08c87-c204-4bb4-ac0a-88c1f917e677', '2024-06-25 19:03:30', '2024-06-25 19:03:30'),
('983bf2da-2c16-45a9-9a33-f25c7881e533', 'EMP-2023-015', 'بروس واين', '0567788990', '784198156789015', 'مدير عام', 'الإدارة', '35000.00', '5000.00', '2021-06-21 19:03:30', 'ACTIVE', 'QR-EMP-2023-015', 'ألفريد بينيورث', '0560998877', 'داون تاون، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/d0b2947b5ac642cd8c16955385a4ed6f.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2021-06-21 19:03:30', '2021-06-21 19:03:30'),
('ae33cfa3-6fba-4fd2-ab73-a7fe4e9a96ad', 'EMP-2024-011', 'يوسف خان', '0541122334', '784199612345671', 'عامل نظافة', 'المرافق', '2500.00', '200.00', '2026-05-11 19:03:30', 'ACTIVE', 'QR-EMP-2024-011', 'خان يوسف', '0544332211', 'سكن عمال، القصيص', 'https://www.autocoder.cc/background/zaki_prod/generated/fb375f20c9ad4f5d87b55c263aa57178.png', '0fcf5249-3560-4b6b-84ec-abbef83478e2', '2026-05-11 19:03:30', '2026-05-11 19:03:30'),
('db690d80-7c2c-4802-931a-22f330819cdb', 'EMP-2023-003', 'سارة كونور', '0554567890', '784198834567893', 'مفتش جودة', 'مراقبة الجودة', '8500.00', '1000.00', '2024-10-03 19:03:30', 'ACTIVE', 'QR-EMP-2023-003', 'جون كونور', '0550987654', '789 مجمع التكنولوجيا، أبو ظبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/a17d0c5510ca4fb2b993f94767df542f.png', 'd73bebd6-524a-49d3-bd8c-98c7c5485d5c', '2024-10-03 19:03:30', '2024-10-03 19:03:30'),
('e4221bb6-0e57-4691-9032-02dbf130fa01', 'EMP-2023-005', 'ليام نيسون', '0543344556', '784197556789015', 'حارس أمن', 'الأمن', '4500.00', '400.00', '2023-02-11 19:03:30', 'ACTIVE', 'QR-EMP-2023-005', 'جين دو', '0546655443', 'مجمع دبي للاستثمار 1، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_pre/generated/c541ebd749c2494bbfbe86604589820c.png', '0fcf5249-3560-4b6b-84ec-abbef83478e2', '2023-02-11 19:03:30', '2023-02-11 19:03:30'),
('f138532e-4fc8-4ecf-a5ba-f086c6e1c709', 'EMP-2024-013', 'سمير صبري', '0525566778', '784198634567893', 'كهربائي', 'الصيانة', '7500.00', '800.00', '2026-05-21 19:03:30', 'ACTIVE', 'QR-EMP-2024-013', 'صبري سمير', '0528877665', 'بر دبي، دبي', 'https://productp.s3.us-west-2.amazonaws.com/background/zaki_dev/generated/799c83eb6bc74b3db47089f251dde509.png', 'ffa08c87-c204-4bb4-ac0a-88c1f917e677', '2026-05-21 19:03:30', '2026-05-21 19:03:30'),
('f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', 'EMP-2023-004', 'عمر طارق', '0561122334', '784199245678904', 'سائق رافعة شوكية', 'الخدمات اللوجستية', '5500.00', '600.00', '2023-12-08 19:03:30', 'ACTIVE', 'QR-EMP-2023-004', 'زينب طارق', '0564433221', 'القوز الصناعية 2، دبي', 'https://www.autocoder.cc/background/zaki_prod/generated/2e50d34280fa4cae90d7ca7d1fcbf846.png', 'ffa08c87-c204-4bb4-ac0a-88c1f917e677', '2023-12-08 19:03:30', '2023-12-08 19:03:30');

-- Table structure for `expense`
DROP TABLE IF EXISTS `expense`;
CREATE TABLE `expense` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expenseCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` enum('RAW_MATERIAL','PAYROLL','EXTERNAL') COLLATE utf8mb4_unicode_ci NOT NULL,
  `subCategory` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(14,2) NOT NULL,
  `sourceType` enum('MANUAL','MATERIAL_PURCHASE','SALARY_PAYMENT') COLLATE utf8mb4_unicode_ci NOT NULL,
  `purchaseId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `salaryPaymentId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paymentMethod` enum('CASH','BANK_TRANSFER','CARD','CHEQUE','MOBILE_WALLET','OTHER') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `expenseDate` datetime(3) NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `expense_expenseCode_key` (`expenseCode`),
  KEY `expense_createdById_fkey` (`createdById`),
  KEY `expense_purchaseId_fkey` (`purchaseId`),
  KEY `expense_salaryPaymentId_fkey` (`salaryPaymentId`),
  CONSTRAINT `expense_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `expense_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `expense_salaryPaymentId_fkey` FOREIGN KEY (`salaryPaymentId`) REFERENCES `salarypayment` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `expense`
INSERT INTO `expense` (`id`, `expenseCode`, `category`, `subCategory`, `description`, `amount`, `sourceType`, `purchaseId`, `salaryPaymentId`, `paymentMethod`, `expenseDate`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('02d8fed7-46a5-459e-bc39-4746e6809131', 'EXP-EXT-2024-02-001', 'EXTERNAL', 'صيانة', 'إصلاح طارئ لسير الناقل الرئيسي في خط الإنتاج أ.', '3200.00', 'MANUAL', NULL, NULL, 'MOBILE_WALLET', '2026-05-23 19:03:31', 'تم دفع مستحقات المقاول فوراً.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-23 19:03:31', '2026-05-23 19:03:31'),
('046d1b91-7ae6-41b6-874b-5344ee35e095', 'EXP-EXT-2023-11-001', 'EXTERNAL', 'فواتير المرافق', 'فواتير الكهرباء والمياه الشهرية للمصنع والمكاتب الإدارية.', '8500.00', 'MANUAL', NULL, NULL, 'OTHER', '2026-05-04 19:03:31', 'تم الدفع عبر بوابة المرافق.', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-05-04 19:03:31', '2026-05-04 19:03:31'),
('139a82dd-6a88-4e01-9ac6-80dece9b2558', 'EXP-PAY-2023-12-001', 'PAYROLL', 'دفعة مقدمة', 'سلفة راتب معتمدة لحالة طبية طارئة طلبها الموظف.', '2000.00', 'SALARY_PAYMENT', NULL, 'a225b7cd-79d3-49d1-8a8d-7cb4bb027451', 'CHEQUE', '2026-05-25 19:03:31', 'قابلة للخصم على 3 أقساط.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('1df0ab42-8bdc-4d42-99c7-e7a2c6e77173', 'EXP-PAY-2023-11-003', 'PAYROLL', 'بدلات', 'بدلات السكن والنقل المصروفة للموظفين المستحقين.', '3400.00', 'SALARY_PAYMENT', NULL, '479db1ef-add3-4062-81a8-3928212a242d', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'بدلات شهرية قياسية.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('2031872a-2dcd-454a-bfe1-bb423e64ce2c', 'EXP-2023-12-001', 'RAW_MATERIAL', 'تأمين', 'تأمين الترانزيت للرقائق الدقيقة والمقاومات. تغطية إعادة التخزين الشهرية.', '350.00', 'MATERIAL_PURCHASE', '507c664d-f0e4-4ea5-8838-7725fc5e5c96', NULL, 'CARD', '2026-05-01 19:03:31', 'تم الدفع عبر الإنترنت باستخدام بطاقة الشركة.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-01 19:03:31', '2026-05-01 19:03:31'),
('46c4b97c-ee76-447e-b316-a453273794e1', 'EXP-2023-11-002', 'RAW_MATERIAL', 'جمارك', 'رسوم التخليص الجمركي لأنابيب PVC. معالجة عاجلة مطلوبة.', '800.00', 'MATERIAL_PURCHASE', 'e076cc23-037b-4f99-9344-2d82dd76ce71', NULL, 'CASH', '2026-04-24 19:03:31', 'تم تسليم المبلغ نقداً لوكيل التخليص.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-24 19:03:31', '2026-04-24 19:03:31'),
('9112fccf-7473-4bd9-97c7-216491491835', 'EXP-PAY-2023-11-001', 'PAYROLL', 'مكافأة راتب', 'مكافأة أداء نهاية العام للموظفين المتميزين في الإنتاج.', '5000.00', 'SALARY_PAYMENT', NULL, '92ff8e8b-f7b0-4836-b70e-8f62816abdf5', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'تمت المعالجة مع كشف رواتب شهر نوفمبر.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('98001568-6de1-407a-8cfa-1bd2c50a3ca3', 'EXP-EXT-2024-02-002', 'EXTERNAL', 'تسويق', 'اشتراك سنوي في دليل التجارة الصناعية والإعلانات الرقمية.', '1500.00', 'MANUAL', NULL, NULL, 'OTHER', '2026-05-25 19:03:31', 'الفاتورة رقم INV-MKT-998.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('a60c3f8b-b543-4cc4-a822-18af6b840295', 'EXP-2023-11-001', 'RAW_MATERIAL', 'الخدمات اللوجستية', 'رسوم الشحن للألواح الفولاذية الثقيلة من شركة Global Steel Inc. تم تطبيق رسوم مناولة إضافية.', '1500.00', 'MATERIAL_PURCHASE', 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', NULL, 'BANK_TRANSFER', '2026-04-16 19:03:31', 'تم الدفع لشريك الخدمات اللوجستية.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-16 19:03:31', '2026-04-16 19:03:31'),
('b7c22391-26ab-46e0-ad63-bce231c38329', 'EXP-PAY-2023-11-002', 'PAYROLL', 'عمل إضافي', 'دفع أجر العمل الإضافي لنوبات نهاية الأسبوع خلال فترة ذروة الإنتاج.', '1200.00', 'SALARY_PAYMENT', NULL, 'b036027a-f74b-4c98-adf3-0347f5634688', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'معتمد من قبل مدير الموارد البشرية.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('ba7e8907-b5cf-4102-97d2-5e351419244d', 'EXP-2024-01-001', 'RAW_MATERIAL', 'نقل', 'النقل المحلي للبراغي والصواميل من Prime Fasteners.', '120.00', 'MATERIAL_PURCHASE', '85641a32-287e-4b02-ba02-480c67214cdc', NULL, 'CASH', '2026-05-12 19:03:31', 'دفع للسائق المحلي.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-12 19:03:31', '2026-05-12 19:03:31'),
('cc38e556-7685-49f0-b0ee-20d255dd2917', 'EXP-EXT-2023-10-001', 'EXTERNAL', 'مستلزمات مكتبية', 'شراء قرطاسية جديدة، وخراطيش طابعة، ولوازم مكتبية عامة.', '450.00', 'MANUAL', NULL, NULL, 'CASH', '2026-04-06 19:03:31', 'تم الشراء من محل قرطاسية محلي.', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', '2026-04-06 19:03:31', '2026-04-06 19:03:31');

-- Table structure for `finalproduct`
DROP TABLE IF EXISTS `finalproduct`;
CREATE TABLE `finalproduct` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `unitPrice` decimal(12,2) NOT NULL DEFAULT '0.00',
  `totalValue` decimal(14,2) NOT NULL DEFAULT '0.00',
  `lowStockThreshold` decimal(14,3) NOT NULL DEFAULT '0.000',
  `status` enum('ACTIVE','INACTIVE','DISCONTINUED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `finalproduct_productCode_key` (`productCode`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `finalproduct`
INSERT INTO `finalproduct` (`id`, `productCode`, `name`, `category`, `quantity`, `unitPrice`, `totalValue`, `lowStockThreshold`, `status`, `createdAt`, `updatedAt`) VALUES
('1795a149-ffe9-4fc7-a88d-2999cc9e508c', 'PRD-2023-007', 'حزام ناقل من الدرجة الصناعية', 'مناولة المواد', '15.000', '3200.00', '48000.00', '5.000', 'ACTIVE', '2026-05-11 19:03:30', '2026-05-24 19:03:30'),
('44d5ef99-d476-4ca0-abf0-a3734e8067c4', 'PRD-2023-002', 'مجموعة علبة تروس للخدمة الشاقة', 'المكونات الميكانيكية', '45.000', '8500.00', '382500.00', '50.000', 'ACTIVE', '2026-02-25 19:03:30', '2026-03-07 19:03:30'),
('6f4d843d-b35d-407d-8dc4-e0f732d8bbc5', 'PRD-2023-008', 'صب كتلة المحرك القديمة', 'مكونات المحرك', '0.000', '1500.00', '0.00', '0.000', 'DISCONTINUED', '2025-04-21 19:03:30', '2025-06-10 19:03:30'),
('71d44b99-33ad-43dd-a8c3-189134093efe', 'PRD-2023-003', 'عبوة كرات تحميل دقيقة', 'المكونات الميكانيكية', '1200.000', '45.50', '54600.00', '200.000', 'ACTIVE', '2025-11-07 19:03:30', '2026-05-11 19:03:30'),
('7753ac91-aaa8-4fa6-8bf2-596d38bd00a5', 'PRD-2023-010', 'قطاع بثق الألومنيوم', 'المواد الإنشائية', '120.000', '65.00', '7800.00', '50.000', 'INACTIVE', '2026-05-16 19:03:30', '2026-05-21 19:03:30'),
('7e691ad3-59f1-483c-aa26-24407a390950', 'PRD-2023-001', 'لفة فولاذية صناعية', 'معالجة المواد الخام', '500.000', '1250.00', '625000.00', '100.000', 'ACTIVE', '2026-01-26 19:03:30', '2026-02-15 19:03:30'),
('93096617-20a8-44a9-ba73-b000b0997145', 'PRD-2023-005', 'صمام هيدروليكي عالي الضغط', 'الأنظمة الهيدروليكية', '80.000', '450.00', '36000.00', '20.000', 'ACTIVE', '2025-07-30 19:03:30', '2025-11-07 19:03:30'),
('baec3dfd-ce27-481a-b3dc-dad2e154812d', 'PRD-2023-009', 'مجموعة أدوات تثبيت من الفولاذ المقاوم للصدأ', 'المعدات', '850.000', '25.00', '21250.00', '100.000', 'ACTIVE', '2026-05-06 19:03:30', '2026-05-16 19:03:30'),
('ce0de6c8-3053-483c-b737-612a46ec6b8d', 'PRD-2023-006', 'بكرة أسلاك نحاسية قياسية', 'المكونات الكهربائية', '0.000', '85.00', '0.00', '15.000', 'INACTIVE', '2025-12-27 19:03:30', '2026-05-16 19:03:30'),
('da73eff9-391b-4099-a43f-d3f9c03c686b', 'PRD-2023-004', 'زنبرك تعليق السيارة', 'قطع غيار السيارات', '350.000', '120.00', '42000.00', '50.000', 'ACTIVE', '2026-03-27 19:03:30', '2026-05-21 19:03:30');

-- Table structure for `inventorymovement`
DROP TABLE IF EXISTS `inventorymovement`;
CREATE TABLE `inventorymovement` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `itemType` enum('RAW_MATERIAL','FINAL_PRODUCT') COLLATE utf8mb4_unicode_ci NOT NULL,
  `movementType` enum('OPENING_BALANCE','PURCHASE','PRODUCTION_CONSUMPTION','PRODUCTION_OUTPUT','SALE','CUSTOMER_RETURN','SUPPLIER_RETURN','DAMAGE','ADJUSTMENT') COLLATE utf8mb4_unicode_ci NOT NULL,
  `rawMaterialId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `finalProductId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` decimal(14,3) NOT NULL,
  `quantityBefore` decimal(14,3) NOT NULL,
  `quantityAfter` decimal(14,3) NOT NULL,
  `sourceType` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sourceId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `inventorymovement_createdById_fkey` (`createdById`),
  KEY `inventorymovement_finalProductId_fkey` (`finalProductId`),
  KEY `inventorymovement_rawMaterialId_fkey` (`rawMaterialId`),
  CONSTRAINT `inventorymovement_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `inventorymovement_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `inventorymovement_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `inventorymovement`
INSERT INTO `inventorymovement` (`id`, `itemType`, `movementType`, `rawMaterialId`, `finalProductId`, `quantity`, `quantityBefore`, `quantityAfter`, `sourceType`, `sourceId`, `notes`, `createdById`, `createdAt`) VALUES
('004f2769-ac1d-4a90-b61b-b8bccb9eb6ea', 'FINAL_PRODUCT', 'SALE', NULL, 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '-150.000', '1000.000', '850.000', 'SALES_ORDER', 'SO-006', 'Sold fastener kits', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-20 19:03:30'),
('0ff22dd1-6df1-46ec-98e8-352319834a3e', 'FINAL_PRODUCT', 'SALE', NULL, '71d44b99-33ad-43dd-a8c3-189134093efe', '-100.000', '1300.000', '1200.000', 'SALES_ORDER', 'SO-003', 'Sold bearings', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-22 19:03:30'),
('12e2b91a-0866-4842-b8eb-0dd052703e60', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', NULL, '-50.000', '900.000', '850.000', 'PRODUCTION_ORDER', 'PRD-005', 'Consumed screws', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-25 19:03:30'),
('143f944f-6751-4751-94b9-9a452a6b05f9', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', 'd7e98f0c-8191-413d-9996-43465aeaab62', NULL, '-100.000', '700.000', '600.000', 'PRODUCTION_ORDER', 'PRD-006', 'Consumed bolts', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30'),
('3a4aeec8-ff2c-4cc4-9a76-d0e9ae315bab', 'RAW_MATERIAL', 'OPENING_BALANCE', '12db961a-2618-4a33-994f-fc8361f34aa7', NULL, '100.000', '0.000', '100.000', 'OPENING_BALANCE', '12db961a-2618-4a33-994f-fc8361f34aa7', 'Initial opening balance on creation', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-27 22:36:44'),
('3aa555ca-92fa-4eb7-bf8d-58f94d4ebb71', 'RAW_MATERIAL', 'DAMAGE', '5e7df151-afac-44d1-a0e7-9f6e7247be22', NULL, '-10.000', '130.000', '120.000', 'DAMAGE_REPORT', 'DMG-002', 'Crushed precision resistors', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-04 19:03:30'),
('3ad4434d-b56e-4841-9b56-20f39f774343', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', '0208e074-7a39-4d0f-997e-081ab73f204e', NULL, '-200.000', '3700.000', '3500.000', 'PRODUCTION_ORDER', 'PRD-002', 'Consumed aluminum for production', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-22 19:03:30'),
('4474ea02-578f-46a4-8631-05e16de5fb00', 'RAW_MATERIAL', 'OPENING_BALANCE', '0208e074-7a39-4d0f-997e-081ab73f204e', NULL, '3500.000', '0.000', '3500.000', 'INITIAL_SETUP', NULL, 'Initial inventory setup for Aluminum Extrusions', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-01-26 19:03:30'),
('46cf10d0-05fa-447f-a675-4da636ae35b9', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', '96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', NULL, '-50.000', '500.000', '450.000', 'PRODUCTION_ORDER', 'PRD-003', 'Consumed circuit boards', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-23 19:03:30'),
('4ec7166d-3b5d-4cc8-bcf0-1afb7da067b7', 'FINAL_PRODUCT', 'OPENING_BALANCE', NULL, '7e691ad3-59f1-483c-aa26-24407a390950', '500.000', '0.000', '500.000', 'INITIAL_SETUP', NULL, 'Initial setup for Steel Coil', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-02-15 19:03:30'),
('60f4e582-e900-4b9f-b366-5711e98351af', 'RAW_MATERIAL', 'DAMAGE', '6a310d98-03a1-4270-a16b-607780aca702', NULL, '-200.000', '15200.000', '15000.000', 'DAMAGE_REPORT', 'DMG-001', 'Water damage to cardboard boxes', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-08 19:03:30'),
('6d7be75b-33ec-4928-a2bc-2ecd7b1630b7', 'FINAL_PRODUCT', 'SALE', NULL, '7e691ad3-59f1-483c-aa26-24407a390950', '-50.000', '550.000', '500.000', 'SALES_ORDER', 'SO-001', 'Sold steel coils', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-14 19:03:30'),
('70e5aa96-ea6d-4ebd-b09f-1dca86407482', 'RAW_MATERIAL', 'PURCHASE', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', NULL, '12000.000', '0.000', '12000.000', 'PURCHASE_ORDER', 'PO-001', 'Received heavy duty PVC pipes', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-06 19:03:30'),
('7ac9de62-15ef-4399-b3d8-962efb943c6a', 'FINAL_PRODUCT', 'PRODUCTION_OUTPUT', NULL, 'da73eff9-391b-4099-a43f-d3f9c03c686b', '350.000', '0.000', '350.000', 'PRODUCTION_ORDER', 'PRD-011', 'Completed production batch', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-21 19:03:30'),
('7c433b3b-59f6-4fcc-bd06-7ccc7eef1ade', 'FINAL_PRODUCT', 'CUSTOMER_RETURN', NULL, '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '1.000', '44.000', '45.000', 'RETURN_DOC', 'RET-011', 'Customer returned gearbox', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-23 19:03:30'),
('8cca9aaa-aef3-4d0f-a78e-dd0f1f726991', 'FINAL_PRODUCT', 'PRODUCTION_OUTPUT', NULL, '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '15.000', '0.000', '15.000', 'PRODUCTION_ORDER', 'PRD-013', 'Completed production batch', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30'),
('8d9d10b5-5deb-4c17-9258-c4dbdd996181', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', 'a610f172-e627-4313-b3df-6ca7422ad3c7', NULL, '-500.000', '5500.000', '5000.000', 'PRODUCTION_ORDER', 'PRD-001', 'Consumed steel sheets for production', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-21 19:03:30'),
('932b9285-a5d9-4d63-88f6-9d3e285239e9', 'FINAL_PRODUCT', 'DAMAGE', NULL, 'da73eff9-391b-4099-a43f-d3f9c03c686b', '-5.000', '355.000', '350.000', 'DAMAGE_REPORT', 'DMG-010', 'Scratched during internal movement', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-22 19:03:30'),
('9480b4e8-59b5-4375-8c7e-aa7d0c24f03d', 'RAW_MATERIAL', 'PURCHASE', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', NULL, '850.000', '0.000', '850.000', 'PURCHASE_ORDER', 'PO-007', 'Received screws', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-16 19:03:30'),
('9ab791f7-f338-4859-bcb2-41fc5b934946', 'FINAL_PRODUCT', 'SALE', NULL, 'da73eff9-391b-4099-a43f-d3f9c03c686b', '-50.000', '400.000', '350.000', 'SALES_ORDER', 'SO-004', 'Sold suspension springs', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30'),
('a7c21e48-4afe-4a25-ae9f-c15ce6533205', 'RAW_MATERIAL', 'PURCHASE', '89d706fd-db4a-43b7-9321-52617c9a9845', NULL, '8000.000', '0.000', '8000.000', 'PURCHASE_ORDER', 'PO-002', 'Received clear PET resin', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-16 19:03:30'),
('a8ed9ff2-4dfc-448a-8591-5ec1408a6eac', 'FINAL_PRODUCT', 'PRODUCTION_OUTPUT', NULL, '71d44b99-33ad-43dd-a8c3-189134093efe', '1200.000', '0.000', '1200.000', 'PRODUCTION_ORDER', 'PRD-010', 'Completed production batch', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:30'),
('af9957be-5cff-458c-893f-8bf56f77903e', 'RAW_MATERIAL', 'ADJUSTMENT', '0208e074-7a39-4d0f-997e-081ab73f204e', NULL, '-10.000', '3510.000', '3500.000', 'INVENTORY_COUNT', 'CNT-002', 'Negative adjustment after monthly count', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-28 19:03:30'),
('b63df79d-8888-4542-b7d2-e44103be0123', 'FINAL_PRODUCT', 'OPENING_BALANCE', NULL, '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '45.000', '0.000', '45.000', 'INITIAL_SETUP', NULL, 'Initial setup for Gearbox', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-02-25 19:03:30'),
('bef55740-7b0f-4c0b-aeb7-919b3d1319da', 'RAW_MATERIAL', 'ADJUSTMENT', '89d706fd-db4a-43b7-9321-52617c9a9845', NULL, '20.000', '7980.000', '8000.000', 'INVENTORY_COUNT', 'CNT-003', 'Reconciliation correction', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-12 19:03:30'),
('c605eb14-eae2-4fc5-96ec-cfdb1b3fe07f', 'RAW_MATERIAL', 'PURCHASE', '6a310d98-03a1-4270-a16b-607780aca702', NULL, '15000.000', '0.000', '15000.000', 'PURCHASE_ORDER', 'PO-005', 'Received cardboard boxes', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-03-27 19:03:30'),
('c7869cb4-033b-44a7-b4d9-20f34f7b7268', 'FINAL_PRODUCT', 'CUSTOMER_RETURN', NULL, '71d44b99-33ad-43dd-a8c3-189134093efe', '20.000', '1180.000', '1200.000', 'RETURN_DOC', 'RET-012', 'Customer returned bearings', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-25 19:03:30'),
('c7a173b3-0824-421e-ba1c-e54ec4de9489', 'FINAL_PRODUCT', 'PRODUCTION_OUTPUT', NULL, 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '850.000', '0.000', '850.000', 'PRODUCTION_ORDER', 'PRD-014', 'Completed production batch', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-16 19:03:30'),
('cb70d643-79f2-4ef8-ae65-452ab4202ce0', 'RAW_MATERIAL', 'SUPPLIER_RETURN', '89a0e082-eb7b-4264-b8a4-cafe422ea5df', NULL, '-50.000', '450.000', '400.000', 'RETURN_DOC', 'RET-002', 'Returned rusted iron sheets', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-26 19:03:30'),
('cefa2811-35c5-44c1-a692-ce44663881ac', 'RAW_MATERIAL', 'OPENING_BALANCE', 'a610f172-e627-4313-b3df-6ca7422ad3c7', NULL, '5000.000', '0.000', '5000.000', 'INITIAL_SETUP', NULL, 'Initial inventory setup for Steel Sheets', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-01-26 19:03:30'),
('cf3e1d39-a7a7-4ed2-8beb-833a8096cee8', 'RAW_MATERIAL', 'SUPPLIER_RETURN', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', NULL, '-100.000', '12100.000', '12000.000', 'RETURN_DOC', 'RET-001', 'Returned defective PVC pipes to supplier', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:30'),
('d1a6023b-d803-4cf0-9251-984c6e7319ce', 'FINAL_PRODUCT', 'PRODUCTION_OUTPUT', NULL, '93096617-20a8-44a9-ba73-b000b0997145', '80.000', '0.000', '80.000', 'PRODUCTION_ORDER', 'PRD-012', 'Completed production batch', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-06 19:03:30'),
('d4445d11-c9f5-418a-a455-64c1c3a153f7', 'RAW_MATERIAL', 'PURCHASE', 'a75923f1-af26-4fa0-b72a-2a0e92b87fdc', NULL, '2000.000', '0.000', '2000.000', 'PURCHASE_ORDER', 'PO-004', 'Received microchips', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-06 19:03:30'),
('de0708c3-b1f1-4458-87ee-7eb3f2e24a55', 'FINAL_PRODUCT', 'ADJUSTMENT', NULL, '93096617-20a8-44a9-ba73-b000b0997145', '2.000', '78.000', '80.000', 'INVENTORY_COUNT', 'CNT-010', 'Found extra valves during audit', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-19 19:03:30'),
('e144bdeb-3891-4217-a48e-1e57ee1e4965', 'FINAL_PRODUCT', 'SALE', NULL, '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '-5.000', '50.000', '45.000', 'SALES_ORDER', 'SO-002', 'Sold gearboxes', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-18 19:03:30'),
('e536ad9c-6c19-4b39-9e9f-a22259db8789', 'FINAL_PRODUCT', 'SALE', NULL, '93096617-20a8-44a9-ba73-b000b0997145', '-10.000', '90.000', '80.000', 'SALES_ORDER', 'SO-005', 'Sold hydraulic valves', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-25 19:03:30'),
('e9f525dd-4416-487f-ab91-f17c77f07946', 'RAW_MATERIAL', 'PURCHASE', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', NULL, '300.000', '0.000', '300.000', 'PURCHASE_ORDER', 'PO-006', 'Received bubble wrap', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-01 19:03:30'),
('ec732a1f-db6e-4960-8ecd-7079340a2741', 'RAW_MATERIAL', 'PURCHASE', '96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', NULL, '450.000', '0.000', '450.000', 'PURCHASE_ORDER', 'PO-003', 'Received circuit boards', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:30'),
('f0861b4a-03b7-4f78-b7cb-a79f13ad0ade', 'FINAL_PRODUCT', 'CUSTOMER_RETURN', NULL, '7e691ad3-59f1-483c-aa26-24407a390950', '10.000', '490.000', '500.000', 'RETURN_DOC', 'RET-010', 'Customer returned steel coils', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-16 19:03:30'),
('fc3ccaa3-a3f4-40f8-8ec1-351a87def9fe', 'RAW_MATERIAL', 'PRODUCTION_CONSUMPTION', 'a75923f1-af26-4fa0-b72a-2a0e92b87fdc', NULL, '-100.000', '2100.000', '2000.000', 'PRODUCTION_ORDER', 'PRD-004', 'Consumed microchips', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30'),
('feb63fd6-4c9a-4f20-baa2-f97072d81676', 'RAW_MATERIAL', 'ADJUSTMENT', 'a610f172-e627-4313-b3df-6ca7422ad3c7', NULL, '50.000', '4950.000', '5000.000', 'INVENTORY_COUNT', 'CNT-001', 'Positive adjustment after monthly count', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-28 19:03:30');

-- Table structure for `materialpurchase`
DROP TABLE IF EXISTS `materialpurchase`;
CREATE TABLE `materialpurchase` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `purchaseCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `purchaseDate` datetime(3) NOT NULL,
  `totalAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `paidAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `remainingAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `paymentStatus` enum('UNPAID','PARTIALLY_PAID','FULLY_PAID') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNPAID',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `materialpurchase_purchaseCode_key` (`purchaseCode`),
  KEY `materialpurchase_createdById_fkey` (`createdById`),
  KEY `materialpurchase_supplierId_fkey` (`supplierId`),
  CONSTRAINT `materialpurchase_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `materialpurchase_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `materialpurchase`
INSERT INTO `materialpurchase` (`id`, `purchaseCode`, `supplierId`, `purchaseDate`, `totalAmount`, `paidAmount`, `remainingAmount`, `paymentStatus`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('0321b2e5-80ad-4b32-af00-779824769517', 'PO-2023-10-001', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '2026-03-29 19:03:30', '850.00', '400.00', '450.00', 'PARTIALLY_PAID', 'توريد غلاف الفقاعات لتغليف المواد الهشة.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-03-27 19:03:30', '2026-03-27 19:03:30'),
('507c664d-f0e4-4ea5-8838-7725fc5e5c96', 'PO-2023-12-001', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', '2026-05-01 19:03:30', '8900.00', '0.00', '8900.00', 'UNPAID', 'إعادة التخزين الشهري القياسي للرقائق الدقيقة والمقاومات للوحات التحكم. بانتظار الموافقة على الفاتورة.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-04-28 19:03:30', '2026-04-28 19:03:30'),
('81ff8996-cc7c-4d0c-ae06-9fc2644fd446', 'PO-2023-12-002', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '2026-05-08 19:03:30', '1200.00', '1200.00', '0.00', 'FULLY_PAID', 'طلب بالجملة لعلب الكرتون وشريط التغليف لشحنات نهاية العام. تم تطبيق خصم الكمية.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:30', '2026-05-06 19:03:30'),
('85641a32-287e-4b02-ba02-480c67214cdc', 'PO-2024-01-001', '2bca3fe6-0f5e-486c-9076-482e9c673c23', '2026-05-12 19:03:30', '3200.75', '1600.00', '1600.75', 'PARTIALLY_PAID', 'إعادة تخزين مختلف البراغي والصواميل. تم دفع نصف المبلغ مقدمًا وفقًا للشروط الجديدة.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:30', '2026-05-11 19:03:30'),
('bfe33d63-7c93-4aee-8e2a-d4f563985530', 'PO-2023-10-002', '2bca3fe6-0f5e-486c-9076-482e9c673c23', '2026-04-04 19:03:30', '1950.00', '0.00', '1950.00', 'UNPAID', 'حلقات وصواميل إضافية. تم استلام الفاتورة ولكن الدفع بانتظار موافقة المالية.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-01 19:03:30', '2026-04-01 19:03:30'),
('de211405-4d3e-42e8-938f-f77db116f07a', 'PO-2024-01-002', 'b5bcee20-d261-4844-a992-523da426415a', '2026-05-18 19:03:30', '22500.00', '0.00', '22500.00', 'UNPAID', 'طلب كبير من ألواح الألمنيوم لخط إنتاج جديد. من المقرر التسليم الأسبوع المقبل.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('df8f2830-2ee4-4982-a2ce-14193a4f08f8', 'PO-2023-11-001', 'b5bcee20-d261-4844-a992-523da426415a', '2026-04-16 19:03:30', '15000.00', '5000.00', '10000.00', 'PARTIALLY_PAID', 'أول طلب بالجملة في الربع للألواح الفولاذية الثقيلة. المتوقع التسليم على دفعتين.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-11 19:03:30', '2026-04-11 19:03:30'),
('e076cc23-037b-4f99-9344-2d82dd76ce71', 'PO-2023-11-002', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', '2026-04-24 19:03:30', '4500.50', '4500.50', '0.00', 'FULLY_PAID', 'طلب عاجل لأنابيب PVC لتغطية النقص الأخير في المخزون. تم الدفع بالكامل عبر تحويل بنكي.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-21 19:03:30', '2026-04-21 19:03:30'),
('e1cff083-b757-49ef-ac53-fc91779d0b9a', 'PO-2024-02-001', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', '2026-05-22 19:03:30', '6800.25', '3400.00', '3400.25', 'PARTIALLY_PAID', 'طلب ألواح البولي كربونات. نواجه تأخيرات طفيفة من جانب المورد.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-21 19:03:30', '2026-05-21 19:03:30'),
('f6c2dbf7-f347-4009-882e-7aa7f6d3f47c', 'PO-2024-02-002', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', '2026-05-25 19:03:30', '11200.00', '11200.00', '0.00', 'FULLY_PAID', 'طلب مستعجل طارئ للوحات الدوائر المتخصصة. تم الدفع فوراً لتسريع الشحن.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30', '2026-05-24 19:03:30');

-- Table structure for `materialpurchaseitem`
DROP TABLE IF EXISTS `materialpurchaseitem`;
CREATE TABLE `materialpurchaseitem` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `purchaseId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rawMaterialId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` decimal(14,3) NOT NULL,
  `unitPrice` decimal(12,2) NOT NULL,
  `lineTotal` decimal(14,2) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `materialpurchaseitem_purchaseId_fkey` (`purchaseId`),
  KEY `materialpurchaseitem_rawMaterialId_fkey` (`rawMaterialId`),
  CONSTRAINT `materialpurchaseitem_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `materialpurchaseitem_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `materialpurchaseitem`
INSERT INTO `materialpurchaseitem` (`id`, `purchaseId`, `rawMaterialId`, `quantity`, `unitPrice`, `lineTotal`, `createdAt`, `updatedAt`) VALUES
('013c5b84-13cd-4adc-af93-d10dd92df09e', 'f6c2dbf7-f347-4009-882e-7aa7f6d3f47c', '96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', '89.600', '125.00', '11200.00', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('0f9f9ce0-2f11-44f9-9af7-f3f4103e968d', '507c664d-f0e4-4ea5-8838-7725fc5e5c96', '96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', '40.000', '125.00', '5000.00', '2026-05-01 19:03:31', '2026-05-01 19:03:31'),
('15060a7c-99c3-40c9-b590-89c6031987c4', 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', '0208e074-7a39-4d0f-997e-081ab73f204e', '1190.476', '4.20', '5000.00', '2026-04-16 19:03:31', '2026-04-16 19:03:31'),
('19fe848a-8634-4933-9996-ae386b9def57', '81ff8996-cc7c-4d0c-ae06-9fc2644fd446', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', '29.166', '12.00', '349.99', '2026-05-08 19:03:31', '2026-05-08 19:03:31'),
('22a0682a-0f8e-45fa-9d6e-88d739deb45d', 'bfe33d63-7c93-4aee-8e2a-d4f563985530', 'd7e98f0c-8191-413d-9996-43465aeaab62', '20.000', '35.00', '700.00', '2026-04-04 19:03:31', '2026-04-04 19:03:31'),
('311fa83e-aebe-4b0c-ae53-c11fbdb49acc', '507c664d-f0e4-4ea5-8838-7725fc5e5c96', 'a75923f1-af26-4fa0-b72a-2a0e92b87fdc', '200.000', '15.50', '3100.00', '2026-05-01 19:03:31', '2026-05-01 19:03:31'),
('36e59ba3-eda2-41f2-b023-49af80992548', '0321b2e5-80ad-4b32-af00-779824769517', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', '70.833', '12.00', '850.00', '2026-03-29 19:03:31', '2026-03-29 19:03:31'),
('4e85c69c-1a2b-4b6d-8f60-662c23829dbd', 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '4000.000', '2.50', '10000.00', '2026-04-16 19:03:31', '2026-04-16 19:03:31'),
('5548c223-959f-4d85-89eb-df7302107bd1', 'de211405-4d3e-42e8-938f-f77db116f07a', '89a0e082-eb7b-4264-b8a4-cafe422ea5df', '3000.000', '1.90', '5700.00', '2026-05-18 19:03:31', '2026-05-18 19:03:31'),
('598859f7-af54-4921-9f1d-dd39978499e3', '85641a32-287e-4b02-ba02-480c67214cdc', 'd7e98f0c-8191-413d-9996-43465aeaab62', '34.307', '35.00', '1200.75', '2026-05-12 19:03:31', '2026-05-12 19:03:31'),
('657ca6d2-bc67-4c8f-bb54-82192eaf061d', '507c664d-f0e4-4ea5-8838-7725fc5e5c96', '5e7df151-afac-44d1-a0e7-9f6e7247be22', '17.777', '45.00', '799.97', '2026-05-01 19:03:31', '2026-05-01 19:03:31'),
('69418cee-05f7-4473-8e18-87f681be7a5d', 'e076cc23-037b-4f99-9344-2d82dd76ce71', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', '1500.000', '1.80', '2700.00', '2026-04-24 19:03:31', '2026-04-24 19:03:31'),
('7c57299c-21a8-4156-9697-7d51127f7248', 'de211405-4d3e-42e8-938f-f77db116f07a', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '0.001', '2.50', '0.00', '2026-05-18 19:03:31', '2026-05-18 19:03:31'),
('7c92e72d-ae42-45a9-95fc-3abcef516777', 'e076cc23-037b-4f99-9344-2d82dd76ce71', '89d706fd-db4a-43b7-9321-52617c9a9845', '0.001', '3.10', '0.00', '2026-04-24 19:03:31', '2026-04-24 19:03:31'),
('8c6ec614-9d10-4a8c-8e73-5e6ef14accfc', 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', '89a0e082-eb7b-4264-b8a4-cafe422ea5df', '0.005', '1.90', '0.01', '2026-04-16 19:03:31', '2026-04-16 19:03:31'),
('9747d2bd-ca84-48c6-918a-6438e0747ab8', 'e1cff083-b757-49ef-ac53-fc91779d0b9a', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', '3777.916', '1.80', '6800.25', '2026-05-22 19:03:31', '2026-05-22 19:03:31'),
('9bcb57bd-2cd3-4483-a134-adbcf9632765', '81ff8996-cc7c-4d0c-ae06-9fc2644fd446', '6a310d98-03a1-4270-a16b-607780aca702', '0.001', '0.85', '0.00', '2026-05-08 19:03:31', '2026-05-08 19:03:31'),
('a02b248a-566e-4ca4-aac7-74db7f574f1a', '85641a32-287e-4b02-ba02-480c67214cdc', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', '80.000', '25.00', '2000.00', '2026-05-12 19:03:31', '2026-05-12 19:03:31'),
('a3f436f3-f5b7-4ca9-8608-49ed88d73f9f', 'e076cc23-037b-4f99-9344-2d82dd76ce71', '89d706fd-db4a-43b7-9321-52617c9a9845', '580.806', '3.10', '1800.50', '2026-04-24 19:03:31', '2026-04-24 19:03:31'),
('b130ae03-9c67-40ec-8fd7-a98b64e4aa74', 'f6c2dbf7-f347-4009-882e-7aa7f6d3f47c', 'a75923f1-af26-4fa0-b72a-2a0e92b87fdc', '0.001', '15.50', '0.02', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('b5aae779-2cb5-43d5-8b68-ed4be092e6b0', '81ff8996-cc7c-4d0c-ae06-9fc2644fd446', '6a310d98-03a1-4270-a16b-607780aca702', '1000.000', '0.85', '850.00', '2026-05-08 19:03:31', '2026-05-08 19:03:31'),
('cba2ea74-12a8-4d16-ab34-718f9ccf9300', 'de211405-4d3e-42e8-938f-f77db116f07a', '0208e074-7a39-4d0f-997e-081ab73f204e', '4000.000', '4.20', '16800.00', '2026-05-18 19:03:31', '2026-05-18 19:03:31'),
('ce86303f-dd9c-422d-97cf-8fa662f76347', 'bfe33d63-7c93-4aee-8e2a-d4f563985530', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', '50.000', '25.00', '1250.00', '2026-04-04 19:03:31', '2026-04-04 19:03:31');

-- Table structure for `notification`
DROP TABLE IF EXISTS `notification`;
CREATE TABLE `notification` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('LOW_STOCK','PAYMENT_DUE','ATTENDANCE_EXCEPTION','SECURITY_ALERT','GENERAL') COLLATE utf8mb4_unicode_ci NOT NULL,
  `target` enum('FRONTEND','BACKEND') COLLATE utf8mb4_unicode_ci NOT NULL,
  `recipientUserId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `relatedType` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `relatedId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `readStatus` enum('UNREAD','READ') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNREAD',
  `readAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `notification_recipientUserId_fkey` (`recipientUserId`),
  CONSTRAINT `notification_recipientUserId_fkey` FOREIGN KEY (`recipientUserId`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `notification`
INSERT INTO `notification` (`id`, `type`, `target`, `recipientUserId`, `title`, `message`, `relatedType`, `relatedId`, `readStatus`, `readAt`, `createdAt`, `updatedAt`) VALUES
('043f95f0-54cc-4e68-9ddd-63f66e7274f1', 'ATTENDANCE_EXCEPTION', 'FRONTEND', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'Attendance Anomaly: Late Check-in', 'Employee Mohammed Ali clocked in 1 hour late today. Please review the attendance record and adjust payroll if necessary.', 'attendance', NULL, 'READ', '2026-05-19 19:03:31', '2026-05-18 19:03:31', '2026-05-19 19:03:31'),
('0452d944-43fd-4720-b593-d9a8ecc90144', 'LOW_STOCK', 'FRONTEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'Inventory Alert: Legacy Engine Block Casting', 'Legacy Engine Block Casting (PRD-2023-008) is at 0.0 units. Note: This item is discontinued but still tracked.', 'finalproduct', '6f4d843d-b35d-407d-8dc4-e0f732d8bbc5', 'UNREAD', NULL, '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('06f1c422-779d-4b6e-9d62-a4858c034182', 'ATTENDANCE_EXCEPTION', 'FRONTEND', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'Notice: Late Arrival Recorded', 'Your attendance record for today shows a late arrival. Please ensure you submit any required documentation to HR.', 'attendance', NULL, 'UNREAD', NULL, '2026-05-18 19:03:31', '2026-05-18 19:03:31'),
('0810c397-42ac-4125-ae83-7eb82385338a', 'PAYMENT_DUE', 'BACKEND', '49ce199d-cb8c-4c29-89c5-945905b2eba9', 'Pending Payment Collection', 'A scheduled payment for ongoing sales is due today. Ensure follow-up with the respective client accounts.', 'salesorder', NULL, 'UNREAD', NULL, '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('0aaa6754-06b7-4df1-970b-b51fbe5469af', 'ATTENDANCE_EXCEPTION', 'BACKEND', NULL, 'Late Check-in Alert', 'Employee ديانا برينس (EMP-2023-017) checked in late by 4.8 hours.', 'attendance', 'c939fdae-f2fc-4b99-bf5d-c1af30ec7ff8', 'UNREAD', NULL, '2026-05-28 12:47:47', '2026-05-28 12:47:47'),
('0e825b17-b4f7-446d-9eaa-6f7f923e6da7', 'LOW_STOCK', 'BACKEND', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'Low Stock Alert: Precision Resistors Pack 10k', 'The stock level for Precision Resistors Pack 10k (RM-ELC-003) has fallen below the minimum threshold of 200.0 packs. Current stock: 120.0 packs. Please initiate a purchase order immediately.', 'rawmaterial', '5e7df151-afac-44d1-a0e7-9f6e7247be22', 'READ', '2026-05-22 19:03:31', '2026-05-21 19:03:31', '2026-05-22 19:03:31'),
('175c20ae-810e-4776-ad58-717344e4fcb8', 'GENERAL', 'FRONTEND', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'Holiday Schedule Announcement', 'The factory will be closed for the upcoming national holiday next week. Wishing everyone a good break.', 'accountuser', NULL, 'READ', '2026-05-21 19:03:31', '2026-05-20 19:03:31', '2026-05-21 19:03:31'),
('294784f9-24b0-4294-b95a-1fb9f4134b6c', 'LOW_STOCK', 'BACKEND', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'Critical Low Stock: Iron Sheet Medium Gauge', 'Iron Sheet Medium Gauge (RM-STL-002) is running critically low. Current inventory is 400.0 kg, which is below the threshold of 800.0 kg.', 'rawmaterial', '89a0e082-eb7b-4264-b8a4-cafe422ea5df', 'UNREAD', NULL, '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('2fe702ae-8309-4adb-8abc-e19b40421028', 'GENERAL', 'FRONTEND', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'Updated Health and Safety Guidelines', 'New health and safety guidelines have been published. All employees are required to review the document in the portal.', 'accountuser', NULL, 'READ', '2026-05-10 19:03:31', '2026-05-08 19:03:31', '2026-05-10 19:03:31'),
('302a3ff2-841d-4a28-ae8d-7013ca0a35a5', 'PAYMENT_DUE', 'BACKEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'Urgent: Overdue Supplier Invoice', 'Supplier invoice for heavy duty PVC pipes is past due. Immediate action required to prevent supply chain disruption.', 'materialpurchase', NULL, 'UNREAD', NULL, '2026-05-23 19:03:31', '2026-05-23 19:03:31'),
('38fe1596-3220-4359-9716-82f294a9438c', 'ATTENDANCE_EXCEPTION', 'BACKEND', '6d10392d-309f-442b-9dba-6fe7840da5f7', 'Multiple Absences Detected', 'Several employees in the production department have marked absent today. Resource reallocation may be required.', 'attendance', NULL, 'UNREAD', NULL, '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('6418fae0-a81b-432f-959d-23ac37a85dc8', 'PAYMENT_DUE', 'FRONTEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'Supplier Payment Due', 'Payment to supplier for Material Purchase PO-2023-005 is due this week. Review accounts payable.', 'materialpurchase', NULL, 'READ', '2026-05-16 19:03:31', '2026-05-14 19:03:31', '2026-05-16 19:03:31'),
('8cb813fb-4f91-4d7c-859d-382575a06353', 'SECURITY_ALERT', 'BACKEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'System Backup Failed', 'The scheduled database backup failed at 02:00 AM. Please check the logs and manually trigger a backup.', 'accountuser', NULL, 'READ', '2026-04-17 19:03:31', '2026-04-16 19:03:31', '2026-04-17 19:03:31'),
('92380159-7a0b-4725-b532-7185faa9ef7e', 'SECURITY_ALERT', 'FRONTEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'Unusual Login Attempt', 'A login attempt was blocked from an unrecognized IP address for account hr_locked. Account is currently locked.', 'accountuser', '65b3d22a-9be1-42cf-b154-5433e4cc1e50', 'READ', '2026-05-02 19:03:31', '2026-05-01 19:03:31', '2026-05-02 19:03:31'),
('a8a85a39-4be1-4090-a630-1c9756e21c6d', 'ATTENDANCE_EXCEPTION', 'BACKEND', NULL, 'Absence Escalation', 'Employee Barry Allen has been marked ABSENT due to missing check-in.', 'attendance', '8246a46f-e2a6-4a03-987d-df65553943bd', 'UNREAD', NULL, '2026-05-26 19:32:23', '2026-05-26 19:32:23'),
('beacd4e5-b613-475c-a207-b25ecef6dfd2', 'PAYMENT_DUE', 'FRONTEND', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'Payment Overdue: Customer Invoice INV-001', 'Payment for Sales Order SO-2023-001 is overdue. Please contact the customer to arrange for immediate settlement of the outstanding balance.', 'salesorder', NULL, 'READ', '2026-05-20 19:03:31', '2026-05-19 19:03:31', '2026-05-20 19:03:31'),
('c5290a8f-f30e-487d-a65f-387e1659d383', 'ATTENDANCE_EXCEPTION', 'BACKEND', NULL, 'Early Leave Recorded', 'Employee محمد علي (EMP-2023-002) checked out early by 3.13 hours.', 'attendance', '5308fcb5-2296-44e2-afd4-24cba0fd46fa', 'UNREAD', NULL, '2026-05-28 12:52:28', '2026-05-28 12:52:28'),
('e18255b7-6de4-4110-802b-a2aa47f548a9', 'ATTENDANCE_EXCEPTION', 'BACKEND', NULL, 'Late Check-in Alert', 'Employee باري ألين (EMP-2023-019) checked in late by 12.98 hours.', 'attendance', '9f2ba46c-4573-4d6a-89fd-a9fc56c45e5a', 'UNREAD', NULL, '2026-05-27 22:58:55', '2026-05-27 22:58:55'),
('e18715fa-f89c-43aa-8625-081e899ba031', 'SECURITY_ALERT', 'FRONTEND', '38f87de9-c207-47bc-b4f8-f097881fd553', 'Account Locked: Inventory Management', 'The account inv_locked has been locked due to exceeding the maximum number of failed login attempts.', 'accountuser', '811dcef8-ecfa-4c8a-8e21-56bb9468984b', 'UNREAD', NULL, '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('e1d586cf-a16b-48c5-b9eb-1c428e08be47', 'LOW_STOCK', 'BACKEND', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', 'Final Product Low Stock: Standard Copper Wiring Spool', 'Standard Copper Wiring Spool (PRD-2023-006) stock is depleted (0.0 units). Minimum required is 15.0 units. Check production schedules.', 'finalproduct', 'ce0de6c8-3053-483c-b737-612a46ec6b8d', 'READ', '2026-05-12 19:03:31', '2026-05-11 19:03:31', '2026-05-12 19:03:31'),
('e395f784-ad16-4c56-aef6-27b839b73efb', 'GENERAL', 'FRONTEND', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'Factory Maintenance Schedule', 'Routine maintenance for Assembly Line B is scheduled for this weekend. Please ensure all workstations are cleared.', 'accountuser', NULL, 'UNREAD', NULL, '2026-05-22 19:03:31', '2026-05-22 19:03:31'),
('e92ed572-d776-4fb6-9782-2ee0ace1f410', 'LOW_STOCK', 'FRONTEND', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'Stock Warning: Industrial Grade Conveyor Belt', 'Stock for Industrial Grade Conveyor Belt is at 15.0 units, approaching the low threshold of 5.0 units. Monitor closely.', 'finalproduct', '1795a149-ffe9-4fc7-a88d-2999cc9e508c', 'READ', '2026-04-26 19:03:31', '2026-04-21 19:03:31', '2026-04-26 19:03:31'),
('ea3b2451-f088-4fb7-b69e-eeba83baa07e', 'ATTENDANCE_EXCEPTION', 'BACKEND', NULL, 'Late Attendance Recorded', 'Employee محمد علي (EMP-2023-002) clocked in late by 4.86 hours.', 'attendance', '5308fcb5-2296-44e2-afd4-24cba0fd46fa', 'UNREAD', NULL, '2026-05-28 12:51:53', '2026-05-28 12:51:53'),
('f442f2de-6d7c-4d33-a87f-ee0b9ff86663', 'ATTENDANCE_EXCEPTION', 'FRONTEND', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'Notice: Early Departure Recorded', 'An early departure was recorded for your shift yesterday. Contact HR if this was an error.', 'attendance', NULL, 'READ', '2026-05-12 19:03:31', '2026-05-10 19:03:31', '2026-05-12 19:03:31'),
('f47fd3dc-0d6d-4adb-914a-d272cf688992', 'ATTENDANCE_EXCEPTION', 'FRONTEND', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'Attendance Anomaly: Early Departure', 'Employee Sarah Connor left 2 hours early yesterday without prior approved leave in the system.', 'attendance', NULL, 'READ', '2026-05-11 19:03:31', '2026-05-10 19:03:31', '2026-05-11 19:03:31');

-- Table structure for `orderitem`
DROP TABLE IF EXISTS `orderitem`;
CREATE TABLE `orderitem` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` decimal(14,3) NOT NULL,
  `unitPrice` decimal(12,2) NOT NULL,
  `discountAmount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `taxAmount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `lineTotal` decimal(14,2) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `orderitem_orderId_fkey` (`orderId`),
  KEY `orderitem_productId_fkey` (`productId`),
  CONSTRAINT `orderitem_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `orderitem_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `finalproduct` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `orderitem`
INSERT INTO `orderitem` (`id`, `orderId`, `productId`, `quantity`, `unitPrice`, `discountAmount`, `taxAmount`, `lineTotal`, `createdAt`, `updatedAt`) VALUES
('0ae81280-eb89-45e3-af9f-a693005a78c7', '7ce1e74a-25ae-4875-9e1e-1fa4509c8d2d', 'da73eff9-391b-4099-a43f-d3f9c03c686b', '15.000', '120.00', '0.00', '90.00', '1890.00', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('0c900400-f1ec-4105-8071-f6ac555367e5', '3a81db15-e341-4e82-bb57-1efa12a3dbb7', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '60.000', '25.00', '0.00', '75.00', '1575.00', '2026-05-23 19:03:31', '2026-05-24 19:03:31'),
('143cfb26-24d2-4bfa-b676-098d3f806039', '63ecbc3e-8301-40d3-8fa3-80b38d60a73d', '71d44b99-33ad-43dd-a8c3-189134093efe', '500.000', '45.50', '1500.00', '1062.50', '22312.50', '2026-05-01 19:03:31', '2026-05-02 19:03:31'),
('152c9669-e928-4297-a702-eb5e73b35286', 'fe151ae8-dbdd-468b-9b45-5f5fb8f25107', 'da73eff9-391b-4099-a43f-d3f9c03c686b', '60.000', '120.00', '0.00', '360.00', '7560.00', '2026-05-24 19:03:31', '2026-05-25 19:03:31'),
('1bd85d38-4aef-4089-afcd-cd27f56db4f4', '0bfaf741-c8c1-4003-b591-8f3863161930', '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '2.000', '3200.00', '0.00', '320.00', '6720.00', '2026-05-11 19:03:31', '2026-05-12 19:03:31'),
('212bb6e4-e160-4fd6-8bbd-fcb8ac1d3d75', '15b9ab3a-1068-4ad3-9373-b6573c69876a', '93096617-20a8-44a9-ba73-b000b0997145', '4.000', '450.00', '0.00', '90.00', '1890.00', '2026-04-16 19:03:31', '2026-04-17 19:03:31'),
('35647b18-fe96-4412-b592-7239304b2ba2', '9feda432-ce78-4cf3-a301-9de438623981', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '80.000', '25.00', '0.00', '100.00', '2100.00', '2026-05-21 19:03:31', '2026-05-22 19:03:31'),
('36b8dda5-d913-40bb-ab6f-a8ce92144427', 'a9014aa5-034f-4605-aa90-a9eb363f3fb2', 'da73eff9-391b-4099-a43f-d3f9c03c686b', '20.000', '120.00', '0.00', '120.00', '2520.00', '2026-04-11 19:03:31', '2026-04-12 19:03:31'),
('3a19b9f1-e11d-4a2a-93d7-874ea65cc491', '7ce1e74a-25ae-4875-9e1e-1fa4509c8d2d', '7e691ad3-59f1-483c-aa26-24407a390950', '8.000', '1250.00', '0.00', '500.00', '10500.00', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('4dbef80f-34be-4efb-82b6-461e16b00eb3', '5374f33b-368a-41b9-81ff-a4e5065f2bf1', '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '10.000', '3200.00', '0.00', '0.00', '32000.00', '2026-05-26 19:58:13', '2026-05-26 19:58:13'),
('66f084af-c1ea-4edf-9817-87d4a4a1f489', 'f51146ca-42c7-4e09-8114-59988d09a30b', '71d44b99-33ad-43dd-a8c3-189134093efe', '110.000', '45.50', '0.00', '250.25', '5255.25', '2026-05-25 19:03:31', '2026-05-26 19:03:31'),
('684c53b9-a9df-4f92-a557-818bfadf9461', '0bfaf741-c8c1-4003-b591-8f3863161930', '93096617-20a8-44a9-ba73-b000b0997145', '30.000', '450.00', '0.00', '675.00', '14175.00', '2026-05-11 19:03:31', '2026-05-12 19:03:31'),
('78eabacc-e230-45d7-b429-9eb079302d08', '5ae60cf5-d591-4cad-adc0-6659079cf71d', 'da73eff9-391b-4099-a43f-d3f9c03c686b', '40.000', '120.00', '0.00', '240.00', '5040.00', '2026-05-18 19:03:31', '2026-05-19 19:03:31'),
('7c2b162c-78b5-432a-b802-517ed718539f', '63ecbc3e-8301-40d3-8fa3-80b38d60a73d', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '400.000', '25.00', '0.00', '500.00', '10500.00', '2026-05-01 19:03:31', '2026-05-02 19:03:31'),
('82e1bd7b-9849-44df-9e35-0011f269c962', '15b9ab3a-1068-4ad3-9373-b6573c69876a', '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '5.000', '3200.00', '0.00', '800.00', '16800.00', '2026-04-16 19:03:31', '2026-04-17 19:03:31'),
('8a99c5a7-8e0d-45ef-abf3-5997dbc1e6cb', 'fe151ae8-dbdd-468b-9b45-5f5fb8f25107', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '30.000', '25.00', '0.00', '37.50', '787.50', '2026-05-24 19:03:31', '2026-05-25 19:03:31'),
('97271028-bd81-4da4-8d82-37f87ff6da41', '9feda432-ce78-4cf3-a301-9de438623981', '71d44b99-33ad-43dd-a8c3-189134093efe', '100.000', '45.50', '200.00', '217.50', '4567.50', '2026-05-21 19:03:31', '2026-05-22 19:03:31'),
('a7fced6d-c3b3-4846-b6c7-5e6a6a823a58', '195d98df-4d41-4e13-aa9b-44c231012e89', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '240.000', '25.00', '0.00', '300.00', '6300.00', '2026-05-06 19:03:31', '2026-05-07 19:03:31'),
('abedc563-8b16-4b21-ac2e-5a297fc87094', 'a9014aa5-034f-4605-aa90-a9eb363f3fb2', '7e691ad3-59f1-483c-aa26-24407a390950', '10.000', '1250.00', '0.00', '625.00', '13125.00', '2026-04-11 19:03:31', '2026-04-12 19:03:31'),
('b97e819c-f767-4699-9edc-e72b3900ca39', '5ae60cf5-d591-4cad-adc0-6659079cf71d', '71d44b99-33ad-43dd-a8c3-189134093efe', '600.000', '45.50', '1000.00', '1315.00', '27615.00', '2026-05-18 19:03:31', '2026-05-19 19:03:31'),
('bd28b36d-9848-4558-8baf-d098f53b0c65', '3a81db15-e341-4e82-bb57-1efa12a3dbb7', '7e691ad3-59f1-483c-aa26-24407a390950', '10.000', '1250.00', '0.00', '625.00', '13125.00', '2026-05-23 19:03:31', '2026-05-24 19:03:31'),
('d9db958c-d649-4a1b-b7ff-5a431d7e4fa0', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', '71d44b99-33ad-43dd-a8c3-189134093efe', '150.000', '45.50', '0.00', '341.25', '7166.25', '2026-04-26 19:03:31', '2026-04-27 19:03:31'),
('dca5ba0a-36d0-4e55-9cd0-2d6bf9849ec3', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '5.000', '8500.00', '1000.00', '2075.00', '43575.00', '2026-04-26 19:03:31', '2026-04-27 19:03:31'),
('edb4cce4-38a6-496f-9b7b-ac3202fd97b8', 'c8c3481a-bbb6-47b3-ac8d-bfd8398059fb', '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '1.000', '8500.00', '0.00', '0.00', '8500.00', '2026-05-26 19:25:08', '2026-05-26 19:25:08'),
('f237fa64-3e9c-47a1-9865-0da68f2b4488', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '200.000', '25.00', '500.00', '225.00', '4725.00', '2026-04-26 19:03:31', '2026-04-27 19:03:31'),
('fdfb16bd-001d-4acf-b956-4a6ea804329e', '9feda432-ce78-4cf3-a301-9de438623981', '93096617-20a8-44a9-ba73-b000b0997145', '40.000', '450.00', '500.00', '875.00', '18375.00', '2026-05-21 19:03:31', '2026-05-22 19:03:31');

-- Table structure for `payroll`
DROP TABLE IF EXISTS `payroll`;
CREATE TABLE `payroll` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payrollCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `periodYear` int NOT NULL,
  `periodMonth` int NOT NULL,
  `baseSalary` decimal(12,2) NOT NULL,
  `allowances` decimal(12,2) NOT NULL DEFAULT '0.00',
  `absenceDays` decimal(6,2) NOT NULL DEFAULT '0.00',
  `lateHours` decimal(6,2) NOT NULL DEFAULT '0.00',
  `absenceDeductions` decimal(12,2) NOT NULL DEFAULT '0.00',
  `lateDeductions` decimal(12,2) NOT NULL DEFAULT '0.00',
  `totalDeductions` decimal(12,2) NOT NULL DEFAULT '0.00',
  `finalSalary` decimal(12,2) NOT NULL,
  `paymentStatus` enum('UNPAID','PAID') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNPAID',
  `paymentDate` datetime(3) DEFAULT NULL,
  `calculationSnapshot` json DEFAULT NULL,
  `generatedById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `payroll_payrollCode_key` (`payrollCode`),
  UNIQUE KEY `payroll_employeeId_periodYear_periodMonth_key` (`employeeId`,`periodYear`,`periodMonth`),
  KEY `payroll_generatedById_fkey` (`generatedById`),
  CONSTRAINT `payroll_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `payroll_generatedById_fkey` FOREIGN KEY (`generatedById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `payroll`
INSERT INTO `payroll` (`id`, `payrollCode`, `employeeId`, `periodYear`, `periodMonth`, `baseSalary`, `allowances`, `absenceDays`, `lateHours`, `absenceDeductions`, `lateDeductions`, `totalDeductions`, `finalSalary`, `paymentStatus`, `paymentDate`, `calculationSnapshot`, `generatedById`, `createdAt`, `updatedAt`) VALUES
('02c8ff7c-012f-4336-ada6-56e6092bee3b', 'PR-2023-12-011', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', 2023, 12, '4500.00', '500.00', '0.00', '0.00', '0.00', '0.00', '0.00', '5000.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('338beb95-a3a5-4820-a2d1-fc37a3ba85a5', 'PR-2023-12-002', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', 2023, 12, '6000.00', '800.00', '0.00', '0.00', '0.00', '0.00', '0.00', '6800.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('3790f13a-530f-4487-a11c-982d3462d5da', 'PR-2023-12-004', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', 2023, 12, '5500.00', '600.00', '0.00', '0.00', '0.00', '0.00', '0.00', '6100.00', 'PAID', '2026-05-25 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('3aa9f66b-ee4e-4b0c-8688-1c82bbc8e3b1', 'PR-2023-11-009', '42178aef-8faf-47d2-92bc-4662cbb5949d', 2023, 11, '6500.00', '700.00', '0.00', '0.00', '0.00', '0.00', '0.00', '7200.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('40395f89-51ba-4884-8f71-c38fd6b5d45c', 'PR-2023-11-004', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', 2023, 11, '5500.00', '600.00', '0.00', '1.00', '0.00', '34.38', '34.38', '6065.62', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 159, "attendanceSummary": {"lateDays": 1, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('4bc1e1d5-44b9-45f0-a49d-0d27ca996000', 'PR-2023-12-005', 'e4221bb6-0e57-4691-9032-02dbf130fa01', 2023, 12, '4500.00', '400.00', '0.00', '0.00', '0.00', '0.00', '0.00', '4900.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('4e53479c-c05c-4be0-89e1-47bf014a9e65', 'PR-2023-11-006', '0c46fa93-edae-4fc9-9174-fa246b6f1c14', 2023, 11, '5000.00', '500.00', '22.00', '0.00', '5000.00', '0.00', '5000.00', '500.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 0, "attendanceSummary": {"lateDays": 0, "absenceDays": 22, "presentDays": 0, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('5b0bc43d-c837-4fd7-841c-7de807663c66', 'PR-2023-11-008', '4926df80-8578-48d7-974c-93645dd5c6ca', 2023, 11, '9500.00', '1200.00', '0.00', '0.00', '0.00', '0.00', '0.00', '10700.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('6052d363-4fad-4dbd-ad36-f08f10d33ff8', 'PR-2023-12-007', '7e25c22d-0159-4143-a62c-ffad5771b9ab', 2023, 12, '15000.00', '2000.00', '0.00', '0.00', '0.00', '0.00', '0.00', '17000.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('63a0fa70-25fc-42b2-a572-1efb9c40ee45', 'PR-2023-12-012', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', 2023, 12, '7500.00', '800.00', '0.00', '0.00', '0.00', '0.00', '0.00', '8300.00', 'PAID', '2026-05-25 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('7f260fa7-98ce-4858-abbc-68ba275cf90a', 'PR-2023-12-010', 'ae33cfa3-6fba-4fd2-ab73-a7fe4e9a96ad', 2023, 12, '2500.00', '200.00', '0.00', '0.00', '0.00', '0.00', '0.00', '2700.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('8a29d764-431b-4e6c-a64f-a7e050b3dfba', 'PR-2023-12-008', '4926df80-8578-48d7-974c-93645dd5c6ca', 2023, 12, '9500.00', '1200.00', '0.00', '0.00', '0.00', '0.00', '0.00', '10700.00', 'PAID', '2026-05-25 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('96cd6244-2479-4789-aa14-73a1b9b60fbc', 'PR-2023-12-003', 'db690d80-7c2c-4802-931a-22f330819cdb', 2023, 12, '8500.00', '1000.00', '1.00', '0.00', '386.36', '0.00', '386.36', '9113.64', 'PAID', '2026-05-25 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 152, "attendanceSummary": {"lateDays": 0, "absenceDays": 1, "presentDays": 21, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('9fbbb498-82cc-4b37-9ad3-0e4870a4c6fc', 'PR-2023-11-005', 'e4221bb6-0e57-4691-9032-02dbf130fa01', 2023, 11, '4500.00', '400.00', '2.00', '0.00', '409.09', '0.00', '409.09', '4490.91', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 144, "attendanceSummary": {"lateDays": 0, "absenceDays": 2, "presentDays": 20, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('b1f32973-1995-4577-8114-95adb335bd80', 'PR-2023-12-006', '0c46fa93-edae-4fc9-9174-fa246b6f1c14', 2023, 12, '5000.00', '500.00', '22.00', '0.00', '5000.00', '0.00', '5000.00', '500.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 0, "attendanceSummary": {"lateDays": 0, "absenceDays": 22, "presentDays": 0, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('b7920c85-912a-4a9b-beb9-94ad66143d38', 'PR-2023-12-009', '42178aef-8faf-47d2-92bc-4662cbb5949d', 2023, 12, '6500.00', '700.00', '0.00', '0.00', '0.00', '0.00', '0.00', '7200.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('b7dace0e-2373-4a74-9525-aea1c85688c3', 'PR-2023-11-002', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', 2023, 11, '6000.00', '800.00', '1.00', '2.00', '272.73', '75.00', '347.73', '6452.27', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 158, "attendanceSummary": {"lateDays": 2, "absenceDays": 1, "presentDays": 21, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('c05d7ac8-0541-4b8e-9ac2-b3bab5e4b116', 'PR-2023-12-001', '5ee4c278-0661-4381-80ee-049ac475a360', 2023, 12, '12000.00', '1500.00', '0.00', '0.00', '0.00', '0.00', '0.00', '13500.00', 'UNPAID', NULL, '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('c3e9bf5e-3162-476b-ad61-97d3277172b2', 'PR-2023-11-001', '5ee4c278-0661-4381-80ee-049ac475a360', 2023, 11, '12000.00', '1500.00', '0.00', '0.00', '0.00', '0.00', '0.00', '13500.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('c9e82bd1-9a71-4b7c-9908-24675ee291cd', 'PR-2023-11-011', '68eefb3c-eef4-4950-a3be-02e7e10fa8e0', 2023, 11, '4500.00', '500.00', '0.00', '0.00', '0.00', '0.00', '0.00', '5000.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('df8575ed-03ef-4eb3-ae13-8f8f7d5e458d', 'PR-2023-11-003', 'db690d80-7c2c-4802-931a-22f330819cdb', 2023, 11, '8500.00', '1000.00', '0.00', '0.00', '0.00', '0.00', '0.00', '9500.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('ef8772b0-0ae7-4406-8e5c-470ebfe45213', 'PR-2023-11-012', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', 2023, 11, '7500.00', '800.00', '0.00', '0.00', '0.00', '0.00', '0.00', '8300.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('f4a3a9b1-7084-45f6-8520-4fc82d63e4fe', 'PR-2023-11-007', '7e25c22d-0159-4143-a62c-ffad5771b9ab', 2023, 11, '15000.00', '2000.00', '0.00', '0.00', '0.00', '0.00', '0.00', '17000.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30'),
('fdc0d3ec-b731-4d48-ad2a-6b2fcbda8d2f', 'PR-2023-11-010', 'ae33cfa3-6fba-4fd2-ab73-a7fe4e9a96ad', 2023, 11, '2500.00', '200.00', '0.00', '0.00', '0.00', '0.00', '0.00', '2700.00', 'PAID', '2026-05-06 19:03:30', '{"formula": {"late": "lateHours * (baseSalary/160)", "final": "baseSalary + allowances - absenceDeductions - lateDeductions", "absence": "absenceDays * (baseSalary/22)"}, "workingHours": 160, "attendanceSummary": {"lateDays": 0, "absenceDays": 0, "presentDays": 22, "earlyLeaveDays": 0}}', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-26 19:03:30', '2026-04-26 19:03:30');

-- Table structure for `productionemployee`
DROP TABLE IF EXISTS `productionemployee`;
CREATE TABLE `productionemployee` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productionOrderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `productionemployee_productionOrderId_employeeId_key` (`productionOrderId`,`employeeId`),
  KEY `productionemployee_employeeId_fkey` (`employeeId`),
  CONSTRAINT `productionemployee_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `productionemployee_productionOrderId_fkey` FOREIGN KEY (`productionOrderId`) REFERENCES `productionorder` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `productionemployee`
INSERT INTO `productionemployee` (`id`, `productionOrderId`, `employeeId`, `createdAt`, `updatedAt`) VALUES
('0396ea2f-ec66-4bc1-9a78-3dc3e56f2e60', '776e792b-657b-4fab-a09b-abec4eb43d5f', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('132d5b3e-1f46-42f6-9078-259d2960b34b', '8020cb01-8fd9-4c1d-b897-17ff98c432d3', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('27b97278-7d23-41cf-8e75-9eea022e43c5', '8020cb01-8fd9-4c1d-b897-17ff98c432d3', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('364eb5e6-332c-4445-8456-2f640714b88c', '47a3fe30-9d5a-4ed1-a8e0-c9fc73389db8', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('37d47259-d90d-45b9-8598-3da1d2b5073d', '9824366d-9056-4a20-8f2a-5c9bf2994dec', '0c46fa93-edae-4fc9-9174-fa246b6f1c14', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('47d4ef0e-615c-40ea-9126-77b47c007d92', '9824366d-9056-4a20-8f2a-5c9bf2994dec', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('54085803-fd9a-45b1-a4f0-83ebc26b79d3', 'ab9721a5-7961-437c-86f8-f53bd7223fe8', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-21 19:03:31', '2026-05-21 19:03:31'),
('55708a89-27a5-410c-842d-be8008bc6ae9', '8020cb01-8fd9-4c1d-b897-17ff98c432d3', 'db690d80-7c2c-4802-931a-22f330819cdb', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('61aa9ab9-d72f-47ad-b893-499276cc2f1e', '37604bc2-f9ef-4bed-aa3d-12e3aff8e624', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-03-27 19:03:31', '2026-03-27 19:03:31'),
('a66a67cc-396d-4369-a2a0-d3af15c7b2c1', '776e792b-657b-4fab-a09b-abec4eb43d5f', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('a6c1ebdd-f514-4670-a41a-aa6afa704c37', '37604bc2-f9ef-4bed-aa3d-12e3aff8e624', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-03-27 19:03:31', '2026-03-27 19:03:31'),
('c2dd7762-8d6a-4b0c-9807-0ef10ffb7de1', 'de5e46bb-e252-49db-a8b3-0291b15062d6', '42178aef-8faf-47d2-92bc-4662cbb5949d', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('d6b32b6f-fb64-4a89-99cf-9d2340ffb125', 'de5e46bb-e252-49db-a8b3-0291b15062d6', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('dc8619c9-012a-475a-ad7a-f7071b175034', 'de5e46bb-e252-49db-a8b3-0291b15062d6', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('f8f4e0dc-c99a-4abf-96ec-18a676c0774d', '9824366d-9056-4a20-8f2a-5c9bf2994dec', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('fb70d3b0-c0f5-4496-bfad-433c00c3b08b', 'ab9721a5-7961-437c-86f8-f53bd7223fe8', '5ee4c278-0661-4381-80ee-049ac475a360', '2026-05-21 19:03:31', '2026-05-21 19:03:31');

-- Table structure for `productionmaterial`
DROP TABLE IF EXISTS `productionmaterial`;
CREATE TABLE `productionmaterial` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productionOrderId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rawMaterialId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `plannedQuantity` decimal(14,3) NOT NULL,
  `consumedQuantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `productionmaterial_productionOrderId_rawMaterialId_key` (`productionOrderId`,`rawMaterialId`),
  KEY `productionmaterial_rawMaterialId_fkey` (`rawMaterialId`),
  CONSTRAINT `productionmaterial_productionOrderId_fkey` FOREIGN KEY (`productionOrderId`) REFERENCES `productionorder` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `productionmaterial_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `productionmaterial`
INSERT INTO `productionmaterial` (`id`, `productionOrderId`, `rawMaterialId`, `plannedQuantity`, `consumedQuantity`, `createdAt`, `updatedAt`) VALUES
('062ad54f-b5a0-414d-8a1c-b3bfe7f54f5b', '8020cb01-8fd9-4c1d-b897-17ff98c432d3', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '1000.000', '1010.000', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('07187ae2-c9d5-4fe5-8830-c13679e58aaf', '47a3fe30-9d5a-4ed1-a8e0-c9fc73389db8', '6a310d98-03a1-4270-a16b-607780aca702', '250.000', '0.000', '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('26d8c593-3a22-49fe-87f3-a0a915967df0', 'fb26b69d-c6a7-4977-b1df-a89f0c50e162', '0208e074-7a39-4d0f-997e-081ab73f204e', '800.000', '0.000', '2026-01-26 19:03:31', '2026-01-26 19:03:31'),
('2f47643d-67eb-4931-a5f6-d6a281ebe118', '37604bc2-f9ef-4bed-aa3d-12e3aff8e624', '0208e074-7a39-4d0f-997e-081ab73f204e', '500.000', '500.000', '2026-03-27 19:03:31', '2026-03-27 19:03:31'),
('3d981f06-daa1-454f-b505-ee0be2cd5509', 'fb26b69d-c6a7-4977-b1df-a89f0c50e162', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', '30.000', '0.000', '2026-01-26 19:03:31', '2026-01-26 19:03:31'),
('4ece5e21-fbd3-42f8-a0e1-c48182ca9397', '9824366d-9056-4a20-8f2a-5c9bf2994dec', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '800.000', '805.000', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('5845b790-ba2e-46e3-a925-49b074976ddc', 'ab9721a5-7961-437c-86f8-f53bd7223fe8', '89d706fd-db4a-43b7-9321-52617c9a9845', '1000.000', '0.000', '2026-05-21 19:03:31', '2026-05-21 19:03:31'),
('8ed5b04a-ddcf-4e9c-8b3b-958014705439', '37604bc2-f9ef-4bed-aa3d-12e3aff8e624', 'd7e98f0c-8191-413d-9996-43465aeaab62', '10.000', '10.000', '2026-03-27 19:03:31', '2026-03-27 19:03:31'),
('9846d19b-8aa6-4152-a085-9e7a2db4bfd7', '776e792b-657b-4fab-a09b-abec4eb43d5f', '0208e074-7a39-4d0f-997e-081ab73f204e', '400.000', '150.000', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('a2368772-007a-4e62-9805-5c1524adc344', '47a3fe30-9d5a-4ed1-a8e0-c9fc73389db8', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '2000.000', '0.000', '2026-05-24 19:03:31', '2026-05-24 19:03:31'),
('a6fd32c5-d595-48a5-8c03-66f72c099cb8', 'de5e46bb-e252-49db-a8b3-0291b15062d6', '89a0e082-eb7b-4264-b8a4-cafe422ea5df', '50.000', '25.000', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('bec1ebb5-645c-430b-82c1-0fdcf773dabd', 'de5e46bb-e252-49db-a8b3-0291b15062d6', 'a610f172-e627-4313-b3df-6ca7422ad3c7', '1500.000', '700.000', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('c8870633-1e57-42ae-993f-11e3e3473fc6', '9824366d-9056-4a20-8f2a-5c9bf2994dec', '6a310d98-03a1-4270-a16b-607780aca702', '100.000', '100.000', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('d38df59e-531e-417d-b082-81ff6fd18150', '8020cb01-8fd9-4c1d-b897-17ff98c432d3', 'c28facc3-1e3e-441c-b9bc-86fa6aea9b90', '50.000', '52.000', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('d63cc49d-5d7c-4540-9b54-7f35c23e5f9a', '37604bc2-f9ef-4bed-aa3d-12e3aff8e624', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', '20.000', '22.000', '2026-03-27 19:03:31', '2026-03-27 19:03:31'),
('d6deaef9-b4cf-4858-9c50-51c3bd5904a8', '776e792b-657b-4fab-a09b-abec4eb43d5f', '798c6b8d-8a09-47ab-a7e0-43045ba22e05', '15.000', '5.000', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('ddd3329d-f4b5-4f5c-a85a-b0f7a17f3fe5', '776e792b-657b-4fab-a09b-abec4eb43d5f', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', '300.000', '120.000', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('ec25bd32-37dc-499a-bac0-69c8c53fba60', 'ab9721a5-7961-437c-86f8-f53bd7223fe8', 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', '500.000', '0.000', '2026-05-21 19:03:31', '2026-05-21 19:03:31');

-- Table structure for `productionorder`
DROP TABLE IF EXISTS `productionorder`;
CREATE TABLE `productionorder` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productionCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `productId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `plannedQuantity` decimal(14,3) NOT NULL,
  `producedQuantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `wasteQuantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `productionDate` datetime(3) NOT NULL,
  `completionDate` datetime(3) DEFAULT NULL,
  `status` enum('PLANNED','IN_PROGRESS','COMPLETED','CANCELLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PLANNED',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `productionorder_productionCode_key` (`productionCode`),
  KEY `productionorder_createdById_fkey` (`createdById`),
  KEY `productionorder_productId_fkey` (`productId`),
  CONSTRAINT `productionorder_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `productionorder_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `finalproduct` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `productionorder`
INSERT INTO `productionorder` (`id`, `productionCode`, `productId`, `plannedQuantity`, `producedQuantity`, `wasteQuantity`, `productionDate`, `completionDate`, `status`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('37604bc2-f9ef-4bed-aa3d-12e3aff8e624', 'PROD-2023-002', '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '100.000', '100.000', '2.000', '2026-04-01 19:03:30', '2026-04-16 19:03:30', 'COMPLETED', 'Gearbox assembly completed ahead of schedule.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-03-27 19:03:30', '2026-03-27 19:03:30'),
('47a3fe30-9d5a-4ed1-a8e0-c9fc73389db8', 'PROD-2023-007', 'baec3dfd-ce27-481a-b3dc-dad2e154812d', '5000.000', '0.000', '0.000', '2026-06-10 19:03:30', NULL, 'PLANNED', 'Pending final approval from QA before starting.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-24 19:03:30', '2026-05-24 19:03:30'),
('776e792b-657b-4fab-a09b-abec4eb43d5f', 'PROD-2023-005', '93096617-20a8-44a9-ba73-b000b0997145', '300.000', '120.000', '1.000', '2026-05-18 19:03:30', NULL, 'IN_PROGRESS', 'Awaiting components from supplier to finish the batch.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:30', '2026-05-11 19:03:30'),
('8020cb01-8fd9-4c1d-b897-17ff98c432d3', 'PROD-2023-001', '7e691ad3-59f1-483c-aa26-24407a390950', '500.000', '500.000', '5.000', '2026-04-16 19:03:30', '2026-04-21 19:03:30', 'COMPLETED', 'Completed successfully with minimal waste. Quality check passed.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-11 19:03:30', '2026-04-11 19:03:30'),
('9824366d-9056-4a20-8f2a-5c9bf2994dec', 'PROD-2023-003', '71d44b99-33ad-43dd-a8c3-189134093efe', '2000.000', '2000.000', '15.000', '2026-05-11 19:03:30', '2026-05-16 19:03:30', 'COMPLETED', 'High volume production run. Minor calibration issues resolved.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-06 19:03:30', '2026-05-06 19:03:30'),
('ab9721a5-7961-437c-86f8-f53bd7223fe8', 'PROD-2023-006', '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '50.000', '0.000', '0.000', '2026-06-05 19:03:30', NULL, 'PLANNED', 'Scheduled for next month. Raw materials staged.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-21 19:03:30', '2026-05-21 19:03:30'),
('de5e46bb-e252-49db-a8b3-0291b15062d6', 'PROD-2023-004', 'da73eff9-391b-4099-a43f-d3f9c03c686b', '1000.000', '450.000', '8.000', '2026-05-21 19:03:30', NULL, 'IN_PROGRESS', 'Currently running on Line A. Expected completion by next week.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-16 19:03:30', '2026-05-16 19:03:30'),
('fb26b69d-c6a7-4977-b1df-a89f0c50e162', 'PROD-2023-008', '7753ac91-aaa8-4fa6-8bf2-596d38bd00a5', '200.000', '0.000', '0.000', '2026-02-05 19:03:30', '2026-02-10 19:03:30', 'CANCELLED', 'Order cancelled due to design changes from the client.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-01-26 19:03:30', '2026-01-26 19:03:30');

-- Table structure for `rawmaterial`
DROP TABLE IF EXISTS `rawmaterial`;
CREATE TABLE `rawmaterial` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `materialCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `materialType` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `measurementUnit` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` decimal(14,3) NOT NULL DEFAULT '0.000',
  `unitPrice` decimal(12,2) NOT NULL DEFAULT '0.00',
  `totalValue` decimal(14,2) NOT NULL DEFAULT '0.00',
  `lowStockThreshold` decimal(14,3) NOT NULL DEFAULT '0.000',
  `supplierId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lastPurchaseDate` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `rawmaterial_materialCode_key` (`materialCode`),
  KEY `rawmaterial_supplierId_fkey` (`supplierId`),
  CONSTRAINT `rawmaterial_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `rawmaterial`
INSERT INTO `rawmaterial` (`id`, `materialCode`, `name`, `materialType`, `measurementUnit`, `quantity`, `unitPrice`, `totalValue`, `lowStockThreshold`, `supplierId`, `lastPurchaseDate`, `createdAt`, `updatedAt`) VALUES
('0208e074-7a39-4d0f-997e-081ab73f204e', 'RM-ALU-001', 'بثق الألومنيوم الصناعي', 'ألومنيوم', 'كجم', '3500.000', '4.20', '14700.00', '500.000', 'b5bcee20-d261-4844-a992-523da426415a', '2023-09-19 00:00:00', '2023-10-01 00:00:00', '2023-10-03 00:00:00'),
('12db961a-2618-4a33-994f-fc8361f34aa7', 'RM-1779921404550', 'اعهتخ', 'براغي', 'كجم', '100.000', '10.00', '1000.00', '5.000', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', NULL, '2026-05-27 22:36:44', '2026-05-27 22:36:44'),
('5e7df151-afac-44d1-a0e7-9f6e7247be22', 'RM-ELC-003', 'حزمة مقاومات دقيقة 10 كيلو', 'مقاومات', 'حزم', '120.000', '45.00', '5400.00', '200.000', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', '2023-06-23 00:00:00', '2023-08-17 00:00:00', '2023-08-19 00:00:00'),
('6a310d98-03a1-4270-a16b-607780aca702', 'RM-PKG-001', 'صناديق كرتون مضلع كبيرة', 'صناديق كرتون', 'وحدات', '15000.000', '0.85', '12750.00', '3000.000', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '2023-09-11 00:00:00', '2023-09-26 00:00:00', '2023-09-28 00:00:00'),
('798c6b8d-8a09-47ab-a7e0-43045ba22e05', 'RM-FAS-001', 'براغي فولاذ مقاوم للصدأ M8x30', 'براغي', 'صناديق', '850.000', '25.00', '21250.00', '150.000', '2bca3fe6-0f5e-486c-9076-482e9c673c23', '2023-11-09 00:00:00', '2023-11-10 00:00:00', '2023-11-12 00:00:00'),
('89a0e082-eb7b-4264-b8a4-cafe422ea5df', 'RM-STL-002', 'صفيحة حديد قياس متوسط', 'صفيحة حديد', 'كجم', '400.000', '1.90', '760.00', '800.000', 'b5bcee20-d261-4844-a992-523da426415a', '2023-07-13 00:00:00', '2023-08-27 00:00:00', '2023-08-29 00:00:00'),
('89d706fd-db4a-43b7-9321-52617c9a9845', 'RM-PET-001', 'حبيبات راتنج PET الشفافة', 'راتنج PET', 'كجم', '8000.000', '3.10', '24800.00', '1500.000', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', '2023-08-27 00:00:00', '2023-09-16 00:00:00', '2023-09-18 00:00:00'),
('96be8a1b-d3fa-4a60-9b9c-0ec5becb9c19', 'RM-ELC-001', 'لوحات دوائر التحكم الرئيسية v2', 'لوحات الدوائر الكهربائية', 'وحدات', '450.000', '125.00', '56250.00', '100.000', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', '2023-11-03 00:00:00', '2023-11-05 00:00:00', '2023-11-07 00:00:00'),
('a610f172-e627-4313-b3df-6ca7422ad3c7', 'RM-STL-001', 'صفائح فولاذ عالي الكربون', 'فولاذ', 'كجم', '5000.000', '2.50', '12500.00', '1000.000', 'b5bcee20-d261-4844-a992-523da426415a', '2023-10-16 00:00:00', '2023-10-21 00:00:00', '2023-10-23 00:00:00'),
('a75923f1-af26-4fa0-b72a-2a0e92b87fdc', 'RM-ELC-002', 'طقم رقائق دقيقة صناعية A', 'رقائق دقيقة', 'وحدات', '2000.000', '15.50', '31000.00', '500.000', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', '2023-09-01 00:00:00', '2023-10-11 00:00:00', '2023-10-13 00:00:00'),
('c28facc3-1e3e-441c-b9bc-86fa6aea9b90', 'RM-PKG-002', 'لفات تغليف فقاعي صناعي 50 متر', 'تغليف فقاعي', 'لفات', '300.000', '12.00', '3600.00', '50.000', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '2023-09-06 00:00:00', '2023-10-26 00:00:00', '2023-10-28 00:00:00'),
('d7e98f0c-8191-413d-9996-43465aeaab62', 'RM-FAS-002', 'مسامير سداسية M12x50', 'مسامير', 'صناديق', '600.000', '35.00', '21000.00', '100.000', '2bca3fe6-0f5e-486c-9076-482e9c673c23', '2023-07-03 00:00:00', '2023-09-06 00:00:00', '2023-09-08 00:00:00'),
('e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', 'RM-PVC-001', 'أنابيب PVC شديدة التحمل 4 بوصة', 'أنابيب PVC', 'أمتار', '12000.000', '1.80', '21600.00', '2000.000', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', '2023-10-28 00:00:00', '2023-10-31 00:00:00', '2023-11-02 00:00:00');

-- Table structure for `returndoc`
DROP TABLE IF EXISTS `returndoc`;
CREATE TABLE `returndoc` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `returnCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('CUSTOMER_RETURN','SUPPLIER_RETURN','INTERNAL_RETURN') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('DRAFT','PROCESSED','CANCELLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'DRAFT',
  `orderId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `purchaseId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `supplierId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `returnDate` datetime(3) NOT NULL,
  `financialImpact` decimal(14,2) NOT NULL DEFAULT '0.00',
  `reason` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `returndoc_returnCode_key` (`returnCode`),
  KEY `returndoc_createdById_fkey` (`createdById`),
  KEY `returndoc_customerId_fkey` (`customerId`),
  KEY `returndoc_orderId_fkey` (`orderId`),
  KEY `returndoc_purchaseId_fkey` (`purchaseId`),
  KEY `returndoc_supplierId_fkey` (`supplierId`),
  CONSTRAINT `returndoc_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndoc_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndoc_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `salesorder` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndoc_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndoc_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `returndoc`
INSERT INTO `returndoc` (`id`, `returnCode`, `type`, `status`, `orderId`, `purchaseId`, `customerId`, `supplierId`, `returnDate`, `financialImpact`, `reason`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('02b04208-c1ad-4267-a502-42693c44f873', 'RET-2023-0006', 'INTERNAL_RETURN', 'PROCESSED', NULL, NULL, NULL, NULL, '2026-04-11 19:03:31', '0.00', 'Tools and protective equipment issued to temporary staff last month are being returned to the warehouse after project completion.', 'All items accounted for and restocked.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-11 19:03:31', '2026-04-11 19:03:31'),
('058f9e37-6372-4ba6-804d-7e30e2ae8bf3', 'RET-2023-0007', 'CUSTOMER_RETURN', 'CANCELLED', 'a9014aa5-034f-4605-aa90-a9eb363f3fb2', NULL, '485fe435-fed3-4d95-828a-3182535eecef', NULL, '2026-04-16 19:03:31', '0.00', 'Customer initiated a return request due to suspected wrong items, but later confirmed the items were correct. Return process aborted.', 'No financial impact.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-16 19:03:31', '2026-04-16 19:03:31'),
('1f88f22d-878e-49dd-a497-fdcf4d157a11', 'RET-2023-0008', 'CUSTOMER_RETURN', 'DRAFT', '7ce1e74a-25ae-4875-9e1e-1fa4509c8d2d', NULL, '7e045d62-57a1-43e1-9d80-1ef1de927f76', NULL, '2026-05-21 19:03:31', '1200.00', 'Customer claiming that a few office partitions were damaged during delivery. Pending investigation and photographic evidence.', 'Awaiting photos from customer.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-21 19:03:31', '2026-05-21 19:03:31'),
('2358eb2c-22ec-400a-b744-b857ed8b61e7', 'RET-2023-0001', 'CUSTOMER_RETURN', 'PROCESSED', '15b9ab3a-1068-4ad3-9373-b6573c69876a', NULL, 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', NULL, '2026-04-17 19:03:31', '18900.00', 'The customer reported that the entire batch of received items had severe quality defects and structural vulnerabilities. Requested full return and refund.', 'Processed full refund to Wayne Enterprises.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-17 19:03:31', '2026-04-17 19:03:31'),
('3b440552-7933-43ba-b700-d9ef7e219d93', 'RET-2023-0005', 'INTERNAL_RETURN', 'PROCESSED', NULL, NULL, NULL, NULL, '2026-05-16 19:03:31', '0.00', 'Excess raw materials drawn for production order PRD-2023-001 were not consumed and are being returned to the main inventory storage.', 'Updated inventory levels.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('3e1b81af-e8db-41c0-8cde-13d9803839e7', 'RET-2023-0002', 'CUSTOMER_RETURN', 'PROCESSED', '98b76be0-ca73-46e2-a57c-5079ce14d9ae', NULL, 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', NULL, '2026-05-06 19:03:31', '5000.00', 'A small portion of the heavy duty compressors delivered were scratched during transit. The customer decided to return the damaged units.', 'Items received in warehouse. Pending repair or write-off.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('5c8cfe2f-8d14-45a5-805e-b2eb20f86120', 'RET-2023-0004', 'SUPPLIER_RETURN', 'DRAFT', NULL, 'e076cc23-037b-4f99-9344-2d82dd76ce71', NULL, 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', '2026-05-11 19:03:31', '800.00', 'Found inconsistencies in the color of the PVC pipes delivered in the latest batch. Evaluating whether to return them or negotiate a discount.', 'Drafting return request, awaiting lab confirmation.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-11 19:03:31', '2026-05-11 19:03:31'),
('a882b50d-c473-46bc-b030-1c9e0a856648', 'RET-2023-0003', 'SUPPLIER_RETURN', 'PROCESSED', NULL, 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', NULL, 'b5bcee20-d261-4844-a992-523da426415a', '2026-05-01 19:03:31', '2500.00', 'Some heavy steel plates did not meet the required thickness specifications upon arrival inspection. Returning non-compliant materials to the supplier.', 'Supplier agreed to issue credit note.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-05-01 19:03:31', '2026-05-01 19:03:31');

-- Table structure for `returndocitem`
DROP TABLE IF EXISTS `returndocitem`;
CREATE TABLE `returndocitem` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `returnId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `itemType` enum('RAW_MATERIAL','FINAL_PRODUCT') COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderItemId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `rawMaterialId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `finalProductId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` decimal(14,3) NOT NULL,
  `unitPrice` decimal(12,2) NOT NULL,
  `lineImpact` decimal(14,2) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `returndocitem_finalProductId_fkey` (`finalProductId`),
  KEY `returndocitem_orderItemId_fkey` (`orderItemId`),
  KEY `returndocitem_rawMaterialId_fkey` (`rawMaterialId`),
  KEY `returndocitem_returnId_fkey` (`returnId`),
  CONSTRAINT `returndocitem_finalProductId_fkey` FOREIGN KEY (`finalProductId`) REFERENCES `finalproduct` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndocitem_orderItemId_fkey` FOREIGN KEY (`orderItemId`) REFERENCES `orderitem` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndocitem_rawMaterialId_fkey` FOREIGN KEY (`rawMaterialId`) REFERENCES `rawmaterial` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `returndocitem_returnId_fkey` FOREIGN KEY (`returnId`) REFERENCES `returndoc` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `returndocitem`
INSERT INTO `returndocitem` (`id`, `returnId`, `itemType`, `orderItemId`, `rawMaterialId`, `finalProductId`, `quantity`, `unitPrice`, `lineImpact`, `createdAt`, `updatedAt`) VALUES
('09784760-39e5-4475-a2d8-9600f43f2292', '2358eb2c-22ec-400a-b744-b857ed8b61e7', 'FINAL_PRODUCT', '212bb6e4-e160-4fd6-8bbd-fcb8ac1d3d75', NULL, '93096617-20a8-44a9-ba73-b000b0997145', '4.000', '450.00', '1800.00', '2026-04-17 19:03:31', '2026-04-18 19:03:31'),
('0b6a7ff7-5ca2-4b22-8c49-8d22471142f9', '3b440552-7933-43ba-b700-d9ef7e219d93', 'FINAL_PRODUCT', NULL, NULL, '7753ac91-aaa8-4fa6-8bf2-596d38bd00a5', '10.000', '65.00', '650.00', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('2f317881-7e25-48fa-bbf5-061858f8ae0c', '3e1b81af-e8db-41c0-8cde-13d9803839e7', 'FINAL_PRODUCT', 'd9db958c-d649-4a1b-b7ff-5a431d7e4fa0', NULL, '71d44b99-33ad-43dd-a8c3-189134093efe', '10.000', '45.50', '455.00', '2026-05-06 19:03:31', '2026-05-07 19:03:31'),
('44153c2e-d44f-4d4c-a1c5-57ee2ac8148b', '1f88f22d-878e-49dd-a497-fdcf4d157a11', 'FINAL_PRODUCT', '0ae81280-eb89-45e3-af9f-a693005a78c7', NULL, 'da73eff9-391b-4099-a43f-d3f9c03c686b', '5.000', '120.00', '600.00', '2026-05-21 19:03:31', '2026-05-22 19:03:31'),
('56d838d8-6080-4935-9307-d4799287acb3', '3e1b81af-e8db-41c0-8cde-13d9803839e7', 'FINAL_PRODUCT', 'dca5ba0a-36d0-4e55-9cd0-2d6bf9849ec3', NULL, '44d5ef99-d476-4ca0-abf0-a3734e8067c4', '2.000', '8500.00', '17000.00', '2026-05-06 19:03:31', '2026-05-07 19:03:31'),
('5b6500d3-bc24-43d8-8df1-c351ffe35ee2', '02b04208-c1ad-4267-a502-42693c44f873', 'RAW_MATERIAL', NULL, 'd7e98f0c-8191-413d-9996-43465aeaab62', NULL, '20.000', '35.00', '700.00', '2026-04-11 19:03:31', '2026-04-12 19:03:31'),
('5b9d21cc-0e5c-41f9-8b69-cfae62fac545', '3b440552-7933-43ba-b700-d9ef7e219d93', 'RAW_MATERIAL', NULL, '798c6b8d-8a09-47ab-a7e0-43045ba22e05', NULL, '50.000', '25.00', '1250.00', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('65bcc5aa-592d-4900-b55b-b42f52aea42d', '2358eb2c-22ec-400a-b744-b857ed8b61e7', 'FINAL_PRODUCT', '82e1bd7b-9849-44df-9e35-0011f269c962', NULL, '1795a149-ffe9-4fc7-a88d-2999cc9e508c', '5.000', '3200.00', '16000.00', '2026-04-17 19:03:31', '2026-04-18 19:03:31'),
('86161e97-acb6-4695-9e05-1f8e870b7143', 'a882b50d-c473-46bc-b030-1c9e0a856648', 'RAW_MATERIAL', NULL, '0208e074-7a39-4d0f-997e-081ab73f204e', NULL, '500.000', '4.20', '2100.00', '2026-05-01 19:03:31', '2026-05-02 19:03:31'),
('a90ee73a-dd46-4c4e-84ea-49a71a9f21e3', '5c8cfe2f-8d14-45a5-805e-b2eb20f86120', 'RAW_MATERIAL', NULL, 'e77fa39f-dfbe-4661-b5aa-6a6ed25ada40', NULL, '300.000', '1.80', '540.00', '2026-05-11 19:03:31', '2026-05-12 19:03:31'),
('be469dbc-4b14-4f04-b3f1-c84633ca8383', '1f88f22d-878e-49dd-a497-fdcf4d157a11', 'FINAL_PRODUCT', '3a19b9f1-e11d-4a2a-93d7-874ea65cc491', NULL, '7e691ad3-59f1-483c-aa26-24407a390950', '1.000', '1250.00', '1250.00', '2026-05-21 19:03:31', '2026-05-22 19:03:31'),
('db6c3dcd-1bf2-4725-a7ec-e7ac2b48e488', 'a882b50d-c473-46bc-b030-1c9e0a856648', 'RAW_MATERIAL', NULL, 'a610f172-e627-4313-b3df-6ca7422ad3c7', NULL, '1000.000', '2.50', '2500.00', '2026-05-01 19:03:31', '2026-05-02 19:03:31');

-- Table structure for `revenue`
DROP TABLE IF EXISTS `revenue`;
CREATE TABLE `revenue` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `revenueCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sourceType` enum('ORDER_PAYMENT','MANUAL_REVENUE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerPaymentId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(14,2) NOT NULL,
  `paymentMethod` enum('CASH','BANK_TRANSFER','CARD','CHEQUE','MOBILE_WALLET','OTHER') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `revenueDate` datetime(3) NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `revenue_revenueCode_key` (`revenueCode`),
  KEY `revenue_createdById_fkey` (`createdById`),
  KEY `revenue_customerPaymentId_fkey` (`customerPaymentId`),
  CONSTRAINT `revenue_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `revenue_customerPaymentId_fkey` FOREIGN KEY (`customerPaymentId`) REFERENCES `customerpayment` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `revenue`
INSERT INTO `revenue` (`id`, `revenueCode`, `sourceType`, `customerPaymentId`, `description`, `amount`, `paymentMethod`, `revenueDate`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('3256b3cf-a014-4b32-9251-3ce6df046d3a', 'REV-2023-1006', 'ORDER_PAYMENT', 'ce7ba586-d4ad-42ce-b8cc-7e311eca033f', 'دفع عبر نقاط البيع للقسط الثاني من الطلب رقم 504.', '25000.00', 'CARD', '2026-05-11 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-11 19:03:31', '2026-05-12 19:03:31'),
('5498a79c-3534-4054-9555-9676289223c9', 'REV-1779825493941', 'ORDER_PAYMENT', '58e17efd-2085-43a5-8df2-f85654b600b6', 'Initial payment for order SO-1779825493928', '300.00', 'CASH', '2026-05-26 00:00:00', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:58:13', '2026-05-26 19:58:13'),
('65e1a794-7702-4a6b-8aae-24ab3eefc460', 'REV-2023-1004', 'ORDER_PAYMENT', '8f26a2bf-bc76-4bc7-a098-06e81d6ecd4e', 'تم تحصيل شيك مؤجل لطلب التصنيع بالجملة رقم 1003.', '30000.00', 'CHEQUE', '2026-05-11 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-07 19:03:31'),
('75ce12fc-d4e4-436e-bbce-b398e0cb3d7d', 'REV-2023-1009', 'MANUAL_REVENUE', NULL, 'رسوم استشارية مستلمة لإعداد عملية التصنيع.', '10000.00', 'MOBILE_WALLET', '2026-05-14 19:03:31', 'إيرادات الاستشارات.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-14 19:03:31', '2026-05-15 19:03:31'),
('93f98f4f-8c19-430c-b00c-3ac2efdfc6af', 'MREV-1779825140318', 'MANUAL_REVENUE', NULL, 'تخمك', '10000.00', 'CASH', '2026-05-26 00:00:00', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:52:20', '2026-05-26 19:52:20'),
('941f8818-cef9-4f09-a6da-4c041d68248e', 'REV-2023-1007', 'ORDER_PAYMENT', 'f72f0e91-c4ee-487c-981c-bac44a2a7912', 'تسوية المقاصة النهائية لطلب الحساب المغلق رقم 505.', '8000.00', 'OTHER', '2026-04-16 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-16 19:03:31', '2026-04-17 19:03:31'),
('94408a4f-50e7-4ef1-af92-d62126e1bcb9', 'REV-2023-1003', 'ORDER_PAYMENT', '6e565a52-3778-4baa-a5f9-70a77bcca70b', 'تحصيل نقدي لطلب التوصيل المحلي رقم 1002.', '30000.00', 'CASH', '2026-03-27 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-03-27 19:03:31', '2026-03-28 19:03:31'),
('95c035f9-a0f0-4ec9-99b5-c0fbd608e07b', 'REV-1780054276885', 'ORDER_PAYMENT', 'b39d1ffb-c42b-4a8a-b384-93f509f5f431', 'Payment PAY-1780054276870 from customer صناعات ستارك', '3003.00', 'CASH', '2026-05-29 00:00:00', NULL, '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-29 11:31:16', '2026-05-29 11:31:16'),
('b2f67298-0da2-42e6-96c8-45da6670d225', 'REV-2023-1002', 'ORDER_PAYMENT', 'bdbc366b-80b5-41d9-b6ed-1be3cd3b416a', 'دفع القسط الأخير لطلب العقد السنوي رقم 1001.', '50000.00', 'BANK_TRANSFER', '2026-05-16 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-16 19:03:31', '2026-05-17 19:03:31'),
('c2c6c0f3-e424-4243-9912-4098cc0f28cb', 'REV-2023-1010', 'MANUAL_REVENUE', NULL, 'دخل متنوع من تأجير المعدات لمصنع شريك.', '5000.00', 'CASH', '2026-05-24 19:03:31', 'إيرادات تأجير المعدات.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:31', '2026-05-25 19:03:31'),
('c6712ade-a69f-4551-bdef-1cc23267ca1b', 'REV-2023-1008', 'MANUAL_REVENUE', NULL, 'إدخال إيرادات يدوي لمبيعات المواد الخردة في المستودع.', '1500.00', 'CASH', '2026-05-04 19:03:31', 'إيرادات مبيعات الخردة.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-04 19:03:31', '2026-05-05 19:03:31'),
('e78d1590-c76b-4785-aef6-4cfde76f0421', 'REV-2023-1001', 'ORDER_PAYMENT', '9e4c9b8f-3fda-4cf1-be07-2c0abf9cef37', 'الدفعة المستلمة لطلب بدء العقد السنوي رقم 1001.', '25000.00', 'BANK_TRANSFER', '2026-04-11 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-11 19:03:31', '2026-04-12 19:03:31'),
('f368049c-adf9-4efc-a307-54693f52e4df', 'REV-2023-1005', 'ORDER_PAYMENT', 'f1758d92-9bca-4f9f-b13d-6a5533b45156', 'تحويل بنكي جزئي لطلب بالجملة واسع النطاق رقم 504.', '50000.00', 'BANK_TRANSFER', '2026-04-21 19:03:31', 'سجل إيرادات تم إنشاؤه تلقائياً من مدفوعات العملاء.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-04-21 19:03:31', '2026-04-22 19:03:31');

-- Table structure for `salarypayment`
DROP TABLE IF EXISTS `salarypayment`;
CREATE TABLE `salarypayment` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `paymentCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payrollId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `paymentMethod` enum('CASH','BANK_TRANSFER','CARD','CHEQUE','MOBILE_WALLET','OTHER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `paymentDate` datetime(3) NOT NULL,
  `reference` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `salarypayment_paymentCode_key` (`paymentCode`),
  KEY `salarypayment_createdById_fkey` (`createdById`),
  KEY `salarypayment_employeeId_fkey` (`employeeId`),
  KEY `salarypayment_payrollId_fkey` (`payrollId`),
  CONSTRAINT `salarypayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `salarypayment_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employee` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `salarypayment_payrollId_fkey` FOREIGN KEY (`payrollId`) REFERENCES `payroll` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `salarypayment`
INSERT INTO `salarypayment` (`id`, `paymentCode`, `payrollId`, `employeeId`, `amount`, `paymentMethod`, `paymentDate`, `reference`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('06ce5434-afc9-4f90-87cf-f1a434c12dd9', 'SP-2023-11-006', '4e53479c-c05c-4be0-89e1-47bf014a9e65', '0c46fa93-edae-4fc9-9174-fa246b6f1c14', '500.00', 'CASH', '2026-05-06 19:03:31', 'VOUCHER-CASH-003', 'Cash payment for allowance', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('0917033d-4adc-4e92-86ee-82b3db6e162c', 'SP-2023-11-008', '5b0bc43d-c837-4fd7-841c-7de807663c66', '4926df80-8578-48d7-974c-93645dd5c6ca', '10700.00', 'OTHER', '2026-05-06 19:03:31', 'EXCHANGE-HOU-01', 'Paid via exchange house', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('479db1ef-add3-4062-81a8-3928212a242d', 'SP-2023-11-003', 'df8575ed-03ef-4eb3-ae13-8f8f7d5e458d', 'db690d80-7c2c-4802-931a-22f330819cdb', '9500.00', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'TRX-BNK-98765403', 'Monthly salary transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('5db5efbd-b20e-4674-8eb7-e1120a97ad45', 'SP-2023-12-004', '3790f13a-530f-4487-a11c-982d3462d5da', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '6100.00', 'BANK_TRANSFER', '2026-05-25 19:03:31', 'TRX-BNK-98765502', 'Monthly salary transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('6374e03c-ddf4-486f-abf4-69d2dfe1db0c', 'SP-2023-11-007', 'f4a3a9b1-7084-45f6-8520-4fc82d63e4fe', '7e25c22d-0159-4143-a62c-ffad5771b9ab', '17000.00', 'CHEQUE', '2026-05-06 19:03:31', 'CHQ-0001001', 'Cheque issued', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('66167e0d-cee4-4266-bdae-aa663d511014', 'SP-2023-12-012', '63a0fa70-25fc-42b2-a572-1efb9c40ee45', 'f138532e-4fc8-4ecf-a5ba-f086c6e1c709', '8300.00', 'OTHER', '2026-05-25 19:03:31', 'EXCHANGE-HOU-02', 'Paid via exchange house', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('8aba5bcc-28c2-47b3-9b83-15fcbec2831c', 'SP-2023-11-004', '40395f89-51ba-4884-8f71-c38fd6b5d45c', 'f36aa6ff-c9a9-4c19-ac83-e747b6e84b93', '6065.62', 'CASH', '2026-05-06 19:03:31', 'VOUCHER-CASH-001', 'Cash payment collected at HR office', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('92ff8e8b-f7b0-4836-b70e-8f62816abdf5', 'SP-2023-11-001', 'c3e9bf5e-3162-476b-ad61-97d3277172b2', '5ee4c278-0661-4381-80ee-049ac475a360', '13500.00', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'TRX-BNK-98765401', 'Monthly salary transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('96464352-e5fc-4b43-86cd-4e57a5c3675a', 'SP-2023-11-005', '9fbbb498-82cc-4b37-9ad3-0e4870a4c6fc', 'e4221bb6-0e57-4691-9032-02dbf130fa01', '4490.91', 'CASH', '2026-05-06 19:03:31', 'VOUCHER-CASH-002', 'Cash payment collected at HR office', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('a225b7cd-79d3-49d1-8a8d-7cb4bb027451', 'SP-2023-12-003', '96cd6244-2479-4789-aa14-73a1b9b60fbc', 'db690d80-7c2c-4802-931a-22f330819cdb', '9113.64', 'BANK_TRANSFER', '2026-05-25 19:03:31', 'TRX-BNK-98765501', 'Monthly salary transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('b036027a-f74b-4c98-adf3-0347f5634688', 'SP-2023-11-002', 'b7dace0e-2373-4a74-9525-aea1c85688c3', '3e88a303-6e1c-4f3e-8d81-27bd2544cf2f', '6452.27', 'BANK_TRANSFER', '2026-05-06 19:03:31', 'TRX-BNK-98765402', 'Monthly salary transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-06 19:03:31', '2026-05-06 19:03:31'),
('f9bc29b4-aafb-40ce-ae42-fc0e58d594bb', 'SP-2023-12-008', '8a29d764-431b-4e6c-a64f-a7e050b3dfba', '4926df80-8578-48d7-974c-93645dd5c6ca', '10700.00', 'CARD', '2026-05-25 19:03:31', 'WPS-CARD-001', 'WPS card transfer', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-25 19:03:31', '2026-05-25 19:03:31');

-- Table structure for `salesorder`
DROP TABLE IF EXISTS `salesorder`;
CREATE TABLE `salesorder` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customerId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orderDate` datetime(3) NOT NULL,
  `deliveryDate` datetime(3) DEFAULT NULL,
  `status` enum('DRAFT','PENDING','CONFIRMED','IN_PRODUCTION','READY','DELIVERED','COMPLETED','CANCELLED','RETURNED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'DRAFT',
  `paymentStatus` enum('UNPAID','PARTIALLY_PAID','FULLY_PAID') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNPAID',
  `subtotalAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `discountAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `taxAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `totalAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `paidAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `remainingAmount` decimal(14,2) NOT NULL DEFAULT '0.00',
  `invoiceNumber` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `invoiceSnapshot` json DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `salesorder_orderCode_key` (`orderCode`),
  KEY `salesorder_createdById_fkey` (`createdById`),
  KEY `salesorder_customerId_fkey` (`customerId`),
  CONSTRAINT `salesorder_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `salesorder_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customer` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `salesorder`
INSERT INTO `salesorder` (`id`, `orderCode`, `customerId`, `orderDate`, `deliveryDate`, `status`, `paymentStatus`, `subtotalAmount`, `discountAmount`, `taxAmount`, `totalAmount`, `paidAmount`, `remainingAmount`, `invoiceNumber`, `invoiceSnapshot`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('0bfaf741-c8c1-4003-b591-8f3863161930', 'SO-2023-0003', '07544f09-9341-49ae-8f8a-fa5028f8a7e8', '2026-05-11 19:03:30', NULL, 'IN_PRODUCTION', 'PARTIALLY_PAID', '42000.00', '0.00', '2100.00', '44100.00', '3003.00', '41097.00', 'INV-2023-0003', '{"items": [{"tax": 2100, "discount": 0, "quantity": 300, "lineTotal": 44100, "unitPrice": 140, "productName": "Arc Reactor Casing"}], "notes": "Awaiting production completion.", "totals": {"tax": 2100, "total": 44100, "discount": 0, "subtotal": 42000}, "customer": {"name": "Stark Industries", "phone": "555-0103", "address": "200 Park Avenue, New York, NY 10166"}}', 'حالياً في مرحلة الإنتاج. تم إنشاء الفاتورة للتخليص الأولي.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-11 19:03:30', '2026-05-29 11:31:16'),
('15b9ab3a-1068-4ad3-9373-b6573c69876a', 'SO-2023-0009', 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', '2026-04-16 19:03:30', '2026-04-28 19:03:30', 'RETURNED', 'PARTIALLY_PAID', '18000.00', '0.00', '900.00', '18900.00', '10000.00', '8900.00', 'INV-2023-0009', '{"items": [{"tax": 900, "discount": 0, "quantity": 90, "lineTotal": 18900, "unitPrice": 200, "productName": "Defective Batches"}], "notes": "Returned due to quality issues.", "totals": {"tax": 900, "total": 18900, "discount": 0, "subtotal": 18000}, "customer": {"name": "Wayne Enterprises", "phone": "555-0102", "address": "1007 Mountain Drive, Gotham City, NJ 07001"}}', 'تم إرجاع الطلب. معالجة الاسترداد مطلوبة.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-04-16 19:03:30', '2026-04-17 19:03:30'),
('195d98df-4d41-4e13-aa9b-44c231012e89', 'SO-2023-0010', '7e045d62-57a1-43e1-9d80-1ef1de927f76', '2026-05-06 19:03:30', NULL, 'CANCELLED', 'FULLY_PAID', '6000.00', '0.00', '300.00', '6300.00', '6300.00', '0.00', 'INV-2023-0010', '{"items": [{"tax": 300, "discount": 0, "quantity": 60, "lineTotal": 6300, "unitPrice": 100, "productName": "Printer Cartridges Bulk"}], "notes": "Cancelled by customer request before dispatch.", "totals": {"tax": 300, "total": 6300, "discount": 0, "subtotal": 6000}, "customer": {"name": "Initech", "phone": "555-0106", "address": "4120 Freidrich Lane, Austin, TX 78744"}}', 'مدفوع بالكامل ولكن تم إلغاؤه. تم إصدار إشعار دائن.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-06 19:03:30', '2026-05-07 19:03:30'),
('3a81db15-e341-4e82-bb57-1efa12a3dbb7', 'SO-2023-0012', '485fe435-fed3-4d95-828a-3182535eecef', '2026-05-23 19:03:30', NULL, 'CONFIRMED', 'FULLY_PAID', '14000.00', '0.00', '700.00', '14700.00', '14700.00', '0.00', 'INV-2023-0012', '{"items": [{"tax": 700, "discount": 0, "quantity": 140, "lineTotal": 14700, "unitPrice": 100, "productName": "Widget B"}], "notes": "Pre-paid confirmed order.", "totals": {"tax": 700, "total": 14700, "discount": 0, "subtotal": 14000}, "customer": {"name": "Acme Corporation", "phone": "555-0101", "address": "123 Industrial Way, Springfield, IL 62701"}}', 'بانتظار تخصيص المواد للإنتاج.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-23 19:03:30', '2026-05-24 19:03:30'),
('5374f33b-368a-41b9-81ff-a4e5065f2bf1', 'SO-1779825493928', '7e045d62-57a1-43e1-9d80-1ef1de927f76', '2026-05-26 00:00:00', '2056-12-26 00:00:00', 'PENDING', 'PARTIALLY_PAID', '32000.00', '0.00', '0.00', '32000.00', '300.00', '31700.00', NULL, '{"items": [{"tax": 0, "discount": 0, "quantity": 10, "lineTotal": 32000, "unitPrice": 3200, "productName": "حزام ناقل من الدرجة الصناعية"}], "notes": "2000نىاؤ ءوخ", "totals": {"tax": 0, "total": 32000, "discount": 0, "subtotal": 32000}, "customer": {"name": "إنيتيك", "phone": "555-0106", "address": "4120 شارع فريدريش، أوستن، تكساس 78744"}}', '2000نىاؤ ءوخ', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:58:13', '2026-05-26 19:58:13'),
('5ae60cf5-d591-4cad-adc0-6659079cf71d', 'SO-2023-0011', '90df692f-5192-40f6-8ce9-68696bf3ab25', '2026-05-18 19:03:30', NULL, 'IN_PRODUCTION', 'PARTIALLY_PAID', '32000.00', '1000.00', '1550.00', '32550.00', '15000.00', '17550.00', 'INV-2023-0011', '{"items": [{"tax": 1550, "discount": 1000, "quantity": 400, "lineTotal": 32550, "unitPrice": 80, "productName": "Advanced Circuit Boards"}], "notes": "Production prioritized.", "totals": {"tax": 1550, "total": 32550, "discount": 1000, "subtotal": 32000}, "customer": {"name": "Massive Dynamic", "phone": "555-0107", "address": "655 Madison Ave, New York, NY 10065"}}', 'دفعة إنتاج عاجلة.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-18 19:03:30', '2026-05-19 19:03:30'),
('63ecbc3e-8301-40d3-8fa3-80b38d60a73d', 'SO-2023-0004', 'be45b926-46f8-4c18-8a60-8a71cab1e70b', '2026-05-01 19:03:30', '2026-05-08 19:03:30', 'COMPLETED', 'FULLY_PAID', '35000.00', '1500.00', '1675.00', '35175.00', '35175.00', '0.00', 'INV-2023-0004', '{"items": [{"tax": 1675, "discount": 1500, "quantity": 500, "lineTotal": 35175, "unitPrice": 70, "productName": "Titanium Valves"}], "notes": "Paid in full.", "totals": {"tax": 1675, "total": 35175, "discount": 1500, "subtotal": 35000}, "customer": {"name": "Globex Corporation", "phone": "555-0104", "address": "1 Cypress Creek Drive, Cypress Creek, NY 10001"}}', 'اكتمل بدون مشاكل.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-01 19:03:30', '2026-05-02 19:03:30'),
('7ce1e74a-25ae-4875-9e1e-1fa4509c8d2d', 'SO-2023-0005', '7e045d62-57a1-43e1-9d80-1ef1de927f76', '2026-05-16 19:03:30', NULL, 'READY', 'PARTIALLY_PAID', '12000.00', '0.00', '600.00', '12600.00', '6000.00', '6600.00', 'INV-2023-0005', '{"items": [{"tax": 600, "discount": 0, "quantity": 60, "lineTotal": 12600, "unitPrice": 200, "productName": "Office Partitions"}], "notes": "Items ready for dispatch.", "totals": {"tax": 600, "total": 12600, "discount": 0, "subtotal": 12000}, "customer": {"name": "Initech", "phone": "555-0106", "address": "4120 Freidrich Lane, Austin, TX 78744"}}', 'في انتظار جدولة التسليم النهائي.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-16 19:03:30', '2026-05-17 19:03:30'),
('98b76be0-ca73-46e2-a57c-5079ce14d9ae', 'SO-2023-0002', 'a06ae9fd-21e8-491a-ac1e-a7fa5a4dc598', '2026-04-26 19:03:30', '2026-05-06 19:03:30', 'DELIVERED', 'PARTIALLY_PAID', '85000.00', '2000.00', '4150.00', '87150.00', '40000.00', '47150.00', 'INV-2023-0002', '{"items": [{"tax": 2450, "discount": 1000, "quantity": 10, "lineTotal": 51450, "unitPrice": 5000, "productName": "Heavy Duty Compressor"}, {"tax": 1700, "discount": 1000, "quantity": 700, "lineTotal": 35700, "unitPrice": 50, "productName": "Steel Brackets Large"}], "notes": "Net 30 terms apply to remaining balance.", "totals": {"tax": 4150, "total": 87150, "discount": 2000, "subtotal": 85000}, "customer": {"name": "Wayne Enterprises", "phone": "555-0102", "address": "1007 Mountain Drive, Gotham City, NJ 07001"}}', 'تم التسليم إلى مستودع غوثام الرئيسي. في انتظار الدفع النهائي.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-04-26 19:03:30', '2026-04-27 19:03:30'),
('9feda432-ce78-4cf3-a301-9de438623981', 'SO-2023-0006', '90df692f-5192-40f6-8ce9-68696bf3ab25', '2026-05-21 19:03:30', NULL, 'CONFIRMED', 'PARTIALLY_PAID', '25000.00', '1000.00', '1200.00', '25200.00', '10000.00', '15200.00', 'INV-2023-0006', '{"items": [{"tax": 1200, "discount": 1000, "quantity": 50, "lineTotal": 25200, "unitPrice": 500, "productName": "Sensor Arrays"}], "notes": "Order confirmed, awaiting production slot.", "totals": {"tax": 1200, "total": 25200, "discount": 1000, "subtotal": 25000}, "customer": {"name": "Massive Dynamic", "phone": "555-0107", "address": "655 Madison Ave, New York, NY 10065"}}', 'تم استلام الدفعة المقدمة.', '49ce199d-cb8c-4c29-89c5-945905b2eba9', '2026-05-21 19:03:30', '2026-05-22 19:03:30'),
('a9014aa5-034f-4605-aa90-a9eb363f3fb2', 'SO-2023-0001', '485fe435-fed3-4d95-828a-3182535eecef', '2026-04-11 19:03:30', '2026-04-16 19:03:30', 'COMPLETED', 'FULLY_PAID', '15000.00', '500.00', '725.00', '15225.00', '15225.00', '0.00', 'INV-2023-0001', '{"items": [{"tax": 500, "discount": 0, "quantity": 100, "lineTotal": 10500, "unitPrice": 100, "productName": "Industrial Widget A"}, {"tax": 225, "discount": 500, "quantity": 50, "lineTotal": 4725, "unitPrice": 100, "productName": "Premium Bolt Pack"}], "notes": "Initial large bulk order. Processed successfully.", "totals": {"tax": 725, "total": 15225, "discount": 500, "subtotal": 15000}, "customer": {"name": "Acme Corporation", "phone": "555-0101", "address": "123 Industrial Way, Springfield, IL 62701"}}', 'تم التسليم في الوقت المحدد، وتمت التسوية بالكامل.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-04-11 19:03:30', '2026-04-12 19:03:30'),
('c8c3481a-bbb6-47b3-ac8d-bfd8398059fb', 'SO-1779823508764', '485fe435-fed3-4d95-828a-3182535eecef', '2026-05-26 00:00:00', NULL, 'CONFIRMED', 'UNPAID', '8500.00', '0.00', '0.00', '8500.00', '0.00', '8500.00', NULL, '{"items": [{"tax": 0, "discount": 0, "quantity": 1, "lineTotal": 8500, "unitPrice": 8500, "productName": "Heavy Duty Gearbox Assembly"}], "notes": "", "totals": {"tax": 0, "total": 8500, "discount": 0, "subtotal": 8500}, "customer": {"name": "Acme Corporation", "phone": "555-0101", "address": "123 Industrial Way, Springfield, IL 62701"}}', '', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-26 19:25:08', '2026-05-26 19:25:20'),
('f51146ca-42c7-4e09-8114-59988d09a30b', 'SO-2023-0008', 'be45b926-46f8-4c18-8a60-8a71cab1e70b', '2026-05-25 19:03:30', NULL, 'DRAFT', 'UNPAID', '5000.00', '0.00', '250.00', '5250.00', '0.00', '5250.00', NULL, 'null', 'مسودة طلب، في انتظار تأكيد البند النهائي من العميل.', 'cc266535-e5a4-4db9-b59b-5028b1eba193', '2026-05-25 19:03:30', '2026-05-26 19:03:30'),
('fe151ae8-dbdd-468b-9b45-5f5fb8f25107', 'SO-2023-0007', '485fe435-fed3-4d95-828a-3182535eecef', '2026-05-24 19:03:30', NULL, 'PENDING', 'UNPAID', '8000.00', '0.00', '400.00', '8400.00', '0.00', '8400.00', 'INV-2023-0007', '{"items": [{"tax": 400, "discount": 0, "quantity": 40, "lineTotal": 8400, "unitPrice": 200, "productName": "Standard Lubricant Drums"}], "notes": "Pending review.", "totals": {"tax": 400, "total": 8400, "discount": 0, "subtotal": 8000}, "customer": {"name": "Acme Corporation", "phone": "555-0101", "address": "123 Industrial Way, Springfield, IL 62701"}}', 'طلب جديد مقدم من شركة أكمي.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-24 19:03:30', '2026-05-25 19:03:30');

-- Table structure for `shift`
DROP TABLE IF EXISTS `shift`;
CREATE TABLE `shift` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `startTime` varchar(5) COLLATE utf8mb4_unicode_ci NOT NULL,
  `endTime` varchar(5) COLLATE utf8mb4_unicode_ci NOT NULL,
  `workingHours` decimal(4,2) NOT NULL,
  `lateGraceMinutes` int NOT NULL DEFAULT '0',
  `earlyLeaveMinutes` int NOT NULL DEFAULT '0',
  `isDefault` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `shift_code_key` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `shift`
INSERT INTO `shift` (`id`, `name`, `code`, `startTime`, `endTime`, `workingHours`, `lateGraceMinutes`, `earlyLeaveMinutes`, `isDefault`, `createdAt`, `updatedAt`) VALUES
('0fcf5249-3560-4b6b-84ec-abbef83478e2', 'Night Shift - Core', 'SHIFT-NIGHT-01', '00:00', '08:00', '8.00', 5, 0, 0, '2026-04-11 19:03:30', '2026-04-11 19:03:30'),
('d26eecbd-0659-44f3-808c-a2b80b59e3e5', 'Part-time Shift - Flexible', 'SHIFT-PT-FLEX', '10:00', '14:00', '4.00', 20, 15, 0, '2026-03-27 19:03:30', '2026-03-27 19:03:30'),
('d73bebd6-524a-49d3-bd8c-98c7c5485d5c', 'Morning Shift - Regular', 'SHIFT-MORNING-01', '08:00', '16:00', '8.00', 15, 0, 1, '2026-05-06 19:03:30', '2026-05-06 19:03:30'),
('ffa08c87-c204-4bb4-ac0a-88c1f917e677', 'Evening Shift - Regular', 'SHIFT-EVENING-01', '16:00', '00:00', '8.00', 10, 5, 0, '2026-05-11 19:03:30', '2026-05-11 19:03:30');

-- Table structure for `supplier`
DROP TABLE IF EXISTS `supplier`;
CREATE TABLE `supplier` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `materialTypes` json DEFAULT NULL,
  `paymentTerms` text COLLATE utf8mb4_unicode_ci,
  `outstandingBalance` decimal(14,2) NOT NULL DEFAULT '0.00',
  `status` enum('ACTIVE','INACTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `performanceMetrics` json DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `supplier_supplierCode_key` (`supplierCode`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `supplier`
INSERT INTO `supplier` (`id`, `supplierCode`, `name`, `phone`, `email`, `address`, `materialTypes`, `paymentTerms`, `outstandingBalance`, `status`, `notes`, `performanceMetrics`, `createdAt`, `updatedAt`) VALUES
('22d836df-754d-4e08-9bf6-6e48cc2fb6d2', 'SUP-1003', 'مكونات كوانتوم للإلكترونيات', '1-555-010-0033', 'orders@quantumelec.com', '789 طريق مجمع التكنولوجيا، سان خوسيه، كاليفورنيا 95112', '["Circuit Boards", "Microchips", "Resistors"]', 'مستحق عند الاستلام', '42900.75', 'ACTIVE', 'مورد حيوي للوحات التحكم في الآلات. مطلوب شروط دفع صارمة.', '{"returnRate": 0.005, "averageLeadTimeDays": 3, "deliveryReliability": 0.99}', '2023-09-16 00:00:00', '2026-05-26 19:03:31'),
('2bca3fe6-0f5e-486c-9076-482e9c673c23', 'SUP-1005', 'برايم للمثبتات والأدوات المعدنية', '1-555-010-0055', 'support@primehardware.com', '654 المنطقة الصناعية، ديترويت، ميشيغان 48201', '["Screws", "Bolts", "Nuts", "Washers"]', 'صافي 30 يوماً', '1950.75', 'ACTIVE', 'مورد ثانوي لأجزاء التجميع الميكانيكي. معايير جودة عالية.', '{"returnRate": 0.015, "averageLeadTimeDays": 10, "deliveryReliability": 0.92}', '2023-10-31 00:00:00', '2026-05-26 19:03:31'),
('9c24ea13-185e-44bd-822f-61bd2686ef90', 'SUP-1006', 'مجموعة نكسس للموارد', '1-555-010-0066', 'procurement@nexusresources.com', '987 طريق سلاسل الإمداد، دنفر، كولورادو 80202', '["Copper Wire", "Electrical Cables"]', 'دفع مسبق', '8900.25', 'INACTIVE', 'تم تعليق الحساب بسبب مشاكل مستمرة في الجودة وتأخير الشحنات في الفصول الأخيرة.', '{"returnRate": 0.15, "averageLeadTimeDays": 25, "deliveryReliability": 0.65}', '2023-11-10 00:00:00', '2023-11-12 00:00:00'),
('b5bcee20-d261-4844-a992-523da426415a', 'SUP-1001', 'شركة جلوبال ستيل', '1-555-010-0011', 'contact@globalsteel.com', '123 الطريق الصناعي، شيكاغو، إلينوي 60601', '["Steel", "Aluminum", "Iron Sheet"]', 'صافي 30 يوماً', '37500.00', 'ACTIVE', 'المورد الأساسي للمواد الخام المعدنية الثقيلة. جدول تسليم موثوق للغاية.', '{"returnRate": 0.01, "averageLeadTimeDays": 5, "deliveryReliability": 0.98}', '2023-08-07 00:00:00', '2026-05-26 19:03:31'),
('e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', 'SUP-1002', 'أبيكس للبلاستيك والبوليمرات', '1-555-010-0022', 'sales@apexplastics.com', '456 شارع البوليمر، هيوستن، تكساس 77002', '["PET Resin", "PVC Pipes", "Polycarbonate Sheets"]', 'صافي 60 يوماً', '-4500.25', 'ACTIVE', 'يوفر المواد البلاستيكية بالجملة. تأخيرات عرضية خلال مواسم الذروة.', '{"returnRate": 0.04, "averageLeadTimeDays": 14, "deliveryReliability": 0.85}', '2023-08-27 00:00:00', '2026-05-26 19:03:31'),
('f26ad26e-d8ac-4d73-a9b1-530ab2f85356', 'SUP-1004', 'نوفا لحلول التعبئة والتغليف', '1-555-010-0044', 'info@novapackaging.com', '321 ممر التغليف المضلع، أتلانتا، جورجيا 30301', '["Cardboard Boxes", "Bubble Wrap", "Packing Tape"]', 'صافي 15 يوماً', '-1030.00', 'ACTIVE', 'مورد التعبئة والتغليف القياسي. يقدم خصومات على الكميات للطلبات الكبيرة.', '{"returnRate": 0.02, "averageLeadTimeDays": 7, "deliveryReliability": 0.95}', '2023-10-01 00:00:00', '2026-05-26 19:03:31');

-- Table structure for `supplierpayment`
DROP TABLE IF EXISTS `supplierpayment`;
CREATE TABLE `supplierpayment` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `paymentCode` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `purchaseId` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `amount` decimal(14,2) NOT NULL,
  `paymentMethod` enum('CASH','BANK_TRANSFER','CARD','CHEQUE','MOBILE_WALLET','OTHER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paymentDate` datetime(3) NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `supplierpayment_paymentCode_key` (`paymentCode`),
  KEY `supplierpayment_createdById_fkey` (`createdById`),
  KEY `supplierpayment_purchaseId_fkey` (`purchaseId`),
  KEY `supplierpayment_supplierId_fkey` (`supplierId`),
  CONSTRAINT `supplierpayment_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `accountuser` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `supplierpayment_purchaseId_fkey` FOREIGN KEY (`purchaseId`) REFERENCES `materialpurchase` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `supplierpayment_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `supplierpayment`
INSERT INTO `supplierpayment` (`id`, `paymentCode`, `supplierId`, `purchaseId`, `amount`, `paymentMethod`, `reference`, `paymentDate`, `notes`, `createdById`, `createdAt`, `updatedAt`) VALUES
('10a604fb-9d1b-4ecd-87d2-e7611c28ff24', 'SP-2024-02-003', 'b5bcee20-d261-4844-a992-523da426415a', NULL, '2500.50', 'CASH', 'RCPT-CASH-802', '2026-05-16 19:03:31', 'Routine partial settlement of outstanding account balance.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-16 19:03:31', '2026-05-16 19:03:31'),
('4c208d89-ceda-41dd-af47-d8b2c9558eb6', 'SP-2023-12-001', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '81ff8996-cc7c-4d0c-ae06-9fc2644fd446', '1200.00', 'CASH', 'RCPT-CASH-771', '2026-05-09 19:03:31', 'Cash payment for bulk cardboard boxes.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-09 19:03:31', '2026-05-09 19:03:31'),
('78f39ca6-c18b-40f0-85a5-c3447b6ea73d', 'SP-2023-11-001', 'b5bcee20-d261-4844-a992-523da426415a', 'df8f2830-2ee4-4982-a2ce-14193a4f08f8', '5000.00', 'CHEQUE', 'CHQ-100234', '2026-04-17 19:03:31', 'Advance payment for heavy steel plates order.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-04-17 19:03:31', '2026-04-17 19:03:31'),
('86b10e59-7fcc-44b5-bc28-32f98c21164f', 'SP-2024-02-002', '22d836df-754d-4e08-9bf6-6e48cc2fb6d2', 'f6c2dbf7-f347-4009-882e-7aa7f6d3f47c', '11200.00', 'CARD', 'CC-AUTH-44556', '2026-05-25 19:03:31', 'Immediate card payment to expedite specialized circuit boards shipping.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-25 19:03:31', '2026-05-25 19:03:31'),
('a09d84d5-4652-4828-838e-081ae4503312', 'SP-2023-10-001', 'f26ad26e-d8ac-4d73-a9b1-530ab2f85356', '0321b2e5-80ad-4b32-af00-779824769517', '400.00', 'BANK_TRANSFER', 'TRX-BNK-9008123', '2026-03-30 19:03:31', 'First installment for bubble wrap supply.', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', '2026-03-30 19:03:31', '2026-03-30 19:03:31'),
('abb409a9-e4cc-46c7-9ca7-88fda2a301d0', 'SP-2023-11-002', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', 'e076cc23-037b-4f99-9344-2d82dd76ce71', '4500.50', 'BANK_TRANSFER', 'TRX-BNK-9008456', '2026-04-25 19:03:31', 'Full payment for urgent PVC pipes order.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-04-25 19:03:31', '2026-04-25 19:03:31'),
('c2ce32c9-dd30-4cb2-9fb0-10109b07f868', 'SP-2024-02-001', 'e7fa0ca3-6b9a-4a9c-b9d7-99cd96ce848d', 'e1cff083-b757-49ef-ac53-fc91779d0b9a', '3400.00', 'OTHER', 'LC-889922', '2026-05-23 19:03:31', 'Partial payment for Polycarbonate sheets via letter of credit.', '38f87de9-c207-47bc-b4f8-f097881fd553', '2026-05-23 19:03:31', '2026-05-23 19:03:31'),
('f09cd795-c599-4669-8e92-b5e95a64f23b', 'SP-2024-01-001', '2bca3fe6-0f5e-486c-9076-482e9c673c23', '85641a32-287e-4b02-ba02-480c67214cdc', '1600.00', 'BANK_TRANSFER', 'TRX-BNK-9008777', '2026-05-13 19:03:31', 'Half payment upfront for screws and bolts.', '181d4534-8452-4e9f-9c44-5c989e114c9f', '2026-05-13 19:03:31', '2026-05-13 19:03:31');

-- Table structure for `systemsetting`
DROP TABLE IF EXISTS `systemsetting`;
CREATE TABLE `systemsetting` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `settingKey` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `settingValue` json NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `systemsetting_settingKey_key` (`settingKey`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `systemsetting`
INSERT INTO `systemsetting` (`id`, `settingKey`, `settingValue`, `description`, `createdAt`, `updatedAt`) VALUES
('5989928e-80c7-4e36-b880-ee22b06d97c2', 'ATTENDANCE_CONFIG', '{"type": "object", "value": {"checkInTime": "08:00", "checkOutTime": "17:00", "gracePeriodMinutes": 15, "workingHoursPerDay": 8}}', 'Global attendance rules, grace periods, and standard working hours for employees.', '2026-02-05 19:03:30', '2026-05-21 19:03:30'),
('8336ad99-1caf-42e8-b377-94afada609db', 'NOTIFICATION_PREFERENCES', '{"type": "object", "value": {"enableSMS": false, "enableEmail": true, "enablePushAlerts": true, "lowStockThreshold": 50}}', 'Global notification toggles and alert thresholds for inventory and system events.', '2026-02-25 19:03:30', '2026-04-11 19:03:30'),
('a0777b9c-7849-4b80-ae45-f9981156939f', 'SYSTEM_LANGUAGE', '{"type": "string", "value": "en-US"}', 'Default system language for the ERP platform interface and reports.', '2026-01-26 19:03:30', '2026-05-11 19:03:30'),
('a4f7e323-1d28-461f-b476-96c00944b7a0', 'SECURITY_POLICY', '{"type": "object", "value": {"passwordMinLength": 12, "requireSpecialChar": true, "sessionTimeoutMinutes": 30, "maxFailedLoginAttempts": 5}}', 'Global security guidelines, password complexity rules, and session timeouts.', '2026-03-07 19:03:30', '2026-03-27 19:03:30');

-- Table structure for `usersession`
DROP TABLE IF EXISTS `usersession`;
CREATE TABLE `usersession` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refreshToken` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deviceInfo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ipAddress` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lastActivityAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `expiresAt` datetime(3) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `usersession_token_key` (`token`),
  UNIQUE KEY `usersession_refreshToken_key` (`refreshToken`),
  KEY `usersession_userId_fkey` (`userId`),
  CONSTRAINT `usersession_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `accountuser` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data for table `usersession`
INSERT INTO `usersession` (`id`, `userId`, `token`, `refreshToken`, `deviceInfo`, `ipAddress`, `lastActivityAt`, `expiresAt`, `createdAt`) VALUES
('00867410-a245-492e-a0ac-87e75b27bcc2', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg1MTAsImV4cCI6MTc4MDA1NDkxMH0.Kn3BImk-u5W5AB8YBLaG6yu8v6ys5qxOEvwA1K7j45Y', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg1MTAsImV4cCI6MTc4MDU3MzMxMH0.P8oKPcpxN-u8shM_P6IWCm9BojPDJikeZqBpEFiI_m0', NULL, NULL, '2026-05-28 11:41:50', '2026-06-04 11:41:50', '2026-05-28 11:41:50'),
('1792fb82-47d5-4759-8ac9-f492647e0449', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ2MDIsImV4cCI6MTc3OTkxMTAwMn0.tF_ivY7LAZc3C4X_GE_enJAjMbVvWEWDGn5cbdSGmqA', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ2MDIsImV4cCI6MTc4MDQyOTQwMn0.iJe4y6V9z0UMWmw3Xl3RfD3UlaoDkkfs7M_3wzfay1s', NULL, NULL, '2026-05-26 19:43:22', '2026-06-02 19:43:22', '2026-05-26 19:43:22'),
('182578bb-c489-42b7-9394-15011e760737', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njc0OTQsImV4cCI6MTc4MDA1Mzg5NH0.89A_jM-8fsslFSPUXezhkdUVU2wASWljop4PHWZrMU8', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njc0OTQsImV4cCI6MTc4MDU3MjI5NH0.b5t_CPsNhEz1TNch9lYE1WgUBrSvtqwXbvY8h7ZkPoQ', NULL, NULL, '2026-05-28 11:24:54', '2026-06-04 11:24:54', '2026-05-28 11:24:54'),
('1e43a8c6-a804-45c2-967d-63861621b4c6', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5MTk5MjMsImV4cCI6MTc4MDAwNjMyM30.SxlG_cy9fZsQ5EFdbS2OoSC7R6VeNvPEWsT_nk43EEA', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5MTk5MjMsImV4cCI6MTc4MDUyNDcyM30.polIkUKvWo-RjdvNzYoCdwmTePuRlEDcsGbVeFPHp6M', NULL, NULL, '2026-05-27 22:12:03', '2026-06-03 22:12:03', '2026-05-27 22:12:03'),
('20da2fac-dc34-453d-ace4-f7157b525c6b', '181d4534-8452-4e9f-9c44-5c989e114c9f', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIxODFkNDUzNC04NDUyLTRlOWYtOWM0NC01Yzk4OWUxMTRjOWYiLCJyb2xlIjoiSU5WRU5UT1JZX01BTkFHRVIiLCJpYXQiOjE3Nzk5NzM0MTEsImV4cCI6MTc4MDU3ODIxMX0.C4IZydWgZO2XK6BtoWHX-Vwwto6233JKrMocDcv661M', NULL, NULL, NULL, '2026-05-28 13:03:31', '2026-06-04 13:03:31', '2026-05-28 13:03:31'),
('236422b3-3338-4be7-933b-aca9ffa2461a', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg1MTYsImV4cCI6MTc4MDA1NDkxNn0.sjwYcyz3VWHYajh-f2ExLAMo_zmz-yvvU1DWr6Sv5PU', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg1MTYsImV4cCI6MTc4MDU3MzMxNn0.kzvdA9xN4LNxr1V-ONbYgkF6o2ar_hN4W8Ztp4vbFH0', NULL, NULL, '2026-05-28 11:41:56', '2026-06-04 11:41:56', '2026-05-28 11:41:56'),
('282c2ba4-336c-4713-b534-d51b7b8b2ecf', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'tok_emp_001_qrs345', 'rt_emp_001_jkl555', 'Chrome 120 on Windows 11', '192.168.1.105', '2026-05-11 19:03:30', '2026-05-21 19:03:30', '2026-04-21 19:03:30'),
('2870b120-0ea0-4697-a8f6-934f17058dd2', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', 'tok_im1_003_opq789', 'rt_im1_003_lmn776', 'Warehouse Scanner App v1.4', '10.0.2.16', '2026-05-25 19:03:30', '2026-06-21 19:03:30', '2026-05-22 19:03:30'),
('34f2d4ce-1d7a-4fd9-a29d-cb68eccd8d22', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'tok_sales_004_vwx234', 'rt_sales_004_cde876', 'Khader ERP Mobile App v2.1', '203.0.113.44', '2026-05-26 19:03:30', '2026-06-24 19:03:30', '2026-05-25 19:03:30'),
('37aa35e3-c410-4410-8be9-079577cbcb64', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNjgsImV4cCI6MTc3OTkwOTY2OH0.Cs-1QzFodgrAaB8yGS9ZoCsksTQeFkvDNJML6fh8zc4', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNjgsImV4cCI6MTc4MDQyODA2OH0.oAF600uLHPPtf-bYOZBJg9HDDjAeFHRHXW1ljMFZW9Q', NULL, NULL, '2026-05-26 19:21:08', '2026-06-02 19:21:08', '2026-05-26 19:21:08'),
('37c5d025-c91a-4fb6-8bad-88b9ba8d6b3a', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5MTk4NzYsImV4cCI6MTc4MDAwNjI3Nn0.jIWLWLE_np7J7RBEYJivjcTC7qdcp9yF6R73NThAisg', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5MTk4NzYsImV4cCI6MTc4MDUyNDY3Nn0.URuvGcUjX4ulZvsEuNNsHwUUOlRjCtg3bLjdASTDbrU', NULL, NULL, '2026-05-27 22:11:16', '2026-06-03 22:11:16', '2026-05-27 22:11:16'),
('3ceac023-e082-494f-9706-d96b9591bf7b', '3fd9899e-68ae-432f-a80e-45c8d60a48dd', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIzZmQ5ODk5ZS02OGFlLTQzMmYtYTgwZS00NWM4ZDYwYTQ4ZGQiLCJyb2xlIjoiSFJfTUFOQUdFUiIsImlhdCI6MTc3OTk3MzQ3OCwiZXhwIjoxNzgwNTc4Mjc4fQ.6lFfbYnIOuRiXVvV0qDQm0nwmETV7C5vBkJU3t7EQ2U', NULL, NULL, NULL, '2026-05-28 13:04:38', '2026-06-04 13:04:38', '2026-05-28 13:04:38'),
('3f3a7c04-024a-4c93-babe-790d9c50beb2', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'tok_sales_003_stu901', 'rt_sales_003_fgh109', 'Safari 16 on iPadOS', '10.0.1.22', '2026-05-23 19:03:30', '2026-06-19 19:03:30', '2026-05-20 19:03:30'),
('45018e9d-482c-4573-a743-aefd77409aee', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'tok_eo_004_stu789', 'rt_eo_004_hij766', 'Khader ERP Mobile App v2.1', '192.168.3.44', '2026-05-26 19:03:30', '2026-06-24 19:03:30', '2026-05-25 19:03:30'),
('4f46d938-8ae9-4e89-b656-1535ffdfa443', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'tok_es_003_ghi567', 'rt_es_003_tuv110', 'Khader ERP Mobile App v2.1', '203.0.113.111', '2026-05-25 19:03:30', '2026-06-22 19:03:30', '2026-05-23 19:03:30'),
('5030e209-dcfb-4d40-a50e-bb4652859e39', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'tok_sales_001_mno345', 'rt_sales_001_lmn765', 'Edge 118 on Windows 10', '192.168.2.55', '2026-05-16 19:03:30', '2026-05-16 19:03:30', '2026-04-16 19:03:30'),
('52be5f70-a589-44eb-afd5-0acb7d4bf09e', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', 'tok_im1_002_lmn456', 'rt_im1_002_opq887', 'Chrome 119 on Windows 10', '192.168.2.66', '2026-05-11 19:03:30', '2026-06-07 19:03:30', '2026-05-08 19:03:30'),
('56d89914-5659-40b9-9c74-5c5d5d51bad8', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5NzI2MDgsImV4cCI6MTc4MDA1OTAwOH0.8sClX-kZUh6LnNDAGMB1ITHseDSVPB-CIesZUmVU7J0', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5NzI2MDgsImV4cCI6MTc4MDU3NzQwOH0.x55YgGh7zzc5Pbm0C9K6TjctcD5lrW402G_BqxNv6Tg', NULL, NULL, '2026-05-28 12:50:08', '2026-06-04 12:50:08', '2026-05-28 12:50:08'),
('576383b6-ca03-4d94-8afb-3a8cac37c48f', '6d10392d-309f-442b-9dba-6fe7840da5f7', 'tok_hm1_003_xyz678', 'rt_hm1_003_cde443', 'Safari 17 on iOS 17', '10.0.0.70', '2026-05-21 19:03:30', '2026-06-15 19:03:30', '2026-05-16 19:03:30'),
('57672b66-7c28-463c-8750-3cd2aa8c2ff9', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'tok_es_001_abc901', 'rt_es_001_zab332', 'Edge 119 on Windows 10', '192.168.1.109', '2026-05-08 19:03:30', '2026-05-28 19:03:30', '2026-04-28 19:03:30'),
('6946cac9-a138-4095-8a21-ec397d7f6975', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ1NDQsImV4cCI6MTc3OTkxMDk0NH0.r8jpG1U9Q3j7lyAA8c7gD0ruMjxfa-LnFJvhxOaf0J8', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ1NDQsImV4cCI6MTc4MDQyOTM0NH0.0eMMhkcTyhAVF9Sk0dDl5-Wj-cHyvCiudrNtW0mbo-A', NULL, NULL, '2026-05-26 19:42:24', '2026-06-02 19:42:24', '2026-05-26 19:42:24'),
('69561ffb-f09b-482a-b80b-d5a7e04936ab', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg0OTgsImV4cCI6MTc4MDA1NDg5OH0.7_W2Gw2QNUdXjPuxmyq1bDiST3-eJWbCslFjYizpDxo', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg0OTgsImV4cCI6MTc4MDU3MzI5OH0.QHy0Anzbu1EDSABMnNkMK95ly-LcXXwOCHmuwF-JoKo', NULL, NULL, '2026-05-28 11:41:38', '2026-06-04 11:41:38', '2026-05-28 11:41:38'),
('69aea878-6e55-46be-870c-e9de0a843b8e', '49ce199d-cb8c-4c29-89c5-945905b2eba9', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiI0OWNlMTk5ZC1jYjhjLTRjMjktODljNS05NDU5MDViMmViYTkiLCJyb2xlIjoiU0FMRVNfTUFOQUdFUiIsImlhdCI6MTc3OTk3MzU2MiwiZXhwIjoxNzgwNTc4MzYyfQ.MvbASuieuyfNBuBg5S6hBGDP1m5Qpx6W9EUapWGy2P8', NULL, NULL, NULL, '2026-05-28 13:06:02', '2026-06-04 13:06:02', '2026-05-28 13:06:02'),
('6aca8e07-33ff-4358-90e8-e1cef1d0ab7c', 'd2d90f7d-d41b-4cd8-98ab-fd2060e341f5', 'tok_es_002_def234', 'rt_es_002_wxy221', 'Chrome 120 on Windows 11', '192.168.2.77', '2026-05-20 19:03:30', '2026-06-11 19:03:30', '2026-05-12 19:03:30'),
('6e009187-d420-40c4-a3ac-d1ca6e3a5138', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'tok_emp_003_wxy901', 'rt_emp_003_def333', 'Safari 17 on iOS 17', '203.0.113.88', '2026-05-25 19:03:30', '2026-06-23 19:03:30', '2026-05-24 19:03:30'),
('72ed8ee7-685f-4a62-b711-7b0991cf37ce', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMzMzEsImV4cCI6MTc3OTkwOTczMX0.ZAezT6KA4ql8hpgNORh-JGBgWJDmcGhdDtvHyy3wbNY', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMzMzEsImV4cCI6MTc4MDQyODEzMX0.P1h77FpQxH7bZr7XDqQgdW9drIKOCHobwzH0x-M7ie0', NULL, NULL, '2026-05-26 19:22:11', '2026-06-02 19:22:11', '2026-05-26 19:22:11'),
('735d4e85-1531-4cd2-87f9-b8a4fad53dce', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNTYsImV4cCI6MTc3OTkwOTY1Nn0.9_AK0M07IaYRPW_XUNAXNZ6RTjNdw-x8o1t7j66-3jE', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNTYsImV4cCI6MTc4MDQyODA1Nn0.yDFdG6-iRzJ_JHfE0DZwHLPqBAhCBz7BfVbgm-IjPeY', NULL, NULL, '2026-05-26 19:20:56', '2026-06-02 19:20:56', '2026-05-26 19:20:56'),
('75468f43-282a-4048-85a9-2eda3cc23669', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg2MjEsImV4cCI6MTc4MDA1NTAyMX0.t4g0J9wvDka6-aGf2uuDhtnBom8YCc7r1-doMJfzfMo', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njg2MjEsImV4cCI6MTc4MDU3MzQyMX0.eet9CGtlUlU1gwWqHedcW79BOrTarYaIfrfqUaWqmeg', NULL, NULL, '2026-05-28 11:43:41', '2026-06-04 11:43:41', '2026-05-28 11:43:41'),
('776eb3c8-016a-40a4-abd1-e04e339fa88a', '38f87de9-c207-47bc-b4f8-f097881fd553', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIzOGY4N2RlOS1jMjA3LTQ3YmMtYjRmOC1mMDk3ODgxZmQ1NTMiLCJyb2xlIjoiQURNSU4iLCJpYXQiOjE3Nzk5NzM3MzYsImV4cCI6MTc4MDU3ODUzNn0.63612uNLfVw8-h9ElZeUYE8D6yer2eqSIKk6jg2w1k4', NULL, NULL, NULL, '2026-05-28 13:08:56', '2026-06-04 13:08:56', '2026-05-28 13:08:56'),
('795e3c88-d857-4f92-a6ce-31954d7f0240', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njc3MDksImV4cCI6MTc4MDA1NDEwOX0.XKt-N9fADyVvJwZMirJl7O5Ns-NLgfKsxCEwymmVnVY', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk5Njc3MDksImV4cCI6MTc4MDU3MjUwOX0.x1a6Bgfpzz9r5r9PVdl8mygNcW4tD_SDprqXAZjYx9E', NULL, NULL, '2026-05-28 11:28:29', '2026-06-04 11:28:29', '2026-05-28 11:28:29'),
('83648122-6692-463f-aa51-e47be356a793', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'tok_eo_002_mno123', 'rt_eo_002_nop988', 'Chrome 119 on Windows 10', '10.0.1.33', '2026-05-18 19:03:30', '2026-06-09 19:03:30', '2026-05-10 19:03:30'),
('86ac1471-070f-4460-99de-8fdc06a07dee', 'e1eb29ca-9032-4880-bc9a-23b3fc22e349', 'tok_im1_001_ijk123', 'rt_im1_001_rst998', 'Safari 16 on macOS 12', '192.168.1.107', '2026-05-01 19:03:30', '2026-05-11 19:03:30', '2026-04-11 19:03:30'),
('88c425e4-75b9-4bf9-acd8-29e8963e5a06', '6d10392d-309f-442b-9dba-6fe7840da5f7', 'tok_hm1_001_rst012', 'rt_hm1_001_ijk665', 'Chrome 120 on Windows 11', '192.168.1.108', '2026-03-27 19:03:30', '2026-04-06 19:03:30', '2026-03-07 19:03:30'),
('a540808d-03ef-49bf-ae14-c35886ffb560', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ1NjAsImV4cCI6MTc3OTkxMDk2MH0.DSl4UpMk7OcJdc87girwZOYlbJBzfn7mXFKhlV9b10w', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjQ1NjAsImV4cCI6MTc4MDQyOTM2MH0.WCxq9IpPY2mi6sctF9Mlm-N-cddL3mjgSjv3Fl7ZsaE', NULL, NULL, '2026-05-26 19:42:40', '2026-06-02 19:42:40', '2026-05-26 19:42:40'),
('a9438647-b346-468b-9484-a889f344ea3d', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNTgsImV4cCI6MTc3OTkwOTY1OH0.CBIOQ0c5S-ogwcpKR-xVhyFLhQzKXkOoaSS05jJd_c8', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjMyNTgsImV4cCI6MTc4MDQyODA1OH0.PMRMwpr-LnIzj0Gm0MEy_DVOSzSZsLXsA19yVaAa7wI', NULL, NULL, '2026-05-26 19:20:58', '2026-06-02 19:20:58', '2026-05-26 19:20:58'),
('c448b8a1-ebec-4e64-b93b-13c5b3fb0bb1', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'tok_emp_002_tuv678', 'rt_emp_002_ghi444', 'Khader ERP Mobile App v2.1', '10.0.3.11', '2026-05-23 19:03:30', '2026-06-10 19:03:30', '2026-05-11 19:03:30'),
('d8de0706-f2d6-4495-ab88-c647d93b0339', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'tok_eo_001_jkl890', 'rt_eo_001_qrs099', 'Safari 16 on macOS 12', '192.168.1.110', '2026-05-04 19:03:30', '2026-05-23 19:03:30', '2026-04-23 19:03:30'),
('daaa8188-3c81-4913-a018-f0adc5bd9af1', 'bc09dc86-15e4-4377-bf1a-2dae9ae43545', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjUxNzYsImV4cCI6MTc3OTkxMTU3Nn0.yIC3jg0GIb9mL7VU2sg7gmbfZbcZ8WnK5sXigesSawU', 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiJiYzA5ZGM4Ni0xNWU0LTQzNzctYmYxYS0yZGFlOWFlNDM1NDUiLCJyb2xlIjoiRU1QTE9ZRUUiLCJpYXQiOjE3Nzk4MjUxNzYsImV4cCI6MTc4MDQyOTk3Nn0.KhK0FZWG4B9D2t2Z8NN-gQ6g9B93nlNGg6nM-vhJgNc', NULL, NULL, '2026-05-26 19:52:56', '2026-06-02 19:52:56', '2026-05-26 19:52:56'),
('dfa715a9-507c-4186-b761-06d10ea117f4', 'cc266535-e5a4-4db9-b59b-5028b1eba193', 'tok_sales_002_pqr678', 'rt_sales_002_ijk432', 'Chrome 120 on Windows 11', '192.168.1.102', '2026-05-21 19:03:30', '2026-06-13 19:03:30', '2026-05-14 19:03:30'),
('e97b8fba-c330-4220-a9b3-ea7d3b95fb58', 'f7d2bdcb-531b-40ef-8166-3b24f00349c0', 'tok_eo_003_pqr456', 'rt_eo_003_klm877', 'Edge 120 on Windows 11', '172.16.2.55', '2026-05-24 19:03:30', '2026-06-20 19:03:30', '2026-05-21 19:03:30'),
('f4277605-14ae-416d-894f-7d169e2bfee7', '6d10392d-309f-442b-9dba-6fe7840da5f7', 'tok_hm1_002_uvw345', 'rt_hm1_002_fgh554', 'Firefox 120 on Windows 11', '192.168.1.108', '2026-04-16 19:03:30', '2026-05-14 19:03:30', '2026-04-14 19:03:30');

SET FOREIGN_KEY_CHECKS = 1;
