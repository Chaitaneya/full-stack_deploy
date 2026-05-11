# 🚀 Full Stack Application - Deployment Guide

This is a complete dummy full-stack application to learn how to deploy frontend and backend services.

## 📁 Project Structure

```
fullstack-app/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/                 # Source code
│   ├── package.json         # Dependencies
│   ├── .env                 # Environment variables
│   └── Dockerfile           # Container image definition
│
├── backend/                 # Node.js/Express backend
│   ├── server.js            # Main server file
│   ├── package.json         # Dependencies
│   ├── .env                 # Environment variables
│   └── Dockerfile           # Container image definition
│
├── docker-compose.yml       # Multi-container setup
└── README.md                # This file
```

## 🎯 Features

### Frontend (React)
- Clean, modern UI with gradient background
- Fetches data from backend API
- Environment variable configuration
- Error handling and loading states
- Dockerized for easy deployment

### Backend (Node.js/Express)
- RESTful API with multiple endpoints
- CORS configuration for frontend communication
- In-memory database with sample data
- API endpoints:
  - `GET /api/hello` - Welcome message
  - `GET /api/users` - Get all users
  - `GET /api/users/:id` - Get user by ID
  - `GET /api/posts` - Get all posts
  - `POST /api/posts` - Create new post
  - `GET /api/health` - Health check

## 🛠️ Prerequisites

- Docker & Docker Compose (recommended)
- OR Node.js 18+ and npm

## 🚀 Quick Start - Using Docker Compose (Recommended)

### 1. Build and Run Everything
```bash
cd fullstack-app
docker-compose up --build
```

### 2. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### 3. Test the Connection
The frontend will automatically connect to the backend and display the welcome message.

## 📦 Running Locally (Without Docker)

### Backend Setup
```bash
cd backend
npm install
npm start
# Backend runs on http://localhost:5000
```

### Frontend Setup (in a new terminal)
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

## 📝 API Endpoints

### Get Hello Message
```bash
curl http://localhost:5000/api/hello
```

### Get All Users
```bash
curl http://localhost:5000/api/users
```

### Create a Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Post",
    "content": "Hello World",
    "userId": 1
  }'
```

### Health Check
```bash
curl http://localhost:5000/api/health
```

## 🐳 Docker Commands

### Build and Start Services
```bash
docker-compose up --build
```

### Start Services (already built)
```bash
docker-compose up
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f
```

### Stop and Remove Volumes
```bash
docker-compose down -v
```

## 📊 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 🚢 Deployment Scenarios

### Scenario 1: Docker Compose (Local/Testing)
- Use `docker-compose.yml` for local development
- Both services communicate via service names
- Easy to start, stop, and manage

### Scenario 2: Kubernetes (Production)
- Create Kubernetes manifests for each service
- Use ConfigMaps for environment variables
- Use Services for internal communication

### Scenario 3: Cloud Platforms (AWS/Azure/GCP)
- Push Docker images to container registry
- Deploy frontend on App Service / App Engine / CloudFront
- Deploy backend on Container App / Cloud Run / App Engine

### Scenario 4: Traditional VPS/Server
- Run Docker containers on a VPS
- Use reverse proxy (Nginx) for routing
- Set up CI/CD pipeline for deployments

## 📚 Learning Path

1. **Understand the Code**: Review backend/server.js and frontend/src/App.js
2. **Run Locally**: Start without Docker to see the actual Node/React processes
3. **Containerize**: Learn how Dockerfile works
4. **Docker Compose**: Understand multi-container orchestration
5. **Advanced**: Move to Kubernetes, Docker Swarm, or cloud platforms

## 🔍 Troubleshooting

### Frontend can't connect to backend
- Check if backend is running on port 5000
- Verify `REACT_APP_API_URL` is correct
- Check CORS settings in backend/server.js

### Port already in use
```bash
# Change port in docker-compose.yml or .env files
# Or kill existing process
lsof -ti:5000 | xargs kill -9  # For port 5000
lsof -ti:3000 | xargs kill -9  # For port 3000
```

### Dependencies not installing
```bash
docker-compose down
rm -rf frontend/node_modules backend/node_modules
docker-compose up --build
```

## 🎓 Next Steps for Deployment

1. **Set up GitHub Actions/GitLab CI** for automated builds
2. **Push images to Docker Hub** or private registry
3. **Deploy to cloud platform** (Azure Container Apps, AWS ECS, etc.)
4. **Set up monitoring** with logs and metrics
5. **Implement auto-scaling** based on traffic

## 📖 Useful Resources

- Docker: https://docs.docker.com/
- Docker Compose: https://docs.docker.com/compose/
- React Documentation: https://react.dev/
- Express.js: https://expressjs.com/
- Kubernetes: https://kubernetes.io/

## 📝 License

MIT License

---

**Happy Learning! 🎉** Start by exploring the code and running it locally, then gradually move to containerization and cloud deployment.
