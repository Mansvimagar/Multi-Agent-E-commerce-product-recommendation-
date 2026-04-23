# Multi-Agent Product Recommendation Shopping Portal

A high-performance e-commerce recommendation system with dual-portal architecture supporting Users and Owners, powered by a C++ computation engine for sub-millisecond recommendations.

## Project Overview

### Architecture
- **Frontend**: Next.js (TypeScript) - Responsive UI for User and Owner portals
- **Backend**: NestJS (Node.js) - RESTful APIs, Authentication, Gateway routing
- **Computation Engine**: C++ (Drogon/gRPC) - Multi-Agent Recommendation algorithms
- **Databases**: PostgreSQL (relational), Redis (real-time events), FAISS (vector storage)

### Key Modules
1. **Module A**: Dual-Portal Auth & Session Management (JWT, RBAC, Redis blacklist)
2. **Module B**: User Shopping Portal & Personalization Agent (500-1000 products, infinite scroll, recommendations)
3. **Module C**: Owner Dashboard & Analytics Agent (Engagement analytics, privacy-masked data, WebSocket notifications)

### Performance Targets
- Sub-millisecond recommendation processing (<50ms latency)
- Independent scalability of C++ engine
- Seamless real-time user experience

## Project Structure

```
.
├── frontend/              # Next.js TypeScript application
├── backend/               # NestJS backend services
├── cpp-engine/            # C++ Drogon computation engine
├── shared/                # Shared TypeScript types and utilities
├── docker/                # Docker compose and Dockerfile configs
├── docs/                  # Architecture and API documentation
└── .github/               # GitHub workflows and templates
```

## Quick Start

### Prerequisites
- Node.js 18+ and Yarn
- PostgreSQL 14+
- Redis 7+
- C++ build tools (CMake, g++/clang)
- Docker & Docker Compose

### Development Setup

```bash
# Install dependencies
yarn install:all

# Start development environment
docker-compose -f docker/docker-compose.yml up -d

# Run development servers (frontend + backend)
yarn dev

# Build all services
yarn build

# Run tests
yarn test
```

### Frontend
```bash
cd frontend
yarn dev  # Starts on http://localhost:3000
```

### Backend
```bash
cd backend
yarn start:dev  # Starts on http://localhost:3001
```

### C++ Engine
```bash
cd cpp-engine
mkdir build && cd build
cmake ..
make
./recommendation-engine  # Starts gRPC service on port 50051
```

## Database Setup

### PostgreSQL
```sql
-- Create database
CREATE DATABASE mers_portal;

-- Run migrations
cd backend
yarn typeorm migration:run
```

### Redis
```bash
# Using Docker
docker run -d -p 6379:6379 redis:7-alpine
```

## API Endpoints

### Authentication
- `POST /auth/user/sign-up` - User registration
- `POST /auth/user/sign-in` - User login
- `POST /auth/user/sign-out` - User logout
- `POST /auth/owner/sign-up` - Owner registration
- `POST /auth/owner/sign-in` - Owner login

### User Portal
- `GET /products` - Get product grid
- `GET /products/:id` - Product details
- `POST /cart/add` - Add to cart
- `GET /recommendations` - Get personalized recommendations

### Owner Dashboard
- `GET /analytics/stats` - View engagement analytics
- `POST /inventory/update` - Update product stock
- `POST /offers/create` - Create promotional offer

## Technical Highlights

### Performance Optimizations
- **LRU Cache**: Top 10 recommendations per user cached
- **Trie Data Structure**: O(m) prefix search suggestions
- **Min-Heap**: O(n log k) ranking for top 10 products
- **Cosine Similarity**: Product vector recommendation algorithm

### Security
- JWT-based authentication with Redis blacklist
- RBAC (Role-Based Access Control)
- Data masking for owner analytics (no PII exposure)
- ACID compliance for transactional operations

### Real-time Features
- WebSocket notifications for offers
- Real-time event logging (clicks, views, cart adds)
- Live engagement analytics

## Documentation

See [docs/](./docs/) directory for:
- Architecture diagrams
- API specifications
- Database schema
- C++ engine implementation details

## Contributing

1. Create feature branch: `git checkout -b feature/module-name`
2. Follow TypeScript/C++ style guides
3. Write tests for new features
4. Submit pull request

## License

MIT
