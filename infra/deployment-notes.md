# Deployment Notes

## Target runtime
- **Compute:** AWS ECS Fargate
- **Database:** Amazon RDS PostgreSQL 16
- **Storage:** Amazon S3 for uploads, exports, templates
- **Ingress:** ALB for app traffic; optional CloudFront later if internal access model benefits
- **Secrets:** AWS Secrets Manager / SSM Parameter Store
- **Email:** AWS SES
- **Observability:** CloudWatch first, Sentry once app runtime is in place

## Environment baseline

### Dev
- Shared developer setup is local-first.
- Docker Compose provides:
  - PostgreSQL
  - MailHog
  - LocalStack S3
  - prototype web container
- Builders can still run the prototype locally via Vite if preferred.

### Staging
- Single ECS Fargate web service.
- Separate ECS Fargate worker service once the worker scaffold exists.
- Single-AZ RDS is acceptable early in staging.
- Private S3 buckets per function: uploads, exports, templates.
- Domain/TLS can wait until app auth/runtime is finalized.

### Production direction (not implemented yet)
- ECS Fargate web + worker services with separate scaling policies.
- Multi-AZ RDS.
- Private subnets for app tasks and DB.
- ALB with HTTPS termination.
- Secrets in AWS-managed stores only.

## Container plan

### Web
- Current Dockerfile packages the existing `prototype/` Vite app into Nginx.
- This is a **bridge artifact** only for Sprint 2.
- Replace with Next.js app image once Forge/Nova migrate from prototype to the monolith scaffold.

### Worker
- `infra/docker/Dockerfile.worker` is a placeholder for the future async worker runtime.
- It exists to establish repo shape and CI/CD expectations without faking a complete worker.

## CI/CD direction
1. PR/main branch checks: install, typecheck, build.
2. Container baseline build validation.
3. Next stage once app scaffold exists:
   - Prisma validate/migration check
   - image push to ECR
   - ECS deploy to dev/staging
   - smoke check against `/health`
4. Production remains manual approval only.

## Health checks
- Nginx bridge image exposes `/health` now.
- Final app must expose:
  - `/health/live`
  - `/health/ready`
  - optional worker heartbeat metric/log

## Secrets guidance
- Never commit real secrets.
- Use `.env.example` for variable contract only.
- Local dev may use MailHog/LocalStack credentials.
- CI/CD and deployed environments should source secrets from GitHub Actions secrets and AWS-managed stores.
