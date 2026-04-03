# Local Setup Notes

## Goal
Give Sprint 2 builders a predictable local baseline without waiting for full cloud deployment.

## Option 1 — fastest: run the prototype directly
```bash
cd prototype
npm install
npm run dev
```
Open `http://localhost:5173`.

## Option 2 — run the container baseline
```bash
docker compose up --build
```
Open:
- App bridge: `http://localhost:8080`
- MailHog UI: `http://localhost:8025`

## Environment files
1. Copy `.env.example` to `.env` when the real app scaffold lands.
2. Do **not** commit real secrets.
3. Use fake/local credentials for MailHog and LocalStack.

## What this setup is and is not
This is a **baseline** for local iteration and CI shape.
It is **not** the final runtime for staging or production.

## Planned follow-up once Forge/Nova scaffold the app
- replace prototype-only Docker build with Next.js app image
- add worker package and real worker container command
- add Prisma migration commands
- add health/readiness endpoints in the app runtime
- wire Sentry and cloud log correlation
