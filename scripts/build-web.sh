#!/bin/bash

# Build script for Expo Web deployment to Vercel
# This script prepares the web build for production

echo "🚀 Starting Expo Web Build for Vercel..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf web-build

# Build for web
echo "🔨 Building Expo Web..."
npx expo export:web

# Check if build was successful
if [ -d "web-build" ]; then
    echo "✅ Build successful!"
    echo "📁 Output directory: web-build"
    echo ""
    echo "Next steps:"
    echo "1. Push to GitHub: git push origin main"
    echo "2. Vercel will automatically deploy"
    echo "3. Or deploy manually: vercel --prod"
else
    echo "❌ Build failed!"
    exit 1
fi

