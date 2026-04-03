# Infrastructure Baseline — Sprint 2

This folder holds the lean DevOps baseline for Presales Orchestrator.

## Current intent
- Keep Sprint 2 infra light and practical.
- Align to the approved target architecture: **AWS ECS Fargate + RDS PostgreSQL + S3**.
- Do **not** overbuild production infrastructure code before the application contracts settle.

## Included now
- `docker/` for container baseline files.
- `environments/` for documented dev/staging env contracts.
- `deployment-notes.md` for the initial ECS/RDS/S3 plan.
- `github-actions.md` for CI/CD evolution notes.

## Intentionally deferred
- Terraform modules for production resources.
- ECS service/task definitions tied to a final app runtime.
- Secrets Manager automation.
- Monitoring dashboards and alarms beyond documentation placeholders.

Those land once Forge/Nova establish the Next.js app + worker runtime and Stratos can wire exact container commands, health checks, and migration steps.
