# SETUP_GUIDE - How to Run the MERS_Adsaa Project

**Date:** April 23, 2026  
**Project:** Multi-Agent Product Recommendation Shopping Portal  
**Status:** Ready to run (databases and services)

---

## ⚡ QUICK START (5 minutes)

### Option 1: Local Development (Fastest)

```bash
# Terminal 1: Start Backend
cd backend
npm install  # If not already done
npx ts-node -r tsconfig-paths/register src/main.ts

# Terminal 2: Start Frontend
cd frontend
npm install  # If not already done
npm run dev
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Database: Local PostgreSQL needed (see Docker option)

---

### Option 2: Docker with Compose (Recommended)

```bash
# Ensure WSL Docker is running
wsl docker version

# Start all services
cd docker
docker compose -f docker-compose.yml up -d

# Wait ~10 seconds for health checks to pass
docker compose -f docker-compose.yml ps

# Verify services
docker compose logs -f backend
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- PostgreSQL: localhost:5432
- Redis: localhost:6379
- C++ Engine: localhost:50051 (gRPC)

---

## 📋 DETAILED SETUP INSTRUCTIONS

### Prerequisites
- **Node.js** v18+ (for local development)
- **npm** or **yarn**
- **Docker** (via WSL, NOT Windows Docker Desktop)
- **WSL Ubuntu** (recommended for Docker)

### Verify Environment

```bash
# Check Node.js
node --version  # Should be v18+

# Check npm
npm --version

# Check Docker (from WSL)
wsl docker version

# Check WSL distro
wsl --list -v
```

---

## 🚀 STEP-BY-STEP LOCAL DEVELOPMENT SETUP

### Step 1: Install Dependencies

```bash
# Navigate to project root
cd /path/to/MERS_Adsaa

# Install root workspace
npm install

# Install backend
cd backend
npm install
cd ..

# Install frontend
cd frontend
npm install
cd ..
```

**Expected:** No errors, all packages installed.

---

### Step 2: Configure Environment

```bash
# Copy example env
cp .env.example .env

# Edit .env if needed (defaults should work locally)
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=postgres
# REDIS_HOST=localhost
# REDIS_PORT=6379
```

---

### Step 3: Start Backend (Local)

```bash
cd backend

# Option A: With auto-reload (development)
npx ts-node -r tsconfig-paths/register src/main.ts

# Option B: Using npm script
npm run start:dev

# Expected output:
# [Nest] XXXX - 04/23/2026, HH:MM:SS PM LOG [NestFactory] Starting Nest application...
# [Nest] XXXX - 04/23/2026, HH:MM:SS PM LOG [InstanceLoader] AppModule dependencies initialized
# Backend running on port 3001
```

**Note:** Database connection errors are expected without PostgreSQL/Redis running. See Docker section.

---

### Step 4: Start Frontend (Local)

```bash
cd frontend

# Development server with hot-reload
npm run dev

# Expected output:
# ▲ Next.js 14.2.35
# - Local:        http://localhost:3000
# ✓ Ready in X.Xs
```

**Access:** http://localhost:3000 in your browser

---

## 🐳 DOCKER SETUP (RECOMMENDED FOR PRODUCTION/TESTING)

### Step 1: Verify Docker is Running in WSL

```bash
# From Windows PowerShell
wsl docker version

# Expected: Docker 29.1.3+ and Engine 29.1.3+
```

### Step 2: Build Images

```bash
cd /path/to/MERS_Adsaa

# Build all services
docker compose -f docker/docker-compose.yml build

# Or build individual services
docker compose -f docker/docker-compose.yml build backend
docker compose -f docker/docker-compose.yml build frontend
docker compose -f docker/docker-compose.yml build cpp-engine
```

**Expected:** Each image builds successfully.

---

### Step 3: Start Services (Incremental)

#### Start Databases First
```bash
docker compose -f docker/docker-compose.yml up -d postgres redis

# Wait for health checks
sleep 5
docker compose -f docker/docker-compose.yml ps

# Expected: Both "healthy" status
```

#### Start Backend
```bash
docker compose -f docker/docker-compose.yml up -d backend

# Check logs
docker compose -f docker/docker-compose.yml logs -f backend

# Wait for connection attempts (expected to fail if DB not ready)
```

#### Start Frontend & C++ Engine
```bash
docker compose -f docker/docker-compose.yml up -d frontend cpp-engine

# Verify all services
docker compose -f docker/docker-compose.yml ps
```

#### OR Start Everything at Once
```bash
docker compose -f docker/docker-compose.yml up -d

# Monitor
docker compose -f docker/docker-compose.yml logs -f
```

---

### Step 4: Verify Services

```bash
# List running containers
docker compose ps

# Check individual service logs
docker compose logs backend
docker compose logs frontend
docker compose logs postgres
docker compose logs redis

# Test backend API
curl http://localhost:3001/api/health

# Access frontend
open http://localhost:3000  # macOS
xdg-open http://localhost:3000  # Linux
start http://localhost:3000  # Windows
```

---

## 🛑 STOP SERVICES

### Local Development
```bash
# Stop backend: Ctrl+C in terminal
# Stop frontend: Ctrl+C in terminal
```

### Docker Containers
```bash
# Stop all services
docker compose down

# Stop and remove volumes (careful!)
docker compose down -v

# Stop specific service
docker compose stop backend
```

---

## 🔧 COMMON TASKS

### Clear Dependencies & Reinstall
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd ../frontend
rm -rf node_modules
npm install
```

### Reset Database
```bash
# With Docker
docker compose down -v
docker compose up -d postgres redis

# Or manually
docker exec mers_db psql -U postgres -c "DROP DATABASE mers_portal;"
docker compose exec postgres createdb -U postgres mers_portal
```

### Run Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd ../frontend
npm test
```

### Build for Production
```bash
# Backend
cd backend
npm run build
# Output: dist/

# Frontend
cd ../frontend
npm run build
# Output: .next/
```

---

## 🧪 TESTING SETUP

### Manual API Testing

```bash
# Register user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "name": "Test User"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'

# Get products (with JWT)
curl -X GET http://localhost:3001/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Using Postman

1. Import collection from `docs/postman-collection.json` (if exists)
2. Set environment variables:
   - `base_url`: http://localhost:3001
   - `jwt_token`: (obtained from login)
3. Test each endpoint

---

## 🚨 TROUBLESHOOTING

### Backend Won't Start - "Cannot find module tsconfig.json"
```bash
# Ensure you're in correct directory
cd backend
# And have tsconfig-paths installed
npm install tsconfig-paths
```

### Database Connection Errors
```bash
# Start databases first
docker compose up -d postgres redis

# Verify connectivity
docker compose exec postgres psql -U postgres -c "SELECT 1;"
docker compose exec redis redis-cli ping
```

### Frontend Localhost Refused
```bash
# Check if port 3000 is free
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill process if needed
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Docker Build Fails
```bash
# Clear Docker cache
docker compose build --no-cache

# Check disk space
docker system df

# Prune unused images
docker image prune -a
```

### Slow Docker Builds
```bash
# Check if project is on /mnt/c (Windows mount)
# MOVE PROJECT TO WSL NATIVE PATH FOR BETTER PERFORMANCE

# From WSL:
cd ~
cp -r /mnt/c/Users/ADMIN/OneDrive/MERS_Adsaa ~/projects/MERS_Adsaa
cd ~/projects/MERS_Adsaa
docker compose build  # Much faster
```

---

## 📊 MONITORING & DEBUGGING

### View Logs
```bash
# All services
docker compose logs

# Specific service
docker compose logs backend

# Follow logs
docker compose logs -f backend

# Last 50 lines
docker compose logs --tail=50 backend
```

### Shell Access
```bash
# Access container shell
docker compose exec backend sh

# Inside container:
ls -la
cat package.json
npm list
```

### Resource Usage
```bash
# Monitor resources
docker stats

# Check disk usage
docker system df
```

---

## ✅ VERIFICATION CHECKLIST

After setup, verify:

- [ ] Backend starts without errors: `npm run start:dev`
- [ ] Frontend accessible: http://localhost:3000
- [ ] Backend API accessible: http://localhost:3001/api
- [ ] Docker images build: `docker compose build`
- [ ] All containers start: `docker compose up -d`
- [ ] Health checks pass: `docker compose ps`
- [ ] Logs show no critical errors
- [ ] API responds to test request
- [ ] Frontend loads without errors in browser console

---

## 🎯 NEXT ACTIONS

1. **For Development:**
   - Start backend and frontend locally
   - Test API endpoints manually
   - Build UI components
   - Run tests

2. **For Docker Testing:**
   - Start with databases
   - Verify backend connects
   - Test full stack
   - Check container logs

3. **For Production:**
   - Follow DEPLOYMENT_GUIDE.md
   - Set up secrets management
   - Configure HTTPS
   - Enable monitoring
   - Run load tests

---

## 📞 GETTING HELP

- **Backend issues:** Check `backend/src` and logs
- **Frontend issues:** Check browser console and `frontend/src`
- **Docker issues:** Review `MASTER_CORRECTION_PROMPT.md`
- **Architecture questions:** See `PROJECT_REVIEW.md`
- **Recent changes:** Check `CHANGES_MADE.md`

---

**Ready to run! Pick an option above and start.** 🚀

**Questions? See other documentation files for detailed information.**

---

**Last Updated:** April 23, 2026  
**Project Status:** ✅ Ready to Deploy
