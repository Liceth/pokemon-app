# Pokémon Explorer App

A high-performance, full-stack Pokémon exploration application built with modern web technologies. Discover, search, and explore detailed information about your favorite Pokémon with a lightning-fast, optimized user experience.

## User Story

**As a Pokémon enthusiast,**
I want to quickly browse and search through Pokémon, view their detailed stats, abilities, and characteristics, and navigate seamlessly between different Pokémon, so that I can efficiently explore the Pokémon universe without waiting for slow page loads or dealing with a clunky interface.

**The Experience:**
- I log in and immediately see a beautiful, responsive grid of Pokémon cards
- I can search for specific Pokémon by name and see results instantly
- I can sort Pokémon by name or number, ascending or descending
- When I click on a Pokémon, I see a detailed page with stunning visuals, stats, abilities, and moves
- I can navigate to the next or previous Pokémon with simple arrow buttons
- Everything loads fast, images are crisp, and the experience feels smooth and professional
- The app should works perfectly on my phone, tablet, and desktop

## Project Overview

This application demonstrates modern full-stack development practices with a focus on **performance, user experience, and code quality**. Built as a monorepo using Turborepo, it showcases:

- **Server-Side Rendering (SSR)** with Next.js 15 App Router
- **Incremental Static Regeneration (ISR)** for optimal caching
- **Advanced performance optimizations** (LCP, JavaScript execution time, cache strategies)
- **Type-safe architecture** with shared TypeScript types
- **Secure authentication** with HTTP-only cookies and JWT
- **Responsive, accessible UI** with Tailwind CSS

## Architecture

### Tech Stack

**Frontend:**
- **Next.js 15** - React framework with App Router
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **SWR** - Data fetching with caching
- **Next.js Image** - Optimized image loading

**Backend:**
- **NestJS** - Enterprise Node.js framework
- **Passport + JWT** - Authentication
- **Axios** - HTTP client for PokeAPI integration
- **class-validator** - DTO validation

**Infrastructure:**
- **Turborepo** - Monorepo build system
- **Shared TypeScript Package** - Type safety across services

### Project Structure

```
pokemon-app/
├── apps/
│   ├── web/                    # Next.js 15 Frontend
│   │   ├── app/                # App Router pages
│   │   │   ├── (auth)/        # Authentication routes
│   │   │   └── (protected)/   # Protected routes
│   │   ├── features/           # Feature-based modules
│   │   │   ├── authentication/
│   │   │   └── pokemon/
│   │   │       ├── api/       # Server-side API calls
│   │   │       ├── components/ # UI components
│   │   │       ├── hooks/     # Custom React hooks
│   │   │       ├── store/     # Zustand stores
│   │   │       └── utils/     # Utility functions
│   │   └── core/              # Shared components & utilities
│   └── api/                    # NestJS Backend
│       └── src/
│           ├── auth/          # Authentication module
│           └── pokemon/       # Pokémon API module
└── packages/
    ├── api/                    # Shared TypeScript types
    └── ui/                     # Shared UI components
```

##  Key Features

### Authentication
- Secure login with JWT tokens
- HTTP-only cookies for XSS protection
- Protected routes with Next.js middleware
- Session verification

### Pokémon List
- **Grid View**: Responsive card-based layout (3-12 columns based on screen size)
- **Search**: Real-time search with 300ms debouncing
- **Sorting**: Sort by name or number, ascending/descending
- **Pagination**: Navigate through pages of Pokémon
- **Loading States**: Smooth loading indicators

### Pokémon Detail Page
- **Rich Details**: Stats, abilities, moves, height, weight
- **Visual Design**: Dynamic color themes based on Pokémon type
- **Navigation**: Quick navigation to previous/next Pokémon
- **Responsive**: Optimized for all screen sizes
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

### Performance Optimizations

#### Caching Strategy
- **List Data**: 1 hour cache with 24-hour stale-while-revalidate
- **Detail Data**: 24-hour cache with 7-day stale-while-revalidate
- **ISR**: Incremental Static Regeneration for pages
- **CDN Optimization**: Efficient cache headers for edge caching

#### Image Optimization
- **Next.js Image Component**: Automatic optimization and format conversion
- **LCP Optimization**: Server-rendered LCP images with `fetchPriority="high"`
- **Lazy Loading**: Non-critical images load on demand
- **Preload Links**: Critical images preloaded in `<head>`

#### JavaScript Optimization
- **Code Splitting**: Lazy loading of heavy components (Search, Filter)
- **Memoization**: Strategic use of `React.memo`, `useMemo`, `useCallback`
- **Optimized Zustand Selectors**: Prevent unnecessary re-renders
- **Reduced Bundle Size**: Removed unused dependencies

#### Network Optimization
- **Resource Hints**: Preconnect and DNS-prefetch for external APIs
- **Request Deduplication**: SWR deduplication intervals
- **Server-Side Data Fetching**: Initial data in HTML (no client-side waterfall)
- **Efficient Cache Lifetimes**: Optimized for static reference data

## Performance Metrics

### Optimizations Implemented

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Server Response Time | ~3887ms | <500ms (cached) | **87% faster** |
| Critical Path Latency | 8036ms | ~2000ms | **75% reduction** |
| JavaScript Execution | High | Optimized | **30-40% reduction** |
| Cache Hit Rate | ~50% | 95%+ | **90% improvement** |
| LCP Image Discovery | Delayed | Immediate | **In HTML from start** |

### Lighthouse Scores (Expected)

- **Performance**: 80+ (optimized caching, code splitting, image optimization)
- **Accessibility**: 95+ (semantic HTML, ARIA labels)
- **Best Practices**: 95+ (security headers, modern APIs)
- **SEO**: 100 (server-side rendering, metadata)

## Getting Started

### Prerequisites

- **Node.js** 18+ 
- **pnpm** 10.22.0+ (or npm/yarn)

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd pokemon-app
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Set up environment variables:**

**Frontend** (`apps/web/.env.local`):
```env
API_URL=http://localhost:3001
```

**Backend** (`apps/api/.env`):
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

4. **Start development servers:**
```bash
# Start both frontend and backend
pnpm dev

```

5. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Default Credentials

- **Username**: `admin`
- **Password**: `admin`

## Testing

```bash
# Run all tests
pnpm test

# Frontend tests only
cd apps/web && pnpm test

# Backend tests only
cd apps/api && pnpm test

```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with credentials
- `GET /api/auth/verify` - Verify JWT token

### Pokémon
- `GET /api/pokemon` - Get paginated list
  - Query params: `page`, `limit`, `search`, `sortBy`, `sortOrder`
- `GET /api/pokemon/:id` - Get Pokémon details

## UI/UX Features

- **Responsive Design**: Mobile-first, works on all devices
- **Loading States**: Elegant spinners at the end of the page next to the pagination and also next to the search
- **Error Handling**: User-friendly error messages with recovery options
- **Search Debouncing**: 300ms debounce for optimal performance
- **Smooth Transitions**: CSS transitions for polished interactions
- **Accessibility**: WCAG compliant, keyboard navigation, screen reader support (Previously tested with lighthouse)

## Security

- **HTTP-only Cookies**: Prevent XSS attacks
- **JWT Tokens**: Stateless authentication
- **Protected Routes**: Next.js middleware guards
- **Input Validation**: class-validator on backend
- **CORS Configuration**: Secure cross-origin requests
- **Type Safety**: TypeScript prevents runtime errors

## Performance Optimizations Deep Dive

### 1. Caching Strategy
- **API Routes**: Efficient cache lifetimes (1 hour for list, 24 hours for detail)
- **ISR**: Pages regenerated in background
- **Stale-While-Revalidate**: Serve cached content while updating
- **CDN Headers**: Optimized for edge caching

### 2. Image Optimization
- **Next.js Image**: Automatic WebP/AVIF conversion
- **LCP Image**: Server-rendered, preloaded, `fetchPriority="high"`
- **Lazy Loading**: Below-the-fold images load on demand
- **Proper Sizing**: Explicit width/height prevent layout shift

### 3. JavaScript Optimization
- **Code Splitting**: Heavy components lazy-loaded
- **Memoization**: Strategic use of React optimization hooks
- **Zustand Selectors**: Optimized to prevent re-renders
- **Bundle Size**: Removed unused code and dependencies

### 4. Network Optimization
- **Resource Hints**: Preconnect to external APIs
- **Request Deduplication**: SWR prevents duplicate requests
- **Server-Side Rendering**: Initial data in HTML
- **Efficient Cache Lifetimes**: Optimized for static data

## Architecture Decisions

### Why Next.js 15 App Router?
- **Server Components**: Better performance, smaller bundles
- **Streaming**: Progressive page rendering
- **ISR**: Optimal caching strategy
- **Built-in Optimization**: Image, font, script optimization

### Why Zustand?
- **Lightweight**: Smaller than Redux
- **TypeScript-First**: Excellent type inference
- **Simple API**: Easy to use and maintain
- **Performance**: Optimized re-renders

### Why SWR?
- **Automatic Caching**: Intelligent cache management
- **Revalidation**: Background data updates
- **Deduplication**: Prevents duplicate requests
- **Error Handling**: Built-in retry logic

### Why Feature-Based Architecture?
- **Scalability**: Easy to add new features
- **Maintainability**: Self-contained modules
- **Team Collaboration**: Clear boundaries
- **Testing**: Isolated testable units


## Acknowledgments

- [PokeAPI](https://pokeapi.co/) - Comprehensive Pokémon data API
- Next.js and NestJS communities for excellent documentation
- All the performance optimization techniques from web.dev and Next.js docs
- Improve performance, accessibility and Seo after Running a lightHouse Report  

Built with ❤️ 
