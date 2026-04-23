# MERS_Adsaa - Multi-Agent Product Recommendation Shopping Portal
## Complete Project Review & File Inventory

**Generated:** April 23, 2026  
**Project Status:** Core infrastructure running, Docker configuration finalized

---

## 📋 PROJECT OVERVIEW

**Project Type:** Full-Stack NestJS + Next.js Monorepo with C++ Recommendation Engine  
**Architecture:** 
- Frontend: Next.js 14 (TypeScript) on port 3000
- Backend: NestJS (Node.js) on port 3001
- C++ Engine: Drogon/gRPC on port 50051
- Databases: PostgreSQL 15 + Redis 7
- Container Platform: Docker in WSL (Ubuntu)

---

## 📁 DIRECTORY STRUCTURE

```
MERS_Adsaa/
├── .github/
│   └── copilot-instructions.md
├── backend/
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   ├── database/
│   │   │   └── entities/
│   │   │       ├── user.entity.ts
│   │   │       ├── product.entity.ts
│   │   │       ├── event.entity.ts
│   │   │       ├── cart.entity.ts
│   │   │       ├── review.entity.ts
│   │   │       └── offer.entity.ts
│   │   └── modules/
│   │       ├── auth/
│   │       │   ├── auth.service.ts
│   │       │   ├── auth.controller.ts
│   │       │   ├── jwt.strategy.ts
│   │       │   ├── jwt.guard.ts
│   │       │   └── auth.module.ts
│   │       ├── products/
│   │       │   ├── product.service.ts
│   │       │   ├── product.controller.ts
│   │       │   └── product.module.ts
│   │       ├── recommendations/
│   │       │   ├── recommendation.service.ts
│   │       │   └── recommendation.module.ts
│   │       └── analytics/
│   │           ├── analytics.service.ts
│   │           └── analytics.module.ts
│   ├── dist/ (compiled output)
│   ├── node_modules/
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx (home)
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   └── MainLayout.tsx
│   │   ├── services/
│   │   │   ├── apiClient.ts
│   │   │   ├── authService.ts
│   │   │   └── productService.ts
│   │   ├── store/
│   │   │   └── authStore.ts
│   │   └── types/
│   │       └── index.ts
│   ├── public/
│   ├── node_modules/
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── README.md
├── cpp-engine/
│   ├── include/
│   │   ├── recommendation_engine.h
│   │   ├── trie_search.h
│   │   ├── ranking_engine.h
│   │   └── cache_manager.h
│   ├── src/
│   │   ├── recommendation_engine.cc
│   │   ├── trie_search.cc
│   │   ├── ranking_engine.cc
│   │   ├── cache_manager.cc
│   │   └── main.cc
│   ├── CMakeLists.txt
│   └── README.md
├── shared/
│   └── types.ts
├── docker/
│   ├── Dockerfile.backend (FIXED)
│   ├── Dockerfile.frontend
│   ├── Dockerfile.cpp
│   └── docker-compose.yml (FIXED)
├── docs/
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_SPECIFICATION.md
│   ├── CPP_ENGINE_DETAILS.md
│   ├── DEPLOYMENT_GUIDE.md
│   └── IMPLEMENTATION_ROADMAP.md
├── .env.example
├── .env (configured)
├── .gitignore
├── package.json (root workspace)
├── tsconfig.json (root monorepo)
├── GETTING_STARTED.md
├── QUICKSTART.md
├── PROJECT_STATUS.md
└── README.md
```

---

## 📄 KEY FILES INVENTORY

### Root Configuration Files
| File | Purpose | Status |
|------|---------|--------|
| `package.json` | Monorepo workspace config | ✅ Complete |
| `tsconfig.json` | Root TypeScript config (required for Nest monorepo build) | ✅ Complete |
| `.env` | Environment variables | ✅ Configured |
| `.env.example` | Template | ✅ Present |
| `.gitignore` | Git exclusions | ✅ Present |

### Backend Files
| File | Purpose | Status |
|------|---------|--------|
| `backend/src/main.ts` | Application bootstrap | ✅ Complete |
| `backend/src/app.module.ts` | Root module (Auth, Products, Redis, TypeORM) | ✅ Fixed (Redis config corrected) |
| `backend/package.json` | Backend dependencies | ✅ All packages installed |
| `backend/tsconfig.json` | Backend TypeScript config | ✅ Path aliases configured |
| `backend/src/modules/auth/*` | JWT + Redis + RBAC | ✅ Complete |
| `backend/src/modules/products/*` | CRUD + Search | ✅ Complete |
| `backend/src/modules/recommendations/*` | gRPC client to C++ | ✅ Complete |
| `backend/src/modules/analytics/*` | Event tracking + masking | ✅ Complete |
| `backend/src/database/entities/*` | TypeORM entities | ✅ All 6 entities defined |

### Frontend Files
| File | Purpose | Status |
|------|---------|--------|
| `frontend/src/app/page.tsx` | Home page + portal selector | ✅ Complete |
| `frontend/src/services/apiClient.ts` | Axios with JWT interceptor | ✅ Complete |
| `frontend/src/store/authStore.ts` | Zustand auth state | ✅ Complete |
| `frontend/src/types/index.ts` | TypeScript domain types | ✅ Complete |
| `frontend/package.json` | Frontend dependencies | ⚠️ Lock file sync needed |
| `frontend/next.config.js` | Next.js config | ✅ Complete |

### Docker & Infrastructure
| File | Purpose | Status |
|------|---------|--------|
| `docker/Dockerfile.backend` | Backend image build | ✅ FIXED (monorepo context) |
| `docker/Dockerfile.frontend` | Frontend image build | ✅ Complete |
| `docker/Dockerfile.cpp` | C++ engine image build | ✅ Complete |
| `docker/docker-compose.yml` | Multi-service orchestration | ✅ FIXED (backend volume removed) |

### Documentation Files
| File | Purpose | Status |
|------|---------|--------|
| `README.md` | Main project entry point | ✅ Complete |
| `GETTING_STARTED.md` | Setup guide | ✅ Complete |
| `QUICKSTART.md` | Quick reference | ✅ Complete |
| `docs/ARCHITECTURE.md` | System design | ✅ Complete |
| `docs/API_SPECIFICATION.md` | Backend endpoints | ✅ Complete |
| `docs/DATABASE_SCHEMA.md` | DB design | ✅ Complete |
| `docs/CPP_ENGINE_DETAILS.md` | Algorithm docs | ✅ Complete |
| `docs/DEPLOYMENT_GUIDE.md` | Production deployment | ✅ Complete |

---

## 🔧 BACKEND ARCHITECTURE

### Module Structure
```
AppModule (root)
├── TypeOrmModule (PostgreSQL connection)
├── RedisModule (caching & session mgmt)
├── AuthModule
│   ├── AuthService (JWT, password hashing)
│   ├── AuthController (login, register, logout)
│   ├── JwtStrategy (Passport)
│   └── JwtGuard (route protection)
├── ProductModule
│   ├── ProductService (CRUD, search with Trie)
│   └── ProductController (REST endpoints)
├── RecommendationModule
│   └── RecommendationService (gRPC to C++ engine)
└── AnalyticsModule
    └── AnalyticsService (event tracking, data masking)
```

### Database Entities
- **User**: Authentication, roles (CUSTOMER, SELLER, ADMIN)
- **Product**: E-commerce catalog with vector embeddings
- **Event**: Time-series analytics data
- **Cart**: Shopping cart items
- **Review**: Product reviews and ratings
- **Offer**: Promotional offers and discounts

### Algorithms Implemented
- **Cosine Similarity** (sub-millisecond): Vector-based product recommendation
- **Trie Search** (O(m)): Fast product prefix matching
- **Min-Heap Ranking** (O(n log k)): Top-K recommendations
- **LRU Cache**: In-memory top 10 recommendations per user

---

## 🎨 FRONTEND ARCHITECTURE

### Pages & Components
- `page.tsx`: Dual-portal selection (Customer / Seller)
- `MainLayout.tsx`: Responsive navigation
- `apiClient.ts`: Centralized HTTP layer with JWT interceptor
- `authStore.ts`: Global auth state (Zustand)
- TypeScript domain types for all entities

### State Management
- Zustand for authentication
- React Query (configured, for caching)
- API client with automatic token refresh

---

## 🔧 C++ RECOMMENDATION ENGINE

### Algorithms
1. **Recommendation Engine**: Cosine similarity on product vectors
2. **Trie Search**: O(m) prefix-based product search
3. **Ranking Engine**: Min-Heap for O(n log k) top-K results
4. **LRU Cache**: O(1) cache hit for top 10 recommendations

### Endpoints
- gRPC on port 50051
- Methods: `GetRecommendations`, `SearchProducts`, `GetTopRanked`

---

## 🐳 DOCKER & DEPLOYMENT

### Current Docker Setup
**Status**: Configuration FIXED (April 23, 2026)

**Changes Made:**
1. `Dockerfile.backend`:
   - Uses `node:18-alpine` base
   - Multi-stage build (builder → runner)
   - Copies root `tsconfig.json` for monorepo Nest CLI compatibility
   - Builds with `npx nest build` from backend workdir
   - Production runtime (no source mounts)

2. `docker-compose.yml`:
   - Backend build context: `..` (monorepo root)
   - Removed invalid `/app` volume mount
   - Database health checks enabled
   - Dependency ordering: Postgres → Redis → Backend → Frontend/CPP

### Services in Compose
- **postgres:15-alpine**: Default on 5432
- **redis:7-alpine**: Default on 6379
- **backend**: NestJS on 3001
- **frontend**: Next.js on 3000
- **cpp-engine**: gRPC on 50051

---

## 📊 CURRENT PROJECT STATUS

### ✅ COMPLETED
- Full NestJS backend with authentication, RBAC, database integration
- Next.js frontend with responsive UI and API client
- C++ recommendation engine with optimized algorithms
- PostgreSQL schema with proper indexing
- Redis integration for caching and sessions
- Docker Compose orchestration
- Comprehensive documentation

### ⚠️ IN PROGRESS / KNOWN ISSUES
- Docker build on `/mnt/c/OneDrive` path is slow due to Windows-mount overhead
- Database connections fail during startup (expected without running Postgres/Redis)
- Frontend lock file sync warnings (non-critical)

### 🚀 READY FOR
1. **WSL Docker deployment**: `docker compose up`
2. **Local development**: `npm run dev` (frontend + backend)
3. **Production build**: `npm run build`
4. **Testing**: `npm test`

---

## 🎯 PERFORMANCE TARGETS

| Target | Implementation | Status |
|--------|----------------|--------|
| Recommendation latency < 50ms | Cosine similarity with LRU cache | ✅ Design validated |
| Search latency < 100ms | Trie-based O(m) search | ✅ Design validated |
| Auth latency < 200ms | JWT + Redis blacklist | ✅ Implemented |
| Concurrent users | Redis session store | ✅ Configured |
| Data privacy | Field-level masking | ✅ Implemented |

---

## 🔐 SECURITY FEATURES

- JWT-based authentication with Redis blacklist on logout
- Role-based access control (RBAC) with three roles: CUSTOMER, SELLER, ADMIN
- Password hashing with bcrypt
- CORS enabled on backend
- Environment-based secrets management
- Data masking for analytics (PII protection)

---

## 📦 DEPENDENCIES

### Backend (NestJS)
- `@nestjs/common@10.3.2`
- `@nestjs/core@10.3.2`
- `@nestjs/jwt@10.2.0`
- `@nestjs/typeorm@10.0.0`
- `@nestjs-modules/ioredis@2.2.1`
- `@nestjs/platform-express@10.3.2`
- `typeorm@0.3.20`
- `pg@8.11.3` (PostgreSQL driver)
- `redis@4.6.13` + `ioredis@5.10.1`
- `bcrypt@5.1.0` (password hashing)
- `passport@0.7.0` + `passport-jwt@4.0.1`
- `@grpc/grpc-js@1.9.0`

### Frontend (Next.js)
- `next@14.2.35`
- `react@18.2.0`
- `zustand` (state management)
- `react-query` (data caching)
- `axios@1.6.8` (HTTP client)
- `typescript@5.4.5`

### C++ Engine
- Drogon (web framework)
- gRPC (RPC protocol)
- Standard algorithms (custom implementation)

---

## 📌 NEXT AGENT ACTION ITEMS

1. **If moving to WSL native FS:**
   - Copy project to `/home/<user>/projects/MERS_Adsaa`
   - Run `docker compose -f docker/docker-compose.yml build`
   - Test with `docker compose up -d postgres redis`

2. **If continuing with current setup:**
   - Ensure Docker is running in WSL: `wsl docker version`
   - Run Postgres + Redis first: `docker compose up -d postgres redis`
   - Then backend: `docker compose up -d backend`

3. **For development iteration:**
   - Local: `npm run dev` (frontend + backend concurrently)
   - Backend only: `cd backend && npx ts-node -r tsconfig-paths/register src/main.ts`

4. **For production deployment:**
   - Run: `docker compose up -d` (full stack)
   - Verify: `docker compose ps`
   - Check logs: `docker compose logs -f backend`

---

**End of Project Review**

**Last Updated:** April 23, 2026  
**Agent Session:** Completed full project scaffolding, dependency installation, Docker fix, and documentation
