# GitHub Actions Baseline

## Added in Sprint 2
- `prototype-ci` job
  - `npm ci`
  - `npx tsc --noEmit`
  - `npm run build`
- `docker-baseline` job
  - validates the root web Dockerfile builds successfully
- `deploy-plan` placeholder job
  - documents the intended ECS deployment path without pretending deployment is ready

## Why this is intentionally modest
The repo currently contains the approved prototype rather than the final Next.js monolith + worker runtime. Shipping a fake deploy workflow now would create churn and broken assumptions.

## Expected next upgrade once Forge/Nova land the app scaffold
- split web and worker build jobs
- Prisma validation and migration verification against ephemeral Postgres
- ECR login + push
- ECS task definition render
- staged deploy jobs with GitHub environments (`dev`, `staging`, `production`)
- smoke tests and rollback hooks
