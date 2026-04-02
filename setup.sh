#!/bin/bash

# 🌱 Imbuto Digital AgriTech - Setup Script
# This script will install dependencies and start the development server

echo "🌱 Welcome to Imbuto Digital AgriTech Setup"
echo "============================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo "   This may take a few minutes..."
echo ""
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🚀 Starting development server..."
    echo ""
    echo "   Your website will be available at:"
    echo "   👉 http://localhost:3000"
    echo ""
    echo "   Press Ctrl+C to stop the server"
    echo ""
    npm run dev
else
    echo ""
    echo "❌ Installation failed. Please check the error messages above."
    exit 1
fi
