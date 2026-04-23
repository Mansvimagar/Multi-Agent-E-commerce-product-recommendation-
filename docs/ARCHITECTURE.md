# Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                       │
│         User Portal & Owner Dashboard (TypeScript)          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/REST
                       │
┌──────────────────────▼──────────────────────────────────────┐
│         Backend Gateway (NestJS - Node.js)                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Auth Module    │  Product Module   │  Analytics       │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────┬──────────────────────┬──────────────────────┘
               │ gRPC                 │ Sync/Events
               │                      │
    ┌──────────▼──────────┐    ┌──────▼───────────────┐
    │  C++ Engine         │    │  Databases           │
    │  (Drogon Service)   │    │ ┌─────────────────┐  │
    │ ┌──────────────────┐│    │ │ PostgreSQL      │  │
    │ │Recommendation   ││    │ │ (Relational)    │  │
    │ │Algorithm        ││    │ └─────────────────┘  │
    │ ├──────────────────┤│    │ ┌─────────────────┐  │
    │ │Cosine           ││    │ │ Redis           │  │
    │ │Similarity       ││    │ │ (Cache/Events)  │  │
    │ ├──────────────────┤│    │ └─────────────────┘  │
    │ │Trie Search      ││    │ ┌─────────────────┐  │
    │ │(O(m) lookup)    ││    │ │ FAISS/Vector DB │  │
    │ ├──────────────────┤│    │ │ (Similarity)    │  │
    │ │Min-Heap Ranking ││    │ └─────────────────┘  │
    │ │(O(n log k))     ││    └──────────────────────┘
    │ ├──────────────────┤│
    │ │LRU Cache        ││
    │ │(Top 10 per user)││
    │ └──────────────────┘│
    └─────────────────────┘
```

## Module Architecture

### 1. Frontend (Next.js/TypeScript)
- **User Portal**: Browse products, view recommendations, add to cart
- **Owner Dashboard**: Manage inventory, view analytics, create offers
- **State Management**: Zustand for global state
- **API Integration**: Axios with interceptors for auth

### 2. Backend (NestJS)
- **Auth Module**: JWT auth, Redis token blacklist, RBAC
- **Products Module**: Product CRUD, inventory management
- **Recommendations Module**: Communicates with C++ engine via gRPC
- **Analytics Module**: Event tracking, statistics aggregation
- **Database**: PostgreSQL for relational data, Redis for caching

### 3. C++ Engine (Drogon)
- **Recommendation Engine**: 
  - Cosine Similarity calculation (sub-millisecond)
  - Multi-agent recommendation logic
  - FAISS integration for vector similarity
- **Trie Data Structure**: Product search suggestions O(m)
- **Min-Heap Ranking**: Top 10 products O(n log k)
- **LRU Cache**: User recommendation caching

## Data Flow

### User Recommendation Flow
1. User browses products → events tracked in Redis
2. Backend aggregates user interaction history
3. Backend calls C++ engine via gRPC with user vector
4. C++ engine calculates cosine similarity (sub-50ms)
5. LRU cache stores top 10 recommendations
6. Frontend displays personalized recommendations

### Owner Analytics Flow
1. Events collected in Redis (views, clicks, cart adds)
2. Analytics module aggregates data
3. Data masked for privacy (no PII)
4. Owner Dashboard displays trends and insights
5. Owners can create offers based on high-interest segments

### Search Flow
1. User types product name prefix
2. Frontend calls search endpoint
3. C++ Trie structure searches O(m) complexity
4. Instant suggestions returned (<1ms)

## Performance Targets

| Metric | Target | Technology |
|--------|--------|------------|
| Recommendation Latency | <50ms | C++ engine + cosine similarity |
| Search Latency | <1ms | Trie data structure |
| Top-K Selection | O(n log k) | Min-Heap ranking |
| Cache Hits | >80% | LRU cache (top 10 per user) |
| Auth Overhead | <5ms | JWT verification |

## Security Architecture

1. **Authentication**: JWT tokens with 24h expiry
2. **Token Blacklist**: Redis-backed invalidation on logout
3. **RBAC**: Role-based access control (USER vs OWNER)
4. **Data Masking**: Analytics hide user PII
5. **ACID Compliance**: PostgreSQL for transactional integrity
6. **CORS**: Configured for frontend domain

## Scalability Considerations

- **Horizontal Scaling**: C++ engine can scale independently
- **Database Sharding**: PostgreSQL can be sharded by user ID
- **Cache Distribution**: Redis cluster for distributed caching
- **Vector DB**: FAISS supports batched queries for efficiency
- **Load Balancing**: Multiple backend/C++ instances behind LB
