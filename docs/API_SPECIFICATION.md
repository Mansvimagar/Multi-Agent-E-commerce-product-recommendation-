# API Specification

## Base URL
```
http://localhost:3001/api
```

## Authentication Endpoints

### Sign Up
```
POST /auth/sign-up
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "role": "USER"  // or "OWNER"
}

Response (201):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

### Sign In
```
POST /auth/sign-in
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

### Sign Out
```
POST /auth/sign-out
Authorization: Bearer {token}

Response (200):
{
  "message": "Successfully signed out"
}

Note: Token is added to Redis blacklist
```

## Product Endpoints

### Get Products (Paginated)
```
GET /products?page=1&limit=20
Authorization: Bearer {token}

Response (200):
{
  "data": [
    {
      "id": "uuid",
      "name": "Product Name",
      "description": "Description",
      "price": 99.99,
      "brand": "Brand",
      "category": "Category",
      "stock": 100,
      "images": ["url1", "url2"],
      "rating": 4.5
    }
  ],
  "total": 500
}
```

### Get Product Details
```
GET /products/{id}
Authorization: Bearer {token}

Response (200):
{
  "id": "uuid",
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "brand": "Brand",
  "category": "Category",
  "stock": 100,
  "images": ["url1"],
  "rating": 4.5,
  "reviews": [
    {
      "id": "uuid",
      "userId": "uuid",
      "rating": 5,
      "comment": "Great product!"
    }
  ]
}
```

### Search Products
```
GET /products/search?q=laptop&limit=10
Authorization: Bearer {token}

Response (200):
{
  "data": [
    {
      "id": "uuid",
      "name": "Laptop Pro",
      "price": 1299.99,
      "brand": "Brand"
    }
  ]
}

Note: Uses Trie search for O(m) complexity
```

## Recommendation Endpoints

### Get Personalized Recommendations
```
GET /recommendations?topK=10
Authorization: Bearer {token}

Response (200):
{
  "recommendations": [
    {
      "productId": "uuid",
      "productName": "Recommended Product",
      "score": 0.87,
      "reason": "Based on your interests"
    }
  ]
}

Note: Sub-millisecond latency guaranteed by C++ engine
```

## Events Endpoints

### Track User Event
```
POST /events
Authorization: Bearer {token}
Content-Type: application/json

{
  "productId": "uuid",
  "eventType": "view"  // view, click, cart_add, like
}

Response (201):
{
  "id": "uuid",
  "eventType": "view",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Cart Endpoints

### Add to Cart
```
POST /cart/items
Authorization: Bearer {token}
Content-Type: application/json

{
  "productId": "uuid",
  "quantity": 1
}

Response (201):
{
  "cartId": "uuid",
  "itemId": "uuid",
  "quantity": 1
}
```

### Get Cart
```
GET /cart
Authorization: Bearer {token}

Response (200):
{
  "id": "uuid",
  "items": [
    {
      "id": "uuid",
      "productId": "uuid",
      "quantity": 1,
      "product": { ... }
    }
  ],
  "totalPrice": 99.99
}
```

## Analytics Endpoints (Owner Only)

### Get Analytics Stats
```
GET /analytics/stats
Authorization: Bearer {token}
Role: OWNER

Response (200):
{
  "totalViews": 5000,
  "totalClicks": 1200,
  "likesToCartRatio": 0.35,
  "brandPopularity": {
    "Brand A": 1000,
    "Brand B": 800
  },
  "trendingSegments": ["Electronics", "Accessories"]
}

Note: Data is masked - no user PII exposed
```

## Error Responses

### 401 Unauthorized
```
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Token is invalid or expired"
}
```

### 403 Forbidden
```
{
  "statusCode": 403,
  "message": "Forbidden",
  "error": "User role does not have access"
}
```

### 404 Not Found
```
{
  "statusCode": 404,
  "message": "Not Found",
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```
{
  "statusCode": 500,
  "message": "Internal Server Error",
  "error": "Error details"
}
```
