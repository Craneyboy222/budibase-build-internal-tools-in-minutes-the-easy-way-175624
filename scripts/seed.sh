#!/bin/bash

# Database seeding script for the enterprise application

# Seed the database using Sequelize CLI
npx sequelize-cli db:seed:all

# Output success message
echo "Database seeding complete!"