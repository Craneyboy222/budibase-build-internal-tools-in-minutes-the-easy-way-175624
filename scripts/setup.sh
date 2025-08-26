#!/bin/bash

# Setup script for the enterprise application

# Install necessary packages
npm install

# Setup environment variables
cp .env.example .env

# Start PostgreSQL container
docker-compose up -d postgres

# Run migrations
npm run migrate

# Seed the database
npm run seed

# Compile the frontend assets
npm run build:frontend

# Start the application in development mode
npm run dev

# Output success message
echo "Setup complete!"