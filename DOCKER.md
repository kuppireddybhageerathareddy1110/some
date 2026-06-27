# Docker Setup for CardioAI

This document describes how to build and run the CardioAI application using Docker and Docker Compose.

## Prerequisites

- Docker (v20.10+)
- Docker Compose (v2.0+)
- At least 4GB RAM available for Docker
- Port 3000 (frontend) and 8002 (backend) available on your machine

## Quick Start

### Build and Run with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode (background)
docker-compose up -d --build
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API Docs**: http://localhost:8002/docs
- **Backend API (OpenAPI)**: http://localhost:8002/openapi.json

## Services

### Backend Service
- **Image**: Python 3.10 with FastAPI
- **Port**: 8002
- **Features**:
  - Multi-stage build for optimized image size
  - Non-root user for security
  - Health checks enabled
  - Auto-restart policy
  - Read-only volumes for model files

### Frontend Service
- **Image**: Node 18 Alpine with production build
- **Port**: 3000
- **Features**:
  - Static site served with http-server
  - Waits for backend to be healthy before starting
  - Minimal Alpine image for small size
  - Health checks enabled

## Docker Compose Commands

```bash
# Build images
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild and restart specific service
docker-compose up -d --build backend

# Execute command in running container
docker-compose exec backend bash
docker-compose exec frontend sh
```

## Manual Docker Commands

If you prefer to build and run containers individually:

### Build Backend Image

```bash
docker build -f Dockerfile.backend -t cardioai-backend:latest .
```

### Build Frontend Image

```bash
docker build -f Dockerfile.frontend -t cardioai-frontend:latest .
```

### Run Backend Container

```bash
docker run -d \
  --name cardioai-backend \
  -p 8002:8002 \
  -v $(pwd)/outputs:/app/outputs:ro \
  --env PYTHONUNBUFFERED=1 \
  cardioai-backend:latest
```

### Run Frontend Container

```bash
docker run -d \
  --name cardioai-frontend \
  -p 3000:3000 \
  -e VITE_API_URL=http://localhost:8002 \
  cardioai-frontend:latest
```

## Troubleshooting

### Backend Connection Issues
- Ensure the backend container is healthy: `docker-compose ps`
- Check backend logs: `docker-compose logs backend`
- Verify port 8002 is not in use: Check with `netstat` or `lsof`

### Frontend Build Issues
- Check Node version: The image uses Node 18 Alpine
- Verify package.json is correct
- Clear npm cache and rebuild: `docker-compose build --no-cache frontend`

### Port Already in Use
- Change ports in docker-compose.yml (e.g., "8003:8002")
- Or stop existing containers: `docker-compose down`

### Model Files Missing
- Ensure `outputs/` directory contains required model files:
  - `xgboost_model.pkl`
  - `best_dl_model.keras`
  - `meta_model.pkl`
  - `scaler.pkl`
  - `features.json`

## Performance Optimization

### For Production

1. **Use specific version tags** instead of `latest`:
   ```bash
   docker build -t cardioai-backend:v1.0.0 .
   ```

2. **Reduce image size**:
   - Both Dockerfiles use multi-stage builds
   - Backend uses `python:3.10-slim`
   - Frontend uses `node:18-alpine`

3. **Enable Docker BuildKit** for faster builds:
   ```bash
   DOCKER_BUILDKIT=1 docker build -f Dockerfile.backend -t cardioai-backend .
   ```

## Security Considerations

- ✅ Non-root users in both containers (appuser)
- ✅ Read-only volumes where appropriate
- ✅ Health checks for automatic restart
- ✅ Minimal base images to reduce attack surface
- ⚠️ Consider using environment variables for sensitive configs
- ⚠️ Use `.dockerignore` to avoid including unnecessary files

## Networking

Services communicate via the `cardioai-network` bridge network:
- Backend is accessible to frontend as `http://backend:8002`
- Frontend is accessible from host as `http://localhost:3000`
- Backend is accessible from host as `http://localhost:8002`

## Environment Variables

### Backend
- `PYTHONUNBUFFERED=1`: Ensure logs are printed immediately
- `LOG_LEVEL=INFO`: Log level for the backend

### Frontend
- `VITE_API_URL`: Backend URL (set to `http://backend:8002` in docker-compose)

## Cleanup

```bash
# Stop and remove all containers
docker-compose down

# Remove images
docker-compose down --rmi all

# Remove volumes (use with caution!)
docker-compose down -v
```

## Development Workflow

For local development without Docker:

```bash
# Backend
pip install -r requirements.txt
uvicorn api_hybrid:app --host 0.0.0.0 --port 8002 --reload

# Frontend (in react-app directory)
npm install
npm run dev
```

## Next Steps

1. Verify the application works: `docker-compose up`
2. Test backend at http://localhost:8002/docs
3. Test frontend at http://localhost:3000
4. For production deployment, consider:
   - Using a reverse proxy (nginx)
   - Setting up persistent volumes
   - Using environment-specific compose files
   - Adding monitoring and logging solutions
