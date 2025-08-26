#!/bin/bash

# Deployment script for the enterprise application

# Build the application
echo "Building the application..."
npm run build

# Push Docker images
echo "Pushing Docker images..."
docker-compose build

docker-compose push

# Apply Kubernetes configurations
kubectl apply -f k8s/

# Ensure all pods are running
echo "Waiting for all pods to be up and running..."
kubectl rollout status deployment/my-enterprise-app

# Output success message
echo "Deployment successful!"