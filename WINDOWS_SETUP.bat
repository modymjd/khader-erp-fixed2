@echo off
echo ========================================
echo Khadr ERP - Windows Setup Script
echo ========================================
echo.
echo Step 1: Install dependencies
call pnpm install
echo.
echo Step 2: Generate Prisma Client for Windows
call pnpm prisma generate
echo.
echo Step 3: Start the application
echo Run: pnpm dev
echo.
echo ========================================
echo Setup Complete!
echo ========================================
pause
