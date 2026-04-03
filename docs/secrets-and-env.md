# Environment and Secrets Notes

## Source of truth
- Local variable contract: `.env.example`
- CI reference values: `.env.ci.example`
- Environment-specific examples: `infra/environments/*.env.example`

## Secret classes

### Local dev
Safe to keep locally only:
- fake SMTP / MailHog values
- LocalStack access keys
- disposable test OAuth credentials if needed

### Shared non-prod
Should live in GitHub environment secrets and/or AWS Secrets Manager:
- Google OIDC client secret
- database connection strings
- MeetMinds token
- Pricing Tool token
- LLM provider keys
- Sentry DSN

### Production
Must live in AWS-managed secrets stores and never in plaintext repo files.

## Naming convention recommendation
- `dev/*` for shared developer environment values
- `staging/*` for staging values
- `prod/*` for production values

Examples:
- `dev/presales-orchestrator/database-url`
- `staging/presales-orchestrator/google-client-secret`
- `prod/presales-orchestrator/openai-api-key`

## GitHub environments to create later
- `dev`
- `staging`
- `production`

Each should gate its own secrets and deployment approvals.
