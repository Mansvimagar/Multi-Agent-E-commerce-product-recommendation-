# Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Git
- Node.js 18+ (for local development)
- CMake 3.10+ (for C++ engine build)
- PostgreSQL 14+ (for production)
- Redis 7+ (for production)

## Local Development

### 1. Clone and Setup
```bash
# Copy environment file
cp .env.example .env

# Install dependencies
yarn install:all
```

### 2. Start Services
```bash
# Start all services with Docker Compose
docker-compose -f docker/docker-compose.yml up -d

# Verify services
docker-compose -f docker/docker-compose.yml ps
```

### 3. Database Setup
```bash
# Run migrations
cd backend
yarn typeorm migration:run

# Seed initial data (optional)
yarn seed:dev
```

### 4. Verify Deployment
```bash
# Frontend: http://localhost:3000
# Backend: http://localhost:3001/api
# PostgreSQL: localhost:5432
# Redis: localhost:6379
# C++ Engine: localhost:50051

# Health checks
curl http://localhost:3001/api/health
curl http://localhost:3000
```

## Production Deployment

### Option 1: Docker Compose (Single Server)

```bash
# Build images
docker-compose -f docker/docker-compose.yml build

# Start services
docker-compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d

# Monitor
docker-compose logs -f
```

### Option 2: Kubernetes

#### Prerequisites
- kubectl configured
- Container registry (Docker Hub, ECR, etc.)

#### Deployment Steps

```bash
# 1. Build and push images
docker build -f docker/Dockerfile.frontend -t your-registry/mers-frontend:latest .
docker build -f docker/Dockerfile.backend -t your-registry/mers-backend:latest .
docker build -f docker/Dockerfile.cpp -t your-registry/mers-cpp-engine:latest .

# Push to registry
docker push your-registry/mers-frontend:latest
docker push your-registry/mers-backend:latest
docker push your-registry/mers-cpp-engine:latest

# 2. Apply Kubernetes manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/postgres-pvc.yaml
kubectl apply -f k8s/postgres-deployment.yaml
kubectl apply -f k8s/redis-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/cpp-engine-deployment.yaml
kubectl apply -f k8s/ingress.yaml

# 3. Verify deployment
kubectl get pods -n mers
kubectl logs -n mers deployment/mers-backend
```

### Option 3: Cloud Platforms

#### AWS (ECS/EKS)
```bash
# Push images to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com

docker tag mers-frontend:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/mers-frontend:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/mers-frontend:latest

# Deploy with ECS or EKS
```

#### Azure Container Instances
```bash
az container create \
  --resource-group myResourceGroup \
  --name mers-container \
  --image your-registry/mers-backend:latest \
  --cpu 2 --memory 4 \
  --port 3001 \
  --environment-variables \
    DB_HOST=postgres-server.postgres.database.azure.com \
    REDIS_HOST=mers-redis.redis.cache.windows.net
```

## Configuration

### Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your-secure-password
DB_NAME=mers_portal

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your-long-secure-secret-key
JWT_EXPIRATION=24h

# Application
NODE_ENV=production
PORT=3001
NEXT_PUBLIC_API_URL=https://api.example.com

# Monitoring
LOG_LEVEL=info
SENTRY_DSN=https://your-sentry-url

# C++ Engine
CPP_ENGINE_HOST=localhost
CPP_ENGINE_PORT=50051
```

### Security Best Practices

1. **Environment Variables**: Use secret management (AWS Secrets Manager, Azure Key Vault)
2. **Database**: Enable SSL connections, restrict network access
3. **Redis**: Enable password authentication, use private network
4. **JWT Secret**: Generate strong random string (min 32 chars)
5. **CORS**: Restrict to frontend domain
6. **Rate Limiting**: Implement on backend
7. **HTTPS**: Use TLS certificates (Let's Encrypt)

## Monitoring & Logging

### Application Metrics

```
# Prometheus metrics endpoint
GET /metrics

# Key metrics to monitor:
- http_requests_total
- http_request_duration_seconds
- recommendation_engine_latency_ms
- cache_hit_ratio
- db_connection_pool_active
```

### Log Aggregation

```bash
# Using ELK Stack
docker-compose -f docker/docker-compose.elk.yml up

# Logs available at: http://localhost:5601
```

## Scaling Strategy

### Vertical Scaling
- Increase CPU/Memory for database and cache
- C++ engine benefits from multi-core processing

### Horizontal Scaling

1. **Frontend**: Scale with nginx load balancer
2. **Backend**: Use RabbitMQ for async tasks
3. **C++ Engine**: Deploy multiple instances, load balance gRPC requests
4. **Database**: PostgreSQL read replicas, connection pooling
5. **Cache**: Redis cluster for distributed caching

### Load Balancing

```nginx
# Example nginx config
upstream backend {
    server backend1:3001;
    server backend2:3001;
    server backend3:3001;
}

upstream cpp_engine {
    server cpp-engine1:50051;
    server cpp-engine2:50051;
}

server {
    listen 80;
    
    location /api {
        proxy_pass http://backend;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

## Backup & Disaster Recovery

### Database Backups
```bash
# PostgreSQL backup
pg_dump -U postgres mers_portal > backup.sql

# Restore
psql -U postgres mers_portal < backup.sql
```

### Volume Backups
```bash
# Backup Redis persistence
docker cp mers_cache:/data /backup/redis-data

# Backup PostgreSQL data
docker cp mers_db:/var/lib/postgresql/data /backup/postgres-data
```

## Troubleshooting

### Service Won't Start

```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs cpp-engine

# Common issues:
# 1. Port already in use: Kill process or change port
# 2. Database connection: Verify DB_HOST, DB_PORT
# 3. Redis connection: Verify REDIS_HOST, REDIS_PORT
```

### Performance Issues

```bash
# Monitor C++ engine latency
curl http://localhost:50051/metrics | grep recommendation_latency

# Check cache hit ratio
curl http://localhost:3001/api/metrics | grep cache_hit

# Profile database queries
docker exec mers_db psql -U postgres -d mers_portal -c "SELECT query, calls, total_time FROM pg_stat_statements ORDER BY total_time DESC LIMIT 10;"
```

### Memory Issues

```bash
# Monitor memory usage
docker stats mers_backend mers_frontend mers_cpp_engine

# Adjust limits in docker-compose
# services:
#   backend:
#     mem_limit: 512m
```

## Rolling Deployment

```bash
# Update backend without downtime
docker-compose up -d --no-deps --build backend

# Update frontend
docker-compose up -d --no-deps --build frontend

# Update C++ engine
docker-compose up -d --no-deps --build cpp-engine
```

## Rollback Procedures

```bash
# Stop current deployment
docker-compose down

# Switch to previous image version
docker-compose -f docker-compose.yml -f docker-compose.v1.0.yml up -d

# Or use git to revert changes
git revert HEAD
docker-compose up -d --build
```
