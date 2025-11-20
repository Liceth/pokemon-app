# Quick Start Guide

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

**Frontend** (`apps/web/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
API_URL=http://localhost:3001
```

**Backend** (`apps/api/.env`):
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

### 3. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or individually:
# Terminal 1 - Backend
cd apps/api && npm run dev

# Terminal 2 - Frontend  
cd apps/web && npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

### 5. Login

- **Username**: `admin`
- **Password**: `admin`

## Project Structure Overview

```
pokemon-app/
├── apps/
│   ├── web/              # Next.js 15 Frontend
│   │   ├── app/          # App Router (pages)
│   │   ├── features/     # Feature modules
│   │   └── core/         # Shared utilities
│   └── api/              # NestJS Backend
│       └── src/
│           ├── auth/     # Authentication
│           └── pokemon/  # Pokémon API
└── packages/
    └── api/              # Shared TypeScript types
```

## Run Tests

```bash
# All tests
npm run test

# Frontend only
cd apps/web && npm run test

# Backend only
cd apps/api && npm run test
```

##  Build for Production

```bash
npm run build
``` 

##  Troubleshooting

### Port Already in Use
Change ports in `.env` files or kill the process:
```bash
# Find process on port 3000
lsof -ti:3000 | xargs kill -9

# Find process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Module Not Found
```bash
# Clean install
rm -rf node_modules apps/*/node_modules packages/*/node_modules
npm install
```

### Type Errors
```bash
# Rebuild shared package
cd packages/api && npm run build
```

## Next Steps

1. Explore the codebase structure
2. Read the [README.md](./README.md) for detailed architecture
3. Check out the feature modules in `apps/web/features/`
4. Review the API endpoints in `apps/api/src/`

