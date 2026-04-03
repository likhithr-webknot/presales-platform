# ECS Task Baseline (Planning Placeholder)

This is intentionally documentation, not final task-definition JSON.

## Web task (future)
- Container image: ECR app image
- Port: 3000
- Health endpoint: `/health/ready`
- CPU/memory starting point: 512 CPU / 1024 MB
- Desired count:
  - dev: 1
  - staging: 1
  - prod: 2+

## Worker task (future)
- Container image: ECR worker image
- No public port
- Queue consumers for pg-boss jobs
- CPU/memory starting point: 512 CPU / 1024 MB
- Desired count:
  - dev: 1
  - staging: 1
  - prod: 1-2 depending on queue depth

## Shared env requirements
- `DATABASE_URL`
- `AWS_REGION`
- `S3_BUCKET_UPLOADS`
- `S3_BUCKET_EXPORTS`
- `S3_BUCKET_TEMPLATES`
- `AUTH_SECRET`
- provider/integration tokens

## Blocked until app scaffold exists
- exact container command
- readiness path
- migration step
- structured logging shape
- autoscaling policy thresholds
