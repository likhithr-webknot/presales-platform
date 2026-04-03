# Presales Orchestrator

Internal Webknot application for managing the presales lifecycle from first meeting through SOW.

## Current status
- Product planning docs complete (`SPEC.md`, `HLD.md`, `LLD.md`, `SPRINTS.md`)
- Sprint 1 design docs + runnable prototype complete
- Sprint 2 foundation in progress

## App stack
- Next.js 15
- React
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- Zod
- Prisma (schema scaffolded)

## Local development
1. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npm run dev
   ```

## Current Sprint 2 foundation
- app router shell
- protected app layout
- engagement list/detail/intake pages
- health endpoint
- engagement/intake API route scaffolding
- Prisma schema scaffold for core Sprint 2 entities
- env/config baseline

## Next implementation steps
- wire real auth via Google Workspace / Auth.js
- add Prisma client and actual DB integration
- connect frontend hooks to real route handlers
- add file upload endpoint and storage binding
- add Stratos CI/CD + container baseline
