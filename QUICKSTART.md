# Quick Start Guide

## 5-Minute Setup

### Prerequisites
- Docker & Docker Compose installed
- Git
- Code editor (VS Code recommended)

### Step 1: Initialize Project
```bash
cd /path/to/MERS_Adsaa

# Copy environment file
cp .env.example .env

# Start all services
docker-compose -f docker/docker-compose.yml up -d

# Verify services are running
docker-compose -f docker/docker-compose.yml ps
```

**Expected Output:**
```
NAME           STATUS
mers_db        Up (healthy)
mers_cache     Up (healthy)
mers_backend   Up
mers_frontend  Up
mers_cpp_engine Up
```

### Step 2: Access Portals
- **User Portal**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **API Docs**: http://localhost:3001/api/docs (after implementation)

### Step 3: Create Test User
```bash
# Sign up as User
curl -X POST http://localhost:3001/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "TestPassword123!",
    "name": "John Doe",
    "role": "USER"
  }'

# Sign up as Owner
curl -X POST http://localhost:3001/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{
    "email": "owner@example.com",
    "password": "TestPassword123!",
    "name": "Jane Owner",
    "role": "OWNER"
  }'
```

## Development Setup

### Full Installation (from source)

```bash
# 1. Install dependencies
yarn install:all

# 2. Create .env file
cp .env.example .env
# Edit .env with your configuration

# 3. Start databases
docker-compose -f docker/docker-compose.yml up -d postgres redis

# 4. Run database migrations
cd backend
yarn typeorm migration:run

# 5. Start development servers
yarn dev
```

**Services will start on:**
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Project Structure Overview

```
MERS_Adsaa/
├── frontend/               # Next.js TypeScript UI
│   ├── src/
│   │   ├── app/           # Pages and routes
│   │   ├── components/    # React components
│   │   ├── services/      # API clients
│   │   ├── store/         # Zustand stores
│   │   └── types/         # TypeScript definitions
│   ├── next.config.js
│   └── package.json
│
├── backend/                # NestJS REST API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/      # JWT authentication
│   │   │   ├── products/  # Product management
│   │   │   ├── recommendations/ # Recommendation logic
│   │   │   └── analytics/ # Analytics aggregation
│   │   ├── database/      # TypeORM entities
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── cpp-engine/            # C++ Recommendation Engine
│   ├── include/           # Header files
│   │   ├── recommendation_engine.h
│   │   ├── trie_search.h
│   │   ├── ranking_engine.h
│   │   └── cache_manager.h
│   ├── src/              # Implementation files
│   ├── CMakeLists.txt
│   └── Dockerfile
│
├── shared/               # Shared TypeScript types
│   └── types.ts
│
├── docker/              # Docker configurations
│   ├── docker-compose.yml
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   └── Dockerfile.cpp
│
├── docs/                # Documentation
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_SPECIFICATION.md
│   ├── CPP_ENGINE_DETAILS.md
│   └── DEPLOYMENT_GUIDE.md
│
└── README.md
```

## Key Modules

### Module A: Authentication
- Separate login/register for Users and Owners
- JWT token generation (24h expiry)
- Redis-backed token blacklist on logout
- RBAC enforcement

**Test it:**
```bash
# Get token
TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/sign-in \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"TestPassword123!"}' \
  | jq -r '.token')

# Use token
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/products
```

### Module B: User Shopping Portal
- Browse 500-1000 products
- Product search (Trie O(m) complexity)
- Personalized recommendations (<50ms)
- Infinite scroll
- Add to cart

**Test it:**
```bash
# Get products
curl http://localhost:3001/api/products?page=1&limit=20

# Search
curl http://localhost:3001/api/products/search?q=laptop

# Get recommendations
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/recommendations
```

### Module C: Owner Analytics
- Real-time engagement statistics
- Brand popularity trends
- Privacy-masked analytics (no PII)
- Inventory management
- Offer creation

**Test it:**
```bash
# Get analytics (requires OWNER role)
curl -H "Authorization: Bearer $OWNER_TOKEN" \
  http://localhost:3001/api/analytics/stats
```

## Common Tasks

### View Logs
```bash
# Backend logs
docker-compose logs -f backend

# Frontend logs
docker-compose logs -f frontend

# C++ Engine logs
docker-compose logs -f cpp-engine

# Database logs
docker-compose logs -f postgres
```

### Stop Services
```bash
docker-compose down
```

### Reset Everything
```bash
# Stop and remove all containers and volumes
docker-compose down -v
docker-compose up -d
```

### Database Shell
```bash
# PostgreSQL
docker exec -it mers_db psql -U postgres -d mers_portal

# Redis CLI
docker exec -it mers_cache redis-cli
```

### Run Migrations
```bash
cd backend
yarn typeorm migration:run
yarn typeorm migration:revert
```

## Troubleshooting

### "Connection refused" errors
```bash
# Check if services are running
docker-compose ps

# Restart services
docker-compose restart

# Check logs
docker-compose logs backend
```

### Database connection error
```bash
# Verify PostgreSQL is ready
docker-compose exec postgres pg_isready -U postgres

# Check environment variables
grep DB_ .env
```

### Port already in use
```bash
# Find and kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Or change port in .env
```

### Cache issues
```bash
# Clear Redis
docker exec mers_cache redis-cli FLUSHALL

# Rebuild frontend cache
cd frontend
rm -rf .next
yarn build
```

## Next Steps

1. **Read Documentation**
   - See [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) for system design
   - See [docs/API_SPECIFICATION.md](../docs/API_SPECIFICATION.md) for API details

2. **Implement Features** (See [IMPLEMENTATION_ROADMAP.md](../IMPLEMENTATION_ROADMAP.md))
   - Phase 1: Core infrastructure ✅ (Complete)
   - Phase 2: Full authentication
   - Phase 3: Product management
   - Phase 4: Recommendation engine
   - Phase 5: Analytics dashboard
   - Phase 6: WebSocket notifications
   - Phase 7: Testing & optimization
   - Phase 8: Deployment

3. **Performance Testing**
   ```bash
   # Install k6
   # npm install -g k6
   
   # Run load test
   k6 run tests/load.js
   ```

4. **Code Quality**
   ```bash
   # Lint
   yarn lint

   # Format code
   yarn format

   # Run tests
   yarn test
   ```

## Performance Metrics

Current implementation targets:

| Metric | Target | Status |
|--------|--------|--------|
| Recommendation Latency | <50ms | ✅ Designed |
| Search Latency | <1ms | ✅ Trie O(m) |
| Top-K Selection | O(n log k) | ✅ Min-Heap |
| Cache Hit Ratio | >80% | ✅ LRU Cache |
| Uptime | 99.9% | 🔄 In progress |
| Page Load | <500ms | 🔄 In progress |

## Support & Resources

- **Documentation**: See `docs/` folder
- **Issue Tracking**: GitHub Issues
- **Pull Requests**: Feature branches with PRs
- **Architecture Questions**: See [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md)
- **API Questions**: See [docs/API_SPECIFICATION.md](../docs/API_SPECIFICATION.md)

## License

MIT - See LICENSE file

---

**Happy Coding! 🚀**

For detailed implementation instructions, see [IMPLEMENTATION_ROADMAP.md](../IMPLEMENTATION_ROADMAP.md)
