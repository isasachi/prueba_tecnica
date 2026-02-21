# Sports API - REST Backend

A simple REST API built with Node.js, Express, TypeScript, MySQL, and Sequelize.

## Prerequisites

- Node.js 18+
- MySQL 8+

## Setup

### 1. Create MySQL Database

```sql
CREATE DATABASE sports_api;
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sports_api
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=24h
```

### 3. Install & Run

```bash
npm install
npm run dev
```

The server will start and automatically sync database tables.

## Scripts

- `npm run dev` - Development with hot reload
- `npm run build` - Build to `dist/`
- `npm start` - Run production build

## API Endpoints

### Health
- `GET /health` - Public health check

### Auth
- `POST /auth/signup` - Register new user
- `POST /auth/signin` - Login

### Dashboard
- `GET /dashboard` - Admin only (role 0)

### Products
- `GET /products` - List products (auth required)
- `GET /products/:id` - Get product (auth required)
- `POST /products` - Create product (admin only)
- `PUT /products/:id` - Update product (admin only)
- `PATCH /products/:id` - Partial update (admin only)
- `DELETE /products/:id` - Delete product (admin only)

## cURL Examples

### Signup (Regular User)
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "lastname": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "document": "AB123456",
    "country": "USA",
    "date_register": "2024-01-15",
    "gender": "male",
    "password": "password123",
    "password_confirm": "password123"
  }'
```

### Signup (Admin - rol=0)
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "lastname": "User",
    "email": "admin@example.com",
    "phone": "9999999999",
    "document": "ADMIN001",
    "country": "USA",
    "date_register": "2024-01-15",
    "gender": "male",
    "rol": 0,
    "password": "adminpass123",
    "password_confirm": "adminpass123"
  }'
```

### Signin
```bash
curl -X POST http://localhost:3000/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "adminpass123"
  }'
```

Response includes:
- `token` - JWT token
- `redirectTo` - "/dashboard" for admin, null for user

### Dashboard (Admin Only)
```bash
curl http://localhost:3000/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Product (Admin Only)
```bash
curl -X POST http://localhost:3000/products \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sports Polo",
    "price": 40.00,
    "brand": "Adidas"
  }'
```

### List Products
```bash
curl http://localhost:3000/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get Product by ID
```bash
curl http://localhost:3000/products/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Update Product (Full)
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Sports Polo",
    "price": 55.00,
    "brand": "Nike"
  }'
```

### Partial Update Product
```bash
curl -X PATCH http://localhost:3000/products/1 \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "price": 45.00 }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:3000/products/1 \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

## Error Responses

All errors follow this format:

```json
{
  "statusCode": 400,
  "message": "Validation error",
  "details": [...]
}
```

Status codes:
- `400` - Validation error
- `401` - Unauthorized / Invalid token
- `403` - Forbidden (insufficient permissions)
- `404` - Resource not found
- `409` - Conflict (duplicate email)
- `500` - Internal server error

## User Roles

- `0` - Admin (full access)
- `1` - User (read-only access to products)

Default role is `1` (user) if not specified.
