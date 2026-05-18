## Full-Stack Streaming Platform Project

This is a full-stack streaming platform with a React frontend and Node.js backend.

### Project Structure
- `/client` - React frontend with Tailwind CSS, React Router, and Framer Motion
  - Vite-powered development with hot reload
  - Reusable components with Framer Motion animations
  - Authentication context and hooks
  - API service layer with Axios
  
- `/server` - Node.js backend with Express.js, MongoDB, and JWT Authentication
  - RESTful API with Express.js
  - MongoDB integration with Mongoose ODM
  - JWT-based authentication middleware
  - User model with password hashing (bcryptjs)
  
- `README.md` - Main project documentation and setup instructions

### Development Guidelines
- Frontend runs on **port 3000** (Vite dev server)
- Backend runs on **port 5000** (Node.js server)
- MongoDB connection string configured via environment variables
- All API endpoints require JWT authentication (except login/register)
- Use `npm run dev` from root to run both client and server simultaneously

### Key Technologies
- **Client**: React 18, Vite, Tailwind CSS, React Router v6, Framer Motion, Axios
- **Server**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, CORS

### Environment Setup
1. **Server**: Copy `server/.env.example` to `server/.env` and configure:
   - `PORT=5000`
   - `MONGODB_URI` (local or MongoDB Atlas)
   - `JWT_SECRET` (strong key for production)
   - `CORS_ORIGIN=http://localhost:3000`

2. **Client**: Copy `client/.env.example` to `client/.env`:
   - `VITE_API_URL=http://localhost:5000`

### Quick Start Commands
```bash
# Install all dependencies
npm install

# Run both client and server in development
npm run dev

# Or run separately
npm run dev:client  # Terminal 1
npm run dev:server  # Terminal 2

# Build for production
npm run build
```

### Project Features
- ✅ User registration and login
- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ MongoDB database integration
- ✅ Responsive UI with Tailwind CSS
- ✅ Smooth animations with Framer Motion
- ✅ Client-side routing with React Router
- ✅ API service layer with Axios
- ✅ Auth context and hooks for state management
- ✅ CORS support for secure cross-origin requests
