# Streaming Platform - Setup Guide

Welcome to the Full-Stack Streaming Platform! Follow this guide to get started with development.

## Prerequisites

Before you begin, make sure you have installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** - Choose one:
  - **Local**: [Download MongoDB Community](https://www.mongodb.com/try/download/community)
  - **Cloud**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free tier available)
- **Git** (optional) - [Download](https://git-scm.com/)

Verify installation:

```bash
node --version
npm --version
```

## Step 1: Install Root Dependencies

Install `concurrently` to run both client and server simultaneously:

```bash
npm install
```

## Step 2: Setup Server

### Install Server Dependencies

```bash
cd server
npm install
```

### Configure Environment Variables

1. Create a `.env` file in the `server` directory:

```bash
cp .env.example .env
```

2. Edit `server/.env` with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration (choose one)
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/streaming-platform

# Option 2: MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/streaming-platform?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### MongoDB Setup

#### Option A: Local MongoDB

1. **On Windows**:
   - Download MongoDB Community Edition
   - Install it (default installation is fine)
   - MongoDB will start automatically as a service
   - Verify: Open Command Prompt and run `mongosh`

2. **On macOS** (with Homebrew):

   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community
   ```

3. **On Linux** (Ubuntu):
   ```bash
   sudo apt-get install mongodb
   sudo systemctl start mongodb
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Click "Connect" → "Drivers"
5. Copy the connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/database`)
6. Replace in `.env`: `MONGODB_URI=<your_connection_string>`

## Step 3: Setup Client

### Install Client Dependencies

```bash
cd ../client
npm install
```

### Configure Environment Variables

1. Create a `.env` file in the `client` directory:

```bash
cp .env.example .env
```

2. The default configuration should work:

```env
VITE_API_URL=http://localhost:5000
```

## Step 4: Run the Project

### Option A: Run Both Simultaneously (Recommended)

From the **root** directory:

```bash
npm run dev
```

This starts:

- **Frontend**: http://localhost:3000 (auto-opens in browser)
- **Backend**: http://localhost:5000

### Option B: Run Separately (Useful for Debugging)

**Terminal 1** - Frontend:

```bash
npm run dev:client
```

**Terminal 2** - Backend:

```bash
npm run dev:server
```

## Step 5: Test the Application

1. **Frontend**: Visit `http://localhost:3000`
2. **API Health Check**: Visit `http://localhost:5000/api/health`
3. **Try Registration**:
   - Click "Sign Up" on the homepage
   - Fill in username, email, and password
   - Click "Sign Up"
4. **Try Login**:
   - Click "Sign In" on the homepage
   - Use the credentials you just created

## Troubleshooting

### MongoDB Connection Error

**Error**: `connect ECONNREFUSED`

**Solutions**:

- Ensure MongoDB is running
  - Windows: Check Services (mongod should be running)
  - macOS: Run `brew services start mongodb-community`
  - Linux: Run `sudo systemctl start mongodb`
- Verify connection string in `.env`
- Test connection: Run `mongosh` in terminal

### Port Already in Use

**Error**: `EADDRINUSE: address already in use`

**Solutions**:

For port 3000:

```bash
VITE_PORT=3001 npm run dev:client
```

For port 5000, edit `server/.env`:

```env
PORT=5001
```

### CORS Errors

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:

- Ensure backend is running
- Check `CORS_ORIGIN` in `server/.env` matches frontend URL
- Verify `VITE_API_URL` in `client/.env` matches backend URL

### Module Not Found

**Error**: `Cannot find module...`

**Solutions**:

```bash
# Reinstall dependencies
rm -rf node_modules client/node_modules server/node_modules
npm install
```

### JWT Token Issues

**Error**: `Token is not valid` or `Not authorized to access this route`

**Solutions**:

- Ensure `JWT_SECRET` is set in `server/.env`
- Make sure token is being sent in `Authorization: Bearer <token>` header
- Check if token has expired (set longer `JWT_EXPIRE` in `.env`)

## Project Structure Overview

```
streaming-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context (Auth)
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API calls
│   │   ├── App.jsx         # Main component
│   │   └── main.jsx        # Entry point
│   ├── .env.example        # Environment template
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Configuration (DB)
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth middleware
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   └── index.js        # Server entry
│   ├── .env.example        # Environment template
│   └── package.json
│
├── .gitignore              # Git ignore rules
├── .github/
│   └── copilot-instructions.md
├── package.json            # Root dependencies
└── README.md               # Project documentation
```

## Next Steps

1. **Explore the Code**: Understand the component and server structure
2. **Customize**: Add your own features and styling
3. **Test**: Write tests for components and API endpoints
4. **Deploy**: When ready, deploy to production

## Useful Commands

```bash
# Development
npm run dev              # Run both client and server
npm run dev:client       # Run client only
npm run dev:server       # Run server only

# Build
npm run build            # Build client and server
npm run build:client     # Build client only
npm run build:server     # Build server only

# Production
npm start                # Run production server

# Database (if using local MongoDB)
mongosh                  # Connect to MongoDB shell
```

## Documentation

- [Root README.md](./README.md) - Complete project documentation
- [Client README.md](./client/README.md) - Frontend documentation
- [Server README.md](./server/README.md) - Backend documentation

## Support

For issues:

1. Check the Troubleshooting section above
2. Review the relevant README.md file
3. Ensure all prerequisites are installed
4. Check that all environment variables are correctly set

## Ready to Code! 🚀

You're all set! Start building amazing features on the streaming platform.

Happy coding!
