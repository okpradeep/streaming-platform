# Streaming Platform Server

A Node.js/Express backend for the streaming platform with MongoDB integration and JWT authentication.

## Quick Start

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

The server will run on `http://localhost:5000`.

### Production

```bash
npm start
```

## Project Structure

```
src/
├── config/         # Configuration files (database)
├── models/         # Mongoose schemas
├── routes/         # API routes
├── controllers/    # Route handlers
├── middleware/     # Custom middleware
└── index.js        # Server entry point
```

## Environment Variables

Create a `.env` file with:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/streaming-platform
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/streaming-platform

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint             | Description        | Auth |
| ------ | -------------------- | ------------------ | ---- |
| POST   | `/api/auth/register` | Create new account | ❌   |
| POST   | `/api/auth/login`    | Login user         | ❌   |
| POST   | `/api/auth/logout`   | Logout user        | ✅   |

### Health Check

| Method | Endpoint      | Description   |
| ------ | ------------- | ------------- |
| GET    | `/api/health` | Server status |

## Features

- 🚀 **Express.js** - Web framework
- 🗄️ **MongoDB** - NoSQL database
- 🔐 **JWT** - Token-based authentication
- 🛡️ **CORS** - Cross-origin requests
- 📤 **Multer** - File uploads
- 🔧 **Environment Config** - dotenv support

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose ODM
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- Multer

## Available Scripts

| Script          | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start with hot reload (nodemon) |
| `npm start`     | Start production server         |
| `npm run build` | Build command (placeholder)     |

## Authentication Flow

1. **Register**: POST `/api/auth/register` with `username`, `email`, `password`
2. **Login**: POST `/api/auth/login` with `email`, `password`
3. **Protected Routes**: Include `Authorization: Bearer <token>` header
4. **Logout**: POST `/api/auth/logout` with valid token

## Middleware

### Authentication Middleware

Protects routes that require JWT token:

```javascript
import { protect } from "./middleware/auth.js";

router.post("/protected-route", protect, controller);
```

## Database

### User Model

```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date (auto)
}
```

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token validation
- ✅ CORS protection
- ✅ Environment variables for secrets
- ✅ Input validation

## Error Handling

The server includes global error handling middleware that returns proper HTTP status codes and messages.

## CORS Configuration

CORS is configured to allow requests from the frontend URL specified in `CORS_ORIGIN`.

## MongoDB Setup

### Local MongoDB

```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

### MongoDB Atlas (Cloud)

1. Create account at [mongodb.com](https://www.mongodb.com)
2. Create a cluster
3. Get connection string
4. Update `.env` with connection string

## Troubleshooting

### MongoDB Connection Failed

- Ensure MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Check network access (for Atlas)

### Port 5000 Already in Use

Change in `.env`:

```env
PORT=5001
```

### CORS Errors

Ensure `CORS_ORIGIN` in `.env` matches frontend URL.

### JWT Errors

- Check `JWT_SECRET` is set in `.env`
- Verify token format in Authorization header
- Ensure token hasn't expired

## Learn More

- [Express.js Docs](https://expressjs.com)
- [Mongoose Docs](https://mongoosejs.com)
- [JWT Docs](https://jwt.io)
- [MongoDB Docs](https://docs.mongodb.com)

## Deployment

Deploy to:

- Heroku
- AWS
- DigitalOcean
- Render
- Railway

Remember to:

1. Set environment variables in production
2. Use MongoDB Atlas for database
3. Enable HTTPS
4. Update `JWT_SECRET` with a strong key
