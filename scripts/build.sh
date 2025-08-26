#!/bin/bash

# Build script for the enterprise application

# Clean previous builds
rm -rf dist

# Build frontend assets
echo "Building frontend assets..."
npm run build:frontend

# Build backend application
echo "Building backend application..."
npm run build:backend

# Output success message
echo "Build complete!"