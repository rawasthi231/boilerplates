# Express Boilerplate

A production-grade Express.js boilerplate with TypeScript, Prisma, Redis, JWT, Zod, Winston, Jest, Docker, and strict best practices.

## Features
- TypeScript throughout (no `any`)
- Modular routing (Express Router)
- API versioning (`/api/v1`)
- Centralized async error handling
- Environment config via dotenv
- Security: Helmet, CORS, rate limiting
- JWT authentication & role-based authorization
- Zod validation
- Winston logging
- PostgreSQL (Prisma, pooling, migrations, soft deletes)
- Redis caching scaffold
- Jest + supertest for tests (80%+ coverage)
- ESLint, Prettier
- Docker-ready

## Setup
1. `cp .env.example .env` and fill in secrets
2. `npm install`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run dev`

## Scripts
- `dev`: Start in dev mode
- `build`: Compile TypeScript
- `start`: Run compiled app
- `test`: Run tests with coverage
- `lint`: Lint code
- `format`: Format code
- `prisma:migrate`: Run DB migrations
- `prisma:studio`: Open Prisma Studio

## Project Structure
```
src/
  api/v1/routes/         # Express routers
  api/v1/controllers/    # Route controllers
  api/v1/services/       # Business logic
  api/v1/repositories/   # DB access
  api/v1/middleware/     # Middleware (auth, error, etc.)
  api/v1/utils/          # Utilities (logger, constants, etc.)
  config/                # App, DB, Redis config
  app.ts                 # Express app setup
  server.ts              # Entry point
prisma/                  # Prisma schema & migrations
```

## Standards
- Follows [global_rules.md](../global_rules.md)
- SOLID, DRY, KISS, YAGNI
- No hardcoded secrets
- Proper error handling & logging
- 80%+ test coverage

## Docker
- See `Dockerfile` for local dev

## License
MIT 