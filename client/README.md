# Streaming Platform Client

A modern React frontend for the streaming platform built with Vite, Tailwind CSS, and Framer Motion.

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`.

### Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/    # Reusable React components
├── pages/         # Page components
├── services/      # API service functions
├── styles/        # CSS files
├── App.jsx        # Main App component
└── main.jsx       # Entry point
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:5000
```

## Features

- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧭 **React Router** - Client-side routing
- ✨ **Framer Motion** - Smooth animations
- 🔐 **JWT Authentication** - Secure token-based auth
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Vite** - Lightning-fast build tool

## Technologies

- React 18
- Vite
- Tailwind CSS
- React Router v6
- Framer Motion
- Axios

## Available Scripts

| Script            | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Create production build  |
| `npm run preview` | Preview production build |

## Deployment

Build the project and deploy the `dist/` folder to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Troubleshooting

### Port 3000 already in use

```bash
VITE_PORT=3001 npm run dev
```

### API connection issues

Ensure:

- Backend is running on port 5000
- `VITE_API_URL` matches your backend URL
- CORS is properly configured on backend

## Learn More

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)
- [Framer Motion Docs](https://www.framer.com/motion/)
