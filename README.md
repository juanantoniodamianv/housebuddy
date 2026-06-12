# HouseBuddy

A marketplace connecting clients who need household services with trusted local professionals. Clients can browse and book services like cleaning, plumbing, electrical work, painting, gardening, and more. Workers can list their services, manage bookings, and grow their client base.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB with Mongoose |
| Authentication | Clerk |
| Monorepo | pnpm workspaces |
| Testing | Vitest, React Testing Library |
| CI/CD | GitHub Actions |

## Project Structure

```
housebuddy/
├── apps/
│   ├── frontend/        # Next.js app — port 3000
│   └── backend/         # Express API — port 4000
└── packages/
    └── shared/          # Shared TypeScript types
```

The frontend follows **atomic design** for its component architecture:

```
src/components/
├── atoms/       # Button, Input, Badge, Avatar, Rating, Spinner…
├── molecules/   # FormField, SearchBar, UserInfo, PriceDisplay…
└── organisms/   # ServiceCard, WorkerProfileCard, BookingCard…
```

## Getting Started

**Prerequisites:** Node.js ≥ 20, pnpm ≥ 9

### 1. Clone and install

```bash
git clone https://github.com/juanantoniodamianv/housebuddy.git
cd housebuddy
pnpm install
```

### 2. Configure environment variables

```bash
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/backend/.env.example apps/backend/.env
```

Fill in your Clerk keys and MongoDB URI in both `.env` files.

### 3. Run in development

```bash
pnpm dev
```

This starts both the frontend (`localhost:3000`) and the backend (`localhost:4000`) in parallel.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start all apps in parallel |
| `pnpm build` | Build all apps |
| `pnpm test` | Run all test suites |
| `pnpm typecheck` | TypeScript check all workspaces |
| `pnpm lint` | ESLint all workspaces |
| `pnpm format` | Prettier — format all files |
| `pnpm format:check` | Prettier — check formatting |

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/services` | List services (supports `?q=` and `?category=`) |
| `GET` | `/api/services/:id` | Get a single service |
| `POST` | `/api/services` | Create a service (workers only) |
| `PATCH` | `/api/services/:id` | Update a service |
| `DELETE` | `/api/services/:id` | Delete a service |
| `GET` | `/api/bookings` | List bookings for the current user |
| `POST` | `/api/bookings` | Create a booking (clients only) |
| `PATCH` | `/api/bookings/:id/status` | Update booking status |
| `POST` | `/api/bookings/:id/review` | Leave a review on a completed booking |
| `GET` | `/api/users/me` | Get current user profile |
| `PATCH` | `/api/users/me` | Update current user profile |
| `GET` | `/api/users/workers/:id` | Get a public worker profile |
| `GET` | `/api/health` | Health check |

## CI/CD

GitHub Actions runs on every push and pull request to `main` or `develop`:

1. **Lint & Type Check** — ESLint + `tsc --noEmit`
2. **Test Frontend** — Vitest with coverage report
3. **Test Backend** — Vitest with coverage report
4. **Build** — Next.js and Express production builds

## License

MIT
