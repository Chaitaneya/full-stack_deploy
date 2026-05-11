# Comprehensive Deployment Guide

## 📋 Table of Contents
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Kubernetes Deployment](#kubernetes-deployment)
4. [Cloud Platform Deployment](#cloud-platform-deployment)
5. [CI/CD Integration](#cicd-integration)
6. [Monitoring & Logging](#monitoring--logging)

---

## Local Development

### Prerequisites
- Node.js 18+ and npm
- Git

### Setup
```bash
# Backend
cd backend
npm install
npm start
# Runs on http://localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### Features
- ✅ Hot reload on file changes
- ✅ Easy debugging in browser DevTools
- ✅ Direct access to backend APIs
- ✅ Simple environment configuration

### Best For
- 🎓 Learning and development
- 🐛 Debugging and testing
- 📝 Writing code and making changes

---

## Docker Deployment

### Prerequisites
- Docker 20.10+
- Docker Compose 1.29+

### Build and Run
```bash
# One command to start everything
docker-compose up --build

# Or use the quick start script
./start.sh          # Linux/Mac
start.bat           # Windows
```

### Advantages
- 🎯 Consistent environment (works same on all machines)
- 📦 Easy deployment to any Docker-compatible platform
- 🔄 Quick to rebuild and redeploy
- 📊 Built-in resource management

### Docker Commands Reference
```bash
# Build services
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild specific service
docker-compose up --build backend

# Execute command in container
docker-compose exec backend npm test

# Scale services
docker-compose up --scale backend=3
```

### Best For
- 🚀 Staging and production deployment
- 📦 Multi-service applications
- 🔧 Testing different configurations
- ☁️ Cloud platform compatibility

---

## Kubernetes Deployment

### Prerequisites
- kubectl installed and configured
- Kubernetes cluster (Minikube, K3s, AWS EKS, Azure AKS, GKE, etc.)
- Container images pushed to registry

### Deploy
```bash
# Create namespace and deploy
kubectl apply -f k8s-manifest.yaml

# View deployments
kubectl get deployments -n fullstack-app

# View services
kubectl get svc -n fullstack-app

# View pods
kubectl get pods -n fullstack-app

# View logs
kubectl logs -f deployment/backend -n fullstack-app

# Port forward
kubectl port-forward svc/frontend 3000:80 -n fullstack-app
kubectl port-forward svc/backend 5000:5000 -n fullstack-app

# Cleanup
kubectl delete namespace fullstack-app
```

### Kubernetes Features Included
- ✅ Health checks (liveness & readiness probes)
- ✅ Resource limits and requests
- ✅ Automatic scaling with replicas
- ✅ Service discovery
- ✅ ConfigMaps for configuration
- ✅ Load balancer for external access

### Scaling
```bash
# Scale backend to 5 replicas
kubectl scale deployment backend --replicas=5 -n fullstack-app

# Auto-scaling (requires metrics-server)
kubectl autoscale deployment backend --min=2 --max=10 -n fullstack-app
```

### Best For
- 🌐 Large-scale production deployments
- 📈 Automatic scaling and healing
- 🔄 Rolling updates and rollbacks
- 🏢 Enterprise environments

---

## Cloud Platform Deployment

### Option 1: Azure Container Instances (ACI)
```bash
# See DEPLOY_AZURE.md for detailed instructions

# Quick summary:
az group create --name fullstack-app-rg --location eastus
az acr create --resource-group fullstack-app-rg --name registry --sku Basic
docker build -t backend ./backend
az acr build --registry registry --image backend:latest ./backend
az container create --resource-group fullstack-app-rg --name backend ...
```

### Option 2: Azure Container Apps
```bash
# Create environment
az containerapp env create -n myenv -g mygroup

# Create backend container app
az containerapp create -n backend -g mygroup \
  --environment myenv \
  --image registry.azurecr.io/backend:latest \
  --target-port 5000 \
  --ingress external \
  --min-replicas 1 --max-replicas 3

# Create frontend container app
az containerapp create -n frontend -g mygroup \
  --environment myenv \
  --image registry.azurecr.io/frontend:latest \
  --target-port 3000 \
  --ingress external \
  --env-vars REACT_APP_API_URL=http://backend
```

### Option 3: AWS ECS
```bash
# Push to ECR
aws ecr create-repository --repository-name backend
docker tag backend:latest [account].dkr.ecr.[region].amazonaws.com/backend:latest
docker push [account].dkr.ecr.[region].amazonaws.com/backend:latest

# Create ECS cluster and task definitions
aws ecs create-cluster --cluster-name fullstack-app
aws ecs register-task-definition --cli-input-json file://backend-task.json
aws ecs create-service --cluster fullstack-app --service-name backend --task-definition backend:1 --desired-count 2
```

### Option 4: Google Cloud Run
```bash
# Build and push image
docker build -t gcr.io/[project]/backend ./backend
docker push gcr.io/[project]/backend

# Deploy
gcloud run deploy backend \
  --image gcr.io/[project]/backend \
  --platform managed \
  --region us-central1 \
  --port 5000 \
  --set-env-vars FRONTEND_URL=https://frontend-domain
```

### Best For
- ☁️ Managed services (no infrastructure management)
- 💰 Pay-per-use pricing
- 🚀 Quick deployment
- 🌍 Global distribution

---

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build backend
        run: docker build -t backend ./backend
      
      - name: Push to registry
        run: docker push backend:latest
      
      - name: Deploy to production
        run: kubectl set image deployment/backend backend=backend:latest
```

### GitLab CI Example
```yaml
stages:
  - build
  - push
  - deploy

build_backend:
  stage: build
  script:
    - docker build -t backend ./backend

push_backend:
  stage: push
  script:
    - docker tag backend registry.gitlab.com/project/backend:latest
    - docker push registry.gitlab.com/project/backend:latest

deploy_prod:
  stage: deploy
  script:
    - kubectl set image deployment/backend backend=backend:latest
```

### Benefits
- ✅ Automatic testing on every push
- ✅ Automatic deployment to production
- ✅ Version control of deployments
- ✅ Rollback capabilities
- ✅ Audit trail

---

## Monitoring & Logging

### Docker Compose Logs
```bash
# View all logs
docker-compose logs -f

# View specific service
docker-compose logs -f backend

# View last 100 lines
docker-compose logs --tail 100 backend
```

### Kubernetes Logging
```bash
# View pod logs
kubectl logs deployment/backend -n fullstack-app

# Stream logs
kubectl logs -f deployment/backend -n fullstack-app

# View all containers in pod
kubectl logs pod/backend-xyz --all-containers=true
```

### Application Monitoring
Add health check endpoint:
```bash
curl http://localhost:5000/api/health
# Returns: {"status":"OK","uptime":1234,"environment":"production"}
```

### Recommended Tools
- **Prometheus**: Metrics collection
- **Grafana**: Visualization
- **ELK Stack**: Logging (Elasticsearch, Logstash, Kibana)
- **Datadog**: All-in-one monitoring
- **New Relic**: Application performance monitoring
- **CloudWatch**: AWS monitoring
- **Application Insights**: Azure monitoring

---

## 🎯 Quick Decision Matrix

| Scenario | Recommended | Why |
|----------|-------------|-----|
| Learning | Local Development | Fastest to understand |
| Testing | Docker Compose | Mirrors production |
| Small App | Container Instances | Minimal management |
| Medium App | Container Apps / ECS | Scaling built-in |
| Large App | Kubernetes / EKS/AKS | Full enterprise features |
| Simple Serverless | Cloud Run / Lambda | Most cost-effective |
| Enterprise | Kubernetes + Service Mesh | Maximum control |

---

## 📞 Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 [PID]  # macOS/Linux
taskkill /PID [PID] /F  # Windows
```

### Services Can't Communicate
```bash
# Check network
docker-compose ps  # Verify all running

# Check connectivity
docker-compose exec frontend ping backend  # Should work

# Check environment variables
docker-compose exec backend env | grep NODE_ENV
```

### Image Build Failures
```bash
# Clear Docker cache
docker system prune -a

# Rebuild from scratch
docker-compose build --no-cache

# Check Dockerfile syntax
docker build --help
```

---

## 📚 Learning Resources

- Docker Documentation: https://docs.docker.com/
- Kubernetes Documentation: https://kubernetes.io/docs/
- Azure Container Apps: https://docs.microsoft.com/azure/container-apps/
- AWS ECS: https://docs.aws.amazon.com/ecs/
- Google Cloud Run: https://cloud.google.com/run/docs

---

Start with **Local Development**, then progress to **Docker**, then **Kubernetes** as your application grows! 🚀
