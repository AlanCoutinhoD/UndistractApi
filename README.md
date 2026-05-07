# Undistract API

A REST API built with Node.js using clean architecture principles, providing user authentication.

## Installation

```bash
npm install
```

## Running

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

The server runs on port 3001 by default.

## API Endpoints

### Register User
POST /api/auth/register

Body:
```json
{
  "username": "testuser",
  "password": "password123",
  "email": "test@example.com"
}
```

### Login
POST /api/auth/login

Body:
```json
{
  "username": "testuser",
  "password": "password123"
}
```

Response includes JWT token.

### Protected Route Example
GET /api/auth/profile

Headers:
```
Authorization: Bearer <token>
```

## Architecture

This project follows Clean Architecture principles:

- **Domain**: Business entities and rules
- **Application**: Use cases and business logic
- **Infrastructure**: External concerns (database, services)
- **Interfaces**: Web framework and delivery mechanisms

## Testing

To test the API, you can use tools like Postman or curl.

Example curl for login:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```