# Deploy to Azure Container Instances Example

# Instructions for deploying to Azure Container Instances (ACI)

## Prerequisites
- Azure CLI installed
- Azure subscription
- Docker images pushed to Azure Container Registry

## Step 1: Create Azure Resource Group
az group create --name fullstack-app-rg --location eastus

## Step 2: Create Azure Container Registry
az acr create --resource-group fullstack-app-rg \
  --name fullstackappregistry \
  --sku Basic

## Step 3: Build and Push Images
# Backend
docker build -t fullstack-backend ./backend
docker tag fullstack-backend:latest fullstackappregistry.azurecr.io/fullstack-backend:latest
az acr build --registry fullstackappregistry --image fullstack-backend:latest ./backend

# Frontend
docker build -t fullstack-frontend ./frontend
docker tag fullstack-frontend:latest fullstackappregistry.azurecr.io/fullstack-frontend:latest
az acr build --registry fullstackappregistry --image fullstack-frontend:latest ./frontend

## Step 4: Deploy Backend to Container Instances
az container create \
  --resource-group fullstack-app-rg \
  --name backend-container \
  --image fullstackappregistry.azurecr.io/fullstack-backend:latest \
  --registry-login-server fullstackappregistry.azurecr.io \
  --cpu 1 --memory 1 \
  --environment-variables PORT=5000 NODE_ENV=production \
  --ports 5000

## Step 5: Deploy Frontend to Container Instances
az container create \
  --resource-group fullstack-app-rg \
  --name frontend-container \
  --image fullstackappregistry.azurecr.io/fullstack-frontend:latest \
  --registry-login-server fullstackappregistry.azurecr.io \
  --cpu 1 --memory 1 \
  --environment-variables REACT_APP_API_URL=http://backend-container:5000 \
  --ports 3000

## Step 6: Get Public IPs
az container show --resource-group fullstack-app-rg --name frontend-container --query ipAddress.ip
az container show --resource-group fullstack-app-rg --name backend-container --query ipAddress.ip

## Access your application
- Frontend: http://<frontend-public-ip>:3000
- Backend: http://<backend-public-ip>:5000

## Cleanup
az group delete --resource-group fullstack-app-rg --yes
