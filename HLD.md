# HLD.md — Presales Orchestrator Agent

## 1. System Overview
Presales Orchestrator is an internal web application for Webknot AMs, DMs, reviewers, and leadership to manage presales engagements from first meeting through SOW. It provides a conversational intake experience, structured engagement context, artifact generation workflows, approval gates, compliance scoring, and versioned audit history.

### Core design principles
- **Pragmatic v1:** modular monolith, not microservices.
- **Humans remain in control:** AI drafts, humans approve.
- **Structured JSON is the source of truth:** every artifact, section, score, gate decision, and workflow payload is stored as structured JSON.
- **Human-readable docs are derived outputs:** PPTX/DOCX/XLSX/PDF are generated only during packaging/export.
- **Visible async operations:** long-running generation/scoring jobs run asynchronously with status, logs, and retry support.
- **Swap-friendly integrations:** MeetMinds++, pricing, email, and LLM providers all sit behind adapters.

### v1 scope resolved from spec
- **App type:** internal web app only.
- **Architecture:** modular monolith with clean domain modules.
- **Primary datastore:** PostgreSQL.
- **Auth choice:** Google Workspace SSO via OpenID Connect, restricted to allowed Webknot domains/groups.
- **Deployment target:** AWS ECS Fargate + RDS PostgreSQL + S3, fronted by ALB and CloudFront where useful.
- **Document generation:** JSON-first artifact model, then generate PPTX/DOCX/XLSX using templating libraries at packaging/export time.
- **Marketing collateral:** keep as backend-capable but hidden behind admin feature flag in v1 UI.
- **Diff UX:** section-level JSON diff with semantic labels and side-by-side rendered previews.
- **Expected initial scale:** low-to-moderate internal concurrency, optimized for ~25–60 monthly active internal users and ~10–20 concurrent active sessions; design allows straightforward horizontal scale-up.
- **MeetMinds++:** assume raw notes/transcripts may be semi-structured, so include normalization/parsing layer.
- **Pricing Tool:** assume adapter wrapper needed unless stable JSON APIs already exist.

## 2. Proposed Architecture

```mermaid
flowchart LR
  U[AM / DM / Reviewer / Sales Head / Admin] --> FE[Next.js Internal Web App]
  FE --> BFF[App API / Modular Monolith]

  subgraph Monolith[Modular Monolith]
    AUTH[Auth & RBAC]
    ENG[Engagement Module]
    ART[Artifact Module]
    WF[Workflow / Gates Module]
    AI[AI Orchestration Module]
    INT[Integration Adapters]
    JOB[Async Job Runner]
    NOTIF[Notification Module]
    AUDIT[Audit / Diff Module]
    CFG[Admin / Template Config]
  end

  BFF --> AUTH
  BFF --> ENG
  BFF --> ART
  BFF --> WF
  BFF --> AI
  BFF --> INT
  BFF --> JOB
  BFF --> NOTIF
  BFF --> AUDIT
  BFF --> CFG

  ENG --> PG[(PostgreSQL)]
  ART --> PG
  WF --> PG
  AUDIT --> PG
  CFG --> PG
  JOB --> PG

  ART --> S3[(S3 Object Storage)]
  INT --> MM[MeetMinds++]
  INT --> PT[Pricing Tool]
  AI --> LLM1[LLM Provider A]
  AI --> LLM2[LLM Provider B]
  AI --> LLM3[LLM Provider C]
  NOTIF --> EMAIL[Email Provider]
  JOB --> DOCGEN[Packaging / Doc Generation]
  DOCGEN --> S3
```

## 3. Chosen Tech Stack and Rationale

| Layer | Choice | Why this is the right v1 choice |
|---|---|---|
| Frontend | **Next.js 15 + React + TypeScript** | Internal app still benefits from app routing, server actions where useful, solid DX, route-level auth, and easy future expansion. Avoids splitting frontend/backend repos too early. |
| UI | **Tailwind CSS + shadcn/ui + React Hook Form** | Fast internal-product iteration, accessible components, good fit for Pixel/Nova workflow. |
| API | **Next.js Route Handlers / server modules** | Keeps monolith simple. No need for separate Express/Nest service in v1. |
| Backend architecture | **Modular monolith in TypeScript** | Single deployment unit with clear domain boundaries, easier delivery and ops than microservices. |
| Database | **PostgreSQL 16** | Strong relational integrity for approvals/workflows plus JSONB for structured artifacts and scoring snapshots. |
| ORM / query layer | **Prisma + targeted SQL where needed** | Productive schema/migration workflow for Forge; raw SQL can handle advanced JSONB/diff/index tuning. |
| Async jobs | **PostgreSQL-backed queue using pg-boss** | Reliable, simple, no Temporal, no extra infra burden, supports retries/scheduling/reminders. |
| Caching | **In-memory app cache initially; optional Redis later** | v1 does not need Redis from day one. Add only if queue throughput/session caching requires it. |
| File/object storage | **Amazon S3** | Good for uploaded source files and packaged deliverables; decouples binary storage from DB. |
| Auth | **Google Workspace OIDC via Auth.js** | Best fit for internal tool, avoids password management, enables domain restriction and role bootstrap. |
| Document generation | **PptxGenJS, docx, ExcelJS** | Mature JS libraries that fit JSON-to-document packaging pipeline. |
| Email | **AWS SES** | Natural fit with AWS deployment and internal approval reminders. |
| Observability | **CloudWatch + Sentry + structured JSON logs** | Enough for v1 production visibility without overbuilding a full observability platform. |
| Infra | **AWS ECS Fargate + RDS + S3 + ALB + GitHub Actions** | Managed enough for Stratos, operationally simpler than Kubernetes, production-friendly. |

## 4. Component Breakdown

### 4.1 Frontend
1. **Authentication shell**
   - Google SSO login
   - role-aware session bootstrap
2. **Engagement workspace**
   - dashboard, stage status, blockers, current artifacts
3. **Conversational intake UI**
   - chat-like input with extracted fields and follow-up prompts
4. **Artifact review UI**
   - section rendering, comments, targeted revisions, preview
5. **Approvals UI**
   - inbox, gate status, reviewer decisions, reminders
6. **Version history / diff UI**
   - compare JSON section changes and rendered preview deltas
7. **Admin/config UI**
   - templates, stage rules, reviewer policy, provider config metadata

### 4.2 Backend domain modules
1. **Identity & Access**
   - users, roles, session claims, engagement access
2. **Engagements**
   - intake, stage progression, context carry-forward, blockers
3. **Artifacts**
   - structured artifact JSON, sections, versions, package exports
4. **Workflow & Approvals**
   - gates, reviewer assignments, approvals, reminders, overrides
5. **AI Orchestration**
   - prompt assembly, provider routing, result normalization, scoring
6. **Integrations**
   - MeetMinds++, pricing tool, email, document generation adapters
7. **Jobs**
   - generation, scoring, reminders, export packaging, retries
8. **Audit & Diff**
   - state transitions, decision logs, version diffs, invalidation checks
9. **Admin & Templates**
   - collateral templates, rule config, provider toggles, feature flags

## 5. Data Flow by Stage

### Stage 1 — First Meeting
1. AM starts engagement or adds collateral request.
2. Intake module captures conversation and uploaded files.
3. System extracts structured fields into engagement context JSON.
4. Research jobs run in parallel:
   - internal Webknot context
   - client/account context
5. AI orchestration builds slide-outline JSON.
6. AM reviews draft sections.
7. Packaging generates PPTX only when AM requests export.

### Stage 2 — Post-Discovery
1. Engagement pulls MeetMinds++ transcript or notes.
2. Normalizer converts transcript into structured discovery JSON.
3. AI enriches with research/case-study/context modules.
4. Draft solution deck JSON is created.
5. AM requests revisions at section level.
6. New version stored; previous versions remain immutable.

### Stage 3 — Proposal
1. Proposal artifact is initialized from prior approved context.
2. Parallel subflows generate:
   - executive narrative
   - technical solution
   - case studies
   - assumptions/risks
   - pricing inputs from pricing adapter
3. Packaging module assembles proposal JSON sections.
4. Compliance scoring pipeline evaluates proposal against RFP/requirements using multiple LLMs.
5. Review gates proceed in order:
   - Gate 1 Storyline/Structure
   - Gate 2 Technical Solution
   - Gate 3 Pricing & Estimates
6. If approved, proposal version is marked approved baseline.
7. Post-approval edits invalidate downstream approvals as needed.

### Stage 4 — Defense
1. System clones approved proposal baseline into defense context.
2. Generates defense deck JSON plus Q&A cheat-sheet JSON.
3. Sales Head receives approval request.
4. After approval, packaging can generate PPTX/PDF outputs.

### Stage 5 — SOW
1. System starts from approved proposal baseline.
2. SOW sections are generated iteratively.
3. DM and AM review section-by-section.
4. Dual approval required before finalization.
5. Packaging generates DOCX/PDF deliverables.

## 6. Security Considerations

### Authentication and authorization
- Google Workspace SSO only for v1.
- Restrict sign-in to Webknot domain.
- Map users to roles: `am`, `dm`, `reviewer`, `sales_head`, `admin`.
- Enforce engagement-level authorization checks on every API.

### Data protection
- Encrypt at rest via AWS-managed KMS for RDS and S3.
- TLS everywhere in transit.
- Signed download URLs for packaged docs and uploaded files.
- Store structured artifacts in DB; keep raw files in S3 with metadata and access controls.

### Auditability
- Immutable audit logs for transitions, approvals, overrides, and exports.
- Versioned artifact history with actor, reason, and timestamp.
- Approval invalidation events recorded explicitly.

### App security
- Server-side input validation with Zod.
- CSRF protections via framework/session config.
- Rate limiting for expensive generation/scoring/export endpoints.
- Malware scanning for uploads can be deferred to staging/prod hardening if not already available, but file type/size validation is mandatory in v1.

### AI safety / governance
- Provider adapter strips secrets/internal tokens from prompts.
- Prompt/result logs stored with redaction policy.
- Model outputs always marked as draft until human-approved.
- Compliance score disagreement surfaced, not hidden.

## 7. Scalability Approach
The v1 design intentionally optimizes for maintainability before scale tricks.

### What scales now
- Stateless web app instances behind ALB.
- PostgreSQL handles relational workloads and JSONB artifacts.
- Background jobs separate slow AI/doc tasks from request-response flow.
- S3 offloads large files from database.

### Expected pressure points
- LLM latency and cost
- document generation bursts near proposal deadlines
- full-history diff queries on large artifacts
- scoring fan-out across multiple providers

### Planned scale path
1. **Start simple**
   - 1–2 ECS app tasks
   - 1 worker process per environment
   - RDS db.t-class or m-class depending test results
2. **Scale horizontally as needed**
   - separate web and worker ECS services
   - autoscale on CPU/memory/queue depth
3. **Optimize selectively**
   - add Redis only if caching/job coordination proves necessary
   - precompute section diffs on version creation
   - reduce synchronous payload sizes with paginated version endpoints
4. **Do not introduce**
   - microservices
   - Kubernetes
   - Temporal
   - vector DB unless clearly justified by future retrieval needs

## 8. Deployment / Infrastructure Overview

### Environments
- **Dev:** shared internal environment for builders.
- **Staging:** production-like environment for QA/UAT.
- **Prod:** internal-only production deployment.

### AWS layout
- **ECS Fargate service:** web app
- **ECS Fargate worker service:** async jobs
- **Application Load Balancer:** HTTPS termination and routing
- **RDS PostgreSQL:** primary datastore
- **S3 buckets:** uploads, exports, templates
- **SES:** approval and reminder emails
- **Secrets Manager / SSM Parameter Store:** app secrets and integration credentials
- **CloudWatch:** logs, alarms, metrics
- **Sentry:** application error tracking

### CI/CD
- GitHub Actions pipeline:
  1. install + lint + typecheck + test
  2. build app
  3. run Prisma migration validation
  4. build/push container image
  5. deploy to dev/staging/prod with approvals

### Networking
- Prod and staging run in private subnets with ALB ingress.
- RDS not publicly accessible.
- S3 buckets private.
- Internal access can be constrained by VPN/IP allowlists if required.

## 9. Key Architecture Decisions and Why

### Decision: Next.js monolith instead of split frontend/backend repos
**Why:** faster delivery, simpler auth/session handling, less infra, one deployment path. Good fit for internal v1.

### Decision: PostgreSQL JSONB for structured artifacts
**Why:** spec explicitly requires structured JSON artifacts as source of truth, while still needing strong relational workflows and audit models.

### Decision: Package documents only at export/review milestones
**Why:** avoids source-of-truth drift between editable artifacts and generated human-readable files.

### Decision: pg-boss instead of Temporal or external queue stack
**Why:** satisfies retry/scheduling needs with much lower complexity and fits the no-Temporal constraint.

### Decision: Google SSO instead of local auth
**Why:** lowest friction for internal users and least security overhead for the team.

### Decision: feature-flag marketing collateral in v1
**Why:** keeps architecture extensible without cluttering first release UX.

## 10. Major Risks
- MeetMinds++ API maturity may be uneven; normalization layer is essential.
- Pricing tool integration may require an adapter or even browser automation fallback if API quality is poor.
- Generated PPTX/DOCX fidelity can be time-consuming if template expectations are not standardized early.
- Multi-LLM scoring can become expensive/noisy without careful rubric normalization and variance handling.
- Section-level diffs are straightforward for JSON, but rendered business-document diffs need disciplined section IDs and stable schemas.

## 11. What We Are Explicitly Avoiding
- Microservice decomposition
- Event-driven overdesign
- Autonomous agent mesh behavior
- Premature vector-search or knowledge graph platform work
- Heavy workflow engines for a process that can be modeled in code + DB + queue

This system should feel dependable, explainable, and easy for the team to build and operate.