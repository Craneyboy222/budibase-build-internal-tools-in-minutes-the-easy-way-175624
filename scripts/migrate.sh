#!/bin/bash

# Database migration script for the enterprise application

# Run migrations using Sequelize CLI
npx sequelize-cli db:migrate

# Output success message
echo "Database migration complete!"