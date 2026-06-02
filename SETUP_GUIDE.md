# Khader ERP System - Setup & Deployment Guide

## Overview

This is a comprehensive ERP system built with Next.js, Prisma, and Express. It includes modules for:
- User Management with Role-Based Access Control (RBAC)
- Employee Management
- Attendance Tracking with QR codes
- Inventory Management
- Order Management
- Payroll & HR Management
- Customer & Supplier Management

## Test Credentials

### Frontend Users
- **Employee**: `emp_mohammed` / `Pass1234`

### Backend Admin Users
- **Admin**: `admin_ahmed` / `Pass1234`
- **Sales Manager**: `sales_manager_1` / `Pass1234`
- **Inventory Manager**: `inv_diana` / `Pass1234`
- **HR Manager**: `hr_amina` / `Pass1234`

## Fixing the Prisma Engine Error

The error "libquery_engine-debian-openssl-3.0.x.so.node is not a valid Win32 application" occurs because:
- The project was built on Linux/macOS
- Windows requires different Prisma engine binaries
- The engine path needs to be regenerated for your platform

### Solution

#### Step 1: Regenerate Prisma Client

Run this command to download the correct Prisma engine for your platform:

```bash
npx prisma generate
```

This will:
- Detect your operating system (Windows/macOS/Linux)
- Download the correct engine binary
- Update the `prisma-generated/client` directory

#### Step 2: Update Environment Variables

Edit `.env.local` and ensure the database URL is correct:

```env
DATABASE_URL="mysql://root:pzprod@database-prod-lts.cluster-c7wk8uc6itjv.us-west-2.rds.amazonaws.com:3306/proj_d3ba611b_snap_20260528_113130_435"
```

#### Step 3: Install Dependencies

```bash
pnpm install
```

#### Step 4: Run Development Server

```bash
pnpm run dev
```

The application will start on `http://localhost:3000`

## Deployment to cPanel

### Prerequisites
- cPanel hosting with Node.js support
- MySQL database access
- SSH access to your hosting

### Step 1: Build the Application

```bash
pnpm run build:server
pnpm run build
```

This creates:
- Frontend build in `.next/`
- Backend build in `dist/`

### Step 2: Prepare for cPanel

1. Create a `.htaccess` file in the public directory:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

2. Create a `server.js` entry point:

```javascript
require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, '.next/static')));
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', require('./dist/index.js'));

// Fallback to Next.js
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '.next/server/app.js'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Step 3: Upload to cPanel

1. Connect via SSH or File Manager
2. Upload the entire project to your domain directory
3. Run `pnpm install --prod` to install production dependencies
4. Set up environment variables in `.env.local`
5. Run `pnpm run build:server && pnpm run build`

### Step 4: Configure cPanel Node.js App

1. Go to cPanel > Node.js Selector
2. Create a new Node.js application
3. Set Application root to your project directory
4. Set Application startup file to `server.js`
5. Set Application URL to your domain
6. Click Create

## Database Schema

The system uses the following main tables:

- **AccountUser**: User accounts with roles
- **Employee**: Employee information
- **Attendance**: Attendance records
- **Order**: Customer orders
- **OrderItem**: Items in orders
- **Product**: Inventory products
- **Payroll**: Salary and payment records
- **Customer**: Customer information
- **Supplier**: Supplier information
- **PurchaseOrder**: Purchase orders

## Key Features

### Role-Based Access Control (RBAC)
- **ADMIN**: Full system access
- **SALES_MANAGER**: Order and customer management
- **INVENTORY_MANAGER**: Product and stock management
- **HR_MANAGER**: Employee and payroll management
- **EMPLOYEE**: Limited self-service access

### Attendance System
- QR code generation per employee
- Check-in/Check-out tracking
- Attendance reports
- Late/Early leave tracking

### Payroll Management
- Monthly salary processing
- Deductions and bonuses
- Payment status tracking
- Payroll reports

### Order Management
- Order creation and tracking
- Status workflow (Draft → Pending → Confirmed → In Production → Ready → Delivered → Completed)
- Payment tracking
- Order cancellation

## Troubleshooting

### Issue: "Prisma engine not found"
**Solution**: Run `npx prisma generate` to download the correct engine for your platform

### Issue: "Database connection failed"
**Solution**: 
1. Check DATABASE_URL in `.env.local`
2. Verify database credentials
3. Ensure database is accessible from your network

### Issue: "Port 3000 already in use"
**Solution**: 
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: "Module not found"
**Solution**: Run `pnpm install` to reinstall dependencies

## Development Tips

### Adding New Features
1. Update Prisma schema in `prisma/schema.prisma`
2. Run `npx prisma generate` to update types
3. Create server actions in `server/` directory
4. Update frontend components in `src/` directory

### Database Migrations
```bash
npx prisma migrate dev --name <migration_name>
```

### Seeding Test Data
```bash
npx prisma db seed
```

## Support & Documentation

- **Next.js**: https://nextjs.org/docs
- **Prisma**: https://www.prisma.io/docs
- **Express**: https://expressjs.com/
- **Tailwind CSS**: https://tailwindcss.com/docs

## License

This project is proprietary and confidential.

---

**Last Updated**: May 2026
**Version**: 3.0.0
