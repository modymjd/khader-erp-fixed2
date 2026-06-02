# Windows Installation Guide - Khadr ERP

## الخطوات المطلوبة على Windows

### المشكلة الأساسية
الـ Prisma engine الموجود في المشروع مخصص لـ Linux. على Windows يجب توليد engine جديد.

### الحل

**الخطوة الأولى: تثبيت الـ dependencies**
```bash
pnpm install
```

**الخطوة الثانية: توليد الـ Prisma Client لـ Windows** (مهمة جداً)
```bash
pnpm prisma generate
```
هذا الأمر سيولد ملف `query_engine-windows.dll.node` تلقائياً.

**الخطوة الثالثة: تشغيل المشروع**
```bash
pnpm dev
```

---

## Credentials

### Frontend (Employee Portal)
- **URL**: http://localhost:3000
- **Username**: `emp_mohammed` / **Password**: `Pass1234` (EMPLOYEE)

### Backend Admin Panel
- **URL**: http://localhost:3000/backendlogin
- **Admin**: `admin_ahmed` / `Pass1234` (ADMIN)
- **Sales**: `sales_manager_1` / `Pass1234` (SALES_MANAGER)
- **Inventory**: `inv_diana` / `Pass1234` (INVENTORY_MANAGER)
- **HR**: `hr_amina` / `Pass1234` (HR_MANAGER)

---

## تشغيل السيرفر (RPC Backend)
```bash
pnpm dev:backend
```
يشتغل على: http://localhost:3100

## ملاحظات
- تأكد إن MySQL شغال على جهازك
- قم بتحديث ملف `prisma/schema.prisma` بعنوان قاعدة البيانات المحلية إذا احتجت
