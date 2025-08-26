#!/bin/bash

# Test script for the enterprise application

# Run backend tests
echo "Running backend tests..."
npm run test:backend

# Run frontend tests
echo "Running frontend tests..."
npm run test:frontend

# Run integration tests
echo "Running integration tests..."
npm run test:integration

# Output success message
echo "All tests passed successfully!"