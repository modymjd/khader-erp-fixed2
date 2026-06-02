#!/bin/bash

# Khader ERP System - Deployment Script
# This script prepares the application for cPanel hosting

set -e

echo "=========================================="
echo "Khader ERP System - Deployment Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
fi

echo "✅ pnpm version: $(pnpm --version)"
echo ""

# Step 1: Regenerate Prisma Client
echo "📝 Step 1: Regenerating Prisma Client..."
npx prisma generate
echo "✅ Prisma Client regenerated"
echo ""

# Step 2: Install dependencies
echo "📦 Step 2: Installing dependencies..."
pnpm install
echo "✅ Dependencies installed"
echo ""

# Step 3: Build server
echo "🔨 Step 3: Building server..."
pnpm run build:server
echo "✅ Server built"
echo ""

# Step 4: Build frontend
echo "🔨 Step 4: Building frontend..."
pnpm run build
echo "✅ Frontend built"
echo ""

# Step 5: Create .env.production if it doesn't exist
if [ ! -f .env.production ]; then
    echo "📝 Step 5: Creating .env.production..."
    cp .env.local .env.production
    echo "⚠️  Please update .env.production with your production database URL"
else
    echo "✅ .env.production already exists"
fi
echo ""

# Step 6: Create deployment package
echo "📦 Step 6: Creating deployment package..."
mkdir -p deployment
cp -r .next deployment/
cp -r dist deployment/
cp -r public deployment/
cp -r prisma-generated deployment/
cp .env.production deployment/.env 2>/dev/null || true
cp package.json deployment/
cp pnpm-lock.yaml deployment/
echo "✅ Deployment package created in ./deployment/"
echo ""

# Step 7: Create cPanel startup script
echo "📝 Step 7: Creating cPanel startup script..."
cat > deployment/start.js << 'EOF'
#!/usr/bin/env node

require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', require('./dist/index.js'));

// Serve Next.js static files
app.use('/_next/static', express.static(path.join(__dirname, '.next/static')));

// Fallback to Next.js
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Khader ERP Server running on port ${PORT}`);
});
EOF

chmod +x deployment/start.js
echo "✅ Startup script created"
echo ""

echo "=========================================="
echo "✅ Deployment preparation complete!"
echo "=========================================="
echo ""
echo "📋 Next steps:"
echo "1. Upload the 'deployment' folder to your cPanel hosting"
echo "2. Set up Node.js application in cPanel:"
echo "   - Application root: /path/to/deployment"
echo "   - Application startup file: start.js"
echo "   - Application URL: your-domain.com"
echo "3. Update .env file with your production database URL"
echo "4. Restart the application"
echo ""
echo "🔗 Application will be available at: https://your-domain.com"
echo ""
